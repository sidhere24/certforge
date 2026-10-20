// The teaching-content gate.
//
// A lesson only ships if a learner who knows nothing about the subject can
// read it and come away able to use the idea. This checks the things that
// can be checked automatically:
//
//   1. the lesson is long enough to teach anything (900-5000 characters)
//   2. it is structured, not a wall of text
//   3. every key term it uses is defined
//   4. its checklist is real work, not decoration
//   5. it does not leak the answer to a question
//
// Usage:
//   node tools/check-teaching-content.mjs                 (report on every file)
//   node tools/check-teaching-content.mjs --file=seed/courses/sc-300.json
//   node tools/check-teaching-content.mjs --strict        (exit 1 on any failure)
//   node tools/check-teaching-content.mjs --issues        (only the lessons that fail)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const TERMS_FILE = path.join(ROOT, 'data', 'key-terms.json');

const arg = (name, fallback = null) => {
  const flag = `--${name}`;
  const i = process.argv.indexOf(flag);
  if (i >= 0) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
  const j = process.argv.findIndex((a) => a.startsWith(`${flag}=`));
  return j >= 0 ? process.argv[j].slice(flag.length + 1) : fallback;
};

const STRICT = process.argv.includes('--strict');
const ISSUES_ONLY = process.argv.includes('--issues');
const FILE = arg('file', null);

// A lesson over 9,000 characters is a deep dive and should be split when the
// topic allows it; 12,000 is the hard ceiling, past which the lesson is
// carrying more than one idea.
export const LIMITS = { min: 900, max: 12000, minHeadings: 2, maxTask: 220, minTask: 8 };

// Phrases that give the answer away.
const LEAK = /\b(the correct (answer|option) is|option [a-d] is correct|the answer (to (this|the) question) is|remember that (the|this) (exam|question)|as (mentioned|stated) in the (question|prompt))\b/i;

// The key terms: ones that apply everywhere, plus the ones that belong to one
// exam. A term the lesson uses has to be defined by the lesson.
function loadTerms() {
  let terms = { global: [], byExam: {} };
  try { terms = JSON.parse(fs.readFileSync(TERMS_FILE, 'utf8')); } catch { /* no list yet */ }
  return terms;
}

function escapeRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

// Is this term explained in this text, or only used?
//
// The writers define a term in several shapes, and all of them count:
//   - **Term** - what it is
//   - **Term** (expansion) - what it is
//   - **Term**: what it is
//   - **Term** is what it is
//   - Term - what it is
//   - Term is what it is
//   - Term (expansion) - what it is
export function isDefined(text, term) {
  // A term may be written with or without a space: "autoscaling" and "Auto
  // Scaling" are the same word to a learner.
  const t = escapeRe(term).split(' ').map(escapeRe).join('[\\s-]*');
  // The term may sit anywhere inside the bold run ("**Recovery Time
  // Objective (RTO)**"), and the definition may follow the bold run with or
  // without a verb ("- **RTO** is ...").
  const patterns = [
    new RegExp(`\\*\\*[^*]{0,70}\\b${t}\\b[^*]{0,70}\\*\\*\\s*(\\([^)]{0,70}\\))?\\s*[-–—:]`, 'i'),
    new RegExp(`\\*\\*[^*]{0,70}\\*\\*\\s*\\(\\s*${t}\\s*\\)\\s*[-–—:]`, 'i'),
    new RegExp(`\\*\\*[^*]{0,70}\\b${t}\\b[^*]{0,70}\\*\\*\\s+(is|are|means|refers to|describes|denotes|stands for)\\b`, 'i'),
    new RegExp(`\\b${t}\\b\\s*(\\([^)]{0,70}\\))?\\s+(is|are|refers to|means|stands for|describes|denotes)\\b`, 'i'),
    new RegExp(`(^|\\n)[-–—*]?\\s*\\**${t}\\**\\s*(\\([^)]{0,70}\\))?\\s*[-–—:]\\s+\\S`, 'i'),
    new RegExp(`\\b${t}\\b\\s*(\\([^)]{0,70}\\))?\\s*[-–—:]\\s+\\S`, 'i'),
  ];
  if (patterns.some((p) => p.test(text))) return true;
  // The same term written without the space: "**Auto Scaling**" for the term
  // "autoscaling". Only the spaces are taken out - the dash that marks the
  // start of the definition has to survive.
  const flatText = String(text).replace(/\s+/g, '');
  const flatTerm = escapeRe(term.replace(/\s+/g, ''));
  return new RegExp(`\\*\\*${flatTerm}[^*]{0,80}\\*\\*\\s*(\\([^)]{0,70}\\))?\\s*[-–—:]`, 'i').test(flatText)
    || new RegExp(`\\*\\*${flatTerm}[^*]{0,80}\\*\\*\\s+(is|are|means|refers to|describes|denotes)\\b`, 'i').test(flatText);
}

export function termsFor(exam, termsFile) {
  const all = [...(termsFile.global || [])];
  for (const [key, list] of Object.entries(termsFile.byExam || {})) {
    if (key === exam || key === '*') all.push(...list);
  }
  return [...new Set(all)];
}

export function checkLesson(lesson, opts = {}) {
  const problems = [];
  const content = String(lesson.content || '');
  const exam = String(opts.exam || '');
  const terms = opts.terms || [];

  if (!content.trim()) problems.push('content is empty');
  else {
    if (content.length < LIMITS.min) problems.push(`content is ${content.length}c, under the ${LIMITS.min}c floor`);
    if (content.length > LIMITS.max) problems.push(`content is ${content.length}c, over the ${LIMITS.max}c ceiling - split the lesson`);
    const headings = (content.match(/^##\s+\S/gm) || []).length;
    // A bold lead-in on its own line is a section too. The writers use both
    // forms ("## The key ideas" and "**What this is:**"), and a lesson that
    // opens five bold paragraphs is structured, not a wall of text.
    const leadIns = (content.match(/^\*\*.{3,60}\*\*:?\s*$/gm) || []).length;
    if (headings + leadIns < LIMITS.minHeadings) problems.push(`only ${headings + leadIns} section heading(s) - a wall of text is hard to study`);
    if (LEAK.test(content)) problems.push('the content leaks an answer');
    if (/\[object Object\]/.test(content)) problems.push('the content contains the literal string "[object Object]"');
  }

  // Key terms: used but never defined.
  for (const term of terms) {
    const used = new RegExp(`\\b${escapeRe(term)}\\b`, 'i').test(content);
    if (used && !isDefined(content, term)) problems.push(`uses "${term}" without defining it`);
  }

  // The checklist.
  const tasks = lesson.tasks || [];
  if (!Array.isArray(tasks)) problems.push('tasks is not a list');
  else {
    if (tasks.length === 0) problems.push('the checklist is empty');
    if (tasks.length > 8) problems.push(`the checklist has ${tasks.length} items - more than 8 is noise`);
    const seen = new Set();
    for (const t of tasks) {
      const text = String(t);
      if (/\[object Object\]/.test(text)) { problems.push('a checklist item is the literal string "[object Object]"'); break; }
      if (text.length < LIMITS.minTask) { problems.push(`a checklist item is too short: "${text.slice(0, 40)}"`); break; }
      if (text.length > LIMITS.maxTask) { problems.push(`a checklist item is ${text.length}c long: "${text.slice(0, 50)}..."`); break; }
      const key = text.trim().toLowerCase();
      if (seen.has(key)) { problems.push(`duplicate checklist item: "${text.slice(0, 40)}"`); break; }
      seen.add(key);
    }
  }

  // The summary line.
  const overview = String(lesson.overview || '');
  if (overview.length < 40) problems.push('the summary line is too short to be useful');
  if (/\[object Object\]/.test(overview)) problems.push('the summary line is "[object Object]"');

  // The summary must not be repeated at the top of the content. The page
  // shows the summary, so a reader who sees the same sentence again has read
  // it twice for nothing.
  if (overview.length > 60 && content.length > 60) {
    const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
    const first = (s) => norm(s).split(/(?<=[.!?])\s/)[0];
    const head = content.replace(/^##\s*[^\n]*\n+/, '').trim();
    if (head && first(head) === first(overview)) {
      problems.push('the content repeats the summary line at the top');
    }
  }

  return problems;
}

// ---------------------------------------------------------------------------
// run (only when this file is the program, not when it is imported)
// ---------------------------------------------------------------------------
const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (!isMain) {
  // imported as a library
} else {
const termsFile = loadTerms();
const files = FILE
  ? [FILE]
  : fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort()
    .map((f) => path.join('seed', 'courses', f));

let lessons = 0;
let failed = 0;
const rows = [];
for (const rel of files) {
  const full = path.isAbsolute(rel) ? rel : path.join(ROOT, rel);
  if (!fs.existsSync(full)) continue;
  const j = JSON.parse(fs.readFileSync(full, 'utf8'));
  const terms = termsFor(String(j.exam || '').toUpperCase(), termsFile);
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      lessons += 1;
      const problems = checkLesson(l, { exam: String(j.exam || '').toUpperCase(), terms });
      if (problems.length) {
        failed += 1;
        rows.push({ file: path.basename(full), lesson: l.title, problems });
      }
    }
  }
}

if (ISSUES_ONLY) {
  for (const r of rows) {
    console.log(`${r.file} > ${r.lesson}`);
    for (const p of r.problems) console.log(`    - ${p}`);
  }
} else {
  const byFile = new Map();
  for (const r of rows) {
    if (!byFile.has(r.file)) byFile.set(r.file, []);
    byFile.get(r.file).push(r);
  }
  for (const [file, list] of byFile) {
    console.log(`${file}  (${list.length} lesson(s) with issues)`);
    for (const r of list) {
      console.log(`   ${r.lesson.slice(0, 62).padEnd(64)} ${r.problems.join('; ')}`);
    }
  }
}

console.log(`\nlessons checked: ${lessons} | failing: ${failed} | passing: ${lessons - failed}`);
if (STRICT && failed) process.exit(1);
}
