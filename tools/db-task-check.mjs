import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');

console.log('--- task text sanity ---');
const total = db.prepare('SELECT COUNT(*) n FROM lesson_tasks').get().n;
const broken = db.prepare(`SELECT COUNT(*) n FROM lesson_tasks WHERE text LIKE '%[object Object]%'`).get().n;
console.log(`lesson_tasks rows: ${total} | rows whose text is "[object Object]": ${broken}`);

console.log('\n--- sample of broken tasks, with their lesson ---');
for (const r of db.prepare(`SELECT lt.text, l.title, c.slug FROM lesson_tasks lt
  JOIN lessons l ON l.id = lt.lesson_id JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
  WHERE lt.text LIKE '%[object Object]%' LIMIT 8`).all()) {
  console.log(`  ${r.slug.padEnd(40)} ${r.title.slice(0, 40).padEnd(42)} ${r.text.slice(0, 60)}`);
}

console.log('\n--- what a good task looks like ---');
for (const r of db.prepare(`SELECT lt.text, l.title FROM lesson_tasks lt JOIN lessons l ON l.id = lt.lesson_id
  WHERE lt.text NOT LIKE '%[object Object]%' AND LENGTH(lt.text) > 20 LIMIT 5`).all()) {
  console.log(`  ${r.title.slice(0, 36).padEnd(38)} ${r.text.slice(0, 90)}`);
}

console.log('\n--- how many courses are affected ---');
for (const r of db.prepare(`SELECT c.slug, COUNT(*) n FROM lesson_tasks lt
  JOIN lessons l ON l.id = lt.lesson_id JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
  WHERE lt.text LIKE '%[object Object]%' GROUP BY c.slug ORDER BY n DESC LIMIT 15`).all()) {
  console.log(`  ${r.slug.padEnd(44)} ${r.n} broken task(s)`);
}
db.close();
