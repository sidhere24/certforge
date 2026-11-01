import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';

const db = new DatabaseSync('data/lms.db');
const rows = db.prepare(`
  SELECT c.id, c.slug, c.exam_id, c.title, c.published,
         COUNT(DISTINCT l.id) as lesson_count,
         COUNT(DISTINCT q.id) as question_count
  FROM courses c
  LEFT JOIN modules m ON m.course_id = c.id
  LEFT JOIN lessons l ON l.module_id = m.id
  LEFT JOIN questions q ON q.lesson_id = l.id
  GROUP BY c.id
  HAVING question_count = 0
`).all();

console.log('Courses with 0 questions in DB:');
console.log(JSON.stringify(rows, null, 2));

// Also check seed/courses to see which files correspond to these
const seedFiles = fs.readdirSync('seed/courses').filter(f => f.endsWith('.json'));
console.log('\nChecking seed files for question counts:');
const emptySeedCourses = [];
for (const f of seedFiles) {
  const data = JSON.parse(fs.readFileSync('seed/courses/' + f, 'utf8'));
  let totalQ = 0;
  for (const m of data.modules || []) {
    for (const l of m.lessons || []) {
      totalQ += (l.questions || []).length;
    }
  }
  if (totalQ === 0) {
    emptySeedCourses.push({ file: f, slug: data.slug, exam: data.exam || data.exam_id, title: data.title, modules: (data.modules || []).length });
  }
}
console.log('Empty seed course files:');
console.log(JSON.stringify(emptySeedCourses, null, 2));
