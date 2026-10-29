import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const courses = db.prepare("SELECT id, slug, title FROM courses WHERE slug LIKE '%gh-%'").all();
console.log('GH courses in DB:', courses);
