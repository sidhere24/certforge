import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
for (const cid of [406, 407]) {
  const qCount = db.prepare(`
    SELECT count(*) as count FROM questions q
    JOIN lessons l ON q.lesson_id = l.id
    JOIN modules m ON l.module_id = m.id
    WHERE m.course_id = ?
  `).get(cid);
  console.log(`Course ${cid} question count:`, qCount);
}
