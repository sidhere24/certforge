// The two legacy suites and the wrong "behind" verdict.
//
// The multi-track sampler (exam "ALL") and the security suite live only in
// the database - they have no file in seed/courses - so their lesson keys are
// still the old "d1s1" form, and they collide with each other.
//
// The sampler is also what the dashboard was treating as "your course": its
// lessons are 180 minutes each, so the pace panel told the learner they were
// 12.8 hours a day behind, on a course that is a cross-track sampler rather
// than a course anybody is taking an exam from.
//
// This prefixes the legacy keys, and takes the sampler out of the "primary
// course" running.
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');

// 1. the legacy lesson keys
let fixed = 0;
for (const c of db.prepare('SELECT id, exam_id FROM courses').all()) {
  const exam = String(c.exam_id || 'X').toUpperCase();
  const lessons = db.prepare('SELECT id, source_key, module_id FROM lessons WHERE module_id IN (SELECT id FROM modules WHERE course_id = ?)').all(c.id);
  for (const l of lessons) {
    if (!l.source_key) continue;
    if (l.source_key.startsWith(`${exam}-`)) continue;
    const m = db.prepare('SELECT position FROM modules WHERE id = ?').get(l.module_id);
    const modPos = m?.position ?? 1;
    const match = /^d(\d+)s(\d+)$/.exec(l.source_key);
    const next = match ? `${exam}-d${match[1]}s${match[2]}` : `${exam}-${modPos}-${l.id}`;
    db.prepare('UPDATE lessons SET source_key = ? WHERE id = ?').run(next, l.id);
    fixed += 1;
  }
}
console.log(`legacy lesson keys prefixed: ${fixed}`);

// 2. the sampler is not a course to pace
const sampler = db.prepare("SELECT id, slug FROM courses WHERE exam_id = 'ALL'").get();
if (sampler) {
  db.prepare('UPDATE courses SET published = 0 WHERE id = ?').run(sampler.id);
  console.log(`the cross-track sampler (${sampler.slug}) is unpublished: it is a sampler, not a course, and it was the source of a 20x error in the pace panel`);
}

db.close();
