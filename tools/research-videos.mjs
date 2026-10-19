// Research a real, explanatory video for every lesson topic.
//
// For each lesson we search YouTube through yt-dlp, score the candidates
// (relevance to the topic, length, who made it), verify the winner really
// exists and is embeddable, and record it in data/videos.json. A separate
// apply step then writes the video into the course files and the database.
//
// Usage:
//   node tools/research-videos.mjs               (research what is missing)
//   node tools/research-videos.mjs --limit=40    (a slice, for a test run)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const OUT = path.join(ROOT, 'data', 'videos.json');
const limitArg = process.argv.find((a) => a.startsWith('--limit='));
const LIMIT = limitArg ? Number(limitArg.split('=')[1]) : 0;

// The vendor words that make a search specific - "Entra ID" alone brings back
// a lot of noise, "Microsoft Entra ID tutorial" does not.
const VENDOR_HINT = {
  Microsoft: 'Microsoft Entra ID Azure',
  AWS: 'AWS',
  'Google Cloud': 'Google Cloud',
  Cisco: 'Cisco',
  Oracle: 'Oracle Cloud',
  SAP: 'SAP',
  Salesforce: 'Salesforce',
  ServiceNow: 'ServiceNow',
  PeopleCert: 'ITIL 4',
  CompTIA: 'CompTIA',
  'Red Hat': 'Red Hat',
  Kubernetes: 'Kubernetes',
  HashiCorp: 'HashiCorp Terraform',
  Snowflake: 'Snowflake',
  Databricks: 'Databricks',
};

// Channels that teach well and are not clickbait. The list is a preference,
// not a filter: a good video from an unknown channel still beats a bad one from
// a famous one.
const TRUSTED = [
  'microsoft', 'aws amazon', 'amazon web services', 'google cloud', 'cisco', 'oracle',
  'sap', 'salesforce', 'servicenow', 'peoplecert', 'comptia', 'red hat', 'linux foundation',
  'hashicorp', 'snowflake', 'databricks', 'microsoft mechanics', 'itvideos', 'pluralsight',
  'trainocate', 'freeCodeCamp', 'networkchuck', 'jeremy s it lab', 'john savill', 'watchtuts',
  'a cloud guru', 'acloudguru', 'techworld', 'tutorialspoint', 'guru', 'whatsup',
  'defense', 'security', 'admin', 'engineering', 'academy', 'bootcamp', 'mentor', 'study cram',
];
const SPAM = /shorts?\b|\b(1 minute|60 second|funny|meme|prank|clickbait)\b/i;

// Words that carry no topic of their own. A video about "Entra ID" is not a
// video about "Set up AI solutions in Foundry", even when both are made by
// Microsoft - so the matching below is done on what is left after these are
// taken out.
const GENERIC = new Set([
  'implement', 'implementing', 'manage', 'managing', 'use', 'using', 'create',
  'creating', 'configure', 'configuring', 'design', 'designing', 'plan',
  'planning', 'build', 'building', 'identify', 'identifying', 'apply',
  'applying', 'work', 'works', 'working', 'solution', 'solutions', 'system',
  'systems', 'service', 'services', 'and', 'the', 'for', 'with', 'across',
  'by', 'using', 'into', 'from', 'that', 'this', 'your', 'our', 'what', 'how',
  'when', 'why', 'overview', 'introduction', 'intro', 'basics', 'fundamental',
  'fundamentals', 'concepts', 'concept', 'types', 'common', 'key', 'best',
  'practices', 'practice', 'approach', 'techniques', 'tools', 'types',
]);

function cleanTitle(t) {
  return String(t)
    .replace(/^\s*\d+(\.\d+)*\s*/, '')          // "1.2 " numbering
    .replace(/^(implement|manage|configure|design|plan|use|create|build|apply|identify|support)\s+(and\s+)?/i, '')
    .replace(/^and\s+/i, '')                    // a title that starts mid-sentence
    .replace(/^(implement|manage|configure|design|plan|use|create|build|apply|identify|support)\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// The words a video has to talk about to count as being about this lesson.
function distinctive(topic) {
  return cleanTitle(topic).toLowerCase()
    .replace(/[^a-z0-9\s+#.-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !GENERIC.has(w));
}

function search(query) {
  const out = execFileSync('python', ['-m', 'yt_dlp', '--flat-playlist', '--print', '%(id)s\t%(title)s\t%(channel)s\t%(duration)s', `ytsearch6:${query}`], {
    encoding: 'utf8', maxBuffer: 1e8, stdio: ['ignore', 'pipe', 'ignore'],
  });
  return out.split('\n').filter(Boolean).map((line) => {
    const [id, title, channel, duration] = line.split('\t');
    return { id, title: title || '', channel: channel || '', duration: Number(duration) || 0 };
  });
}

function score(c, topicTokens) {
  let s = 0;
  const title = c.title.toLowerCase();
  const ch = c.channel.toLowerCase();
  const overlap = topicTokens.filter((t) => title.includes(t)).length;
  s += overlap * 12;                                  // talks about our topic
  if (/\btutorial\b|\bexplained\b|\bfor beginners\b|\bcomplete\b|\bfull course\b|\bcrash course\b|\bstep by step\b/.test(title)) s += 14;
  if (/\bpart \d+\b|\bepisode \d+\b|\blesson \d+\b/.test(title)) s -= 10;   // a fragment
  if (SPAM.test(title)) s -= 40;
  if (TRUSTED.some((t) => ch.includes(t))) s += 18;
  if (c.duration >= 120 && c.duration <= 1800) s += 12;                  // 2-30 minutes
  else if (c.duration > 1800 && c.duration <= 3600) s += 4;
  else if (c.duration < 90) s -= 20;                                      // too short to teach with
  else s -= 8;
  if (/\b20\d\d\b/.test(title)) s -= 3;                                    // dated uploads
  return s;
}

async function verify(id) {
  try {
    const res = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
    if (!res.ok) return null;
    const j = await res.json();
    return { title: j.title, author: j.author_name, thumbnail: j.thumbnail_url };
  } catch { return null; }
}

const status = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'exam-status.json'), 'utf8'));
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json'), 'utf8'));
const vendorOf = Object.fromEntries(catalog.map((e) => [e.id, e.vendor || 'Other']));

// Collect the lessons that still need a video. Retired exams are skipped: no
// new effort goes into an exam nobody can sit any more.
const todo = [];
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  const exam = String(j.exam || '').toUpperCase();
  if (status.exams?.[exam]?.status === 'retired') continue;
  const vendor = vendorOf[exam] || 'Other';
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      if (l.video && l.video.id) continue;
      todo.push({ file: f, exam, vendor, module: m.title, lesson: l.title });
    }
  }
}

console.log(`lessons needing a video: ${todo.length}`);
const cache = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { videos: {} };
const cacheFile = path.join(ROOT, 'data', 'video-search-cache.json');
const searchCache = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};

// Group by topic so the same subject is only searched once, and the best video
// for a topic is reused where it genuinely fits.
const groups = new Map();
for (const t of todo) {
  const topic = cleanTitle(t.lesson);
  const key = `${t.vendor}::${topic.toLowerCase()}`;
  if (!groups.has(key)) groups.set(key, { topic, vendor: t.vendor, lessons: [] });
  groups.get(key).lessons.push(t);
}
console.log(`unique topics to research: ${groups.size}`);

const list = [...groups.values()].slice(0, LIMIT || undefined);
let done = 0;
for (const g of list) {
  // Two searches: the first with the vendor context (best results for a
  // vendor topic), the second without it if nothing matched. The second
  // query is also what rescues a lesson whose title has no vendor word in it.
  const queries = [
    `${g.topic} ${VENDOR_HINT[g.vendor] || ''} tutorial`.replace(/\s+/g, ' ').trim(),
    `${g.topic} explained`.replace(/\s+/g, ' ').trim(),
  ];
  const tokens = distinctive(g.topic);
  let best = null;

  for (const q of queries) {
    const cacheKey = q.toLowerCase();
    let candidates = searchCache[cacheKey];
    if (!candidates) {
      try {
        candidates = search(q);
      } catch (e) {
        console.log(`  search failed for "${g.topic}": ${String(e.message).slice(0, 60)}`);
        candidates = [];
      }
      if (candidates.length) {
        searchCache[cacheKey] = candidates;
        fs.writeFileSync(cacheFile, JSON.stringify(searchCache, null, 1));
      }
    }
    const ranked = (candidates || []).map((c) => ({ c, s: score(c, tokens) })).sort((a, b) => b.s - a.s);

    // A video is only accepted if it actually talks about the topic. A trusted
    // channel and a good length are not enough - an Entra ID tutorial is not an
    // answer for a lesson on Foundry agents, and a wrong video teaches the
    // learner the wrong thing.
    for (const { c } of ranked.slice(0, 6)) {
      if (!c.id || c.id.length !== 11) continue;
      if (c.duration && (c.duration < 60 || c.duration > 3600)) continue;  // a short, a stream or a series
      const title = c.title.toLowerCase();
      const hits = tokens.filter((t) => title.includes(t));
      if (!hits.length) continue;                   // not about this topic
      const v = await verify(c.id);
      if (!v) continue;
      best = {
        id: c.id,
        title: v.title || c.title,
        channel: v.author || c.channel,
        duration: c.duration,
        url: `https://www.youtube.com/watch?v=${c.id}`,
        matches: hits.length,
      };
      break;
    }
    if (best) break;
  }

  if (best) {
    for (const l of g.lessons) {
      const key = `${l.exam}::${l.lesson}`;
      cache.videos[key] = { ...best, topic: g.topic, vendor: l.vendor, file: l.file };
    }
    console.log(`  "${g.topic}" -> ${best.id} ${best.title.slice(0, 50)} (${best.channel}, ${best.duration}s) [${g.lessons.length} lesson(s)]`);
  } else {
    for (const l of g.lessons) {
      const key = `${l.exam}::${l.lesson}`;
      cache.videos[key] = { none: true, topic: g.topic, vendor: l.vendor, file: l.file };
    }
    console.log(`  "${g.topic}" -> no video on this topic (left empty on purpose)`);
  }
  done += 1;
  if (done % 10 === 0) {
    fs.writeFileSync(OUT, JSON.stringify(cache, null, 2));
    console.log(`  ... ${done}/${list.length} topics researched`);
  }
}
fs.writeFileSync(OUT, JSON.stringify(cache, null, 2));
console.log(`\nresearched ${done} topics; ${Object.keys(cache.videos).length} lesson-video mappings in data/videos.json`);
