// Build the Recall deck from the lessons, into an existing database.
//
// The derivation itself lives in seed/derive-flashcards.js, so the seed build
// and this tool produce the same deck. This script is the database half: it
// upserts the cards by (exam, category, front), preserving every learner's
// review schedule, and removes cards that are no longer in the deck only when
// nobody has reviewed them.
//
// Usage: node tools/build-flashcards.mjs [--dry-run]
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { deriveFlashcards } from '../seed/derive-flashcards.js';

const ROOT = process.cwd();
const DRY = process.argv.includes('--dry-run');

const cards = deriveFlashcards();
console.log(`cards built: ${cards.length}`);
const byExam = {};
for (const c of cards) byExam[c.exam_id] = (byExam[c.exam_id] || 0) + 1;
console.log('per exam:', Object.entries(byExam).map(([k, v]) => `${k}=${v}`).join(' '));

if (DRY) process.exit(0);

const db = new DatabaseSync(process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db'));
const existing = db.prepare('SELECT COUNT(*) n FROM flashcards').get().n;

// The cards are matched by their key (exam, category, front) and updated in
// place. Deleting every card and re-inserting it would cascade into
// flashcard_reviews and wipe every learner's spaced-repetition schedule.
const byKey = new Map();
for (const c of db.prepare('SELECT id, exam_id, category, front, back FROM flashcards').all()) {
  byKey.set(`${c.exam_id}|${c.category}|${c.front}`, c);
}

const upd = db.prepare('UPDATE flashcards SET back = ? WHERE id = ?');
const ins = db.prepare('INSERT INTO flashcards(exam_id, category, front, back) VALUES(?, ?, ?, ?)');
// A card belongs to an exam, and the exam has to be in the registry. A bank
// that has been withdrawn leaves cards behind that the foreign key will not
// accept, and one of those must not stop the whole deck from being built.
const knownExams = new Set(db.prepare('SELECT id FROM exams').all().map((r) => r.id));
// A card for a deliberately hidden course would put exam material on the
// Recall page that the course page does not show.
const publishedExams = new Set(db.prepare(
  "SELECT DISTINCT exam_id FROM courses WHERE published = 1 AND exam_id IS NOT NULL",
).all().map((r) => r.exam_id));
let skipped = 0;
let added = 0;
let updated = 0;
for (const c of cards) {
  if (!knownExams.has(c.exam_id)) { skipped += 1; continue; }
  if (!publishedExams.has(c.exam_id)) { skipped += 1; continue; }
  const key = `${c.exam_id}|${c.category}|${c.front}`;
  const found = byKey.get(key);
  if (found) {
    if (String(found.back) !== String(c.back)) { upd.run(c.back, found.id); updated += 1; }
  } else {
    ins.run(c.exam_id, c.category, c.front, c.back);
    added += 1;
  }
}
if (skipped) console.log(`cards skipped: ${skipped} (exam not in the registry, or no published course)`);

// Cards that are no longer in the deck go, but only when nobody has reviewed
// them - a card with somebody's schedule on it stays.
const liveKeys = new Set(cards.map((c) => `${c.exam_id}|${c.category}|${c.front}`));
let removed = 0;
for (const c of db.prepare('SELECT id, exam_id, category, front FROM flashcards').all()) {
  if (liveKeys.has(`${c.exam_id}|${c.category}|${c.front}`)) continue;
  const used = db.prepare('SELECT COUNT(*) n FROM flashcard_reviews WHERE flashcard_id = ?').get(c.id).n;
  if (used) continue;
  db.prepare('DELETE FROM flashcards WHERE id = ?').run(c.id);
  removed += 1;
}

const after = db.prepare('SELECT COUNT(*) n FROM flashcards').get().n;
const reviews = db.prepare('SELECT COUNT(*) n FROM flashcard_reviews').get().n;
console.log(`database: ${existing} cards before, ${after} now (${added} added, ${updated} reworded, ${removed} removed) | ${reviews} review(s) kept`);
db.close();
