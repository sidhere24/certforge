// ===========================================================================
//  Content validator - the guardrail for bulk exam imports.
//
//  Run this BEFORE seeding. It catches the failures that are invisible once
//  content is in the database: a wrong answer index, a missing option, a
//  duplicate question that quietly inflates your question count, or a reason
//  array that has drifted out of line with its options.
//
//  It checks EVERYTHING that feeds the database, in both places content lives:
//     - seed/courses/*.json          (one file per authored exam)
//     - seed/raw/STUDY_PLAN.json     (the shared study plan quiz bank)
//     - seed/raw/SECTION_ENRICHMENTS (the extra quiz bank + option reasons)
//
//  It also grades how well each question MEASURES knowledge, not just whether
//  it is well-formed. The failure it is built to catch is the one every AI bank
//  produces: a factually correct question that a student answers without
//  knowing anything, because the correct option is the only long one and the
//  distractors are absurd.
//
//  Usage:
//      node tools/validate-content.mjs            # report; quality issues warn
//      node tools/validate-content.mjs --strict   # quality issues block (use
//                                                 # this on AI-generated content)
//
//  Exit code 0 = safe to seed. Exit code 1 = fix the errors first.
//
//  Read-only. It never touches the database.
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const COURSES_DIR = path.join(ROOT, 'seed', 'courses');
const RAW_DIR = path.join(ROOT, 'seed', 'raw');

const STRICT = process.argv.includes('--strict');
// Optional positional arguments restrict the run to named files. This lets you
// gate one freshly generated exam without the existing library's issues failing
// the run as well:
//     node tools/validate-content.mjs --strict seed/courses/az-900.json
const only = process.argv.slice(2)
  .filter((a) => !a.startsWith('--'))
  .map((a) => path.basename(a).toLowerCase());
const isOnly = (name) => only.length === 0 || only.includes(name.toLowerCase());

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push({ where, msg });
// `quality` marks a check about how well a question measures knowledge, rather
// than whether it is structurally complete. --strict promotes these to errors.
const warn = (where, msg, quality = false) => warnings.push({ where, msg, quality });

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const avg = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);

// ---------------------------------------------------------------------------
// Check 1: every question must have a REAL answer index.
// `options` must be a list of distinct, non-empty strings.
// ---------------------------------------------------------------------------
function checkQuestion(q, where) {
  const prompt = q.prompt ?? q.q;
  if (typeof prompt !== 'string' || prompt.trim() === '') {
    err(where, 'missing "prompt" (the question text)');
    return null;
  }
  const label = prompt.length > 70 ? `${prompt.slice(0, 70)}...` : prompt;

  if (!Array.isArray(q.options) || q.options.length < 2) {
    err(where, `"options" must be a list of at least 2 answers - ${label}`);
    return null;
  }
  const blank = q.options.findIndex((o) => typeof o !== 'string' || o.trim() === '');
  if (blank !== -1) {
    err(where, `option ${blank + 1} is empty - ${label}`);
    return null;
  }
  const seen = new Map();
  q.options.forEach((o, i) => {
    const k = o.trim().toLowerCase();
    if (seen.has(k)) {
      err(where, `options ${seen.get(k) + 1} and ${i + 1} are identical ("${o.trim()}") - ${label}`);
    } else {
      seen.set(k, i);
    }
  });

  // The critical one. `correct` must be a real integer inside the option range.
  const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
  if (!Number.isInteger(correct) || correct < 0 || correct >= q.options.length) {
    err(where, `"correct" must be a whole number from 0 to ${q.options.length - 1} `
      + `(got ${JSON.stringify(q.correct ?? q.correct_index)}) - ${label}`);
    return null;
  }

  // A multiple-response item ("select TWO"). The real exams have them, so the
  // bank needs them. Two to four correct options, at least one distractor, and
  // every option that is correct must have its own reason.
  const multi = Array.isArray(q.correctIndices) ? q.correctIndices : [];
  if (multi.length) {
    if (multi.length < 2) {
      err(where, `"correctIndices" needs at least two options for a multiple-response item - ${label}`);
      return null;
    }
    if (multi.length >= q.options.length) {
      err(where, `a multiple-response item needs at least one wrong option - ${label}`);
      return null;
    }
    for (const n of multi) {
      if (!Number.isInteger(n) || n < 0 || n >= q.options.length) {
        err(where, `"correctIndices" holds ${JSON.stringify(q.correctIndices)}, which is outside 0 to ${q.options.length - 1} - ${label}`);
        return null;
      }
    }
    if (!multi.includes(correct)) {
      err(where, `"correct" (${correct}) must be one of "correctIndices" - ${label}`);
      return null;
    }
    if (new Set(multi).size !== multi.length) {
      err(where, `"correctIndices" repeats an option - ${label}`);
      return null;
    }
  }

  if (typeof q.explanation !== 'string' || q.explanation.trim() === '') {
    warn(where, `no "explanation" - students cannot learn from a wrong answer - ${label}`);
  }

  let hasDifficulty = true;
  if (q.difficulty === undefined) {
    hasDifficulty = false;
  } else if (!Number.isInteger(q.difficulty) || q.difficulty < 1 || q.difficulty > 5) {
    err(where, `"difficulty" must be a whole number 1-5 (got ${JSON.stringify(q.difficulty)}) - ${label}`);
  }

  return {
    prompt,
    options: q.options,
    correct,
    difficulty: q.difficulty,
    hasDifficulty,
    norm: prompt.trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(),
    correctIsLongest: q.options[correct].length > Math.max(...q.options.map((o, i) => (i === correct ? 0 : o.length))),
    // "Materially" longest = at least 25% longer than the longest distractor. A
    // correct option that is longer by a few characters is not a giveaway, and
    // near-equal options must not be able to fail the check by accident.
    correctMateriallyLongest: q.options[correct].length > Math.max(...q.options.filter((_, i) => i !== correct).map((o) => o.length)) * 1.25,
    correctLength: q.options[correct].length,
    wrongLengths: q.options.filter((_, i) => i !== correct).map((o) => o.length),
  };
}

// ---------------------------------------------------------------------------
// Check 2: the exam code must exist, or the course becomes invisible.
// ---------------------------------------------------------------------------
function knownExamCodes() {
  const file = path.join(RAW_DIR, 'MICROSOFT_EXAM_CATALOG.json');
  if (!fs.existsSync(file)) return null;
  const catalog = readJson(file);
  const set = new Set();
  for (const e of catalog) {
    for (const c of [e.id, e.shortCode, e.code]) if (c) set.add(String(c).toLowerCase());
  }
  return set;
}

// ---------------------------------------------------------------------------
// Shared bookkeeping.
// ---------------------------------------------------------------------------
const allQuestions = [];
const seenPrompts = new Map(); // normalized prompt -> "file (lesson)"
const reasons = { checked: 0, misaligned: 0, empty: 0, duplicated: 0 };

function newStats(label) {
  return {
    label,
    lessons: 0,
    questions: 0,
    missingDifficulty: 0,
    positionCounts: {},
    difficultyCounts: {},
  };
}

function record(stats, parsed, where, file, tag) {
  stats.questions += 1;
  if (!parsed.hasDifficulty) stats.missingDifficulty += 1;
  if (Number.isInteger(parsed.difficulty)) {
    stats.difficultyCounts[parsed.difficulty] = (stats.difficultyCounts[parsed.difficulty] || 0) + 1;
  }
  stats.positionCounts[parsed.correct] = (stats.positionCounts[parsed.correct] || 0) + 1;

  if (seenPrompts.has(parsed.norm)) {
    err(where, `duplicate question - already asked at ${seenPrompts.get(parsed.norm)}`);
  } else {
    seenPrompts.set(parsed.norm, tag);
  }
  allQuestions.push({ ...parsed, where, file });
}

// A reason array is position-aligned with the options. If its length drifts,
// the wrong explanation gets shown against the right answer.
function checkReasonsAligned(list, optionCount, where) {
  if (!Array.isArray(list)) return;
  reasons.checked += 1;
  if (list.length !== optionCount) {
    reasons.misaligned += 1;
    err(where, `reason list has ${list.length} entries for ${optionCount} options - `
      + 'the explanation shown would be the wrong one');
    return;
  }
  // Every option is on screen with its own note, so a blank entry is a hole the
  // learner sees. (The "CORRECT:"/"WRONG:" prefixes are this data set's own
  // convention and are stripped on import, so their presence is not a defect.)
  list.forEach((reason, i) => {
    const text = String(reason ?? '').trim();
    if (!text) {
      reasons.empty += 1;
      err(where, `note for option ${String.fromCharCode(65 + i)} is empty - `
        + 'every option needs a reason');
    }
  });
  const seen = new Set();
  for (const reason of list) {
    const text = String(reason ?? '').trim().toLowerCase();
    if (!text) continue;
    if (seen.has(text)) {
      reasons.duplicated += 1;
      warn(where, 'two options share the same reason - one of them is probably wrong');
      break;
    }
    seen.add(text);
  }
}

// ---------------------------------------------------------------------------
// Exam-quality signal, shared by courses and raw banks. Four ways a question
// can look perfect and still measure nothing:
//   1. the answer always sits in the same slot
//   2. the correct option is materially the only long one
//   3. the distractors are absurd, so elimination gives the answer away
//   4. "difficulty" is really just verbosity (advisory - not student-exploitable)
// ---------------------------------------------------------------------------
function gradeQuality(stats, file) {
  const total = stats.questions;
  if (total < 8) return;
  const mine = allQuestions.filter((q) => q.file === file);
  const pct = (n) => `${Math.round((n / total) * 100)}%`;

  if (stats.missingDifficulty) {
    warn(stats.label, `${stats.missingDifficulty} of ${total} questions have no "difficulty" (1-5) `
      + '- required before difficulty-based quizzes can work', true);
  }

  // 1. Answer position skew - guessable by always picking the same slot.
  const topPos = Object.entries(stats.positionCounts).sort((a, b) => b[1] - a[1])[0];
  if (topPos && topPos[1] / total > 0.5) {
    warn(stats.label, `${pct(topPos[1])} of answers sit in option ${Number(topPos[0]) + 1} `
      + '- the quiz is guessable; shuffle the answer positions', true);
  }

  // 2. Length imbalance - the giveaway that defeats an otherwise sound bank.
  const longest = mine.filter((q) => q.correctMateriallyLongest).length;
  const meanCorrect = avg(mine.map((q) => q.correctLength));
  const meanWrong = avg(mine.flatMap((q) => q.wrongLengths));
  const ratio = meanWrong ? meanCorrect / meanWrong : 1;
  if (ratio > 1.5 || longest / total > 0.6) {
    warn(stats.label, `the correct option is materially the longest (25%+ longer than the longest `
      + `distractor) in ${pct(longest)} of questions, averaging `
      + `${Math.round(meanCorrect)} characters against ${Math.round(meanWrong)} for the distractors `
      + `(${ratio.toFixed(1)}x). A student can score by picking the longest option and never read the `
      + 'question. Give every option the same shape and similar length, and keep the explanation out '
      + 'of the option text.', true);
  }

  // 3. Absurd distractors - wrong answers no candidate would ever consider.
  // Absolutes, self-refuting options, and throwaway fragments that a candidate
  // would never weigh seriously. Kept high-precision on purpose: a false
  // positive here wastes your time.
  const giveaway = /\b(on different planets|impossible|never|always|unlimited|cannot|can't|no limit|free unlimited|does not exist|not possible|irrelevant|no difference|there is no difference|deletes? it|deletes? all|encrypts? it|publishes? it|disabling all|disables? all|reset .* to zero|share .* password|joke)\b/i;
  const weak = mine.filter((q) => q.options
    .filter((_, i) => i !== q.correct)
    .some((w) => giveaway.test(w)));
  if (weak.length / total > 0.3) {
    warn(stats.label, `${pct(weak.length)} of questions contain a distractor no candidate would pick `
      + '(an absolute like "never"/"impossible"/"cannot", or an option that refutes itself). A distractor '
      + 'must be a plausible near-miss: the wrong SKU, the right feature in the wrong product, the '
      + 'correct idea at the wrong scope.', true);
  }

  // 4. Difficulty that is really just verbosity.
  const byLevel = {};
  for (const q of mine) {
    if (!Number.isInteger(q.difficulty)) continue;
    (byLevel[q.difficulty] = byLevel[q.difficulty] || []).push(q.correctLength + q.prompt.length);
  }
  const levels = Object.keys(byLevel).map(Number).sort((a, b) => a - b);
  if (levels.length >= 4) {
    const means = levels.map((l) => avg(byLevel[l]));
    const monotonic = means.every((m, i) => i === 0 || m >= means[i - 1]);
    const spread = means[means.length - 1] / Math.max(means[0], 1);
    // Advisory only. Unlike the option-length checks, this cannot be exploited:
    // a student never sees which difficulty level a question belongs to. Real
    // certification exams word harder items as fuller scenarios, so a length
    // trend across levels is expected and is not, by itself, a defect.
    if (monotonic && spread > 1.8) {
      warn(stats.label, `difficulty and wording rise together: level ${levels[0]} averages `
        + `${Math.round(means[0])} characters and level ${levels[levels.length - 1]} averages `
        + `${Math.round(means[means.length - 1])} (${spread.toFixed(1)}x). Worth a look, but a fuller `
        + 'scenario for harder items is normal exam style and is not a student-exploitable giveaway.');
    }
  }
}

// ---------------------------------------------------------------------------
// Courses: seed/courses/*.json
// ---------------------------------------------------------------------------
if (!fs.existsSync(COURSES_DIR)) {
  console.error(`No courses directory at ${COURSES_DIR}`);
  process.exit(1);
}

const examCodes = knownExamCodes();

// A positional argument that points at a real file is read from where it points, so a
// file can be checked before it is moved into place - which is what the content runner
// does with its own freshly written output. An argument that is only a name still
// selects a file inside seed/courses. No argument means every course file.
const explicitPaths = new Map();
for (const a of process.argv.slice(2)) {
  if (a.startsWith('--')) continue;
  try {
    if (fs.existsSync(a) && fs.statSync(a).isFile()) {
      explicitPaths.set(path.basename(a).toLowerCase(), path.resolve(a));
    }
  } catch { /* an unreadable path just falls back to the name lookup */ }
}

const files = (explicitPaths.size
  ? [...explicitPaths.keys()].filter((f) => f.endsWith('.json'))
  : fs.readdirSync(COURSES_DIR).filter((f) => f.endsWith('.json') && isOnly(f))
).sort();
const slugs = new Map();
const perSource = [];

for (const file of files) {
  const explicit = explicitPaths.get(file.toLowerCase());
  const sourcePath = explicit || path.join(COURSES_DIR, file);
  const where = explicit ? path.relative(ROOT, sourcePath).replace(/\\/g, '/') : `seed/courses/${file}`;
  let def;
  try {
    def = readJson(sourcePath);
  } catch (e) {
    err(where, `not valid JSON - ${e.message}`);
    continue;
  }

  if (!def.slug || typeof def.slug !== 'string') err(where, 'missing "slug"');
  else if (slugs.has(def.slug)) err(where, `duplicate slug "${def.slug}" (also in ${slugs.get(def.slug)})`);
  else slugs.set(def.slug, file);

  // A file with no modules is not a course - it is a queue placeholder or a
  // metadata stub, and there is nothing in it to validate.
  if (!Array.isArray(def.modules) || !def.modules.length) {
    console.log(`  skipping ${where} - not a course file (no modules)`);
    continue;
  }

  if (!def.title || typeof def.title !== 'string') err(where, 'missing "title"');

  if (!def.exam) {
    err(where, 'missing "exam" - the course will not be linked to any exam');
  } else if (String(def.exam).toUpperCase() === 'NONE') {
    // An intentionally exam-less course (e.g. the Open Library of general
    // subjects). It is not linked to a certification domain map, so it is
    // freed from exam linkage on purpose rather than failing the check.
  } else if (examCodes && !examCodes.has(String(def.exam).toLowerCase())) {
    err(where, `"exam" is "${def.exam}", which is not in MICROSOFT_EXAM_CATALOG.json - `
      + 'the course would be orphaned and unreachable by exam. Known codes: '
      + [...examCodes].join(', '));
  }

  if (!Array.isArray(def.modules) || def.modules.length === 0) {
    err(where, 'missing or empty "modules"');
    continue;
  }

  const stats = newStats(def.slug || file);
  stats.file = file;

  def.modules.forEach((mod, mi) => {
    const mWhere = `${where} > module ${mi + 1}`;
    if (!mod.title || typeof mod.title !== 'string') err(mWhere, 'missing "title"');
    if (!Array.isArray(mod.lessons) || mod.lessons.length === 0) {
      err(mWhere, 'missing or empty "lessons"');
      return;
    }
    mod.lessons.forEach((lesson, li) => {
      stats.lessons += 1;
      const lWhere = `${mWhere} > lesson ${li + 1}`;
      const lLabel = lesson.title ? `"${lesson.title}"` : '(untitled)';
      if (!lesson.title || typeof lesson.title !== 'string') err(lWhere, 'missing "title"');
      if (!lesson.overview) warn(lWhere, `${lLabel} has no "overview"`);
      if (!lesson.content) warn(lWhere, `${lLabel} has no "content"`);
      if (!Array.isArray(lesson.tasks) || lesson.tasks.length === 0) {
        warn(lWhere, `${lLabel} has no "tasks"`);
      }

      // Interview preparation for this subdomain. Optional, but when present it
      // must be a list of { q, a } pairs or the lesson panel renders garbage.
      if (lesson.interview !== undefined) {
        if (!Array.isArray(lesson.interview)) {
          err(lWhere, '"interview" must be a list of { "q": ..., "a": ... } objects');
        } else {
          lesson.interview.forEach((item, ii) => {
            const iWhere = `${lWhere} > interview ${ii + 1}`;
            if (!item || typeof item !== 'object') {
              err(iWhere, 'interview entry must be an object with "q" and "a"');
              return;
            }
            if (typeof item.q !== 'string' || !item.q.trim()) err(iWhere, 'interview entry has no "q" (the question)');
            if (typeof item.a !== 'string' || !item.a.trim()) err(iWhere, 'interview entry has no "a" (the answer)');
          });
        }
      }

      const questions = lesson.questions || [];
      if (!Array.isArray(questions)) {
        err(lWhere, '"questions" must be a list');
        return;
      }
      questions.forEach((q, qi) => {
        const qWhere = `${lWhere} > question ${qi + 1}`;
        const parsed = checkQuestion(q, qWhere);
        if (!parsed) return;
        record(stats, parsed, qWhere, file, `${file} (${lesson.title || `lesson ${li + 1}`})`);
        // Course questions carry the same position-aligned reason list as the raw
        // banks. CONTENT_FORMAT.md documents a misaligned or blank list as a
        // blocking error, but this check used to run only for STUDY_PLAN and
        // SECTION_ENRICHMENTS, so an AI-written course file passed --strict with
        // unverified per-option reasons. Absent optionReasons stay fine: the field
        // is optional and the app falls back to "explanation".
        checkReasonsAligned(q.optionReasons, parsed.options.length, `${qWhere} optionReasons`);
      });
    });
  });

  gradeQuality(stats, file);
  perSource.push(stats);
}

// ---------------------------------------------------------------------------
// Raw bank 1: STUDY_PLAN.json -> sections[].quiz[]
// ---------------------------------------------------------------------------
const studyPlanFile = path.join(RAW_DIR, 'STUDY_PLAN.json');
const enrichFile = path.join(RAW_DIR, 'SECTION_ENRICHMENTS.json');
let enrichCache = null;
if (fs.existsSync(enrichFile)) enrichCache = readJson(enrichFile);

if (fs.existsSync(studyPlanFile) && isOnly('STUDY_PLAN.json')) {
  const where = 'seed/raw/STUDY_PLAN.json';
  let plan;
  try {
    plan = readJson(studyPlanFile);
  } catch (e) {
    err(where, `not valid JSON - ${e.message}`);
    plan = null;
  }
  if (Array.isArray(plan)) {
    const stats = newStats('STUDY_PLAN.json (raw)');
    stats.file = 'STUDY_PLAN.json';
    for (const day of plan) {
      for (const sec of day.sections || []) {
        const secWhere = `${where} > ${sec.id || 'section'}`;
        (sec.quiz || []).forEach((q, qi) => {
          const qWhere = `${secWhere} > question ${qi + 1}`;
          const parsed = checkQuestion(q, qWhere);
          if (!parsed) return;
          record(stats, parsed, qWhere, 'STUDY_PLAN.json', `STUDY_PLAN ${q.id || `${sec.id}#${qi + 1}`}`);
          if (enrichCache && enrichCache[sec.id]?.existingQuizReasons?.[q.id]) {
            checkReasonsAligned(enrichCache[sec.id].existingQuizReasons[q.id], parsed.options.length, `${secWhere} reasons[${q.id}]`);
          }
        });
      }
    }
    gradeQuality(stats, 'STUDY_PLAN.json');
    perSource.push(stats);
  }
}

// ---------------------------------------------------------------------------
// Raw bank 2: SECTION_ENRICHMENTS.json -> sections[].extraQuiz[]
// ---------------------------------------------------------------------------
if (enrichCache && isOnly('SECTION_ENRICHMENTS.json')) {
  const where = 'seed/raw/SECTION_ENRICHMENTS.json';
  const stats = newStats('SECTION_ENRICHMENTS (raw)');
  stats.file = 'SECTION_ENRICHMENTS.json';
  for (const [secId, val] of Object.entries(enrichCache)) {
    (val.extraQuiz || []).forEach((q, qi) => {
      const qWhere = `${where} > ${secId} > extra ${qi + 1}`;
      const parsed = checkQuestion(q, qWhere);
      if (!parsed) return;
      record(stats, parsed, qWhere, 'SECTION_ENRICHMENTS.json', `ENRICH ${secId}#${qi + 1}`);
      checkReasonsAligned(q.optionReasons, parsed.options.length, `${qWhere} optionReasons`);
    });
  }
  gradeQuality(stats, 'SECTION_ENRICHMENTS.json');
  perSource.push(stats);
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
const line = '-'.repeat(78);
console.log(`\nValidated ${files.length} course file(s) + ${perSource.length - files.length} raw dataset(s)\n${line}`);

const pctOf = (n, total) => `${Math.round((n / Math.max(total, 1)) * 100)}%`;

for (const s of perSource) {
  const pad = (v, n) => String(v).padEnd(n);
  const maxIdx = Math.max(...Object.keys(s.positionCounts).map(Number), 0);
  const dist = Array.from({ length: maxIdx + 1 }, (_, i) => `${i + 1}:${pctOf(s.positionCounts[i] || 0, s.questions)}`).join(' ');
  const diff = [1, 2, 3, 4, 5].map((l) => `${l}:${pctOf(s.difficultyCounts[l] || 0, s.questions)}`).join(' ');
  console.log(`  ${pad(s.label, 38)} ${pad(`${s.questions} Q`, 8)} answers ${pad(dist, 26)} difficulty ${diff}`);
}

const totalQ = perSource.reduce((a, s) => a + s.questions, 0);
const dupes = errors.filter((e) => e.msg.startsWith('duplicate question')).length;
const overallDiff = {};
for (const s of perSource) for (const [k, v] of Object.entries(s.difficultyCounts)) overallDiff[k] = (overallDiff[k] || 0) + v;
console.log(`${line}`);
console.log(`  total questions: ${totalQ}   unique: ${seenPrompts.size}   duplicates: ${dupes}`);
console.log(`  difficulty overall: ${[1, 2, 3, 4, 5].map((l) => `${l}:${pctOf(overallDiff[l] || 0, totalQ)}`).join(' ')}`);
console.log(`  reason arrays aligned: ${reasons.checked - reasons.misaligned}/${reasons.checked}`);
if (reasons.checked) {
  console.log(`  reason notes: empty ${reasons.empty}, duplicated ${reasons.duplicated}`);
}

// A level that swallows most questions means selection has nothing to choose
// between, which is exactly how "let the AI rate them" fails in practice.
const dominant = Object.entries(overallDiff).sort((a, b) => b[1] - a[1])[0];
if (dominant && dominant[1] / totalQ > 0.6) {
  warn('difficulty', `level ${dominant[0]} holds ${pctOf(dominant[1], totalQ)} of all questions `
    + '- difficulty-based selection would have almost nothing to choose between');
}

// In --strict mode the quality checks block, so AI-generated content cannot be
// imported until it actually measures knowledge.
const strictFailures = STRICT ? warnings.filter((w) => w.quality) : [];
const soft = STRICT ? warnings.filter((w) => !w.quality) : warnings;
const blocking = [...errors, ...strictFailures];

if (soft.length) {
  console.log(`\nWARNINGS (${soft.length}) - worth fixing, not blocking:`);
  for (const w of soft.slice(0, 25)) console.log(`  [warn] ${w.where}\n         ${w.msg}`);
  if (soft.length > 25) console.log(`  ... and ${soft.length - 25} more`);
}

if (blocking.length) {
  console.log(`\n${STRICT ? 'ERRORS + QUALITY FAILURES' : 'ERRORS'} (${blocking.length}) - must be fixed before seeding:`);
  for (const e of blocking.slice(0, 40)) console.log(`  [FAIL] ${e.where}\n         ${e.msg}`);
  if (blocking.length > 40) console.log(`  ... and ${blocking.length - 40} more`);
  if (STRICT && !errors.length) {
    console.log('\n  These are quality failures, not structural ones. Run without --strict to see them');
    console.log('  as warnings, or fix the questions so they cannot be answered by guessing.');
  }
  console.log(`\nResult: NOT SAFE TO SEED (${blocking.length} blocking, ${soft.length} warning(s))\n`);
  process.exit(1);
}

console.log(`\nResult: OK (0 errors, ${soft.length} warning(s))${STRICT ? ' under --strict' : ''}\n`);
