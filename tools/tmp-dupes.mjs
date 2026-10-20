import { all } from '../src/db.js';
const rows = all(`SELECT c.exam_id, c.id, c.slug, c.published, e.status,
  (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id
    WHERE m.course_id=c.id) AS n
  FROM courses c LEFT JOIN exams e ON e.id=c.exam_id
  WHERE c.published=1 ORDER BY c.exam_id, c.id`);
const byExam = new Map();
for (const r of rows) {
  if (!r.exam_id) continue;
  if (!byExam.has(r.exam_id)) byExam.set(r.exam_id, []);
  byExam.get(r.exam_id).push(r);
}
let dupes = 0;
for (const [exam, list] of byExam) {
  if (list.length < 2) continue;
  dupes++;
  console.log(`${exam} (${list[0].status}): ${list.length} published courses`);
  for (const c of list) console.log(`    ${String(c.n).padStart(4)}Q  ${c.slug}`);
}
console.log(`\nexams with more than one published course: ${dupes}`);
