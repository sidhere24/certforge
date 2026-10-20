import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const n = db.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE type = 'index' AND name LIKE 'idx_%'").get().n;
console.log('indexes now:', n);
for (const i of ['idx_flashcards_exam', 'idx_quiz_attempts_user_created', 'idx_lesson_progress_user_completed', 'idx_courses_exam', 'idx_sessions_expires', 'idx_questions_lesson', 'idx_lessons_module']) {
  const e = db.prepare('SELECT name FROM sqlite_master WHERE type = ? AND name = ?').get('index', i);
  console.log(' ', i, e ? 'ok' : 'MISSING');
}
const integrity = db.prepare('PRAGMA integrity_check').get();
console.log('integrity:', JSON.stringify(integrity));
db.close();
