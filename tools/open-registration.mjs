import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const row = db.prepare("SELECT value FROM meta WHERE key = 'registration_mode'").get();
console.log('stored registration_mode:', row ? row.value : '(none)');
if (row && row.value !== 'open') {
  db.prepare("UPDATE meta SET value = 'open' WHERE key = 'registration_mode'").run();
  console.log('set to open - a stranger can now register and start learning');
}
db.close();
