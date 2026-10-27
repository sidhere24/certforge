// Build the Recall deck from the lessons.
//
// The "Recall" page is a spaced-repetition drill, and it had 16 cards for a
// library of 12,000+ questions. That is the difference between a nav item
// and a dead end.
//
// Every lesson now carries a "## Key terms" section, where each term is
// defined in one sentence. A term and its definition ARE a flashcard. This
// tool turns those sections (and the "Common mistakes" lists) into cards, so
// the learner is re-exposed to the material on a spaced schedule - which is
// what the research says actually moves retention.
//
// The cards are keyed by (exam, category, front), so running it again only
// adds what is new.
//
// Usage: node tools/build-flashcards.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const DRY = process.argv.includes('--dry-run');

// The exam code each course belongs to, as the exams table knows it.
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json'), 'utf8'));
const examAliases = new Map();
for (const e of catalog) {
  for (const k of [e.id, e.code, e.shortCode]) {
    if (k) examAliases.set(String(k).toUpperCase(), e.id);
  }
}

function sectionOf(content, heading) {
  const re = new RegExp(`^##\\s+${heading}\\s*$`, 'im');
  const m = content.match(re);
  if (!m) return '';
  const start = m.index + m[0].length;
  const rest = content.slice(start);
  const next = rest.search(/^##\s+/im);
  return next >= 0 ? rest.slice(0, next) : rest;
}

// "- **Term** - the definition" -> { term, definition }
function parseTerms(text) {
  const out = [];
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*[-*]\s*\*\*(.+?)\*\*\s*[-–—:]\s*(.+)$/);
    if (!m) continue;
    const term = m[1].trim();
    let def = m[2].trim();
    // The definition can run over several lines until the next bullet.
    out.push({ term, def });
  }
  return out;
}

// "- **Title.** the reason it is wrong" -> a card about the trap
function parseMistakes(text) {
  const out = [];
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*[-*]\s*\*\*(.+?)\*\*[.:]?\s+(.+)$/);
    if (!m) continue;
    const title = m[1].trim();
    const why = m[2].trim();
    if (title.length < 8 || why.length < 20) continue;
    out.push({ term: title, def: why });
  }
  return out;
}

const cards = [];
const seen = new Set();
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  const exam = examAliases.get(String(j.exam || '').toUpperCase()) || String(j.exam || '').toUpperCase();
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      const content = String(l.content || '');
      const terms = sectionOf(content, 'key terms');
      const mistakes = sectionOf(content, 'common mistakes');
      const category = `${m.title} > ${l.title}`.slice(0, 120);
      for (const t of parseTerms(terms)) {
        const key = `${exam}|${t.term.toLowerCase()}`;
        if (seen.has(key)) continue;
        seen.add(key);
        cards.push({
          exam_id: exam,
          category,
          front: `What is ${t.term}?`,
          back: `${t.term} - ${t.def}`.replace(/\s+/g, ' ').trim(),
          kind: 'term',
        });
      }
      for (const t of parseMistakes(mistakes)) {
        const key = `${exam}|trap|${t.term.toLowerCase()}`;
        if (seen.has(key)) continue;
        seen.add(key);
        cards.push({
          exam_id: exam,
          category,
          front: `Why is this wrong: ${t.term}?`,
          back: t.def.replace(/\s+/g, ' ').trim(),
          kind: 'trap',
        });
      }
    }
  }
}

// Curated cards that have no lesson to derive from. They live in
// seed/raw/EXTRA_FLASHCARDS.json so a rebuild reproduces the deck instead of
// dropping them. One card (AZ-900, cloud shared responsibility) was added by
// hand and survived only in the live database before this file existed.
{
  const extraFile = path.join(ROOT, 'seed', 'raw', 'EXTRA_FLASHCARDS.json');
  if (fs.existsSync(extraFile)) {
    for (const c of JSON.parse(fs.readFileSync(extraFile, 'utf8'))) {
      if (!c || !c.exam_id || !c.front) continue;
      const key = `${c.exam_id}|${c.category || ''}|${c.front}`;
      if (seen.has(key)) continue;
      seen.add(key);
      cards.push({
        exam_id: c.exam_id,
        category: c.category || '',
        front: c.front,
        back: c.back || '',
        kind: c.kind || 'extra',
      });
    }
  }
}

console.log(`cards built: ${cards.length}`);
const byExam = {};
for (const c of cards) byExam[c.exam_id] = (byExam[c.exam_id] || 0) + 1;
console.log('per exam:', Object.entries(byExam).map(([k, v]) => `${k}=${v}`).join(' '));

if (DRY) process.exit(0);

const db = new DatabaseSync(process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db'));
const existing = db.prepare('SELECT COUNT(*) n FROM flashcards').get().n;

// The cards are matched by their key (exam, category, front) and updated in
// place. The old version deleted every card and re-inserted it, and because
// flashcard_reviews cascades from the card, that wiped every learner's
// spaced-repetition schedule each time the deck was rebuilt.
const byKey = new Map();
for (const c of db.prepare('SELECT id, exam_id, category, front, back FROM flashcards').all()) {
  byKey.set(`${c.exam_id}|${c.category}|${c.front}`, c);
}

const upd = db.prepare('UPDATE flashcards SET back = ? WHERE id = ?');
const ins = db.prepare('INSERT INTO flashcards(exam_id, category, front, back) VALUES(?, ?, ?, ?)');
// A card belongs to an exam, and the exam has to be in the registry. A bank
// that has been withdrawn from the registry leaves cards behind that the
// foreign key will not accept, and one of those cards must not stop the
// whole deck from being built.
const knownExams = new Set(db.prepare('SELECT id FROM exams').all().map((r) => r.id));
// A card for a course that is deliberately hidden would put exam material on
// the Recall page that the course page does not show. Skip any exam that has no
// published course; an exam with at least one published course keeps its deck.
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
