import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const row = db.prepare("SELECT * FROM courses WHERE slug = 'security-enterprise-admin-suite'").get();
console.log('security-enterprise-admin-suite:', row);
