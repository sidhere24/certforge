// The key terms of a lesson.
//
// Every lesson carries a "## Key terms" section: a line per term, in the form
// "- **Term** - what it is". A learner who meets the term for the first time
// in the prose has to guess; a learner who meets it as a question first
// activates what they already know. So the lesson page opens with two of
// these terms as a warm-up, and the learner's own answer is what the
// Recall deck schedules for review later.
import fs from 'node:fs';
import path from 'node:path';

// "- **Term** - the definition" (the definition may run over several lines)
export function parseKeyTerms(content) {
  const text = String(content || '');
  const start = text.search(/^##\s+key terms\s*$/im);
  if (start < 0) return [];
  const rest = text.slice(start);
  const headingEnd = rest.search(/^##\s+/im);
  const section = headingEnd > 0 ? rest.slice(rest.indexOf('\n'), headingEnd) : rest.slice(rest.indexOf('\n'));
  const out = [];
  for (const line of section.split('\n')) {
    const m = line.match(/^\s*[-*]\s*\*\*(.+?)\*\*\s*[-–—:]\s*(.+)$/);
    if (m) out.push({ term: m[1].trim(), definition: m[2].trim() });
  }
  return out;
}

// The "## Common mistakes" list, in the same shape.
export function parseCommonMistakes(content) {
  const text = String(content || '');
  const start = text.search(/^##\s+common mistakes\s*$/im);
  if (start < 0) return [];
  const rest = text.slice(start);
  const headingEnd = rest.search(/^##\s+/im);
  const section = headingEnd > 0 ? rest.slice(rest.indexOf('\n'), headingEnd) : rest.slice(rest.indexOf('\n'));
  const out = [];
  for (const line of section.split('\n')) {
    const m = line.match(/^\s*[-*]\s*\*\*(.+?)\*\*[.:]?\s+(.+)$/);
    if (m && m[1].trim().length > 8 && m[2].trim().length > 20) {
      out.push({ term: m[1].trim(), definition: m[2].trim() });
    }
  }
  return out;
}

// The category a lesson's cards live under, in the flashcards table.
export function cardCategory(moduleTitle, lessonTitle) {
  return `${moduleTitle} > ${lessonTitle}`.slice(0, 120);
}
