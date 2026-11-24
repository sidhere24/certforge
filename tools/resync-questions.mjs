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
//      node tools/resync-questions.mjs --write --reasons-only
//          # apply ONLY per-option notes (never options, answer index,
//          # difficulty or summary) - used when adding explanations to
//          # questions that already exist
//      node tools/resync-questions.mjs --write --only "<prompt prefix>"
//          # apply only questions whose prompt starts with the prefix
//      node tools/resync-questions.mjs --write --allow-answer-change --only "..."
//          # deliberately correct the option marked correct. Requires --only.
//          # Every move is printed with both option texts.
//
//  A question whose answer index moved in the content file is REFUSED, never
//  applied, because that would silently change which option is correct. The
//  single exception is an explicit --allow-answer-change run, which must name
//  the questions with --only so it can never apply a blanket move.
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
// Scope this run to explanation-only changes (the per-option reason list).
// Used when adding notes to questions that already exist: it cannot touch the
// options, the answer index, the difficulty or the summary, so it can never
// collide with a content rewrite that is still in flight in another course file
// while the same database is being updated.
const REASONS_ONLY = process.argv.includes('--reasons-only');
// --only <prompt prefix> (repeatable) limits a run to named questions.
const ONLY = [];
for (let i = 0; i < process.argv.length; i++) {
  if (process.argv[i] === '--only' && process.argv[i + 1] && !process.argv[i + 1].startsWith('--')) ONLY.push(process.argv[i + 1]);
}
const inScope = (prompt) => !ONLY.length || ONLY.some((p) => String(prompt).startsWith(p));
// Deliberate answer corrections. Refusing every answer move is the right default,
// but a question whose marked answer contradicts its own explanation is a real
// defect, and leaving the file and the database disagreeing would make this tool
// report a phantom conflict for ever. So a move can be applied, but only when the
// caller says so explicitly AND names the questions with --only. Never blanket.
const ALLOW_ANSWER_CHANGE = process.argv.includes('--allow-answer-change');
if (ALLOW_ANSWER_CHANGE && !ONLY.length) {
  console.error('--allow-answer-change requires --only <prompt prefix>. Refusing to blanket-apply answer moves.');
  process.exit(2);
}

const read = (name) => JSON.parse(fs.readFileSync(path.join(RAW, `${name}.json`), 'utf8'));
// The database stores plain prose. The review screen frames each reason under
// its own heading ("Why A is correct" / "Why the other options are wrong"), so a
// stored label is redundant - and a PARTIAL strip is worse than none: when the
// answer keeps no label but distractors keep "Incorrect:", the key is visible
// without answering. Every writer must therefore strip the full label set.
const LABEL_PREFIX = /^(?:correct|incorrect|right|wrong|true|false)\s*[:.\-–—]\s*/i;
const reasonText = (reasons, i) => {
  if (!Array.isArray(reasons)) return '';
  const v = reasons[i];
  return typeof v === 'string' ? v.replace(LABEL_PREFIX, '').trim() : '';
};
// Same normalisation the seeder applies, so the two agree byte for byte.
const reasonList = (reasons, optionCount) => {
  if (!Array.isArray(reasons) || reasons.length !== optionCount) return '[]';
  return JSON.stringify(reasons.map((r) => String(r).replace(LABEL_PREFIX, '').trim()));
};

// prompt -> { options, correct, difficulty, explanation, optionReasons, where }
const fromFiles = new Map();
const duplicates = [];
const conflicts = [];
const answerMoves = [];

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
    if (ALLOW_ANSWER_CHANGE && inScope(r.prompt)) answerMoves.push({ row: r, want });
    else conflicts.push({ row: r, want });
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

// --only narrows the run to named questions; --reasons-only narrows it to notes.
const scoped = ONLY.length ? changes.filter((c) => inScope(c.row.prompt)) : changes;
const toApply = REASONS_ONLY
  ? scoped.filter((c) => c.reasonsChanged && !c.optsChanged && !c.diffChanged && !c.expChanged)
  : scoped;
const skipped = changes.length - toApply.length;

console.log(`  already up to date : ${same}`);
console.log(`  to update          : ${changes.length}`);
if (ONLY.length) console.log(`  in --only scope    : ${scoped.length}`);
if (REASONS_ONLY) {
  console.log(`  reasons-only scope : ${toApply.length}`);
  console.log(`  left alone (not just notes): ${skipped}`);
} else if (ONLY.length) {
  console.log(`  left alone (outside --only): ${skipped}`);
}
console.log(`  not found in files : ${missing.length}   (stale rows; nothing to do)`);
console.log(`  REFUSED (answer moved): ${conflicts.length}`);
if (answerMoves.length) console.log(`  ANSWER MOVES (explicitly allowed): ${answerMoves.length}`);
if (duplicates.length) console.log(`  duplicate prompts in files: ${duplicates.length}`);

if (toApply.length) {
  console.log('\nchanges:');
  for (const c of toApply.slice(0, 10)) {
    const tags = [c.optsChanged && 'options', c.diffChanged && 'difficulty', c.expChanged && 'explanation', c.reasonsChanged && 'reasons']
      .filter(Boolean).join(' + ');
    console.log(`  #${c.row.id} [${tags}] ${c.row.prompt.slice(0, 66)}`);
  }
  if (toApply.length > 10) console.log(`  ... and ${toApply.length - 10} more`);
}

if (answerMoves.length) {
  const L = 'ABCDEFGH';
  console.log('\nANSWER MOVES - the option marked correct is changing:');
  for (const m of answerMoves) {
    let rowOpts = [];
    try { rowOpts = JSON.parse(m.row.options); } catch { /* leave empty */ }
    console.log(`  #${m.row.id} ${m.row.prompt.slice(0, 66)}`);
    console.log(`     was ${L[m.row.correct_index]}) ${String(rowOpts[m.row.correct_index] || '').slice(0, 70)}`);
    console.log(`     now ${L[m.want.correct]}) ${String(m.want.options[m.want.correct] || '').slice(0, 70)}`);
  }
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
  process.exit(conflicts.length && !REASONS_ONLY && !ONLY.length ? 1 : 0);
}

tx(() => {
  for (const c of toApply) {
    run(
      'UPDATE questions SET options = ?, correct_index = ?, difficulty = ?, explanation = ?, option_reasons = ? WHERE id = ?',
      c.wantOpts, c.want.correct, c.want.difficulty, c.want.explanation, c.want.optionReasons, c.row.id,
    );
  }
  for (const m of answerMoves) {
    run(
      'UPDATE questions SET options = ?, correct_index = ?, difficulty = ?, explanation = ?, option_reasons = ? WHERE id = ?',
      JSON.stringify(m.want.options), m.want.correct, m.want.difficulty, m.want.explanation, m.want.optionReasons, m.row.id,
    );
  }
});

console.log(`\nUpdated ${toApply.length} question(s). Learner progress untouched.`);
if (answerMoves.length) console.log(`Applied ${answerMoves.length} explicitly allowed answer move(s).`);
if (skipped) console.log(`Left ${skipped} question(s) alone (outside the requested scope).`);
if (conflicts.length) console.log(`Left ${conflicts.length} refused question(s) as they were.`);
console.log('');
closeDb();
process.exit(conflicts.length && !REASONS_ONLY && !ONLY.length ? 1 : 0);
