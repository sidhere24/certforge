import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const r = db.prepare("DELETE FROM users WHERE email IN ('user@gmaill.com', 'user@mailinator.com', 'user@definitely-fake-domain-9283719823719.org')").run();
console.log('Removed rows:', r.changes);
