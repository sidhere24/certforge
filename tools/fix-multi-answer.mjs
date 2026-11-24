// ===========================================================================
//  Promote "select N" items into true multiple-response questions.
//
//  WHY THIS EXISTS
//  362 questions in the bank ask "Which two ..." and carry exactly two
//  Correct-labelled reasons, but have no correctIndices. The app therefore keys
//  them as single-select: a learner who picks the second correct option is marked
//  wrong, and the other right answer is never revealed. The content was authored
//  as multi-answer; only the key shape is missing.
//
//  WHAT IT DOES
//  For each question whose prompt asks for N answers:
//    - collects the Correct-labelled reason indexes
//    - if that count equals N (and N >= 2), writes correctIndices = those
//      indexes and correct = the first of them
//    - otherwise reports the question and leaves it alone
//  Seeds are updated; with --db the same change is applied to the live rows.
//
//  Usage:
//    node tools/fix-multi-answer.mjs              # report
//    node tools/fix-multi-answer.mjs --write      # seed files
//    node tools/fix-multi-answer.mjs --write --db # seed files + database
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'seed', 'courses');
const DB_PATH = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const WRITE = process.argv.includes('--write');
const DB = process.argv.includes('--db');

const LABEL = /^(incorrect|correct|right|wrong|true|false)(?=\s*[:.,]\s|\s+[-–—]\s|\s*$)/i;
const isC = (l) => l === 'correct' || l === 'right' || l === 'true';
const WORD = { two: 2, three: 3, four: 4, '2': 2, '3': 3, '4': 4 };

function requested(prompt) {
  const p = String(prompt || '');
  const patterns = [
    /\b(?:select|choose|pick)\s+(?:the\s+)?(two|three|four|2|3|4)\b/i,
    /\bwhich\s+(two|three)\b/i,
    /\(\s*(?:choose|select)\s+(two|three|2|3)\s*\)/i,
  ];
  for (const re of patterns) {
    const m = p.match(re);
    if (m) return WORD[m[1].toLowerCase()] || 0;
  }
  return 0;
}

const promotions = [];
const mismatches = [];

for (const f of fs.readdirSync(DIR).filter((n) => n.endsWith('.json'))) {
  const p = path.join(DIR, f);
  let def;
  try { def = JSON.parse(fs.readFileSync(p, 'utf8')); } catch { continue; }
  let changed = 0;

  for (const mod of def.modules || []) for (const lesson of mod.lessons || []) for (const q of lesson.questions || []) {
    const options = Array.isArray(q.options) ? q.options : [];
    const reasons = Array.isArray(q.optionReasons) ? q.optionReasons : [];
    if (reasons.length !== options.length || options.length < 3) continue;
    const n = requested(q.prompt);
    if (n < 2) continue;
    if (Array.isArray(q.correctIndices) && q.correctIndices.length > 1) continue;

    const marked = reasons
      .map((r, i) => { const m = String(r).trim().match(LABEL); return m && isC(m[1].toLowerCase()) ? i : -1; })
      .filter((i) => i >= 0)
      .sort((a, b) => a - b);

    if (marked.length !== n) {
      mismatches.push({ file: f, prompt: q.prompt, asks: n, marked: marked.length });
      continue;
    }
    if (marked.length >= options.length) continue; // needs at least one wrong option

    const indices = marked;
    promotions.push({ file: f, prompt: q.prompt, indices });
    if (WRITE) {
      q.correctIndices = indices;
      q.correct = indices[0];
      changed += 1;
    }
  }

  if (WRITE && changed) fs.writeFileSync(p, JSON.stringify(def, null, 2) + '\n', 'utf8');
}

console.log(`multi-answer items to promote: ${promotions.length}`);
console.log(`questions that ask for N but mark a different number: ${mismatches.length}`);
const byFile = {};
for (const x of promotions) byFile[x.file] = (byFile[x.file] || 0) + 1;
for (const [f, n] of Object.entries(byFile).sort((a, b) => b[1] - a[1]).slice(0, 12)) {
  console.log(`  ${String(n).padStart(3)}  ${f}`);
}
if (mismatches.length) {
  console.log('\nMISMATCHES (left alone - the reason labels do not agree with the prompt):');
  for (const m of mismatches.slice(0, 12)) console.log(`  asks ${m.asks}, marks ${m.marked} :: ${String(m.prompt).slice(0, 80)}`);
}

if (!WRITE) {
  console.log('\nDry run. Add --write (and --db to update the live rows).');
  process.exit(0);
}

if (DB) {
  const db = new DatabaseSync(DB_PATH);
  const upd = db.prepare('UPDATE questions SET correct_index = ?, correct_indices = ? WHERE prompt = ?');
  let n = 0;
  db.exec('BEGIN IMMEDIATE');
  try {
    for (const p of promotions) n += upd.run(p.indices[0], JSON.stringify(p.indices), p.prompt).changes;
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    console.error('rolled back:', e.message);
    process.exit(1);
  }
  db.close();
  console.log(`\ndatabase rows updated: ${n}`);
}
