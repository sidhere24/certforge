// Give every lesson a source key, and rebuild the exam domains from the real
// courses.
//
// WHY
//   The dashboard, the Insights page and the readiness bars are driven by
//   exam_domains, whose "sections" point at lesson source keys like d1s1.
//   The rebuilt banks had no source keys, so the domain panel was empty for
//   every course that actually matters - the learner saw "0/4, no quiz yet"
//   for domains that do not exist in the course they are studying.
//
// WHAT
//   1. Every lesson gets a source key of the form d<module>s<lesson> -
//      the same shape the legacy suite used, so nothing else has to change.
//   2. exam_domains is rebuilt from the real courses: one domain per module
//      (the modules ARE the vendor's domains), with the lessons that belong
//      to it.
//
// Usage: node tools/build-exam-domains.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const DRY = process.argv.includes('--dry-run');

// 1. the source keys, written into the course files
let keyed = 0;
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const p = path.join(COURSES, f);
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  let changed = false;
  (j.modules || []).forEach((m, mi) => {
    (m.lessons || []).forEach((l, li) => {
      if (!l.source_key) { l.source_key = `d${mi + 1}s${li + 1}`; changed = true; keyed += 1; }
    });
  });
  if (changed && !DRY) fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
}
console.log(`source keys written: ${keyed}`);

// 2. the domains, built from the real courses
const db = new DatabaseSync(process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db'));
const courses = db.prepare(`SELECT c.id, c.slug, c.exam_id, c.title,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS questions
  FROM courses c WHERE c.published = 1 AND c.exam_id IS NOT NULL`).all();

// A course with no questions has nothing to measure - a notice page, for
// example, is a single lesson that says where the preparation moved to. It
// must not become an "exam domain", or the Skills measured panel would show
// "What happened to this course" as a domain of the exam.
const measurable = courses.filter((c) => c.questions > 0);

// the course with the most questions wins the exam's domains
const primary = new Map();
for (const c of measurable) {
  if (!primary.has(c.exam_id) || c.questions > primary.get(c.exam_id).questions) primary.set(c.exam_id, c);
}

const rows = [];
const setKey = db.prepare('UPDATE lessons SET source_key = ? WHERE id = ? AND (source_key IS NULL OR TRIM(source_key) = \'\')');
let filled = 0;
for (const [examId, course] of primary) {
  const modules = db.prepare('SELECT id, title, position FROM modules WHERE course_id = ? ORDER BY position').all(course.id);
  modules.forEach((m, mi) => {
    const lessons = db.prepare('SELECT id, source_key, title, position FROM lessons WHERE module_id = ? ORDER BY position').all(m.id);
    // Step 1 writes the key into the seed file. The live row for a newly added
    // course may not have it yet, and a module whose lessons have no key was
    // skipped entirely, which left 19 domains missing. Derive the same key here
    // (d<module>s<lesson>) and store it, so the row and the domain agree.
    const sections = lessons.map((l, li) => {
      if (l.source_key) return l.source_key;
      const key = `d${mi + 1}s${li + 1}`;
      if (!DRY) { setKey.run(key, l.id); filled += 1; }
      return key;
    }).filter(Boolean);
    if (!sections.length) return;
    rows.push({ exam_id: examId, label: m.title, sections: JSON.stringify(sections), position: mi });
  });
}
if (filled) console.log(`live lesson keys filled: ${filled}`);

if (!DRY) {
  db.exec('DELETE FROM exam_domains');
  const ins = db.prepare('INSERT INTO exam_domains(exam_id, label, weight, sections, position) VALUES(?, ?, ?, ?, ?)');
  for (const r of rows) ins.run(r.exam_id, r.label, null, r.sections, r.position);
}
console.log(`exam domains: ${rows.length} across ${primary.size} exam(s)`);
const sample = rows.slice(0, 6);
for (const r of sample) console.log(`  ${r.exam_id.padEnd(12)} ${r.label.slice(0, 54).padEnd(56)} ${r.sections}`);
db.close();
