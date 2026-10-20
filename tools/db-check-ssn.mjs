import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const r = db.prepare("SELECT id, title, content, overview FROM lessons WHERE title LIKE '1.2 Create, configure%'").get();
console.log('lesson', r.id, r.title);
const blob = `${r.content}\n${r.overview}`;
console.log('mentions SSN:', /ssn/i.test(blob), '| mentions redacted:', /redact/i.test(blob));
for (const term of ['ssn', 'redact', 'placeholder', 'xxx']) {
  const i = blob.toLowerCase().indexOf(term);
  if (i >= 0) console.log(`  ${term}:`, JSON.stringify(blob.slice(Math.max(0, i - 160), i + 160)));
}
console.log('\n--- tasks in the database ---');
for (const t of db.prepare('SELECT text FROM lesson_tasks WHERE lesson_id = ?').all(r.id)) {
  console.log('  *', t.text.slice(0, 120));
}
console.log('\n--- anywhere in the database with an SSN artifact ---');
for (const row of db.prepare("SELECT l.title, lt.text FROM lesson_tasks lt JOIN lessons l ON l.id = lt.lesson_id WHERE lt.text LIKE '%SSN%' OR lt.text LIKE '%Redacted%'").all()) {
  console.log('  ', row.title.slice(0, 40), '|', row.text.slice(0, 90));
}
db.close();
