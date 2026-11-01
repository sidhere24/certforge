import { DatabaseSync } from 'node:sqlite';
import { courseIsIndexable, MIN_INDEXABLE_QUESTIONS } from '../src/queries.js';

const db = new DatabaseSync('data/lms.db');

const rows = db.prepare(`
  SELECT c.id, c.slug, c.title, c.published, COUNT(q.id) as q_count
  FROM courses c
  LEFT JOIN modules m ON m.course_id = c.id
  LEFT JOIN lessons l ON l.module_id = m.id
  LEFT JOIN questions q ON q.lesson_id = l.id
  GROUP BY c.id
  ORDER BY q_count ASC
`).all();

const zeroQ = rows.filter(r => r.q_count === 0);
console.log('Total courses in DB:', rows.length);
console.log('Courses with 0 questions:', zeroQ.length);
if (zeroQ.length > 0) {
  console.log('Zero Q courses:', zeroQ);
}

const published = rows.filter(r => r.published === 1);
console.log('Published courses:', published.length);
console.log('Unpublished courses:', rows.filter(r => r.published === 0).length);

let indexableCount = 0;
for (const r of rows) {
  if (courseIsIndexable(r.id)) {
    indexableCount++;
  }
}
console.log(`Indexable courses (MIN_INDEXABLE_QUESTIONS=${MIN_INDEXABLE_QUESTIONS}): ${indexableCount} / ${rows.length}`);
