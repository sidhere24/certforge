// Shaping a question set: how many of each tier, and which questions.
//
// These are the pure pieces behind drawPracticeQuestions - the tier split, the
// relative difficulty bands and the seeded subset used by lesson retakes. They
// are separated from the SQL so they can be read (and tested) on their own.
import { randomInt } from 'node:crypto';

// The 30/40/30 split the content brief asks for. The remainder goes to the
// middle tier, so the parts always add up to the total.
export function splitCounts(total) {
  const n = Math.max(0, Math.floor(total));
  const easy = Math.floor(n * 0.3);
  const hard = Math.floor(n * 0.3);
  return { easy, medium: n - easy - hard, hard };
}

// Relative tiers, not fixed bands. Each exam has its own difficulty scale, and
// a fixed reading of it fails outright: an exam can hold no level 4-5 question
// at all, so "hard" would be empty. Ranking the exam's own questions and
// cutting them into thirds gives every exam a usable easy/medium/hard split.
export function relativeTiers(items) {
  const sorted = [...items].sort((a, b) => a.difficulty - b.difficulty || a.id - b.id);
  const n = sorted.length;
  const cut1 = Math.floor(n / 3);
  const cut2 = Math.floor((2 * n) / 3);
  return {
    easy: sorted.slice(0, cut1),
    medium: sorted.slice(cut1, cut2),
    hard: sorted.slice(cut2),
  };
}

export function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    const swap = out[i];
    out[i] = out[j];
    out[j] = swap;
  }
  return out;
}

// A deterministic subset, for a lesson knowledge-check retake: the same
// questions in the same order would let a learner learn the wording, not the
// objective, so the subset is seeded by (lesson, attempts, learner).
export function seededSubset(items, count, seed) {
  let h = 2166136261;
  const s = String(seed ?? '');
  for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  const rand = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; h |= 0; return ((h >>> 0) % 100000) / 100000; };
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  return shuffled.slice(0, Math.min(count, items.length));
}
