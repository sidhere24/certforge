import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
// The house default the account had before the testing.
db.prepare("UPDATE user_prefs SET design = 'studio', theme = 'studio-light', accent = 'default' WHERE user_id = 1").run();
console.log('restored:', JSON.stringify(db.prepare('SELECT design, theme, accent FROM user_prefs WHERE user_id = 1').get()));
db.close();
