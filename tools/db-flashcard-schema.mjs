import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
console.log(db.prepare("SELECT sql FROM sqlite_master WHERE name = 'flashcards'").get().sql);
console.log('--- triggers ---');
for (const r of db.prepare("SELECT name, sql FROM sqlite_master WHERE type = 'trigger'").all()) console.log(r.sql);
console.log('--- sample insert test ---');
try {
  db.prepare('INSERT INTO flashcards(exam_id, category, front, back) VALUES(?, ?, ?, ?)')
    .run('TEST', 'cat', 'What is a test term?', 'a definition');
  console.log('insert ok');
  db.prepare("DELETE FROM flashcards WHERE exam_id = 'TEST'").run();
} catch (e) {
  console.log('insert failed:', e.message);
}
db.close();
