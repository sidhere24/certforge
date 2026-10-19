import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const c = db.prepare("SELECT id, slug FROM courses WHERE exam_id='SC-300'").get();
console.log('course:', JSON.stringify(c));
for (const r of db.prepare(`SELECT l.id, l.title, ROUND(LENGTH(l.content)) len, m.position mp, l.position lp
  FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=? ORDER BY m.position, l.position`).all(c.id)) {
  console.log(`  lesson ${r.id}  ${r.len}c  ${r.title.slice(0, 60)}`);
}
db.close();
