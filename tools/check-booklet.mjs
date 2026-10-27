// Gate for the shared scenario booklets.
//
// A booklet is the one product where a wrong key cannot be caught by reading a
// single question: the learner has to hold several documents in their head and
// the item is only answerable if the pack actually contains the fact. This
// script checks the three things that can be checked without a subject-matter
// expert:
//
//   1. the seed file is structurally sound (tabs, keys, reasons, counts);
//   2. the database row matches the seed, so the page cannot serve an older or
//      a truncated pack;
//   3. the shared scorer marks the key right and a distractor wrong, including
//      the "select two" items, which are the easiest to publish as single
//      answer by accident.
//
// Usage: node tools/check-booklet.mjs
// Exit code 1 on any failure.
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { isAnswerRight } from '../src/scoring.js';

const failures = [];
const fail = (msg) => failures.push(msg);

const data = JSON.parse(fs.readFileSync('seed/raw/SCENARIO_BOOKLETS.json', 'utf8'));
const booklets = Array.isArray(data.booklets) ? data.booklets : [];
if (!booklets.length) fail('SCENARIO_BOOKLETS.json has no booklets');

const db = new DatabaseSync(path.resolve('data/lms.db'), { readOnly: true });

for (const [bi, b] of booklets.entries()) {
  const label = `booklet ${bi + 1} (${b.exam})`;
  if (!b.exam) fail(`${label}: no exam`);
  if (!String(b.title || '').trim()) fail(`${label}: no title`);
  if (!String(b.intro || '').trim()) fail(`${label}: no intro (the learner must be told this is an original mock pack)`);
  if (!Array.isArray(b.tabs) || b.tabs.length < 2) fail(`${label}: fewer than two documents`);
  for (const [ti, tab] of (b.tabs || []).entries()) {
    if (!String(tab.title || '').trim()) fail(`${label}: document ${ti + 1} has no title`);
    if (String(tab.body || '').trim().length < 120) fail(`${label}: document "${tab.title}" is too thin to be a scenario source`);
  }
  if (!Array.isArray(b.questions) || b.questions.length < 5) fail(`${label}: fewer than five questions`);
  if (!Number.isInteger(b.passPct) || b.passPct < 1 || b.passPct > 100) fail(`${label}: passPct is not a percentage`);

  const prompts = new Set();
  let multi = 0;
  for (const [qi, q] of (b.questions || []).entries()) {
    const where = `${label} Q${qi + 1}`;
    if (prompts.has(q.prompt)) fail(`${where}: duplicate prompt`);
    prompts.add(q.prompt);
    if (!String(q.prompt || '').trim()) fail(`${where}: no prompt`);
    if (!Array.isArray(q.options) || q.options.length < 3) fail(`${where}: fewer than three options`);
    if (!Array.isArray(q.optionReasons) || q.optionReasons.length !== q.options.length) {
      fail(`${where}: optionReasons are not aligned with options`);
    }
    const key = Array.isArray(q.correctIndices) && q.correctIndices.length > 1
      ? q.correctIndices
      : [q.correct];
    if (Array.isArray(q.correctIndices) && q.correctIndices.length === 1) fail(`${where}: one-element correctIndices`);
    if (!key.every((k) => Number.isInteger(k) && k >= 0 && k < q.options.length)) fail(`${where}: key out of range`);
    if (new Set(key).size !== key.length) fail(`${where}: duplicate key index`);
    if (key.length > 1) {
      multi += 1;
      if (q.correct !== key[0]) fail(`${where}: correct does not mirror the first correct index`);
    }
    for (const k of key) {
      if (!/^Correct[:;\-–—.]/.test(q.optionReasons[k] || '')) fail(`${where}: keyed option ${k} does not start with "Correct:"`);
    }
    for (const [ri, reason] of q.optionReasons.entries()) {
      if (key.includes(ri) && /^Wrong[:;\-–—.]/.test(reason)) fail(`${where}: keyed option ${ri} is labelled "Wrong:"`);
      if (!key.includes(ri) && /^Correct[:;\-–—.]/.test(reason)) fail(`${where}: distractor ${ri} is labelled "Correct:"`);
      if (String(reason).length < 40) fail(`${where}: reason ${ri} is too short to teach anything`);
    }
    if (String(q.explanation || '').length < 200) fail(`${where}: explanation is shorter than 200 characters`);

    // The same scorer the app uses.
    const shape = { correct: q.correct, correctIndices: q.correctIndices };
    if (!isAnswerRight(shape, key)) fail(`${where}: the shared scorer rejects its own key`);
    const wrong = Array.from({ length: q.options.length }, (_, i) => i).filter((i) => !key.includes(i));
    if (wrong.length && isAnswerRight(shape, [...key.slice(0, -1), wrong[0]])) fail(`${where}: a distractor is accepted as part of the key set`);
    if (!wrong.length && key.length === q.options.length) fail(`${where}: every option is correct`);
  }
  if (!multi) fail(`${label}: no "select two" item, so the multi-answer path is not exercised`);
}

const rows = db.prepare("SELECT id, exam_id, title, tabs, questions, pass_pct, default_minutes, intro FROM case_studies WHERE kind = 'booklet' ORDER BY position, id").all();
if (rows.length !== booklets.length) fail(`database has ${rows.length} booklets, seed has ${booklets.length}`);
for (const [i, b] of booklets.entries()) {
  const row = rows.find((r) => r.title === b.title);
  if (!row) { fail(`database is missing booklet "${b.title}"`); continue; }
  const tabs = JSON.parse(row.tabs || '[]');
  const questions = JSON.parse(row.questions || '[]');
  if (tabs.length !== (b.tabs || []).length) fail(`"${b.title}": database has ${tabs.length} documents, seed has ${(b.tabs || []).length}`);
  if (questions.length !== (b.questions || []).length) fail(`"${b.title}": database has ${questions.length} questions, seed has ${(b.questions || []).length}`);
  if (row.pass_pct !== b.passPct) fail(`"${b.title}": database pass mark ${row.pass_pct}, seed ${b.passPct}`);
  if (row.default_minutes !== b.defaultMinutes) fail(`"${b.title}": database timer ${row.default_minutes}, seed ${b.defaultMinutes}`);
  if (!row.intro) fail(`"${b.title}": database intro is empty`);
}
if (!rows.length) fail('no booklet rows in the database (run node seed/build-seed.js)');

db.close();

if (failures.length) {
  console.error(`booklet check FAILED (${failures.length}):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
const qs = booklets.reduce((n, b) => n + b.questions.length, 0);
const multis = booklets.reduce((n, b) => n + b.questions.filter((q) => Array.isArray(q.correctIndices) && q.correctIndices.length > 1).length, 0);
console.log(`booklet check passed: ${booklets.length} booklet(s), ${qs} questions, ${multis} multi-answer, ${booklets.reduce((n, b) => n + b.tabs.length, 0)} documents.`);
