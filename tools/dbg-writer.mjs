import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const v = process.argv[2];
db.prepare('UPDATE user_prefs SET design = ? WHERE user_id = 1').run(v);
console.log('wrote design=' + v);
