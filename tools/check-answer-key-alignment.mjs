// ===========================================================================
//  Answer-key alignment gate.
//
//  WHY THIS EXISTS
//  On 2026-11-24 four authored questions went live with a `correct` index that
//  disagreed with the question's own per-option reasons. apply-course-file.mjs
//  rebalances answer positions and faithfully moved the reasons with the key, so
//  the disagreement survived into the database: the key pointed at
//  "12 seconds" while the reason beside it said 10 seconds was right. The learner
//  sees the wrong answer marked correct.
//
//  validate-content.mjs cannot catch this. It proves `correct` is an integer
//  inside the option range - not that it agrees with the explanation the author
//  wrote. This gate compares the two, which is the cheapest reliable check that
//  exists without recomputing the subject matter.
//
//  WHAT IT CHECKS (single-answer items; multiple-response is left to
//  check-question-consistency.mjs, which understands correct_indices):
//    1. reasons length equals options length, when reasons are present
//    2. exactly one reason carries a Correct/Right/True label
//    3. that labelled index equals `correct`
//    4. no reason is labelled Correct/Right/True at an index the key does not name
//
//  TWO CONVENTIONS EXIST IN THE BANK, and confusing them makes the gate useless:
//    - labelled   "Correct: ..." / "Incorrect: ..."  (31,512 questions; the
//                 authoring convention this gate exists to protect)
//    - unlabelled plain prose, where the reason text itself states the answer
//                 (2,394 legacy questions, mostly ai-900-era content)
//  A file-wide run therefore skips unlabelled items by default, because calling
//  them failures would report ~2,590 phantom defects and the report would be
//  ignored. Pass --require-labels when gating NEW content, which must be labelled.
//
//  It never edits anything and never guesses a key. Exit code 1 when any file
//  fails, so it can gate a build.
//
//  Usage:
//    node tools/check-answer-key-alignment.mjs                     # seed/courses
//    node tools/check-answer-key-alignment.mjs incoming/foo.json   # any files
//    node tools/check-answer-key-alignment.mjs --require-labels    # new content
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
// A label must be followed by a real separator. Without one, ordinary prose that
// starts with "RIGHT JOIN ...", "False positives ..." or the compound
// "Wrong-language input ..." is misread as a label. A hyphen counts only when
// spaced, so "Correct, ..." and "Correct: ..." are labels but "Wrong-language" is not.
const LABEL = /^(incorrect|correct|right|wrong|true|false)(?=\s*[:.,]\s|\s+[-–—]\s|\s*$)/i;
const isCorrectLabel = (l) => l === 'correct' || l === 'right' || l === 'true';

function labelOf(reason) {
  const m = String(reason || '').trim().match(LABEL);
  return m ? m[1].toLowerCase() : '';
}

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const REQUIRE_LABELS = process.argv.includes('--require-labels');
const files = args.length
  ? args.map((a) => (path.isAbsolute(a) ? a : path.join(ROOT, a)))
  : fs.readdirSync(path.join(ROOT, 'seed', 'courses'))
      .filter((f) => f.endsWith('.json'))
      .map((f) => path.join(ROOT, 'seed', 'courses', f));

let checked = 0;
let withReasons = 0;
let unlabelledSkipped = 0;
const failures = [];

for (const file of files) {
  let def;
  try {
    def = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    failures.push({ file, lesson: '', prompt: '(file)', why: `not valid JSON: ${e.message}` });
    continue;
  }
  for (const mod of def.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const q of lesson.questions || []) {
        checked += 1;
        const options = Array.isArray(q.options) ? q.options : [];
        const reasons = Array.isArray(q.optionReasons) ? q.optionReasons : [];
        // Multiple-response items have their own gate; skip them here.
        if (Array.isArray(q.correctIndices) && q.correctIndices.length > 1) continue;
        if (!reasons.length) continue;
        withReasons += 1;

        const prompt = String(q.prompt ?? q.q ?? '').slice(0, 80);
        const where = { file: path.relative(ROOT, file), lesson: lesson.title || '', prompt };

        if (reasons.length !== options.length) {
          failures.push({ ...where, why: `${reasons.length} reasons for ${options.length} options` });
          continue;
        }

        const labels = reasons.map(labelOf);
        const marked = labels.map((l, i) => (isCorrectLabel(l) ? i : -1)).filter((i) => i >= 0);
        const key = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);

        // Legacy prose reasons carry no labels. They are a different convention,
        // not a defect - unless the caller is gating new content.
        if (!labels.some(Boolean) && !REQUIRE_LABELS) {
          unlabelledSkipped += 1;
          continue;
        }

        if (!marked.length) {
          failures.push({ ...where, why: `no reason is labelled Correct (key marks ${key})` });
        } else if (marked.length > 1) {
          failures.push({ ...where, why: `${marked.length} reasons are labelled Correct: [${marked.join(', ')}]` });
        } else if (marked[0] !== key) {
          failures.push({
            ...where,
            why: `reason marks option ${String.fromCharCode(65 + marked[0])} as correct, key marks ${String.fromCharCode(65 + (Number.isInteger(key) ? key : 0))}`,
          });
        }
      }
    }
  }
}

console.log(`checked ${checked} question(s) in ${files.length} file(s); ${withReasons} carry per-option reasons`);
if (unlabelledSkipped) {
  console.log(`skipped ${unlabelledSkipped} unlabelled-prose item(s) (legacy convention${REQUIRE_LABELS ? '' : '; pass --require-labels to enforce'}${REQUIRE_LABELS ? ' - enforced' : ''})`);
}
if (!failures.length) {
  console.log('Result: OK - every keyed answer agrees with its own reasons.\n');
  process.exit(0);
}
console.log(`\nBLOCKING (${failures.length}) - the key and the reasons disagree:\n`);
for (const f of failures.slice(0, 60)) {
  console.log(`  [FAIL] ${f.file}${f.lesson ? ' > ' + f.lesson : ''}`);
  console.log(`         ${f.prompt}`);
  console.log(`         ${f.why}`);
}
if (failures.length > 60) console.log(`  ... and ${failures.length - 60} more`);
console.log('');
process.exit(1);
