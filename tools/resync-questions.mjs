// ===========================================================================
//  Push edited question text into an existing database.
//
//  `seed/build-seed.js` is additive: once a course exists it is never
//  re-imported, so fixing a typo or rewriting a bad option in the content files
//  would otherwise require --force, which wipes every learner's progress.
//
//  This tool updates the questions that already exist, matching on the prompt
//  text (prompts are unique - the validator enforces it), and leaves users,
//  enrolments, lesson progress, task progress, quiz attempts, flashcard reviews
//  and activity completely untouched.
//
//  Usage:
//      node tools/resync-questions.mjs            # show what would change
//      node tools/resync-questions.mjs --write    # apply
//
//  A question whose answer index moved in the content file is REFUSED, never
//  applied, because that would silently change which option is correct.
//
//  Read-only unless --write is passed.
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { all, closeDb, getDb, get, run, tx } from '../src/db.js';

const SEED = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'seed');
const RAW = path.join(SEED, 'raw');
const COURSES_DIR = path.join(SEED, 'courses');
const WRITE = process.argv.includes('--write');

const read = (name) => JSON.parse(fs.readFileSync(path.join(RAW, `${name}.json`), 'utf8'));
const reasonText = (reasons, i) => {
  if (!Array.isArray(reasons)) return '';
  const v = reasons[i];
  return typeof v === 'string' ? v.replace(/^CORRECT:\s*/i, '').trim() : '';
};
// Same normalisation the seeder applies, so the two agree byte for byte.
const reasonList = (reasons, optionCount) => {
  if (!Array.isArray(reasons) || reasons.length !== optionCount) return '[]';
  return JSON.stringify(reasons.map((r) => String(r).replace(/^(?:CORRECT|WRONG):\s*/i, '').trim()));
};

// prompt -> { options, correct, difficulty, explanation, optionReasons, where }
const fromFiles = new Map();
const duplicates = [];
const conflicts = [];

function add(q, explanation, reasons, where) {
  const prompt = q.prompt ?? q.q;
  const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
  if (typeof prompt !== 'string' || !Array.isArray(q.options) || !Number.isInteger(correct)) return;
  const difficulty = Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5 ? q.difficulty : 3;
  const entry = {
    options: q.options,
    correct,
    difficulty,
    explanation: explanation || '',
    optionReasons: reasonList(reasons, q.options.length),
    where,
  };
  if (fromFiles.has(prompt)) {
    const prev = fromFiles.get(prompt);
    if (prev.correct !== correct) duplicates.push({ prompt, where, prev });
    return;
  }
  fromFiles.set(prompt, entry);
}

// --- courses ---
for (const f of fs.readdirSync(COURSES_DIR).filter((x) => x.endsWith('.json')).sort()) {
  const def = JSON.parse(fs.readFileSync(path.join(COURSES_DIR, f), 'utf8'));
  for (const m of def.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) add(q, q.explanation, q.optionReasons, `seed/courses/${f}`);
    }
  }
}

// --- raw banks ---
const ENRICH = read('SECTION_ENRICHMENTS');
for (const day of read('STUDY_PLAN')) {
  for (const s of day.sections || []) {
    for (const q of s.quiz || []) {
      const reasons = (ENRICH[s.id] || {}).existingQuizReasons || {};
      add(q, reasonText(reasons[q.id], q.correct) || q.explanation, reasons[q.id], `STUDY_PLAN ${s.id}/${q.id}`);
    }
  }
}
for (const [secId, val] of Object.entries(ENRICH)) {
  for (const q of val.extraQuiz || []) add(q, q.explanation, q.optionReasons, `SECTION_ENRICHMENTS ${secId}`);
}

// --- compare against the database ---
getDb();
const rows = all('SELECT id, prompt, options, correct_index, difficulty, explanation, option_reasons FROM questions ORDER BY id');

let same = 0;
const changes = [];
const missing = [];

for (const r of rows) {
  const want = fromFiles.get(r.prompt);
  if (!want) {
    missing.push(r);
    continue;
  }
  if (want.correct !== r.correct_index) {
    conflicts.push({ row: r, want });
    continue;
  }
  const wantOpts = JSON.stringify(want.options);
  const wantDiff = want.difficulty;
  const wantExp = want.explanation;
  const wantReasons = want.optionReasons;
  const haveReasons = r.option_reasons || '[]';
  if (wantOpts === r.options && wantDiff === r.difficulty && wantExp === r.explanation && wantReasons === haveReasons) {
    same++;
    continue;
  }
  changes.push({ row: r, want, wantOpts, optsChanged: wantOpts !== r.options,
    diffChanged: wantDiff !== r.difficulty, expChanged: wantExp !== r.explanation,
    reasonsChanged: wantReasons !== haveReasons });
}

console.log(`\ncontent files contain ${fromFiles.size} unique question prompt(s)`);
console.log(`database holds ${rows.length} question(s)\n`);
console.log(`  already up to date : ${same}`);
console.log(`  to update          : ${changes.length}`);
console.log(`  not found in files : ${missing.length}   (stale rows; nothing to do)`);
console.log(`  REFUSED (answer moved): ${conflicts.length}`);
if (duplicates.length) console.log(`  duplicate prompts in files: ${duplicates.length}`);

if (changes.length) {
  console.log('\nchanges:');
  for (const c of changes.slice(0, 10)) {
    const tags = [c.optsChanged && 'options', c.diffChanged && 'difficulty', c.expChanged && 'explanation', c.reasonsChanged && 'reasons']
      .filter(Boolean).join(' + ');
    console.log(`  #${c.row.id} [${tags}] ${c.row.prompt.slice(0, 66)}`);
  }
  if (changes.length > 10) console.log(`  ... and ${changes.length - 10} more`);
}

if (conflicts.length) {
  console.log('\nREFUSED - these would change which option is correct:');
  for (const c of conflicts.slice(0, 10)) {
    console.log(`  #${c.row.id} ${c.row.prompt.slice(0, 66)}`);
    console.log(`     database has correct_index ${c.row.correct_index}, content file says ${c.want.correct} (${c.want.where})`);
  }
}

if (!WRITE) {
  console.log('\nDry run. Re-run with --write to apply.\n');
  closeDb();
  process.exit(conflicts.length ? 1 : 0);
}

tx(() => {
  for (const c of changes) {
    run(
      'UPDATE questions SET options = ?, correct_index = ?, difficulty = ?, explanation = ?, option_reasons = ? WHERE id = ?',
      c.wantOpts, c.want.correct, c.want.difficulty, c.want.explanation, c.want.optionReasons, c.row.id,
    );
  }
});

console.log(`\nUpdated ${changes.length} question(s). Learner progress untouched.`);
if (conflicts.length) console.log(`Left ${conflicts.length} refused question(s) as they were.`);
console.log('');
closeDb();
process.exit(conflicts.length ? 1 : 0);
