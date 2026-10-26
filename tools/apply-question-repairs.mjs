// Apply only the repairs that tools/resolve-question-keys.mjs could prove from
// the question's own reasons and explanation.
//
// The tool writes the repaired bank to seed/courses, then updates the same
// question in the live database by course slug + module title + lesson title +
// exact old prompt. It never touches a question it cannot identify exactly.
//
// Usage:
//   node tools/apply-question-repairs.mjs            # dry run
//   node tools/apply-question-repairs.mjs --apply    # write seed and DB
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const PLAN = path.join(ROOT, 'docs', 'audit', 'resolved-repairs.json');
const APPLIED = path.join(ROOT, 'docs', 'audit', 'repairs-applied.json');
const DB_PATH = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const APPLY = process.argv.includes('--apply');

if (!fs.existsSync(PLAN)) {
  console.error('No docs/audit/resolved-repairs.json. Run tools/resolve-question-keys.mjs first.');
  process.exit(1);
}
const repairs = JSON.parse(fs.readFileSync(PLAN, 'utf8'));
const banks = new Map();
const bankOf = (file) => {
  if (!banks.has(file)) banks.set(file, JSON.parse(fs.readFileSync(path.join(COURSES, file), 'utf8')));
  return banks.get(file);
};

function findQuestion(bank, r) {
  const mod = (bank.modules || []).find((m) => m.title === r.moduleTitle);
  if (!mod) return null;
  const lesson = (mod.lessons || []).find((l) => l.title === r.lessonTitle);
  if (!lesson) return null;
  const matches = (lesson.questions || []).filter((q) => q.prompt === r.prompt);
  if (matches.length !== 1) return null;
  return matches[0];
}

const prepared = [];
const skipped = [];
for (const r of repairs) {
  const bank = bankOf(r.file);
  const q = findQuestion(bank, r);
  if (!q) { skipped.push({ ...r, why: 'question not found once by prompt' }); continue; }
  if (JSON.stringify(q.options) !== JSON.stringify(r.options)) { skipped.push({ ...r, why: 'options changed since planning' }); continue; }
  const currentKey = Array.isArray(q.correctIndices) && q.correctIndices.length
    ? [...q.correctIndices].map(Number).sort((a, b) => a - b)
    : [Number(q.correct)];
  if (currentKey.join(',') !== r.oldKey.join(',')) { skipped.push({ ...r, why: `key changed since planning (${currentKey} vs ${r.oldKey})` }); continue; }
  if (!Array.isArray(r.newKey) || r.newKey.length < 2 || r.newKey.length > 4) { skipped.push({ ...r, why: 'invalid new key' }); continue; }
  if (r.newKey.some((i) => !Number.isInteger(i) || i < 0 || i >= q.options.length)) { skipped.push({ ...r, why: 'new key out of range' }); continue; }
  if (!Array.isArray(r.newReasons) || r.newReasons.length !== q.options.length) { skipped.push({ ...r, why: 'new reason list is not the length of the options' }); continue; }
  prepared.push({ r, q, bank });
}

console.log(`planned repairs: ${repairs.length}`);
console.log(`ready: ${prepared.length}`);
console.log(`skipped: ${skipped.length}`);
if (skipped.length) {
  for (const s of skipped.slice(0, 10)) console.log(`  ${s.file} > ${s.lessonTitle} q${s.index + 1}: ${s.why}`);
}
if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to write the seed banks and the live database.');
  process.exit(0);
}
if (!prepared.length) process.exit(0);

console.log('\nBacking up the database...');
const backup = execFileSync(process.execPath, [path.join(ROOT, 'tools', 'backup.mjs')], { cwd: ROOT, encoding: 'utf8' });
process.stdout.write(backup);

const db = new DatabaseSync(DB_PATH);
const findRow = db.prepare(`
  SELECT q.id
    FROM questions q
    JOIN lessons l ON l.id = q.lesson_id
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
   WHERE c.slug = ? AND m.title = ? AND l.title = ? AND q.prompt = ?
`);
const updateRow = db.prepare('UPDATE questions SET correct_index = ?, correct_indices = ?, option_reasons = ? WHERE id = ?');

const applied = [];
let dbUpdated = 0;
let dbMissing = 0;
db.exec('BEGIN');
try {
  for (const { r, q, bank } of prepared) {
    q.correct = r.newKey[0];
    q.correctIndices = r.newKey;
    q.optionReasons = r.newReasons;
    if (Array.isArray(q.r)) q.r = r.newReasons;

    const rows = findRow.all(bank.slug, r.moduleTitle, r.lessonTitle, r.prompt);
    if (rows.length === 1) {
      updateRow.run(r.newKey[0], JSON.stringify(r.newKey), JSON.stringify(r.newReasons), rows[0].id);
      dbUpdated += 1;
    } else {
      dbMissing += 1;
    }
    applied.push({ ...r, dbRows: rows.length });
  }
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
} finally {
  db.close();
}

// Write each changed bank once.
const changedFiles = new Set(prepared.map((p) => p.r.file));
for (const file of changedFiles) {
  fs.writeFileSync(path.join(COURSES, file), JSON.stringify(bankOf(file), null, 2) + '\n', 'utf8');
}
fs.writeFileSync(APPLIED, JSON.stringify({ appliedAt: new Date().toISOString(), applied, skipped }, null, 2) + '\n', 'utf8');

console.log(`\nseed files changed: ${changedFiles.size}`);
console.log(`questions repaired in seed: ${applied.length}`);
console.log(`database rows updated: ${dbUpdated}`);
console.log(`database rows not found: ${dbMissing}`);
console.log(`record written to ${path.relative(ROOT, APPLIED)}`);
