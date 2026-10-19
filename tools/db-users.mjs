import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
console.log('--- users ---');
for (const r of db.prepare('SELECT id, email, name, role FROM users LIMIT 10').all()) console.log(' ', JSON.stringify(r));
console.log('\n--- tables ---');
console.log(db.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all().map(r => r.name).join(', '));
db.close();
