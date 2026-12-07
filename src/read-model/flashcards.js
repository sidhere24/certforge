// The Recall deck's read model: the cards, the reviews on them, and the SM-2
// schedule that decides what comes back when.
//
// Self-contained on purpose - the deck is a whole feature (lesson warm-ups, the
// Recall page, the dashboard's due count) and it should not have to live inside
// the 2,000-line general query file to share a database handle.
import { all, get, run } from '../db.js';
import { levelForInterval, ratingForGrade, scheduleReview } from '../srs.js';

// The card that holds a lesson's key term, so the lesson page and the Recall
// deck are talking about the same thing.
export function findFlashcard(examId, category, term) {
  if (!examId) return null;
  return get(
    `SELECT * FROM flashcards WHERE exam_id = ? AND category = ? AND front = ?`,
    examId, category, `What is ${term}?`,
  );
}

export function listFlashcards(examId = null) {
  if (examId) return all('SELECT * FROM flashcards WHERE exam_id = ? ORDER BY category, id', examId);
  return all('SELECT * FROM flashcards ORDER BY exam_id, category, id');
}

export function flashcardReviewMap(userId) {
  const rows = all('SELECT flashcard_id, known FROM flashcard_reviews WHERE user_id = ?', userId ?? -1);
  return new Map(rows.map((r) => [r.flashcard_id, r.known]));
}

export function flashcardReviewDetails(userId) {
  const rows = all('SELECT flashcard_id, level, reps, due_at, known FROM flashcard_reviews WHERE user_id = ?', userId ?? -1);
  return new Map(rows.map((r) => [r.flashcard_id, r]));
}

export function reviewFlashcard(userId, flashcardId, grade) {
  const g = Math.max(0, Math.min(3, Number(grade) || 0));
  const prev = get('SELECT * FROM flashcard_reviews WHERE user_id = ? AND flashcard_id = ?', userId, flashcardId);
  // Rows written before SM-2 carry a ladder level but no interval. The ladder's
  // rungs were the thresholds [10min, 1d, 3d, 7d, 21d, 60d], so an existing
  // review starts from where it had already got to rather than from zero.
  const ladderDays = [10 / 1440, 1, 3, 7, 21, 60];
  const carriedInterval = prev
    ? (Number(prev.interval_days) || ladderDays[Math.min(5, Math.max(0, prev.level || 0))])
    : 0;
  const next = scheduleReview({
    repetitions: prev?.repetitions || 0,
    intervalDays: carriedInterval,
    easeFactor: prev?.ease_factor || 2.5,
  }, ratingForGrade(g));
  // A failed recall is level 0 whatever tomorrow's interval is: the level is
  // what the deck reads to decide "mastered" and "leech", and a card the
  // learner just missed is neither.
  const level = g === 0 ? 0 : levelForInterval(next.intervalDays);
  const reps = (prev?.reps || 0) + 1;
  run(
    `INSERT INTO flashcard_reviews(user_id, flashcard_id, known, level, reps, due_at, reviewed_at, ease_factor, interval_days, repetitions)
     VALUES(?, ?, ?, ?, ?, ?, datetime('now'), ?, ?, ?)
     ON CONFLICT(user_id, flashcard_id) DO UPDATE SET
       known = excluded.known, level = excluded.level, reps = excluded.reps,
       due_at = excluded.due_at, reviewed_at = datetime('now'),
       ease_factor = excluded.ease_factor, interval_days = excluded.interval_days,
       repetitions = excluded.repetitions`,
    userId, flashcardId, level >= 2 ? 1 : 0, level, reps, next.dueAt,
    next.easeFactor, next.intervalDays, next.repetitions,
  );
  return {
    level, reps, dueAt: next.dueAt, known: level >= 2,
    intervalDays: next.intervalDays, easeFactor: next.easeFactor,
  };
}

// How many cards are due in the learner's deck. Scoped to the exam they are
// actually studying: an unscoped count printed the entire card bank as "cards
// due", which is a number nobody can act on.
export function flashcardDueCount(userId, examId = null) {
  if (!userId) return 0;
  const now = new Date().toISOString();
  if (examId) {
    return get(
      `SELECT COUNT(*) AS n FROM flashcards f
        WHERE f.exam_id = ? AND NOT EXISTS (
          SELECT 1 FROM flashcard_reviews r WHERE r.user_id = ? AND r.flashcard_id = f.id AND r.due_at > ?)`,
      examId, userId, now,
    )?.n || 0;
  }
  return get(
    `SELECT COUNT(*) AS n FROM flashcards f
      WHERE NOT EXISTS (
        SELECT 1 FROM flashcard_reviews r WHERE r.user_id = ? AND r.flashcard_id = f.id AND r.due_at > ?)`,
    userId, now,
  )?.n || 0;
}
