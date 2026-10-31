// Push a changed option ORDER from a seed bank into the live database.
//
// WHY
//   tools/rebalance-answers.mjs moves the correct answer to a balanced slot and
//   carries the per-option reasons with it. It writes seed files only. The
//   generic tools/sync-seed-to-db.mjs would also work, but it strips the
//   "Correct:"/"Wrong:" labels on every row it touches and therefore reports
//   ~28,000 rows as needing an update on a healthy database. This tool touches
//   only the courses named on the command line and only the rows whose option
//   SET already matches the seed - the same questions, in a new order.
//
// SAFETY
//   A row is skipped unless:
//     - exactly one seed question matches it by course slug + lesson title +
//       normalised prompt, and
//     - its current option set is the same set as the seed's, and
//     - its current keyed option text is the same text the seed now keys.
//   That last pair is what makes an accidental content edit impossible: if the
//   wording changed too, this tool refuses and leaves it to sync-seed-to-db.
//
// Usage:
//   node tools/sync-course-options-to-db.mjs az-700 dca gre           # dry run
//   node tools/sync-course-options-to-db.mjs az-700 dca gre --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const DB_PATH = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const APPLY = process.argv.includes('--apply');
const names = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!names.length) {
  console.error('usage: node tools/sync-course-options-to-db.mjs <course-file-or-slug> [...] [--apply]');
  process.exit(1);
}

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').replace(/\s+/g, ' ').trim();
const stripLabel = (r) => String(r)
  .replace(/^(correct|right|true|wrong|incorrect|false)(?=\s*[:.\-]\s|\s*$)\s*[:.\-]?\s*/i, '')
  .trim();
const sameSet = (a, b) => JSON.stringify([...a].map(String).sort()) === JSON.stringify([...b].map(String).sort());

const db = new DatabaseSync(DB_PATH);
const update = db.prepare(
  'UPDATE questions SET options = ?, correct_index = ?, correct_indices = ?, option_reasons = ? WHERE id = ?',
);

let total = 0;
let planned = 0;
const refused = [];
db.exec('begin');

for (const name of names) {
  const file = name.endsWith('.json') ? name : `${name}.json`;
  const full = path.join(ROOT, 'seed', 'courses', file);
  const data = JSON.parse(fs.readFileSync(full, 'utf8'));
  const course = db.prepare('SELECT id, slug FROM courses WHERE slug = ?').get(data.slug);
  if (!course) { console.log(`  SKIP ${file}: no live course with slug ${data.slug}`); continue; }

  const rows = db.prepare(`
    SELECT q.id, q.prompt, q.options, q.correct_index, q.option_reasons, l.title AS lesson_title
      FROM questions q
      JOIN lessons l ON l.id = q.lesson_id
      JOIN modules m ON m.id = l.module_id
     WHERE m.course_id = ?
  `).all(course.id);
  const byKey = new Map();
  for (const r of rows) {
    const k = `${norm(r.lesson_title)}|${norm(r.prompt)}`;
    byKey.set(k, [...(byKey.get(k) || []), r]);
  }

  let coursePlanned = 0;
  for (const mod of data.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const q of lesson.questions || []) {
        total += 1;
        const hits = byKey.get(`${norm(lesson.title)}|${norm(q.prompt)}`) || [];
        if (hits.length !== 1) { refused.push(`${file}: ${hits.length} rows for ${String(q.prompt).slice(0, 60)}`); continue; }
        const row = hits[0];
        let currentOptions;
        try { currentOptions = JSON.parse(row.options || '[]'); } catch { currentOptions = []; }
        if (!sameSet(currentOptions, q.options || [])) {
          refused.push(`${file}: option set changed, not reordered (${String(q.prompt).slice(0, 60)})`);
          continue;
        }
        const multi = Array.isArray(q.correctIndices) && q.correctIndices.length
          ? [...new Set(q.correctIndices.map(Number).filter(Number.isInteger))].sort((a, b) => a - b)
          : [];
        const keyIndex = multi.length ? multi[0] : Number(q.correct);
        if (String(currentOptions[row.correct_index]) !== String((q.options || [])[keyIndex])) {
          refused.push(`${file}: keyed answer text changed, not reordered (${String(q.prompt).slice(0, 60)})`);
          continue;
        }
        const reasons = JSON.stringify((q.optionReasons || []).map(stripLabel));
        if (APPLY) {
          update.run(
            JSON.stringify(q.options || []),
            keyIndex,
            multi.length ? JSON.stringify(multi) : '[]',
            reasons,
            row.id,
          );
        }
        coursePlanned += 1;
      }
    }
  }
  console.log(`  ${file}: ${coursePlanned}/${rows.length} live rows ${APPLY ? 'updated' : 'would update'}`);
  planned += coursePlanned;
}

if (APPLY) db.exec('commit'); else db.exec('rollback');

console.log({
  seedQuestions: total,
  [APPLY ? 'rowsUpdated' : 'rowsToUpdate']: planned,
  refused: refused.length,
  applied: APPLY,
});
if (refused.length) {
  console.log('refused:');
  for (const r of refused.slice(0, 15)) console.log(`  ${r}`);
  if (refused.length > 15) console.log(`  ... and ${refused.length - 15} more`);
}
if (!APPLY) console.log('dry run - pass --apply to write the live database');
