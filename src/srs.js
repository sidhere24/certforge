// The recall schedule, done properly.
//
// The first scheduler was a fixed ladder: a right answer moved a card one rung
// up, a wrong one dropped it, and the interval came from a table. It works, but
// it forgets the one fact spaced repetition is built on - how easy THIS card
// has been for THIS learner. SM-2 keeps an ease factor per card, so a card that
// keeps being recalled easily drifts further out while a card that keeps being
// forgotten comes back fast, and the two do not share a rung.
//
// The pure functions live here so the maths can be tested without a database.
// The storage side is reviewFlashcard in queries.js.
const MS_PER_DAY = 24 * 60 * 60 * 1000;

// The four grades the UI offers, in the order it offers them. They are the
// SM-2 qualities the learner actually understands: I forgot it, it was hard,
// it was fine, it was easy.
export const RATINGS = ['again', 'hard', 'good', 'easy'];

// Grade 0-3 (the API the routes already speak) -> SM-2 rating.
export function ratingForGrade(grade) {
  const g = Math.max(0, Math.min(3, Number(grade) || 0));
  return RATINGS[g];
}

// The interval thresholds behind the level column. The old ladder used these
// exact buckets, and other pages read `level` to say "mastered" (>= 2) and
// "leech" (no progress after four reviews), so the levels keep meaning what
// they meant while the due date is now SM-2's.
const LEVEL_DAYS = [10 / (24 * 60), 1, 3, 7, 21, 60];

export function levelForInterval(intervalDays) {
  let level = 0;
  for (let i = 0; i < LEVEL_DAYS.length; i += 1) {
    if (intervalDays >= LEVEL_DAYS[i]) level = i;
  }
  return level;
}

export function initialCard(nowMs = Date.now()) {
  return {
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    dueAt: new Date(nowMs).toISOString(),
  };
}

// One review. `current` is what the database holds for the card (or the
// initial state), `rating` is one of RATINGS. The returned state is what gets
// written back: repetitions, interval, ease, and the next due date.
export function scheduleReview(current, rating, nowMs = Date.now()) {
  const quality = { again: 1, hard: 3, good: 4, easy: 5 }[rating] ?? 4;
  const base = current || initialCard(nowMs);

  let repetitions = Number(base.repetitions) || 0;
  let intervalDays = Number(base.intervalDays) || 0;
  let easeFactor = Number(base.easeFactor) || 2.5;

  if (quality < 3) {
    // A lapse is not a small step back: the card was not recalled at all, so
    // it returns tomorrow and the repetitions counter starts over.
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) {
      intervalDays = rating === 'easy' ? 4 : rating === 'hard' ? 1 : 2;
    } else if (repetitions === 1) {
      intervalDays = rating === 'easy' ? 8 : rating === 'hard' ? 4 : 6;
    } else {
      const multiplier = rating === 'easy' ? easeFactor * 1.3 : rating === 'hard' ? 1.2 : easeFactor;
      intervalDays = Math.max(1, Math.round(intervalDays * multiplier));
    }
    repetitions += 1;
  }

  // The SM-2 ease update. A "good" answer leaves it where it is, an easy one
  // raises it, a hard or failed one lowers it - never below 1.3, because below
  // that every answer schedules the same day and the card never leaves.
  easeFactor += 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
  easeFactor = Number(Math.max(1.3, easeFactor).toFixed(2));

  return {
    repetitions,
    intervalDays,
    easeFactor,
    dueAt: new Date(nowMs + intervalDays * MS_PER_DAY).toISOString(),
  };
}

// What each button would do, for the labels on the deck: { again: '1d', ... }.
export function previewIntervals(current, nowMs = Date.now()) {
  const out = {};
  for (const rating of RATINGS) out[rating] = `${scheduleReview(current, rating, nowMs).intervalDays}d`;
  return out;
}

export function isDue(state, nowMs = Date.now()) {
  if (!state || !state.dueAt) return true;
  const due = Date.parse(state.dueAt);
  return Number.isNaN(due) || due <= nowMs;
}
