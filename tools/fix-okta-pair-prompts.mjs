// Make every two-answer Okta item say that two answers are expected.
//
// The audit found six Okta questions whose key holds two options while the
// prompt never tells the learner to pick two. Four of them also open with the
// ungrammatical "A candidate evaluates two statements about X are examined",
// and one ends with a garbled "Which a candidate examines two statements...".
//
// The repair is rule-based and touches the prompt only: options, keys,
// per-option reasons and explanations are left alone. It runs over the seed
// banks and the live rows, so the two cannot drift apart.
//
//   1. "A candidate evaluates two statements about X are examined"
//        -> "Two statements about X are examined"
//   2. "Which a candidate examines two statements about X?"
//        -> "Which two statements about X are correct?"
//   3. any multi-answer item whose prompt carries no select-two hint
//        -> append " Select two options."
//
// Usage:
//   node tools/fix-okta-pair-prompts.mjs            # dry run
//   node tools/fix-okta-pair-prompts.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const APPLY = process.argv.includes('--apply');
const FILES = ['okta-oca', 'okta-ocp'];

const HINT = /select\s+(?:the\s+)?(?:two|three|all|two answers|the two)|choose\s+(?:two|three|all)|which\s+(?:two|three)|\(choose\s+(?:two|three)\)|two\s+answers/i;

function rewrite(prompt) {
  let p = String(prompt);
  const before = p;
  p = p.replace(/\bA candidate evaluates (two|three) statements about (.+?) are examined\b/gi, 'Two statements about $2 are examined');
  // Keep the original capitalisation of "which", because these prompts use it
  // mid-sentence after a comma as often as at the start of a question.
  p = p.replace(/\b([Ww])hich a candidate examines (two|three) statements about (.+?)\?/g,
    (_, w, n, subject) => `${w}hich ${n} statements about ${subject} are correct?`);
  if (p !== before) p = p.replace(/\s+/g, ' ').trim();
  return p;
}

const keyLength = (q) => {
  let ci = q.correctIndices ?? q.correct_indices;
  if (typeof ci === 'string') { try { ci = JSON.parse(ci); } catch { ci = null; } }
  if (Array.isArray(ci)) return ci.length;
  return 1;
};

const pending = [];
let seedChanged = 0;

for (const file of FILES) {
  const full = path.join(ROOT, 'seed', 'courses', `${file}.json`);
  const data = JSON.parse(fs.readFileSync(full, 'utf8'));
  let changed = 0;
  for (const m of data.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        if (keyLength(q) < 2) continue;
        const original = q.prompt;
        let next = rewrite(original);
        if (!HINT.test(next)) next = `${next.replace(/\s+$/, '')} Select two options.`;
        if (next === original) continue;
        q.prompt = next;
        pending.push({ file, from: original, to: next });
        changed += 1;
      }
    }
  }
  if (changed) {
    seedChanged += changed;
    if (APPLY) fs.writeFileSync(full, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  }
}

// The live rows are matched on the exact old prompt. A row that the seed no
// longer carries is left alone; the sync tool reports it if it ever matters.
const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
let dbChanged = 0;
let dbMissing = 0;
const update = db.prepare('UPDATE questions SET prompt = ? WHERE prompt = ?');
db.exec('begin');
for (const row of pending) {
  const n = db.prepare('SELECT COUNT(*) AS n FROM questions WHERE prompt = ?').get(row.from).n;
  if (!n) { dbMissing += 1; continue; }
  if (APPLY) update.run(row.to, row.from);
  dbChanged += n;
}

// Two Okta questions had already been reworded in the database but not in the
// seed bank, so the exact-prompt match above cannot see them. Sweep the two
// Okta courses by rule as well, which catches any row in that state.
const liveRows = db.prepare(`
  SELECT q.id, q.prompt, q.correct_indices
    FROM questions q
    JOIN lessons l ON l.id = q.lesson_id
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
   WHERE c.exam_id IN ('OKTA-OCA', 'OKTA-OCP')
`).all();
for (const row of liveRows) {
  const n = keyLength({ correct_indices: row.correct_indices });
  if (n < 2) continue;
  const original = String(row.prompt);
  if (HINT.test(original)) continue;
  const next = `${rewrite(original).replace(/\s+$/, '')} Select two options.`;
  if (APPLY) db.prepare('UPDATE questions SET prompt = ? WHERE id = ?').run(next, row.id);
  dbChanged += 1;
}
if (APPLY) db.exec('commit'); else db.exec('rollback');

console.log({
  [APPLY ? 'seedPromptsRewritten' : 'seedPromptsToRewrite']: seedChanged,
  [APPLY ? 'dbRowsUpdated' : 'dbRowsToUpdate']: dbChanged,
  seedRowsNotFoundInDb: dbMissing,
  applied: APPLY,
});
if (!APPLY) {
  for (const row of pending) console.log(`  ${row.file}: ${row.to.slice(0, 110)}`);
}
