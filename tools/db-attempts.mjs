import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const r = db.prepare('SELECT id, lesson_id, score, total FROM quiz_attempts ORDER BY id DESC LIMIT 3').all();
for (const x of r) console.log(`attempt ${x.id}: lesson ${x.lesson_id} score ${x.score}/${x.total}`);
db.close();
