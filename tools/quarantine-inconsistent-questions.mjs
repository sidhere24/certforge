// Withhold every question the audit still marks as blocking after the
// deterministic repairs have been applied. A withheld question is removed from
// the seed bank and from the live database, and its full record is kept in
// data/question-review/quarantine.json so it can be reviewed and restored
// deliberately. Nothing is guessed and nothing is silently deleted.
//
// Usage:
//   node tools/quarantine-inconsistent-questions.mjs            # dry run
//   node tools/quarantine-inconsistent-questions.mjs --apply    # write seed and DB
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const REPORT = path.join(ROOT, 'docs', 'audit', 'question-audit-after-repair.json');
const OUT_DIR = path.join(ROOT, 'data', 'question-review');
const OUT = path.join(OUT_DIR, 'quarantine.json');
const DB_PATH = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const APPLY = process.argv.includes('--apply');

if (!fs.existsSync(REPORT)) {
  console.error('No docs/audit/question-audit-after-repair.json. Run the audit first.');
  process.exit(1);
}
const report = JSON.parse(fs.readFileSync(REPORT, 'utf8'));
const blocking = report.issues.filter((i) => i.severity === 'blocking');
const keyOf = (i) => `${i.file}\u0000${i.moduleIndex}\u0000${i.lessonIndex}\u0000${i.prompt}`;
const issueByKey = new Map();
for (const issue of blocking) {
  const k = keyOf(issue);
  if (!issueByKey.has(k)) issueByKey.set(k, []);
  issueByKey.get(k).push({ code: issue.code, message: issue.message });
}

const files = [...new Set(blocking.map((i) => i.file))];
const banks = new Map();
const bankOf = (file) => {
  if (!banks.has(file)) banks.set(file, JSON.parse(fs.readFileSync(path.join(COURSES, file), 'utf8')));
  return banks.get(file);
};

const quarantined = [];
const removedByFile = new Map();
for (const file of files) {
  const bank = bankOf(file);
  const keepModules = [];
  for (const [mi, mod] of (bank.modules || []).entries()) {
    const keepLessons = [];
    for (const [li, lesson] of (mod.lessons || []).entries()) {
      const keepQuestions = [];
      for (const q of lesson.questions || []) {
        const k = `${file}\u0000${mi}\u0000${li}\u0000${String(q.prompt || '').slice(0, 180)}`;
        const issues = issueByKey.get(k);
        if (!issues) { keepQuestions.push(q); continue; }
        quarantined.push({
          file,
          slug: bank.slug,
          moduleTitle: mod.title,
          lessonTitle: lesson.title,
          question: q,
          issues,
        });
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

const byFile = Object.entries(Object.fromEntries(removedByFile)).sort((a, b) => b[1] - a[1]);
console.log(`blocking issues: ${blocking.length}`);
console.log(`questions withheld: ${quarantined.length}`);
console.log(`files touched: ${removedByFile.size}`);
for (const [file, n] of byFile.slice(0, 20)) console.log(`  ${String(n).padStart(4)}  ${file}`);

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
fs.mkdirSync(OUT_DIR, { recursive: true });
let existing = [];
if (fs.existsSync(OUT)) {
  try { existing = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch { existing = []; }
  if (!Array.isArray(existing)) existing = [];
}
const merged = [...existing, ...quarantined.map((q) => ({ ...q, quarantinedAt: new Date().toISOString() }))];
fs.writeFileSync(OUT, JSON.stringify(merged, null, 2) + '\n', 'utf8');

console.log(`\nseed files changed: ${files.length}`);
console.log(`questions removed from seed: ${quarantined.length}`);
console.log(`database rows deleted: ${dbDeleted}`);
console.log(`review record: ${path.relative(ROOT, OUT)} (${merged.length} item(s))`);
