// Put the researched videos into the course files.
//
// The research (tools/research-videos.mjs) writes one choice per lesson to
// data/videos.json. This writes that choice into the course files, so the
// lesson page can show a real walkthrough with its title, its channel and its
// length - and so a learner knows what they are about to watch.
//
// A lesson that the research could not match keeps no video: an empty slot is
// better than a video about the wrong subject.
//
// Usage: node tools/apply-videos.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const DRY = process.argv.includes('--dry-run');
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'videos.json'), 'utf8')).videos || {};

let written = 0, cleared = 0, unmatched = 0;
const missing = [];

for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const p = path.join(COURSES, f);
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  const exam = String(j.exam || '').toUpperCase();
  let changed = false;
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      const entry = map[`${exam}::${l.title}`];
      if (entry && entry.id) {
        if (!l.video || l.video.id !== entry.id) {
          l.video = {
            id: entry.id,
            title: entry.title,
            channel: entry.channel,
            duration: entry.duration,
            url: entry.url,
            topic: entry.topic,
          };
          changed = true;
          written += 1;
        }
      } else if (l.video && l.video.id && !entry) {
        // The research has nothing for this lesson any more.
        delete l.video;
        changed = true;
        cleared += 1;
      }
    }
  }
  if (changed && !DRY) fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
}

// What the research could not place, and why.
for (const [key, v] of Object.entries(map)) {
  if (v.none) missing.push(key);
}
console.log(`videos written: ${written} | cleared: ${cleared} | lessons with no video found: ${missing.length}`);
if (missing.length) {
  console.log('  (these lessons keep an empty video slot on purpose)');
  for (const m of missing.slice(0, 12)) console.log(`   ${m}`);
  if (missing.length > 12) console.log(`   ... and ${missing.length - 12} more`);
}
