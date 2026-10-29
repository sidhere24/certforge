import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const sampleExams = db.prepare('SELECT id, short_code, name, vendor FROM exams LIMIT 15').all();
console.log('Sample exams in DB:');
console.log(sampleExams);
