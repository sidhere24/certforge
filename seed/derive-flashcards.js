// The Recall deck, derived from the lessons.
//
// Every lesson carries a "## Key terms" section (each term defined in one
// sentence) and often a "## Common mistakes" list. A term and its definition
// ARE a flashcard, and a trap and why it is wrong is another. This module turns
// both into cards, and it is shared by the seed build and
// tools/build-flashcards.mjs so the two cannot produce different decks.
//
// Cards are keyed by (exam, category, front): running it again only adds what
// is new, and a learner's review schedule on an existing card is never lost.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SEED_DIR = path.dirname(fileURLToPath(import.meta.url));

// The exam code each course belongs to, as the exams table knows it.
function examAliases(rawDir) {
  const file = path.join(rawDir, 'MICROSOFT_EXAM_CATALOG.json');
  const catalog = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
  const aliases = new Map();
  for (const e of catalog) {
    for (const k of [e.id, e.code, e.shortCode]) {
      if (k) aliases.set(String(k).toUpperCase(), e.id);
    }
  }
  return aliases;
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

// "- **Term** - the definition" -> { term, def }
function parseTerms(text) {
  const out = [];
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*[-*]\s*\*\*(.+?)\*\*\s*[-–—:]\s*(.+)$/);
    if (m) out.push({ term: m[1].trim(), def: m[2].trim() });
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

export function deriveFlashcards({
  coursesDir = path.join(SEED_DIR, 'courses'),
  rawDir = path.join(SEED_DIR, 'raw'),
} = {}) {
  const aliases = examAliases(rawDir);
  const cards = [];
  const seen = new Set();

  const files = fs.existsSync(coursesDir)
    ? fs.readdirSync(coursesDir).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()
    : [];
  for (const f of files) {
    const j = JSON.parse(fs.readFileSync(path.join(coursesDir, f), 'utf8'));
    const exam = aliases.get(String(j.exam || '').toUpperCase()) || String(j.exam || '').toUpperCase();
    for (const m of j.modules || []) {
      for (const l of m.lessons || []) {
        const content = String(l.content || '');
        const category = `${m.title} > ${l.title}`.slice(0, 120);
        for (const t of parseTerms(sectionOf(content, 'key terms'))) {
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
        for (const t of parseMistakes(sectionOf(content, 'common mistakes'))) {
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
  // dropping them.
  const extraFile = path.join(rawDir, 'EXTRA_FLASHCARDS.json');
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

  return cards;
}
