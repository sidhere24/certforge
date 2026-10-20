import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
db.prepare("UPDATE user_prefs SET design = 'studio' WHERE user_id = 1").run();
console.log('design restored to studio:', JSON.stringify(db.prepare('SELECT design, theme, accent FROM user_prefs WHERE user_id = 1').get()));
db.close();
