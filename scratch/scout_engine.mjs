import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const VIDEOS_MAP_FILE = path.join(ROOT, 'data', 'videos.json');
const SEARCH_CACHE_FILE = path.join(ROOT, 'data', 'video-search-cache.json');

const searchCache = fs.existsSync(SEARCH_CACHE_FILE) ? JSON.parse(fs.readFileSync(SEARCH_CACHE_FILE, 'utf8')) : {};
const videosMap = fs.existsSync(VIDEOS_MAP_FILE) ? JSON.parse(fs.readFileSync(VIDEOS_MAP_FILE, 'utf8')) : { videos: {} };

const GENERIC_WORDS = new Set([
  'implement', 'implementing', 'manage', 'managing', 'use', 'using', 'create', 'creating',
  'configure', 'configuring', 'design', 'designing', 'plan', 'planning', 'build', 'building',
  'identify', 'identifying', 'apply', 'applying', 'work', 'works', 'working', 'solution',
  'solutions', 'system', 'systems', 'service', 'services', 'and', 'the', 'for', 'with',
  'across', 'by', 'into', 'from', 'that', 'this', 'your', 'our', 'what', 'how', 'when', 'why',
  'overview', 'introduction', 'intro', 'basics', 'fundamental', 'fundamentals', 'concepts',
  'concept', 'types', 'common', 'key', 'best', 'practices', 'practice', 'approach', 'techniques',
  'tools', 'and', 'within', 'other', 'using', 'core', 'exam', 'part', 'step',
]);

const TRUSTED_CHANNELS = [
  'microsoft mechanics', 'john savill', 'intune training', 'travis roberts', 'dean cefola',
  'okta', 'okta training', 'simplilearn', 'edureka', 'dion training', 'thought rock',
  'beyond20', 'techworld with nana', 'freecodecamp', 'networkchuck', 'cisco', 'aws',
  'amazon web services', 'google cloud tech', 'google cloud', 'stephane maarek',
  'digital cloud training', 'tutorialspoint', 'the cloud girl', 'kevin stratvert'
];

function cleanTopic(t) {
  return String(t)
    .replace(/^\s*\d+(\.\d+)*\s*/, '')
    .replace(/^(implement|manage|configure|design|plan|use|create|build|apply|identify|support)\s+(and\s+)?/i, '')
    .replace(/^and\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function distinctiveTokens(topic) {
  return cleanTopic(topic).toLowerCase()
    .replace(/[^a-z0-9\s+#.-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !GENERIC_WORDS.has(w));
}

function searchYt(query) {
  const qClean = query.replace(/\s+/g, ' ').trim();
  const cacheKey = qClean.toLowerCase();
  if (searchCache[cacheKey]) return searchCache[cacheKey];

  try {
    const out = execFileSync('python', [
      '-m', 'yt_dlp',
      '--flat-playlist',
      '--print', '%(id)s\t%(title)s\t%(channel)s\t%(duration)s',
      `ytsearch8:${qClean}`
    ], { encoding: 'utf8', maxBuffer: 1e8, stdio: ['ignore', 'pipe', 'ignore'], timeout: 30000 });

    const results = out.split('\n').filter(Boolean).map((line) => {
      const [id, title, channel, duration] = line.split('\t');
      return { id: id?.trim(), title: (title || '').trim(), channel: (channel || '').trim(), duration: Number(duration) || 0 };
    }).filter(r => r.id && r.id.length === 11);

    searchCache[cacheKey] = results;
    fs.writeFileSync(SEARCH_CACHE_FILE, JSON.stringify(searchCache, null, 1));
    return results;
  } catch (err) {
    console.error(`  Search error for "${qClean}": ${err.message}`);
    return [];
  }
}

async function verifyOEmbed(id) {
  try {
    const res = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const j = await res.json();
    return { title: j.title, author: j.author_name };
  } catch {
    return null;
  }
}

function scoreCandidate(cand, tokens, expectedVendor) {
  let s = 0;
  const title = cand.title.toLowerCase();
  const chan = cand.channel.toLowerCase();

  // Keyword overlap
  let hits = 0;
  for (const t of tokens) {
    if (title.includes(t)) hits++;
  }
  s += hits * 18;

  // Cross-vendor mismatch penalties
  if (expectedVendor === 'Microsoft') {
    if (title.includes('aws ') || title.includes('amazon web services') || title.includes('cognito') || chan.includes('amazon web services')) s -= 100;
    if (title.includes('google cloud') || title.includes('gcp ')) s -= 100;
  } else if (expectedVendor === 'AWS') {
    if (title.includes('azure') || title.includes('microsoft 365') || title.includes('entra id')) s -= 100;
    if (title.includes('google cloud') || title.includes('gcp ')) s -= 100;
  } else if (expectedVendor === 'Google Cloud') {
    if (title.includes('aws ') || title.includes('azure') || title.includes('entra id')) s -= 100;
  } else if (expectedVendor === 'Okta') {
    if (!title.includes('okta') && !chan.includes('okta')) s -= 60;
  } else if (expectedVendor === 'ITIL') {
    if (!title.includes('itil') && !chan.includes('itil') && !title.includes('itsm')) s -= 60;
  }

  // Trusted channel boost
  if (TRUSTED_CHANNELS.some(tc => chan.includes(tc))) s += 25;

  // Quality keywords
  if (/\b(tutorial|guide|walkthrough|demo|explained|step by step|deep dive|how to)\b/i.test(title)) s += 15;
  if (/\b(full course|complete course|crash course)\b/i.test(title)) s += 10;

  // Penalize spam/clickbait/shorts
  if (/shorts?\b|\b(1 min|60 sec|prank|meme|funny|shocking)\b/i.test(title)) s -= 80;

  // Duration scoring
  if (cand.duration >= 240 && cand.duration <= 1800) s += 20; // 4 to 30 mins: sweet spot
  else if (cand.duration > 1800 && cand.duration <= 3600) s += 10; // 30 to 60 mins
  else if (cand.duration > 60 && cand.duration < 240) s += 5; // 1 to 4 mins
  else if (cand.duration <= 60) s -= 40; // under 1 min: useless for learning
  else if (cand.duration > 7200) s -= 20; // over 2 hours

  return s;
}

export async function scoutVideoForLesson(lessonTitle, vendor, courseExam, courseContext = '') {
  const topic = cleanTopic(lessonTitle);
  const tokens = distinctiveTokens(topic);
  
  let vendorTag = vendor;
  if (vendor === 'PeopleCert' || courseExam.includes('ITIL')) vendorTag = 'ITIL';
  if (courseExam.startsWith('MD-102')) vendorTag = 'Microsoft Intune';
  if (courseExam.startsWith('MS-102')) vendorTag = 'Microsoft 365';
  if (courseExam.startsWith('SC-300')) vendorTag = 'Microsoft Entra ID';

  const queries = [
    `${vendorTag} ${topic} tutorial`,
    `${vendorTag} ${topic} walkthrough`,
    `${topic} ${vendor} explained`,
  ];

  let best = null;
  let bestScore = -999;

  for (const q of queries) {
    const candidates = searchYt(q);
    for (const c of candidates) {
      const score = scoreCandidate(c, tokens, vendor);
      if (score > bestScore && score > 15) {
        // verify
        const v = await verifyOEmbed(c.id);
        if (v) {
          bestScore = score;
          best = {
            id: c.id,
            title: v.title || c.title,
            channel: v.author || c.channel,
            duration: c.duration,
            url: `https://www.youtube.com/watch?v=${c.id}`,
            topic,
            vendor,
            score
          };
        }
      }
    }
    if (best && bestScore >= 50) break; // confident match
  }

  return best;
}

console.log('Video scout module ready.');
