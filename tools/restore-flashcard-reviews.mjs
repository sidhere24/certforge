// The flashcard tool was deleting the cards and re-inserting them, and the
// review rows cascade from the cards. Every learner's spaced-repetition
// schedule was wiped each time the deck was rebuilt.
//
// This finds the most recent backup that still has the reviews, and restores
// what it can.
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const BACKUPS = path.join(ROOT, 'backups');

const live = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
const liveReviews = live.prepare('SELECT COUNT(*) n FROM flashcard_reviews').get().n;
const liveCards = live.prepare('SELECT COUNT(*) n FROM flashcards').get().n;
console.log(`live: ${liveCards} cards, ${liveReviews} reviews`);

const files = fs.existsSync(BACKUPS)
  ? fs.readdirSync(BACKUPS).filter((f) => f.endsWith('.db')).sort().reverse()
  : [];
console.log(`backups: ${files.length}`);

let restored = 0;
for (const f of files) {
  const p = path.join(BACKUPS, f);
  let b;
  try { b = new DatabaseSync(p, { readOnly: true }); } catch { continue; }
  let reviews = 0;
  let cards = 0;
  try {
    reviews = b.prepare('SELECT COUNT(*) n FROM flashcard_reviews').get().n;
    cards = b.prepare('SELECT COUNT(*) n FROM flashcards').get().n;
  } catch { b.close(); continue; }
  console.log(`  ${f}: ${cards} cards, ${reviews} reviews`);
  if (reviews > restored && reviews > liveReviews) {
    // Restore every review whose card still exists, matched on the card's
    // exam and the front text (the card ids are not stable across a rebuild).
    const oldCards = new Map();
    try {
      for (const c of b.prepare('SELECT id, exam_id, category, front FROM flashcards').all()) {
        oldCards.set(`${c.exam_id}|${c.category}|${c.front}`, c.id);
      }
    } catch { /* no cards in this backup */ }
    const newCards = new Map();
    for (const c of live.prepare('SELECT id, exam_id, category, front FROM flashcards').all()) {
      newCards.set(`${c.exam_id}|${c.category}|${c.front}`, c.id);
    }
    let done = 0;
    const insert = live.prepare(
      `INSERT INTO flashcard_reviews(user_id, flashcard_id, known, level, reps, due_at, reviewed_at)
       VALUES(?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(user_id, flashcard_id) DO UPDATE SET
         known = excluded.known, level = excluded.level, reps = excluded.reps,
         due_at = excluded.due_at, reviewed_at = excluded.reviewed_at`,
    );
    for (const r of b.prepare('SELECT user_id, flashcard_id, known, level, reps, due_at, reviewed_at FROM flashcard_reviews').all()) {
      const oldCard = oldCards.get(`${r.exam_id || ''}`) || null;
      // Find the old card row for this review, then its key.
      let key = null;
      try {
        const oc = b.prepare('SELECT exam_id, category, front FROM flashcards WHERE id = ?').get(r.flashcard_id);
        if (oc) key = `${oc.exam_id}|${oc.category}|${oc.front}`;
      } catch { /* ignore */ }
      if (!key) continue;
      const newId = newCards.get(key);
      if (!newId) continue;
      insert.run(r.user_id, newId, r.known, r.level, r.reps, r.due_at, r.reviewed_at);
      done += 1;
    }
    console.log(`    restored ${done} review(s) from ${f}`);
    restored = done;
    void oldCard;
  }
  b.close();
  if (restored > 0) break;
}

console.log(`\nreviews now: ${live.prepare('SELECT COUNT(*) n FROM flashcard_reviews').get().n}`);
live.close();
