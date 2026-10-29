import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const msExams = db.prepare("SELECT id, short_code, name, vendor FROM exams WHERE vendor = 'Microsoft'").all();
console.log('Microsoft exams in DB:', msExams.length);
msExams.forEach(e => console.log(`  - [ID: ${e.id}] (${e.short_code}) ${e.name}`));
