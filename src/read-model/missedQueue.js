// The missed-question spaced-repetition queue.
//
// One row per (user, question) the learner has ever missed. due_at advances a
// minimal SM-2-ish schedule: the first miss is due almost immediately, correct
// reviews stretch it (0.5d -> 1.25d -> 3.1d -> ...), and a wrong answer halves
// the interval and raises lapses. It lives in its own module because it is a
// self-contained read model - the dashboard, the due-review drill, practice and
// the mock all read it, and none of them should have to import 2,000 lines of
// SQL to do it.
import { all, get, run } from '../db.js';

export function enqueueMissedQuizQuestions(userId, ids) {
  if (!Array.isArray(ids) || !ids.length) return;
  for (const id of ids) {
    run(
      `INSERT INTO sr_quiz_queue(user_id, question_id, due_at, interval_days, ease, lapses)
       VALUES(?, ?, datetime('now', '+10 minutes'), 0.5, 2.5, 0)
       ON CONFLICT(user_id, question_id) DO UPDATE SET
         due_at = datetime('now', '+10 minutes'),
         lapses = lapses + 1`,
      userId, id,
    );
  }
}

export function dueQuizQueueIds(userId, limit = 20) {
  return all(
    `SELECT question_id FROM sr_quiz_queue
       WHERE user_id = ? AND due_at <= datetime('now')
       ORDER BY due_at, question_id LIMIT ?`,
    userId, limit,
  ).map((r) => r.question_id);
}

export function dueQuizQueueCount(userId) {
  return get(
    "SELECT COUNT(*) AS n FROM sr_quiz_queue WHERE user_id = ? AND due_at <= datetime('now')",
    userId,
  )?.n || 0;
}

// A correct answer grows the interval and the ease; a miss clamps it back to
// a 10-minute retry and bumps lapses. Keep the maths boring on purpose.
export function rescheduleDueQuestion(userId, questionId, wasCorrect) {
  const row = get(
    'SELECT interval_days, ease, lapses FROM sr_quiz_queue WHERE user_id = ? AND question_id = ?',
    userId, questionId,
  );
  if (!row) return;
  if (wasCorrect) {
    const interval = Math.min(row.interval_days * Math.max(1.3, row.ease), 365);
    const ease = Math.max(1.3, Math.min(3.0, row.ease + 0.05));
    run(
      `UPDATE sr_quiz_queue SET interval_days = ?, ease = ?,
         due_at = datetime('now', '+' || CAST(? AS TEXT) || ' days')
       WHERE user_id = ? AND question_id = ?`,
      interval, ease, interval, userId, questionId,
    );
  } else {
    const interval = Math.max(0.007, row.interval_days * 0.5);
    const ease = Math.max(1.3, row.ease - 0.2);
    run(
      `UPDATE sr_quiz_queue SET interval_days = ?, ease = ?, lapses = lapses + 1,
         due_at = datetime('now', '+10 minutes')
       WHERE user_id = ? AND question_id = ?`,
      interval, ease, userId, questionId,
    );
  }
}
