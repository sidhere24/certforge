import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';

const db = new DatabaseSync('data/lms.db');
const cols = (t) => db.prepare(`PRAGMA table_info(${t})`).all().map((c) => `${c.name}:${c.type}`);

for (const t of ['sessions', 'flashcards', 'flashcard_reviews', 'habits', 'habit_logs', 'user_prefs', 'enrollments', 'lesson_progress']) {
  console.log(`${t}: ${cols(t).join(', ')}`);
}
console.log(`\nflashcards: ${db.prepare('SELECT COUNT(*) n FROM flashcards').get().n} | reviews: ${db.prepare('SELECT COUNT(*) n FROM flashcard_reviews').get().n}`);
console.log(`enrollments: ${db.prepare('SELECT COUNT(*) n FROM enrollments').get().n} | lesson_progress: ${db.prepare('SELECT COUNT(*) n FROM lesson_progress').get().n}`);

// A session for the admin, so the browser can see the site as the learner sees it.
const token = crypto.randomBytes(24).toString('hex');
const admin = db.prepare("SELECT id FROM users WHERE role='admin' LIMIT 1").get();
db.prepare('INSERT INTO sessions(id, user_id, created_at, expires_at) VALUES(?,?,?,?)')
  .run(token, admin.id, new Date().toISOString(), new Date(Date.now() + 7 * 86400000).toISOString());
console.log(`\nsession token for ${admin.id}: ${token}`);
db.close();
