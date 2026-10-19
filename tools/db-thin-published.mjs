import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
console.log('--- published courses with fewer than 100 questions ---');
for (const r of db.prepare(`SELECT c.id, c.slug, c.exam_id, c.title, e.name AS exam_name, e.status,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS n
  FROM courses c LEFT JOIN exams e ON e.id=c.exam_id WHERE c.published=1 ORDER BY n ASC`).all()) {
  if (r.n >= 100) continue;
  console.log(`  ${String(r.n).padStart(3)}Q  ${r.slug.padEnd(46)} exam=${String(r.exam_id).padEnd(14)} ${r.status} | ${String(r.exam_name || '').slice(0, 44)}`);
}
db.close();
