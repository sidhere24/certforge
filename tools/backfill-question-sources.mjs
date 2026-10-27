// Copy per-question source citations from the seed files into the live bank.
//
// WHY
//   The seed files cite a source for most questions ("Microsoft Learn - Plan,
//   implement and manage networking...", "ICH E6(R3) GCP guideline, section
//   2.8.1"). An earlier import overwrote 2,504 of those with the course-level
//   label ("authored"), so the live bank cites less than the files it was built
//   from. A rebuild now keeps the item's own citation, which left the live rows
//   behind; this brings them forward.
//
// HOW A QUESTION IS MATCHED
//   By course slug, lesson title, prompt and the exact option list. A key that
//   is ambiguous inside the seed (two questions with the same text and options)
//   is skipped rather than guessed at, and the skip is reported with its count.
//
// SAFETY
//   - Dry run unless --apply.
//   - Only the `source` column is written. Nothing else is touched.
//   - A live row whose citation already matches, or whose seed question carries
//     no citation, is left alone. A second run changes nothing.
//
// Usage:
//   node tools/backfill-question-sources.mjs            # dry run
//   node tools/backfill-question-sources.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const DIR = path.join('seed', 'courses');
const db = new DatabaseSync(process.env.LMS_DB_PATH || path.resolve('data', 'lms.db'));

const key = (course, lesson, prompt, options) => `${course}\u0000${lesson}\u0000${prompt}\u0000${options}`;

const wanted = new Map();   // key -> source
const ambiguous = new Set();
let seedQuestions = 0;
let withSource = 0;
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const bank = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
  for (const mod of bank.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const q of lesson.questions || []) {
        seedQuestions += 1;
        const source = String(q.source || '').trim();
        if (!source) continue;
        withSource += 1;
        const k = key(bank.slug, lesson.title, q.prompt, JSON.stringify(q.options || []));
        if (wanted.has(k) && wanted.get(k) !== source) ambiguous.add(k);
        else wanted.set(k, source);
      }
    }
  }
}
for (const k of ambiguous) wanted.delete(k);

const rows = db.prepare(`
  SELECT q.id, q.prompt, q.options, q.source, c.slug AS course, l.title AS lesson
    FROM questions q JOIN lessons l ON l.id = q.lesson_id
    JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
`).all();

const updates = [];
let noSeedSource = 0;
for (const r of rows) {
  const k = key(r.course, r.lesson, r.prompt, r.options);
  const source = wanted.get(k);
  if (!source) { noSeedSource += 1; continue; }
  if (String(r.source || '') === source) continue;
  updates.push({ id: r.id, was: r.source, source });
}

console.log(`seed questions: ${seedQuestions}, with a citation: ${withSource}`);
console.log(`ambiguous seed keys skipped: ${ambiguous.size}`);
console.log(`live questions with no seed citation to copy: ${noSeedSource}`);
console.log(`citations to update: ${updates.length}`);
for (const u of updates.slice(0, 5)) console.log(`  ${u.id}: ${JSON.stringify(u.was).slice(0, 50)} -> ${JSON.stringify(u.source).slice(0, 70)}`);

if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to write the citations.');
  db.close();
  process.exit(0);
}

if (updates.length) {
  const upd = db.prepare('UPDATE questions SET source = ? WHERE id = ?');
  db.exec('BEGIN');
  try {
    for (const u of updates) upd.run(u.source, u.id);
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
console.log(`\nupdated ${updates.length} citation(s).`);
db.close();
