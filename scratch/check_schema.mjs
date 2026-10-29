import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
console.log('lesson_tasks columns:', db.prepare("PRAGMA table_info(lesson_tasks)").all());
console.log('questions columns:', db.prepare("PRAGMA table_info(questions)").all().map(c => c.name));
