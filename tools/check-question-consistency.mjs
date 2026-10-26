// The publication gate for answer keys.
//
// A question may not go live when the prompt asks for two answers and the key
// holds one, when "all that apply" has a single answer, when a reason list
// contradicts the key, or when a prompt points at material the quiz does not
// show. The audit tool already looks for these; this gate is the version that
// blocks a release, and it runs over both the seed banks and the live database.
//
// Usage: node tools/check-question-consistency.mjs [--json=path]
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const DB_PATH = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const JSON_OUT = (process.argv.find((a) => a.startsWith('--json=')) || '').split('=')[1] || '';
const WORD_NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 };

function requestedPicks(prompt) {
  const p = String(prompt || '').toLowerCase();
  const patterns = [
    /\b(?:select|choose|pick)\s+(?:the\s+)?(?:exactly\s+)?(one|two|three|four|five|\d+)\b/g,
    /\b(?:select|choose|pick)\s+all\s+(?:that\s+apply|of\s+the\s+following)\b/g,
    /\bwhich\s+(one|two|three|four|five|\d+)\b(?=[^?]{0,120}(?:correct|true|answer|statement|option|apply|supported|valid|services?|models?|items?|choices?))/gi,
    /\b(?:select|choose)\s+(?:the\s+)?(?:two|three|four|five)\s+(?:that\s+apply|answers?|options?|statements?|responses?|items?|choices?)\b/g,
    /\(\s*(?:choose|select)\s+(one|two|three|four|five|\d+)\s*\)/g,
  ];
  const found = [];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(p)) !== null) {
      if (/all\s+(?:that|of)/.test(m[0])) found.push('all');
      else found.push(WORD_NUM[m[1]] || Number(m[1]));
    }
  }
  if (!found.length) return null;
  if (found.includes('all')) return 'all';
  const nums = found.filter((n) => Number.isInteger(n) && n >= 1);
  return nums.length ? Math.max(...nums.slice(0, 3)) : null;
}

function keyOf(q) {
  let multi = q.correctIndices ?? q.correct_indices;
  if (typeof multi === 'string') { try { multi = JSON.parse(multi); } catch { multi = []; } }
  const arr = Array.isArray(multi) ? multi : [];
  const cleaned = [...new Set(arr.map(Number).filter((n) => Number.isInteger(n)))].sort((a, b) => a - b);
  if (cleaned.length) return cleaned;
  return Number.isInteger(q.correct ?? q.correct_index) ? [Number(q.correct ?? q.correct_index)] : [];
}

function reasonsOf(q) {
  let reasons = q.optionReasons ?? q.option_reasons ?? q.r ?? [];
  if (typeof reasons === 'string') { try { reasons = JSON.parse(reasons); } catch { reasons = []; } }
  return Array.isArray(reasons) ? reasons.map((r) => String(r)) : [];
}

const errors = [];
function add(where, message, prompt) { errors.push({ where, message, prompt: String(prompt || '').slice(0, 220) }); }

function check(where, q) {
  const prompt = String(q.prompt || '');
  const say = (message) => add(where, message, prompt);
  if (!prompt.trim()) say('empty prompt');
  const options = Array.isArray(q.options) ? q.options.map((o) => String(o)) : [];
  if (options.length < 2) say('fewer than two options');
  if (options.length > 6) say('more than six options');
  const key = keyOf(q);
  if (!key.length) say('no answer key');
  if (key.some((i) => i < 0 || i >= options.length)) say('answer key outside the option list');
  if (Array.isArray(q.correctIndices ?? q.correct_indices) && (q.correctIndices ?? q.correct_indices).length === 1) {
    say('correctIndices holds a single answer; store that as correct instead');
  }
  const wants = requestedPicks(prompt);
  if (wants === 'all') {
    if (key.length < 2) say('prompt says all that apply but the key has fewer than two answers');
  } else if (Number.isInteger(wants) && key.length !== wants) {
    say(`prompt asks for ${wants}, key has ${key.length}`);
  }
  if (/scenario booklet/i.test(prompt)) say('prompt refers to a scenario booklet the quiz does not show');
  const seen = new Set();
  for (const option of options) {
    const normal = option.toLowerCase().replace(/\s+/g, ' ').trim();
    if (!normal) say('empty option');
    if (seen.has(normal)) say('duplicate option');
    seen.add(normal);
  }
  const reasons = reasonsOf(q);
  if (reasons.length) {
    if (reasons.length !== options.length) say(`reason list has ${reasons.length} entries for ${options.length} options`);
    // Older banks label an option "Right" or "Correct." rather than "Correct:".
    // A list with no positive label at all is not evidence of a contradiction -
    // it is just an unlabelled list - so the label check only runs when at
    // least one option is explicitly marked right.
    const labels = reasons.map((r) => {
      const text = r.trim();
      // A label is followed by a separator ("Correct:", "Right —", "True.").
      // Without that rule, "Right-sizing" and "True filter" read as labels.
      if (/^(correct|right|true)(?=\s*[:.]\s|\s*[–—]\s|\s+-\s|\s*$)/i.test(text)) return 'correct';
      if (/^(wrong|incorrect|false)(?=\s*[:.]\s|\s*[–—]\s|\s+-\s|\s*$)/i.test(text)) return 'wrong';
      return 'unknown';
    });
    const marked = labels.map((x, i) => x === 'correct' ? i : -1).filter((i) => i >= 0).sort((a, b) => a - b);
    if (marked.length && marked.join(',') !== key.join(',')) {
      say(`reason labels mark ${marked.join(',')} correct, key marks ${key.join(',')}`);
    }
  }
}

const seedQuestions = [];
for (const file of fs.readdirSync(COURSES).filter((f) => f.endsWith('.json'))) {
  const bank = JSON.parse(fs.readFileSync(path.join(COURSES, file), 'utf8'));
  for (const mod of bank.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const q of lesson.questions || []) {
        const where = `${file} > ${lesson.title || '(untitled lesson)'}`;
        check(where, q);
        seedQuestions.push({ where, prompt: q.prompt, options: q.options, correct: q.correct, correctIndices: q.correctIndices });
      }
    }
  }
}

const db = new DatabaseSync(DB_PATH);
const dbRows = db.prepare(`
  SELECT c.slug, m.title AS module_title, l.title AS lesson_title, q.id, q.prompt, q.options,
         q.correct_index, q.correct_indices, q.option_reasons
    FROM questions q
    JOIN lessons l ON l.id = q.lesson_id
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
`).all();
db.close();
for (const row of dbRows) {
  check(`db:${row.slug} > ${row.lesson_title} #${row.id}`, {
    prompt: row.prompt,
    options: JSON.parse(row.options || '[]'),
    correct_index: row.correct_index,
    correct_indices: row.correct_indices,
    option_reasons: row.option_reasons,
  });
}

console.log(`checked ${seedQuestions.length} seed questions and ${dbRows.length} live questions`);
console.log(`blocking consistency errors: ${errors.length}`);
for (const e of errors.slice(0, 40)) console.log(`  ${e.where}: ${e.message}`);
if (JSON_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(ROOT, JSON_OUT)), { recursive: true });
  fs.writeFileSync(path.resolve(ROOT, JSON_OUT), JSON.stringify({ seedQuestions: seedQuestions.length, dbQuestions: dbRows.length, errors }, null, 2) + '\n', 'utf8');
}
process.exit(errors.length ? 1 : 0);
