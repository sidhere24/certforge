// One-off maintenance: remove the machine-generated AWS/GCP/Cisco "template"
// courses. Their questions are guessable filler - ~100% place the answer in
// option 2 and use a generic "[EXAM] Concepts/Scenario" stem - so they teach
// nothing and would let a student score 100% blind. See the audit of
// 2026-10-17 in CHANGELOG_UI_UX.md.
//
// A course is treated as template when >=80% of its questions use the template
// stem. That is detected from the data, so it cannot miss a file whose name
// does not match its slug (e.g. ccna.json -> ccna-200-301).
//
// The matching definition files are moved to seed/courses/_removed-template/
// (not deleted) and the exam catalogue is trimmed, so a later `--force` rebuild
// cannot resurrect them. Progress on the kept courses is untouched.
//
// Usage: node tools/remove-template-courses.mjs [--write]
//        Dry-run unless --write is passed.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { all, get, getDb, run, tx } from '../src/db.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const COURSES_DIR = path.join(ROOT, 'seed', 'courses');
const REMOVED_DIR = path.join(COURSES_DIR, '_removed-template');
const CATALOG_PATH = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const TEMPLATE_RATIO = 0.8;
const WRITE = process.argv.includes('--write');

const db = getDb();

// slug -> filename, so we can move the right file even when names differ.
const fileBySlug = new Map();
for (const f of fs.readdirSync(COURSES_DIR).filter((f) => f.endsWith('.json'))) {
  const def = JSON.parse(fs.readFileSync(path.join(COURSES_DIR, f), 'utf8'));
  if (def.slug) fileBySlug.set(def.slug, f);
}

const rows = all(`
  SELECT c.id AS cid, c.slug, c.exam_id, c.title,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id) AS n,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id
       AND (q.prompt LIKE '%Concepts:%' OR q.prompt LIKE '%Scenario:%')) AS tmpl
  FROM courses c`);

const template = rows.filter((r) => r.n > 0 && r.tmpl / r.n >= TEMPLATE_RATIO);
const kept = rows.filter((r) => !template.includes(r));
const keepExamIds = new Set(kept.map((r) => r.exam_id).filter(Boolean));

// A dropped course is one that is template. Never drop a course that shares its
// exam with a kept course (none do here, but be safe).
const dropExamIds = new Set(template.map((r) => r.exam_id).filter((id) => id && !keepExamIds.has(id)));
const exams = all('SELECT id, name FROM exams ORDER BY id');
const dropExams = exams.filter((e) => dropExamIds.has(e.id));

const ids = template.map((r) => r.cid);
const inList = (a) => a.map(() => '?').join(',');
const q = (sql, ...a) => get(sql, ...a).n;
const questionsToGo = ids.length ? q(
  `SELECT COUNT(*) AS n FROM questions q JOIN lessons l ON l.id = q.lesson_id
     JOIN modules m ON m.id = l.module_id WHERE m.course_id IN (${inList(ids)})`, ...ids) : 0;

console.log('\n=== remove-template-courses ===\n');
console.log(`keep: ${kept.length} course(s) / ${keepExamIds.size} exam(s)`);
console.log(`drop: ${template.length} course(s) / ${dropExams.length} exam(s) / ${questionsToGo} question(s)\n`);
console.log('template courses (by content signature):');
for (const r of template) {
  const pct = Math.round(100 * r.tmpl / r.n);
  const file = fileBySlug.get(r.slug) || '(no file)';
  console.log(`  - ${r.slug.padEnd(40)} ${String(r.n).padStart(3)}q ${String(pct).padStart(3)}% tmpl  file=${file}`);
}
console.log('\nkept courses:');
for (const r of kept) console.log(`  - ${r.slug.padEnd(40)} ${String(r.n).padStart(3)}q`);

if (!template.length) { console.log('\nNothing looks like a template course. Nothing to do.'); process.exit(0); }
if (!kept.length) { console.error('\nRefusing: would remove every course.'); process.exit(1); }

if (!WRITE) { console.log('\nDry run only. Re-run with --write to apply.'); process.exit(0); }

// 1. Move the definition files aside.
fs.mkdirSync(REMOVED_DIR, { recursive: true });
const manifest = [`# Removed ${new Date().toISOString()} by tools/remove-template-courses.mjs`,
  '# Machine-generated AWS/GCP/Cisco courses: >=80% template questions, answers ~100% in option 2.',
  '# Kept here (not deleted) for reference. To restore, move a file back up one level.', ''];
for (const r of template) {
  const file = fileBySlug.get(r.slug);
  if (file) { fs.renameSync(path.join(COURSES_DIR, file), path.join(REMOVED_DIR, file)); manifest.push(file); }
}
fs.writeFileSync(path.join(REMOVED_DIR, 'MANIFEST.txt'), manifest.join('\n') + '\n', 'utf8');

// 2. Delete the courses (cascades to modules, lessons, questions, tasks, labs,
//    enrollments, progress) and their exams (cascades to domains, case studies).
tx(() => {
  run(`DELETE FROM courses WHERE id IN (${inList(ids)})`, ...ids);
  for (const e of dropExams) run('DELETE FROM exams WHERE id = ?', e.id);
  for (const id of dropExamIds) run('DELETE FROM flashcards WHERE exam_id = ?', id);
});

// 3. Trim the exam catalogue (original kept as .bak).
const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
const keptCatalog = catalog.filter((e) => keepExamIds.has(e.id));
if (keptCatalog.length !== catalog.length) {
  const bak = `${CATALOG_PATH}.bak`;
  if (!fs.existsSync(bak)) fs.copyFileSync(CATALOG_PATH, bak);
  fs.writeFileSync(CATALOG_PATH, JSON.stringify(keptCatalog, null, 2) + '\n', 'utf8');
  console.log(`catalogue trimmed: ${catalog.length} -> ${keptCatalog.length} exams (original saved as .bak)`);
}

console.log('\n=== after ===');
for (const t of ['exams', 'courses', 'modules', 'lessons', 'questions', 'flashcards', 'case_studies', 'exam_domains']) {
  console.log(`  ${t.padEnd(14)} ${q(`SELECT COUNT(*) AS n FROM ${t}`)}`);
}
console.log('\nOrphans:',
  'courses->exams', q('SELECT COUNT(*) AS n FROM courses c LEFT JOIN exams e ON e.id=c.exam_id WHERE e.id IS NULL'),
  '| lessons->modules', q('SELECT COUNT(*) AS n FROM lessons l LEFT JOIN modules m ON m.id=l.module_id WHERE m.id IS NULL'),
  '| questions->lessons', q('SELECT COUNT(*) AS n FROM questions q LEFT JOIN lessons l ON l.id=q.lesson_id WHERE l.id IS NULL'),
  '| enrollments->courses', q('SELECT COUNT(*) AS n FROM enrollments e LEFT JOIN courses c ON c.id=e.course_id WHERE c.id IS NULL'));
console.log(`\nRemoved files are in ${path.relative(ROOT, REMOVED_DIR)}\\.`);
