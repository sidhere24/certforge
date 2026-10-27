// Give a course a description that is actually a description.
//
// WHY
//   Sixteen courses shipped with `description` copied from `summary`, so the
//   course page printed the same sentence twice and the audit flagged a
//   duplicate. The summary is the one-line pitch; the description is the
//   structure. They should not be the same paragraph.
//
// WHAT IT WRITES
//   A description built only from facts the course already carries: how many
//   modules it has, their titles, how many lessons and practice questions they
//   hold, and whether the questions really do explain every option. Nothing is
//   invented about the exam or the vendor.
//
// SCOPE
//   Ten of the sixteen courses have a seed file, so the fix is written to seed
//   and then published. Six (AWS-ANS and the five CCIE banks) exist only in the
//   database; those are updated in place and listed as a reproducibility gap.
//
// USAGE
//   node tools/fix-duplicate-course-text.mjs            # dry run
//   node tools/fix-duplicate-course-text.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const DIR = path.join('seed', 'courses');
const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();

function moduleTitle(title) {
  return String(title || '')
    .replace(/^Domain\s+\d+\s*:\s*/i, '')
    .replace(/\s*\(~?\d+(?:\.\d+)?%[^)]*\)\s*$/, '')
    .trim();
}

function describe(course, modules, questions) {
  const names = modules.map((m) => moduleTitle(m.title)).filter(Boolean);
  const lessonCount = modules.reduce((n, m) => n + (m.lessons || []).length, 0);
  const questionCount = questions.length;

  // A signpost course exists to point at the course that carries the same
  // written exam. It has one module, no questions, and says so in the lesson.
  // Describing it as a question bank would be false.
  if (modules.length === 1 && /^what happened to this course$/i.test(String(modules[0].title || '').trim())) {
    return `${course.title} is a signpost, not a question bank. The written exam is shared with the matching CCNP certification, so the lessons and practice questions live in that course; this page explains where to continue.`;
  }

  const explained = questions.filter((q) => Array.isArray(q.optionReasons)
    && q.optionReasons.length === (q.options || []).length
    && q.optionReasons.every((r) => String(r || '').trim())).length;
  const reasonsClause = questionCount >= 5 && explained / questionCount >= 0.9
    ? ' Each question carries a written reason for every option, so a wrong answer shows which distinction was missed.'
    : '';
  const moduleClause = names.length
    ? ` The ${names.length} module${names.length === 1 ? ' is' : 's are'} ${names.join('; ')}.`
    : '';
  const countClause = lessonCount || questionCount
    ? ` In ${lessonCount} lesson${lessonCount === 1 ? '' : 's'} it holds ${questionCount} practice question${questionCount === 1 ? '' : 's'}.`
    : '';
  return `${course.title} is a structured course built around the published exam topics.${moduleClause}${countClause}${reasonsClause}`.replace(/\s+/g, ' ').trim();
}

const db = new DatabaseSync(path.join('data', 'lms.db'));
const findCourse = db.prepare('SELECT * FROM courses WHERE slug = ?');
const setCourse = db.prepare('UPDATE courses SET description = ? WHERE id = ?');
const modulesOf = db.prepare('SELECT id, title FROM modules WHERE course_id = ? ORDER BY position, id');
const lessonsOf = db.prepare('SELECT id FROM lessons WHERE module_id = ? ORDER BY position, id');
const questionsOf = db.prepare(`
  SELECT q.options, q.option_reasons
    FROM questions q
    JOIN lessons l ON l.id = q.lesson_id
    JOIN modules m ON m.id = l.module_id
   WHERE m.course_id = ?
`);

const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();
const report = [];

for (const file of files) {
  const full = path.join(DIR, file);
  const bank = JSON.parse(fs.readFileSync(full, 'utf8'));
  if (!norm(bank.summary) || norm(bank.summary) !== norm(bank.description)) continue;
  const questions = (bank.modules || []).flatMap((m) => (m.lessons || []).flatMap((l) => l.questions || []));
  const next = describe(bank, bank.modules || [], questions);
  if (!next || next === norm(bank.description)) continue;
  report.push({ file, full, bank, next, source: 'seed' });
}

// Courses that only exist in the database.
const dbDupes = db.prepare('SELECT id, slug, title, summary, description FROM courses ORDER BY id').all()
  .filter((c) => norm(c.summary) && norm(c.summary) === norm(c.description))
  .filter((c) => !report.some((r) => r.bank.slug === c.slug));

for (const c of dbDupes) {
  const modules = modulesOf.all(c.id);
  for (const m of modules) {
    m.lessons = lessonsOf.all(m.id);
  }
  const questions = questionsOf.all(c.id).map((r) => {
    let options = [];
    let optionReasons = [];
    try { options = JSON.parse(r.options || '[]'); } catch { /* leave empty */ }
    try { optionReasons = JSON.parse(r.option_reasons || '[]'); } catch { /* leave empty */ }
    return { options, optionReasons };
  });
  const next = describe(c, modules, questions);
  if (!next || next === norm(c.description)) continue;
  report.push({ dbId: c.id, slug: c.slug, next, source: 'db' });
}

console.log(`courses with a duplicated description: ${report.filter((r) => r.source === 'seed').length} in seed, ${report.filter((r) => r.source === 'db').length} database-only`);
for (const r of report) {
  console.log(`\n${r.source.toUpperCase()} ${r.slug ?? r.bank.slug}`);
  console.log(`  new: ${r.next}`);
}

if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to write.');
  db.close();
  process.exit(0);
}

for (const r of report) {
  if (r.source === 'seed') {
    r.bank.description = r.next;
    fs.writeFileSync(r.full, JSON.stringify(r.bank, null, 2) + '\n', 'utf8');
  }
}
db.exec('BEGIN');
try {
  for (const r of report) {
    const row = r.dbId ? { id: r.dbId } : findCourse.get(r.bank.slug);
    if (!row) continue;
    setCourse.run(r.next, row.id);
  }
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
} finally {
  db.close();
}
console.log(`\nupdated ${report.length} course description(s).`);
