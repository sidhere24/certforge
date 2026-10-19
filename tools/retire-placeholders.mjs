// Retire the placeholder courses and fix the misfiled bank.
//
// Two problems, both visible to a learner:
//
// 1. Eighteen published courses are placeholders: three lessons, twelve
//    questions, a page that looks like a certification track and is not one.
//    A learner who opens one learns nothing and concludes the site is
//    empty. They are unpublished here, and their real banks replace them as
//    the queue is built.
//
// 2. seed/courses/aws-ai-practitioner.json actually held the Microsoft Azure
//    AI Fundamentals bank (AIF-C01) - the file name was wrong and the site
//    showed it under a cloud-vendor name. The file is renamed to what it
//    contains, so nobody ships it again under the wrong name.
//
// The CCIE written exams share their bank with the matching CCNP track, so
// the exam row says so instead of pretending there is a separate course.
//
// Usage: node tools\retire-placeholders.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const DRY = process.argv.includes('--dry-run');

// 1. the misfiled bank
const misfiled = path.join(COURSES, 'aws-ai-practitioner.json');
const rightName = path.join(COURSES, 'aif-c01.json');
if (fs.existsSync(misfiled) && !fs.existsSync(rightName)) {
  const j = JSON.parse(fs.readFileSync(misfiled, 'utf8'));
  if (String(j.exam || '').toUpperCase() === 'AIF-C01') {
    if (!DRY) fs.renameSync(misfiled, rightName);
    console.log(`renamed aws-ai-practitioner.json -> aif-c01.json (it holds ${j.exam}, the Azure AI Fundamentals bank)`);
  } else {
    console.log('aws-ai-practitioner.json does not hold AIF-C01 - left alone');
  }
}

// 2. the placeholders
const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
const thin = db.prepare(`SELECT c.id, c.slug, c.exam_id, c.title,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS n
  FROM courses c WHERE c.published = 1`).all().filter((c) => c.n < 100);

// The ones that are real content, only small: keep them.
const KEEP = new Set(['sc-900-security-compliance-identity-fundamentals']);
let hidden = 0;
for (const c of thin) {
  if (KEEP.has(c.slug)) {
    console.log(`kept ${c.slug} (${c.n} questions - real content, only small)`);
    continue;
  }
  if (!DRY) db.prepare('UPDATE courses SET published = 0 WHERE id = ?').run(c.id);
  hidden += 1;
  console.log(`unpublished ${c.slug} (${c.n} questions - a placeholder, not a course)`);
}

// 3. the CCIE written exams share their bank with the matching CCNP track.
const SHARED = {
  'CCIE-ENT': 'CCNP-ENT', 'CCIE-SEC': 'CCNP-SEC', 'CCIE-DC': 'CCNP-DC',
  'CCIE-CYB': 'CCNP-CYB', 'CCIE-COL': 'CCNP-COL', 'CCIE-SP': 'CCNP-SP',
  'CCIE-AUTO': 'CCNP-AUTO',
};
for (const [ccie, ccnp] of Object.entries(SHARED)) {
  const row = db.prepare('SELECT id, name, description FROM exams WHERE id = ?').get(ccie);
  if (!row) continue;
  const note = `The written exam for this track is taken with the ${ccnp} material, which this library covers.`;
  if (!String(row.description || '').includes(ccnp)) {
    if (!DRY) db.prepare('UPDATE exams SET description = ? WHERE id = ?').run(`${row.description || ''} ${note}`.trim(), ccie);
    console.log(`exam ${ccie}: noted that it shares the ${ccnp} bank`);
  }
}
db.close();
console.log(`\n${hidden} placeholder course(s) unpublished`);
