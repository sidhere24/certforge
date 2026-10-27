// Copy a researched lesson video from the seed files into the live database.
//
// WHY
//   tools/apply-videos.mjs writes the researched choice into seed/courses, and
//   the importer now carries it into a rebuilt database. The live database was
//   built before that, so 69 lessons have a researched walkthrough in the seed
//   and an empty video slot on the page. A learner loses a real resource.
//
// MATCHING
//   Course slug + module title + lesson title, the same key the rebuild check
//   uses. A key that is ambiguous inside the seed is skipped, not guessed.
//
// SAFETY
//   - Dry run unless --apply.
//   - Fills an empty slot only. A live video is never replaced, so a hand-chosen
//     video wins over the bulk research.
//   - A second run changes nothing.
//
// Usage:
//   node tools/backfill-lesson-videos.mjs            # dry run
//   node tools/backfill-lesson-videos.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const DIR = path.join('seed', 'courses');
const db = new DatabaseSync(process.env.LMS_DB_PATH || path.resolve('data', 'lms.db'));

const wanted = new Map();
const ambiguous = new Set();
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.json')).sort()) {
  const bank = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
  for (const mod of bank.modules || []) {
    for (const lesson of mod.lessons || []) {
      const url = lesson.video_url || lesson.video?.url;
      if (!url) continue;
      const key = `${bank.slug}\u0000${mod.title}\u0000${lesson.title}`;
      if (wanted.has(key) && wanted.get(key) !== url) ambiguous.add(key);
      else wanted.set(key, url);
    }
  }
}
for (const k of ambiguous) wanted.delete(k);

const rows = db.prepare(`
  SELECT l.id, l.video_url, c.slug AS course, m.title AS module, l.title AS lesson
    FROM lessons l JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
   WHERE l.video_url IS NULL OR TRIM(l.video_url) = ''
`).all();

const updates = [];
for (const r of rows) {
  const url = wanted.get(`${r.course}\u0000${r.module}\u0000${r.lesson}`);
  if (url) updates.push({ id: r.id, url });
}

console.log(`seed lessons with a researched video: ${wanted.size}`);
console.log(`ambiguous seed keys skipped: ${ambiguous.size}`);
console.log(`empty live slots that can be filled: ${updates.length}`);
for (const u of updates.slice(0, 5)) console.log(`  ${u.id}: ${u.url}`);

if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to write the videos.');
  db.close();
  process.exit(0);
}

const upd = db.prepare('UPDATE lessons SET video_url = ? WHERE id = ?');
db.exec('BEGIN');
try {
  for (const u of updates) upd.run(u.url, u.id);
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
}
console.log(`\nupdated ${updates.length} lesson(s).`);
db.close();
