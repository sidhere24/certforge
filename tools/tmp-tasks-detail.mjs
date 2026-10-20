import { all } from '../src/db.js';
const rows = all(`SELECT c.slug, l.title AS lesson, t.position, t.text FROM lesson_tasks t
  JOIN lessons l ON l.id=t.lesson_id JOIN modules m ON m.id=l.module_id JOIN courses c ON c.id=m.course_id
  WHERE c.slug LIKE '%solutions-architect-professional%' AND l.title = 'Design reliable and resilient architectures'
  ORDER BY t.position`);
for (const r of rows) console.log(`${r.position}. ${r.text.slice(0, 120)}`);
console.log('--- file version ---');
import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync('seed/courses/aws-solutions-architect-professional.json', 'utf8'));
for (const m of j.modules) for (const l of m.lessons) {
  if (l.title === 'Design reliable and resilient architectures') {
    (l.tasks || []).forEach((t, i) => console.log(`${i + 1}. ${String(t).slice(0, 120)}`));
  }
}
