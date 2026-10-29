import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const examCount = db.prepare('SELECT count(*) as count FROM exams').get();
console.log('Total exams in exams table:', examCount);
const publishedExams = db.prepare('SELECT count(*) as count FROM exams WHERE status = ?').get('live');
console.log('Live exams:', publishedExams);
const allStatuses = db.prepare('SELECT status, count(*) as count FROM exams GROUP BY status').all();
console.log('Exam statuses:', allStatuses);
