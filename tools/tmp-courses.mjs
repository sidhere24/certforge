import { all } from '../src/db.js';
const examId = process.argv[2];
if (!examId) {
  const rows = all(`SELECT c.id, c.slug, c.published, c.exam_id,
      (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id
        JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS n
    FROM courses c ORDER BY c.exam_id, c.id`);
  for (const r of rows) {
    if (r.n < 40 || r.published === 0) console.log(`${r.exam_id || '-'}  ${r.published ? 'pub ' : 'unpub'}  ${String(r.n).padStart(4)}Q  ${r.slug}`);
  }
  console.log(`\n${rows.length} courses in total`);
} else {
  for (const r of all(`SELECT c.id, c.slug, c.published, c.exam_id,
      (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id
        JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS n
    FROM courses c WHERE c.exam_id = ?`, examId)) {
    console.log(`${r.published ? 'published' : 'unpublished'}  ${String(r.n).padStart(4)}Q  ${r.slug}  (${r.title || ''})`);
  }
}
