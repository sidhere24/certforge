import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';

const db = new DatabaseSync('data/lms.db');
console.log('--- SC-300 lessons now live ---');
for (const r of db.prepare(`SELECT l.id, l.title, ROUND(LENGTH(l.content)) AS len, m.title AS module
  FROM lessons l JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
  WHERE c.exam_id = 'SC-300' ORDER BY m.position, l.position`).all()) {
  console.log(`  ${String(r.len).padStart(5)}c  ${r.title.slice(0, 62).padEnd(64)} | ${r.module.slice(0, 40)}`);
}

console.log('\n--- what the seed file holds ---');
const j = JSON.parse(fs.readFileSync('seed/courses/sc-300.json', 'utf8'));
for (const m of j.modules || []) {
  for (const l of m.lessons || []) {
    console.log(`  ${String(String(l.content || '').length).padStart(5)}c  ${l.title.slice(0, 62).padEnd(64)} | ${m.title.slice(0, 40)}`);
  }
}
db.close();
