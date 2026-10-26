// ===========================================================================
//  Rebalance answer positions across all seed content.
//
//  WHY: 56% of correct answers currently sit in option 1, and option 4 is
//  almost never right. A student who always picks the first option scores 56%
//  without reading a single question - against a 70% pass mark and 25% random
//  chance. The quiz measures nothing.
//
//  WHAT IT DOES: for every question, moves the correct answer to a balanced
//  target position and shuffles the other options into the free slots. The
//  correct ANSWER TEXT never changes - only where it sits.
//
//  Three arrays are position-aligned with the options and MUST move together,
//  or the content would be corrupted:
//     - questions[].options            (every source)
//     - extraQuiz[].optionReasons      (SECTION_ENRICHMENTS)
//     - existingQuizReasons[qid]       (SECTION_ENRICHMENTS, keyed by question id)
//
//  Usage:
//      node tools/rebalance-answers.mjs            # dry run, changes nothing
//      node tools/rebalance-answers.mjs --write    # apply
//      node tools/rebalance-answers.mjs --write --only=sc-401-information-protection-compliance
//                                                  # apply to one course file (by file
//                                                  # name or slug); everything else is
//                                                  # left byte-for-byte untouched
//
//  It refuses to write if any safety check fails.
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const WRITE = process.argv.includes('--write');

// Optional filter: `--only=<name>[,<name>...]` restricts the run to the named
// course files or slugs (e.g. --only=sc-401-information-protection-compliance).
// Without it the whole library is rebalanced, which is the original behaviour.
const onlyArg = process.argv.find((a) => a.startsWith('--only='));
const ONLY = onlyArg
  ? onlyArg.slice('--only='.length).split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
  : null;
const selected = (...names) => ONLY === null || names.some((n) => ONLY.includes(String(n).toLowerCase()));

const COURSES_DIR = path.join(ROOT, 'seed', 'courses');
const STUDY_PLAN_PATH = path.join(ROOT, 'seed', 'raw', 'STUDY_PLAN.json');
const ENRICH_PATH = path.join(ROOT, 'seed', 'raw', 'SECTION_ENRICHMENTS.json');

// ---- distribution accounting ---------------------------------------------
const before = { first: 0, total: 0 };
const after = { first: 0, total: 0 };
const beforeByPos = {};
const afterByPos = {};
const bump = (store, pos) => { store[pos] = (store[pos] || 0) + 1; };

// ---- balanced target selection -------------------------------------------
// Counted per option-count so each group (4-option, 3-option, ...) ends even.
const counter = {};
function nextTarget(n) {
  const t = (counter[n] || 0) % n;
  counter[n] = (counter[n] || 0) + 1;
  return t;
}

// Move the item at `correct` to `target`, keeping the rest in their original
// relative order. Identical logic is applied to options and to reason arrays.
function moveCorrectTo(arr, correct, target) {
  const rest = arr.filter((_, i) => i !== correct);
  const out = [];
  let r = 0;
  for (let i = 0; i < arr.length; i += 1) out.push(i === target ? arr[correct] : rest[r++]);
  return out;
}

const sameMembers = (a, b) => JSON.stringify([...a].map(String).sort()) === JSON.stringify([...b].map(String).sort());

const problems = [];
const sounds = [];

// Shuffle one question in place. Returns the mapping, or null if unusable.
function rebalance(q, label) {
  const options = q.options;
  if (!Array.isArray(options) || options.length < 2) {
    problems.push(`${label}: needs at least 2 options`);
    return null;
  }
  const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
  if (!Number.isInteger(correct) || correct < 0 || correct >= options.length) {
    problems.push(`${label}: "correct" out of range (${JSON.stringify(q.correct ?? q.correct_index)})`);
    return null;
  }

  const original = options.slice();
  const answerText = options[correct];
  const target = nextTarget(options.length);

  before.total += 1;
  if (correct === 0) before.first += 1;
  bump(beforeByPos, correct);

  // Where each option ends up. A multiple-response item's set of correct
  // positions, and the reasons that belong to the options, have to travel
  // with them.
  const movedTo = new Array(options.length).fill(0);
  {
    for (let i = 0; i < original.length; i += 1) {
      if (i === correct) { movedTo[i] = target; continue; }
      // Its rank among the options that are not the correct one.
      const rank = i - (i > correct ? 1 : 0);
      // The r-th free slot: at "rank" when the target sits later, else one on.
      movedTo[i] = rank < target ? rank : rank + 1;
    }
  }

  q.options = moveCorrectTo(original, correct, target);
  q.correct = target;

  if (Array.isArray(q.correctIndices) && q.correctIndices.length > 1) {
    q.correctIndices = q.correctIndices.map((n) => movedTo[Number(n)]).filter((n) => Number.isInteger(n)).sort((a, b) => a - b);
    if (q.correctIndices[0] !== q.correct) q.correct = q.correctIndices[0];
  }
  if (Array.isArray(q.optionReasons) && q.optionReasons.length === original.length) {
    // movedTo[i] is the NEW slot of OLD option i, so the reason travels
    // forward: new[movedTo[i]] = old[i]. Writing
    // `original.map((_, i) => old[movedTo[i]])` applies the inverse
    // permutation and silently mislabels every option (the bug that
    // scrambled the four entrance-exam banks on 2026-10-26).
    const oldReasons = q.optionReasons.slice();
    const newReasons = new Array(oldReasons.length);
    for (let i = 0; i < oldReasons.length; i += 1) newReasons[movedTo[i]] = oldReasons[i];
    q.optionReasons = newReasons;
    // `r` is a legacy alias that several entrance-exam banks keep in step with
    // optionReasons; if only one of the two moved, the two arrays would
    // disagree about which option each reason describes.
    if (Array.isArray(q.r) && q.r.length === original.length) q.r = newReasons.slice();
  }

  after.total += 1;
  if (target === 0) after.first += 1;
  bump(afterByPos, target);

  // --- safety net: refuse to corrupt the content -------------------------
  if (q.options[target] !== answerText) throw new Error(`SAFETY: correct answer text changed at ${label}`);
  if (q.options.length !== original.length) throw new Error(`SAFETY: option count changed at ${label}`);
  if (!sameMembers(q.options, original)) throw new Error(`SAFETY: options gained or lost at ${label}`);

  // The reason list is position-aligned with the options, so the label on each
  // reason has to land on the option the key marks. If the arrays were moved
  // with the wrong permutation this fires and nothing is written.
  const reasons = Array.isArray(q.optionReasons) ? q.optionReasons : (Array.isArray(q.r) ? q.r : []);
  if (reasons.length === q.options.length) {
    const labelOf = (r) => {
      const text = String(r).trim();
      if (/^(correct|right|true)(?=\s*[:.]\s|\s*[–—]\s|\s+-\s|\s*$)/i.test(text)) return 'correct';
      if (/^(wrong|incorrect|false)(?=\s*[:.]\s|\s*[–—]\s|\s+-\s|\s*$)/i.test(text)) return 'wrong';
      return 'unknown';
    };
    const marked = reasons.map((r, i) => (labelOf(r) === 'correct' ? i : -1)).filter((i) => i >= 0).sort((a, b) => a - b);
    const key = Array.isArray(q.correctIndices) && q.correctIndices.length > 1
      ? [...q.correctIndices].sort((a, b) => a - b)
      : [q.correct];
    if (marked.length && marked.join(',') !== key.join(',')) {
      throw new Error(`SAFETY: reason labels mark ${marked.join(',')} but the key marks ${key.join(',')} at ${label}`);
    }
  }

  return { correctOld: correct, target, size: original.length };
}

// =========================================================================
// 1. seed/courses/*.json
// =========================================================================
const courseFiles = fs.readdirSync(COURSES_DIR).filter((f) => f.endsWith('.json')).sort();
const courseDocs = [];
for (const file of courseFiles) {
  const p = path.join(COURSES_DIR, file);
  const def = JSON.parse(fs.readFileSync(p, 'utf8'));
  if (!selected(file, file.replace(/\.json$/i, ''), def.slug)) continue;
  let n = 0;
  (def.modules || []).forEach((mod, mi) => (mod.lessons || []).forEach((lesson, li) => {
    (lesson.questions || []).forEach((q, qi) => {
      if (rebalance(q, `${file} > module ${mi + 1} > lesson ${li + 1} > question ${qi + 1}`)) n += 1;
    });
  }));
  sounds.push(`  ${file.padEnd(52)} ${n} questions`);
  courseDocs.push({ path: p, def });
}
console.log(`\n== courses ==${ONLY ? `  (filtered: ${ONLY.join(', ')})` : ''}`);
for (const s of sounds) console.log(s);

// =========================================================================
// 2. seed/raw/STUDY_PLAN.json  (record the mapping for the reason arrays)
// =========================================================================
const plan = JSON.parse(fs.readFileSync(STUDY_PLAN_PATH, 'utf8'));
const reasonPlan = new Map(); // question id -> { correctOld, target, size }
let planCount = 0;
for (const day of (selected('STUDY_PLAN.json', 'study_plan') ? plan : [])) {
  for (const sec of day.sections || []) {
    (sec.quiz || []).forEach((q, qi) => {
      const res = rebalance(q, `${sec.id || 'section'} question ${qi + 1} (study plan)`);
      if (res) { reasonPlan.set(q.id, res); planCount += 1; }
    });
  }
}
console.log(`\n== raw ==\n  STUDY_PLAN.json${' '.repeat(37)} ${planCount} questions`);

// =========================================================================
// 3. seed/raw/SECTION_ENRICHMENTS.json
//    - extraQuiz: shuffle options + correct + optionReasons together
//    - existingQuizReasons: apply the SAME mapping computed for the study-plan
//      question with that id, so the reasons stay aligned with the options.
// =========================================================================
const enrich = JSON.parse(fs.readFileSync(ENRICH_PATH, 'utf8'));
let extraCount = 0;
let reasonCount = 0;
let reasonMismatch = 0;

for (const [secId, val] of Object.entries(selected('SECTION_ENRICHMENTS.json', 'section_enrichments') ? enrich : {})) {
  // -- existingQuizReasons --
  if (val.existingQuizReasons && typeof val.existingQuizReasons === 'object') {
    for (const [qid, reasons] of Object.entries(val.existingQuizReasons)) {
      const plan2 = reasonPlan.get(qid);
      if (!plan2 || !Array.isArray(reasons)) continue;
      if (reasons.length !== plan2.size) {
        reasonMismatch += 1;
        problems.push(`${secId}.existingQuizReasons["${qid}"]: ${reasons.length} reasons for ${plan2.size} options`);
        continue;
      }
      const answerReason = reasons[plan2.correctOld];
      const moved = moveCorrectTo(reasons, plan2.correctOld, plan2.target);
      if (moved[plan2.target] !== answerReason) throw new Error(`SAFETY: reason for ${qid} lost alignment`);
      if (!sameMembers(moved, reasons)) throw new Error(`SAFETY: reasons changed as a set for ${qid}`);
      val.existingQuizReasons[qid] = moved;
      reasonCount += 1;
    }
  }

  // -- extraQuiz --
  (val.extraQuiz || []).forEach((q, qi) => {
    const res = rebalance(q, `${secId} extraQuiz ${qi + 1}`);
    if (!res) return;
    extraCount += 1;
    if (Array.isArray(q.optionReasons)) {
      if (q.optionReasons.length !== q.options.length) {
        reasonMismatch += 1;
        problems.push(`${secId} extraQuiz ${qi + 1}: ${q.optionReasons.length} reasons for ${q.options.length} options`);
      } else {
        const answerReason = q.optionReasons[res.correctOld];
        const moved = moveCorrectTo(q.optionReasons, res.correctOld, res.target);
        if (moved[res.target] !== answerReason) throw new Error(`SAFETY: optionReasons lost alignment in ${secId} #${qi + 1}`);
        q.optionReasons = moved;
      }
    }
  });
}
console.log(`  SECTION_ENRICHMENTS.json${' '.repeat(27)} ${extraCount} questions`);
console.log(`  aligned reason arrays moved${' '.repeat(21)} ${reasonCount + extraCount}`);

// =========================================================================
// Report
// =========================================================================
const pct = (n, d) => (d ? `${Math.round((n / d) * 100)}%` : '0%');
const row = (label, store, first, total) => {
  const parts = Object.keys(store).sort((a, b) => a - b).map((k) => `option ${Number(k) + 1}: ${pct(store[k], total)}`);
  return `  ${label.padEnd(10)} ${String(total).padStart(4)} questions   ${parts.join('   ')}`;
};

console.log('\n== answer position spread ==');
console.log(row('before', beforeByPos, before.first, before.total));
console.log(row('after', afterByPos, after.first, after.total));

console.log('\n== the headline metric ==');
console.log(`  always picking option 1 scored  ${pct(before.first, before.total)}`);
console.log(`  always picking option 1 now scores ${pct(after.first, after.total)}   (random chance is 25%)`);

if (problems.length) {
  console.log(`\n== warnings (${problems.length}) ==`);
  for (const p of problems.slice(0, 10)) console.log(`  [warn] ${p}`);
  if (reasonMismatch) console.log(`  (${reasonMismatch} reason-array length mismatches left untouched)`);
}

if (!WRITE) {
  console.log('\nDRY RUN - nothing written. Re-run with --write to apply.\n');
  process.exit(0);
}

let wrote = 0;
for (const { path: p, def } of courseDocs) { fs.writeFileSync(p, `${JSON.stringify(def, null, 2)}\n`); wrote += 1; }
if (selected('STUDY_PLAN.json', 'study_plan')) { fs.writeFileSync(STUDY_PLAN_PATH, `${JSON.stringify(plan, null, 2)}\n`); wrote += 1; }
if (selected('SECTION_ENRICHMENTS.json', 'section_enrichments')) { fs.writeFileSync(ENRICH_PATH, `${JSON.stringify(enrich, null, 2)}\n`); wrote += 1; }
console.log(`\nWROTE ${wrote} file(s). Re-run tools/validate-content.mjs to confirm.\n`);
