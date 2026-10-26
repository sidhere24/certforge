// Remove a live question that the seed no longer contains and that cannot be
// repaired from any source: it still points at a scenario booklet the quiz does
// not show and its key answers one option of a two-option prompt.
//
// The full row is written to data/question-review/quarantine.json before it is
// deleted, so the question can be reviewed and restored deliberately.
//
// Usage:
//   node tools/remove-orphan-questions.mjs --booklet        # dry run
//   node tools/remove-orphan-questions.mjs --booklet --apply
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const DB_PATH = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const OUT = path.join(ROOT, 'data', 'question-review', 'quarantine.json');
const APPLY = process.argv.includes('--apply');
const BOOKLET = process.argv.includes('--booklet');

if (!BOOKLET) {
  console.error('Nothing selected. Pass --booklet to remove live rows that refer to a scenario booklet.');
  process.exit(1);
}

const db = new DatabaseSync(DB_PATH);
const rows = db.prepare(`
  SELECT c.slug, m.title AS module_title, l.title AS lesson_title, q.*
    FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id JOIN courses c ON c.id=m.course_id
   WHERE q.prompt LIKE '%scenario booklet%'
`).all();
console.log(`live rows that refer to a scenario booklet: ${rows.length}`);
for (const r of rows) console.log(`  #${r.id} ${r.slug} > ${r.lesson_title}: ${String(r.prompt).slice(0, 110)}`);
if (!rows.length) { db.close(); process.exit(0); }
if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to record and delete these rows.');
  db.close();
  process.exit(0);
}

console.log('\nBacking up the database...');
const backup = execFileSync(process.execPath, [path.join(ROOT, 'tools', 'backup.mjs')], { cwd: ROOT, encoding: 'utf8' });
process.stdout.write(backup);

let existing = [];
if (fs.existsSync(OUT)) {
  try { existing = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch { existing = []; }
  if (!Array.isArray(existing)) existing = [];
}
const records = rows.map((r) => ({
  file: null,
  slug: r.slug,
  moduleTitle: r.module_title,
  lessonTitle: r.lesson_title,
  question: {
    prompt: r.prompt,
    options: JSON.parse(r.options || '[]'),
    correct: r.correct_index,
    correctIndices: r.correct_indices && r.correct_indices !== '[]' ? JSON.parse(r.correct_indices) : undefined,
    explanation: r.explanation,
    optionReasons: JSON.parse(r.option_reasons || '[]'),
  },
  issues: [
    { code: 'orphan_db_row', message: 'not present in the seed banks' },
    { code: 'scenario_booklet_reference', message: 'prompt refers to a scenario booklet the quiz does not show' },
    { code: 'pick_mismatch', message: 'prompt asks for two answers, key holds one' },
  ],
  source: 'database-orphan',
  quarantinedAt: new Date().toISOString(),
}));

const remove = db.prepare('DELETE FROM questions WHERE id = ?');
db.exec('BEGIN');
try {
  for (const r of rows) remove.run(r.id);
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
} finally {
  db.close();
}
fs.writeFileSync(OUT, JSON.stringify([...existing, ...records], null, 2) + '\n', 'utf8');
console.log(`rows deleted: ${rows.length}`);
console.log(`review record: ${path.relative(ROOT, OUT)} (${existing.length + records.length} item(s))`);
