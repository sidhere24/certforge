import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
// The widget preferences were flipped by testing; put them back on.
db.prepare("UPDATE user_prefs SET dashboard_widgets = NULL WHERE user_id = 1").run();
console.log('widget preferences reset:', JSON.stringify(db.prepare('SELECT dashboard_widgets FROM user_prefs WHERE user_id = 1').get()));
db.close();
