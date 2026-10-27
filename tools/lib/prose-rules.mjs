// Shared, code-aware prose rules.
//
// Learner-facing prose is Markdown. A naive regex over it reports code as
// broken English: `Azure.Monitor.OpenTelemetry.AspNetCore` is not a missing
// space, `Account account` inside an Apex loop is not a doubled word, and a
// heading followed by the same word on the next line is not a repeat. Those
// false positives are worse than no check at all: they bury the real defects
// and train the reader to ignore the gate.
//
// So every mechanical check runs over a masked copy of the text. Masking
// replaces fenced code, inline code, URLs, headings, table rows and HTML with
// spaces of the same length, which keeps offsets valid while removing anything
// that is not prose. Rules that must also see headings (an unclosed bold
// marker in a heading is a real defect) ask for headings to be kept.
//
// The rules here are deliberately narrow. They only report things that are
// objectively broken, because every hit is meant to be repaired without a
// subject-matter judgement.

// Replace a span with a sentinel, preserving newlines so line numbers stay
// stable. A sentinel, not a space: if masking emitted spaces, a code span
// followed by a comma would look exactly like "space before punctuation", and
// the rule would fire on text that has no such defect.
const MASK = '\u0001';

function blank(text, re) {
  return text.replace(re, (m) => m.replace(/[^\n]/g, MASK));
}

// What a human should see instead of the internal sentinel.
export const visible = (text) => String(text).replaceAll(MASK, ' ');

export function maskTechnical(text, { keepHeadings = false, keepTables = false } = {}) {
  let t = String(text || '');
  // Fenced code blocks first: their contents can contain anything.
  t = blank(t, /```[\s\S]*?```/g);
  t = blank(t, /~~~[\s\S]*?~~~/g);
  // Inline code, longest delimiter first.
  t = blank(t, /``[^`]*``/g);
  t = blank(t, /`[^`\n]*`/g);
  // URLs and bare e-mail addresses.
  t = blank(t, /\bhttps?:\/\/[^\s)>\]]+/g);
  t = blank(t, /\bwww\.[^\s)>\]]+/g);
  t = blank(t, /\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b/g);
  // Markdown headings: a heading is a label, not a sentence, and the word
  // after it on the next line is not a repeat.
  if (!keepHeadings) t = blank(t, /^#{1,6}[^\n]*$/gm);
  // Table rows and separator lines.
  if (!keepTables) t = blank(t, /^\s*\|.*$/gm);
  // HTML comments.
  t = blank(t, /<!--[\s\S]*?-->/g);
  return t;
}

// Words that legitimately repeat in English and would be false positives.
const DOUBLED_ALLOW = new Set([
  'had', 'that', 'is', 'was', 'in', 'the', 'a', 'an', 'to', 'of', 'and',
  'very', 'long', 'no', 'so', 'on', 'it', 'do', 'be', 'by', 'or', 'as',
]);

export function doubledWordHits(text) {
  const masked = maskTechnical(text);
  const rawLines = String(text || '').split('\n');
  const hits = [];
  masked.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/\b([A-Za-z]{3,})\s+\1\b/gi)) {
      if (DOUBLED_ALLOW.has(m[1].toLowerCase())) continue;
      hits.push({ line: i + 1, sample: m[0].trim(), raw: rawLines[i]?.trim().slice(0, 200) || '' });
    }
  });
  return hits;
}

export function spaceBeforePunctuationHits(text) {
  const masked = maskTechnical(text);
  return [...masked.matchAll(/[A-Za-z0-9)]\s+[,;:!?]/g)].map((m) => ({
    sample: m[0],
    context: visible(masked.slice(Math.max(0, m.index - 60), m.index + m[0].length + 60)).replace(/\s+/g, ' '),
  }));
}

export function missingSpaceHits(text) {
  const masked = maskTechnical(text);
  return [...masked.matchAll(/[a-z]{2}[.!?][A-Z][a-z]/g)].map((m) => ({
    sample: m[0],
    context: visible(masked.slice(Math.max(0, m.index - 50), m.index + m[0].length + 50)).replace(/\s+/g, ' '),
  }));
}

// A line is bold-broken when its ** markers do not pair up. Checked line by
// line, not document by document: one malformed bullet must not be hidden by
// an even total across the page, and one long lesson must not be reported as
// broken because an earlier line swallowed the next line's opener.
export function unclosedBoldLines(text) {
  const masked = maskTechnical(text, { keepHeadings: true }).split('\n');
  const raw = String(text || '').split('\n');
  const hits = [];
  masked.forEach((line, i) => {
    const n = (line.match(/\*\*/g) || []).length;
    if (n % 2 === 1) hits.push({ line: i + 1, sample: raw[i]?.trim().slice(0, 180) || '' });
  });
  return hits;
}

export function leakedEntityHits(text) {
  const masked = maskTechnical(text, { keepHeadings: true });
  return [...masked.matchAll(/&(amp|lt|gt|quot|#\d+);/g)].map((m) => ({ sample: m[0] }));
}

export function leakedHtmlHits(text) {
  const masked = maskTechnical(text, { keepHeadings: true });
  return [...masked.matchAll(/<\/?(div|span|p|br|strong|em|ul|ol|li|table|script)\b[^>]*>/gi)].map((m) => ({ sample: m[0] }));
}

// Every mechanical defect in one place, so the audit and the repair tool
// cannot disagree about what is broken.
export function mechanicalDefects(text) {
  const out = [];
  for (const h of doubledWordHits(text)) out.push({ kind: 'doubled-word', detail: `doubled word "${h.sample}"`, sample: h.sample, line: h.line });
  for (const h of spaceBeforePunctuationHits(text)) out.push({ kind: 'space-before-punctuation', detail: 'space before punctuation', sample: h.sample });
  for (const h of missingSpaceHits(text)) out.push({ kind: 'missing-space', detail: 'missing space after a full stop', sample: h.sample });
  for (const h of unclosedBoldLines(text)) out.push({ kind: 'unclosed-bold', detail: 'a line has an odd number of ** markers', sample: h.sample, line: h.line });
  for (const h of leakedEntityHits(text)) out.push({ kind: 'leaked-entity', detail: 'HTML entity in prose (it renders literally)', sample: h.sample });
  for (const h of leakedHtmlHits(text)) out.push({ kind: 'leaked-html', detail: 'HTML tag in markdown prose (it is escaped and shows as text)', sample: h.sample });
  return out;
}
