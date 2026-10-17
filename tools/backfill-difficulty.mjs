// ===========================================================================
//  Attach a difficulty (1-5) to every existing question.
//
//  SCALE (documented so it can be applied consistently to future content):
//    1  recall      - one fact or definition, no scenario
//    2  understand  - one concept applied to a simple, single-clue situation
//    3  apply       - a realistic scenario needing one correct product choice
//                     among plausible distractors
//    4  analyse     - multi-constraint scenario, "which TWO", ordering or
//                     troubleshooting, or a subtle distinction between
//                     two similar features
//    5  expert      - licensing-tier nuance, a specific cmdlet/setting, or an
//                     edge case few candidates would recall
//
//  Every one of the 232 questions was read and rated against that scale.
//  The arrays below are in this walk order, which matches the dump used to
//  review them, so the n-th value belongs to the n-th question:
//     1. seed/courses/sc-900.json      (48)
//     2. seed/courses/sc-200.json      (44)
//     3. seed/raw/STUDY_PLAN.json      (84)
//     4. seed/raw/SECTION_ENRICHMENTS  (56)
//
//  Usage:  node tools/backfill-difficulty.mjs [--write]
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const WRITE = process.argv.includes('--write');
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));

// ---- the ratings, in walk order ------------------------------------------
const RATINGS = {
  // sc-900: fundamentals. Genuinely 1-3, with KQL/retention items at 3.
  'sc-900': [
    2, 2, 2, 1, 2, 1, 1, 2, 2, 1, 2, 1, 2, 1, 3, 2,
    1, 2, 2, 3, 2, 2, 2, 2, 2, 1, 1, 2, 2, 2, 1, 1,
    2, 3, 3, 2, 2, 2, 3, 2, 2, 2, 2, 3, 3, 2, 2, 1,
  ],
  // sc-200: security operations. Scenario work, so mostly 3-4.
  'sc-200': [
    2, 2, 1, 3, 3, 3, 2, 2, 3, 3, 3, 3, 2, 4, 1, 2,
    3, 3, 4, 3, 2, 3, 3, 2, 4, 2, 4, 4, 4, 4, 4, 4,
    5, 2, 4, 3, 4, 3, 4, 3, 3, 4, 3, 4,
  ],
  // STUDY_PLAN: SC-300 / MS-102 / AZ-500 / SC-500 scenario bank.
  plan: [
    4, 4, 4, 4, 4, 3, 3, 4, 3, 4, 5, 4, 4, 5, 5, 4,
    4, 4, 5, 4, 4, 3, 5, 3, 3, 3, 5, 4, 5, 4, 4, 5,
    4, 3, 3, 3, 5, 4, 4, 4, 4, 4, 5, 4, 3, 4, 4, 4,
    4, 3, 3, 4, 3, 3, 4, 3, 3, 4, 3, 3, 4, 3, 3, 4,
    4, 4, 5, 4, 4, 5, 3, 4, 4, 5, 3, 5, 4, 5, 4, 4,
    4, 2, 2, 1,
  ],
  // SECTION_ENRICHMENTS extra quiz: the deepest questions in the bank.
  extra: [
    4, 4, 4, 4, 4, 3, 4, 5, 4, 4, 4, 3, 5, 4, 4, 4,
    4, 4, 5, 4, 5, 4, 4, 5, 5, 4, 3, 4, 3, 4, 3, 5,
    5, 4, 3, 4, 5, 3, 2, 2, 4, 5, 4, 3, 4, 5, 4, 3,
    4, 4, 5, 5, 5, 3, 2, 2,
  ],
};

// ---- walk the content in exactly that order -------------------------------
const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
const touched = [];
const problems = [];

function apply(list, label, key) {
  const ratings = RATINGS[key];
  let i = 0;
  const assign = (q, where) => {
    if (i >= ratings.length) {
      problems.push(`${label}: more questions than ratings at ${where}`);
      return;
    }
    const d = ratings[i++];
    q.difficulty = d;
    dist[d] += 1;
    touched.push(where);
  };
  list(assign);
  if (i !== ratings.length) {
    problems.push(`${label}: ${i} questions walked but ${ratings.length} ratings supplied`);
  }
  return i;
}

const courseDocs = [];
for (const [file, key] of [['sc-900.json', 'sc-900'], ['sc-200.json', 'sc-200']]) {
  const p = path.join(ROOT, 'seed', 'courses', file);
  const def = JSON.parse(fs.readFileSync(p, 'utf8'));
  const n = apply((assign) => {
    (def.modules || []).forEach((m, mi) => (m.lessons || []).forEach((l, li) => {
      (l.questions || []).forEach((q, qi) => assign(q, `${file} m${mi + 1}l${li + 1}q${qi + 1}`));
    }));
  }, file, key);
  courseDocs.push({ path: p, def });
  console.log(`  ${file.padEnd(16)} ${n} questions rated`);
}

const planPath = path.join(ROOT, 'seed', 'raw', 'STUDY_PLAN.json');
const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
const planN = apply((assign) => {
  for (const day of plan) {
    for (const sec of day.sections || []) {
      (sec.quiz || []).forEach((q, qi) => assign(q, `plan ${q.id || `${sec.id}#${qi + 1}`}`));
    }
  }
}, 'STUDY_PLAN.json', 'plan');
console.log(`  ${'STUDY_PLAN.json'.padEnd(16)} ${planN} questions rated`);

const enrichPath = path.join(ROOT, 'seed', 'raw', 'SECTION_ENRICHMENTS.json');
const enrich = JSON.parse(fs.readFileSync(enrichPath, 'utf8'));
const extraN = apply((assign) => {
  for (const [secId, v] of Object.entries(enrich)) {
    (v.extraQuiz || []).forEach((q, qi) => assign(q, `extra ${secId}#${qi + 1}`));
  }
}, 'SECTION_ENRICHMENTS.json', 'extra');
console.log(`  ${'SECTION_ENRICHMENTS'.padEnd(16)} ${extraN} questions rated`);

// ---- report ---------------------------------------------------------------
const total = touched.length;
console.log('');
console.log('== difficulty spread ==');
for (const level of [1, 2, 3, 4, 5]) {
  const n = dist[level];
  const bar = '#'.repeat(Math.round((n / total) * 40));
  console.log(`  ${level} ${String(n).padStart(3)}  ${String(Math.round((n / total) * 100)).padStart(3)}%  ${bar}`);
}
console.log(`  total ${total} questions`);

const worst = Object.entries(dist).sort((a, b) => b[1] - a[1])[0];
if (worst[1] / total > 0.6) {
  console.log(`\n  [warn] level ${worst[0]} holds ${Math.round((worst[1] / total) * 100)}% - consider re-rating`);
}

if (problems.length) {
  console.log(`\n== problems (${problems.length}) ==`);
  for (const p of problems.slice(0, 10)) console.log(`  ${p}`);
  console.log('\nREFUSING TO WRITE while problems remain.');
  process.exit(1);
}

if (!WRITE) {
  console.log('\nDRY RUN - nothing written. Re-run with --write to apply.\n');
  process.exit(0);
}

for (const { path: p, def } of courseDocs) fs.writeFileSync(p, `${JSON.stringify(def, null, 2)}\n`);
fs.writeFileSync(planPath, `${JSON.stringify(plan, null, 2)}\n`);
fs.writeFileSync(enrichPath, `${JSON.stringify(enrich, null, 2)}\n`);
console.log(`\nWROTE ${courseDocs.length + 2} files. Re-seed and run tools/validate-content.mjs.\n`);
