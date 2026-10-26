// Withhold a named list of questions from the seed banks and the live database.
//
// The list is produced by another tool (for example
// docs/audit/reason-contradiction-left.json) and carries the file, module,
// lesson and prompt for each item. The full question object is copied into
// data/question-review/quarantine.json before it is removed, so nothing is lost
// and an item can be restored deliberately after review.
//
// Usage:
//   node tools/quarantine-listed-questions.mjs --from=docs/audit/reason-contradiction-left.json
//   node tools/quarantine-listed-questions.mjs --from=... --apply
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const OUT = path.join(ROOT, 'data', 'question-review', 'quarantine.json');
const DB_PATH = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const APPLY = process.argv.includes('--apply');
const FROM = (process.argv.find((a) => a.startsWith('--from=')) || '').slice('--from='.length);

if (!FROM) {
  console.error('Usage: node tools/quarantine-listed-questions.mjs --from=<list.json> [--apply]');
  process.exit(1);
}
const listPath = path.isAbsolute(FROM) ? FROM : path.join(ROOT, FROM);
if (!fs.existsSync(listPath)) {
  console.error(`No list at ${listPath}`);
  process.exit(1);
}
const list = JSON.parse(fs.readFileSync(listPath, 'utf8'));
if (!Array.isArray(list)) {
  console.error('The list must be a JSON array.');
  process.exit(1);
}

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').replace(/\s+/g, ' ').trim();
const wanted = new Map();
for (const row of list) {
  const k = `${row.file}\u0000${norm(row.prompt)}`;
  if (!wanted.has(k)) wanted.set(k, row);
}

const files = [...new Set(list.map((r) => r.file))];
const banks = new Map();
const bankOf = (file) => {
  if (!banks.has(file)) banks.set(file, JSON.parse(fs.readFileSync(path.join(COURSES, file), 'utf8')));
  return banks.get(file);
};

const quarantined = [];
const removedByFile = new Map();
const notFound = [];

for (const file of files) {
  const bank = bankOf(file);
  const keepModules = [];
  for (const mod of bank.modules || []) {
    const keepLessons = [];
    for (const lesson of mod.lessons || []) {
      const keepQuestions = [];
      for (const q of lesson.questions || []) {
        const k = `${file}\u0000${norm(q.prompt)}`;
        if (!wanted.has(k)) { keepQuestions.push(q); continue; }
        const row = wanted.get(k);
        quarantined.push({
          file,
          slug: bank.slug,
          moduleTitle: mod.title,
          lessonTitle: lesson.title,
          question: q,
          issues: [{ code: 'reason_key_contradiction', message: row.reason || 'reason and key disagree' }],
        });
        wanted.delete(k);
      }
      if (keepQuestions.length !== (lesson.questions || []).length) {
        removedByFile.set(file, (removedByFile.get(file) || 0) + (lesson.questions || []).length - keepQuestions.length);
        keepLessons.push({ ...lesson, questions: keepQuestions });
      } else {
        keepLessons.push(lesson);
      }
    }
    keepModules.push({ ...mod, lessons: keepLessons });
  }
  bank.modules = keepModules;
}

for (const row of wanted.values()) notFound.push({ file: row.file, prompt: row.prompt });

const byFile = [...removedByFile.entries()].sort((a, b) => b[1] - a[1]);
console.log(`listed: ${list.length}`);
console.log(`questions withheld: ${quarantined.length}`);
console.log(`files touched: ${removedByFile.size}`);
console.log(`not matched: ${notFound.length}`);
for (const [file, n] of byFile) console.log(`  ${String(n).padStart(4)}  ${file}`);

if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to remove these questions from the seed banks and the live database.');
  process.exit(0);
}
if (!quarantined.length) process.exit(0);

console.log('\nBacking up the database...');
const backup = execFileSync(process.execPath, [path.join(ROOT, 'tools', 'backup.mjs')], { cwd: ROOT, encoding: 'utf8' });
process.stdout.write(backup);

const db = new DatabaseSync(DB_PATH);
const findRows = db.prepare(`
  SELECT q.id
    FROM questions q
    JOIN lessons l ON l.id = q.lesson_id
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
   WHERE c.slug = ? AND m.title = ? AND l.title = ? AND q.prompt = ?
`);
const deleteRow = db.prepare('DELETE FROM questions WHERE id = ?');
let dbDeleted = 0;
db.exec('BEGIN');
try {
  for (const item of quarantined) {
    const rows = findRows.all(item.slug, item.moduleTitle, item.lessonTitle, item.question.prompt);
    for (const row of rows) { deleteRow.run(row.id); dbDeleted += 1; }
  }
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
} finally {
  db.close();
}

for (const file of files) {
  fs.writeFileSync(path.join(COURSES, file), JSON.stringify(bankOf(file), null, 2) + '\n', 'utf8');
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
let existing = [];
if (fs.existsSync(OUT)) {
  try { existing = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch { existing = []; }
  if (!Array.isArray(existing)) existing = [];
}
const seen = new Set(existing.map((x) => `${x.file}\u0000${norm(x.question && x.question.prompt)}`));
const fresh = quarantined
  .filter((q) => !seen.has(`${q.file}\u0000${norm(q.question.prompt)}`))
  .map((q) => ({ ...q, quarantinedAt: new Date().toISOString() }));
fs.writeFileSync(OUT, JSON.stringify([...existing, ...fresh], null, 2) + '\n', 'utf8');

console.log(`\nseed files changed: ${files.length}`);
console.log(`questions removed from seed: ${quarantined.length}`);
console.log(`database rows deleted: ${dbDeleted}`);
console.log(`review record: ${path.relative(ROOT, OUT)} (${existing.length + fresh.length} item(s))`);
