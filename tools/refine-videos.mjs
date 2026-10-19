// Second pass on the video choices.
//
// The first pass took the best match for each topic. Sometimes that is a
// generic "Microsoft Entra ID Beginner's Tutorial", which is right for the
// first lesson of a module and thin for the fourth - four lessons in a row
// showing the same introduction teaches the learner nothing new.
//
// So: where the chosen video is a generic introduction, search again for
// something that talks about this lesson's actual subject, and take it only
// if it is genuinely more specific.
//
// Usage: node tools/refine-videos.mjs [--limit=N]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'videos.json'), 'utf8')).videos || {};
const limitArg = process.argv.find((a) => a.startsWith('--limit='));
const LIMIT = limitArg ? Number(limitArg.split('=')[1]) : 0;

const GENERIC = /\b(beginner|beginners|introduction|intro to|getting started|overview|what is|explained|tutorial for beginners|fundamental basics)\b/i;

const VENDOR_HINT = {
  Microsoft: 'Microsoft Entra ID Azure', AWS: 'AWS', 'Google Cloud': 'Google Cloud', Cisco: 'Cisco',
  Oracle: 'Oracle Cloud', SAP: 'SAP', Salesforce: 'Salesforce', ServiceNow: 'ServiceNow',
  PeopleCert: 'ITIL 4', CompTIA: 'CompTIA', 'Red Hat': 'Red Hat', Kubernetes: 'Kubernetes',
  HashiCorp: 'HashiCorp Terraform', Snowflake: 'Snowflake', Databricks: 'Databricks',
};

const GENERIC_WORDS = new Set([
  'implement', 'implementing', 'manage', 'managing', 'use', 'using', 'create', 'creating',
  'configure', 'configuring', 'design', 'designing', 'plan', 'planning', 'build', 'building',
  'identify', 'identifying', 'apply', 'applying', 'work', 'works', 'working', 'solution',
  'solutions', 'system', 'systems', 'service', 'services', 'and', 'the', 'for', 'with',
  'across', 'by', 'into', 'from', 'that', 'this', 'your', 'our', 'what', 'how', 'when', 'why',
  'overview', 'introduction', 'intro', 'basics', 'fundamental', 'fundamentals', 'concepts',
  'concept', 'types', 'common', 'key', 'best', 'practices', 'practice', 'approach', 'techniques',
  'tools', 'and', 'within', 'other', 'using', 'core',
]);

function distinctive(topic) {
  return String(topic).toLowerCase().replace(/[^a-z0-9\s+#.-]/g, ' ').split(/\s+/)
    .filter((w) => w.length > 3 && !GENERIC_WORDS.has(w));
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

async function verify(id) {
  try {
    const res = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
    if (!res.ok) return null;
    const j = await res.json();
    return { title: j.title, author: j.author_name };
  } catch { return null; }
}

const generic = Object.entries(map).filter(([, v]) => v.id && GENERIC.test(String(v.title || '')));
console.log(`lessons with a generic video: ${generic.length}`);
const list = LIMIT ? generic.slice(0, LIMIT) : generic;

let replaced = 0;
for (const [key, v] of list) {
  const topic = v.topic || key.split('::')[1] || '';
  const tokens = distinctive(topic);
  if (!tokens.length) continue;
  const currentHits = tokens.filter((t) => String(v.title).toLowerCase().includes(t)).length;
  const query = `${topic} ${VENDOR_HINT[v.vendor] || ''} how to`.replace(/\s+/g, ' ').trim();
  let candidates = [];
  try { candidates = search(query); } catch { continue; }
  let best = null;
  for (const c of candidates) {
    if (!c.id || c.id.length !== 11) continue;
    if (c.duration && (c.duration < 60 || c.duration > 3600)) continue;
    const title = String(c.title).toLowerCase();
    const hits = tokens.filter((t) => title.includes(t));
    if (hits.length <= currentHits) continue;         // not more specific
    if (GENERIC.test(c.title)) continue;               // still generic
    const vv = await verify(c.id);
    if (!vv) continue;
    best = { id: c.id, title: vv.title || c.title, channel: vv.author || c.channel, duration: c.duration, url: `https://www.youtube.com/watch?v=${c.id}` };
    break;
  }
  if (best) {
    map[key] = { ...best, topic, vendor: v.vendor, file: v.file, matches: tokens.filter((t) => best.title.toLowerCase().includes(t)).length };
    replaced += 1;
    console.log(`  ${topic.slice(0, 46).padEnd(48)} -> ${best.title.slice(0, 44)}`);
  }
}

fs.writeFileSync(path.join(ROOT, 'data', 'videos.json'), JSON.stringify({ videos: map }, null, 2));
console.log(`replaced ${replaced} generic video(s) with something specific`);
