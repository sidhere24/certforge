import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');

const exams = db.prepare('SELECT id, short_code, name, vendor, status FROM exams').all();
const courses = db.prepare('SELECT id, slug, exam_id, title, published FROM courses').all();

const courseExamIds = new Set(courses.map(c => c.exam_id).filter(Boolean));

const examsWithoutCourse = exams.filter(e => !courseExamIds.has(e.id));
console.log(`Total exams: ${exams.length}`);
console.log(`Exams with course: ${courseExamIds.size}`);
console.log(`Exams without course (${examsWithoutCourse.length}):`);
examsWithoutCourse.forEach(e => console.log(`  - [${e.status}] ${e.short_code || e.id}: "${e.name}" (${e.vendor})`));
