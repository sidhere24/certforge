// Sync rebalanced answer keys from a seed file back into the live DB.
// Usage: node tools/sync-keys.mjs <seed/courses/<file>.json> <course-slug>
// Prompts are the join key; a question's option text set must match exactly.
// Only accept the row when the option SET is identical and only the order
// (and therefore correct_index) changed.
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const file = process.argv[2];
const slug = process.argv[3];
if (!file || !slug) { console.error('usage: node tools/sync-keys.mjs <seed file> <course slug>'); process.exit(1); }
const j = JSON.parse(fs.readFileSync(file, 'utf8'));
const db = new DatabaseSync('data/lms.db');
const byPrompt = new Map();
for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions || []) byPrompt.set(q.prompt, q);
let synced = 0, skipped = 0;
db.exec('PRAGMA foreign_keys = ON');
const rows = db.prepare(
  `SELECT q.id, q.prompt, q.options, q.correct_index
     FROM questions q JOIN lessons l ON l.id = q.lesson_id
     JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
    WHERE c.slug = ?`,
).all(slug);
for (const r of rows) {
  const nq = byPrompt.get(r.prompt);
  if (!nq) continue;
  const oldOpts = JSON.parse(r.options);
  if (JSON.stringify(oldOpts) === JSON.stringify(nq.options) && r.correct_index === nq.correct) continue;
  const sameSet = [...oldOpts].sort().join('|') === [...nq.options].sort().join('|');
  if (!sameSet) { skipped++; continue; }
  const correctText = oldOpts[r.correct_index];
  const newIdx = nq.options.indexOf(correctText);
  if (newIdx < 0) { skipped++; continue; }
  db.prepare('UPDATE questions SET options = ?, correct_index = ?, option_reasons = ? WHERE id = ?')
    .run(JSON.stringify(nq.options), newIdx, JSON.stringify(nq.optionReasons || []), r.id);
  synced++;
}
console.log(`synced=${synced} skipped(different text set)=${skipped}`);
