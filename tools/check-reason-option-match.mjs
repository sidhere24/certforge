// ===========================================================================
//  Reason-to-option match gate.
//
//  WHY THIS EXISTS
//  On 2026-11-24 ct-linux-plus was found to contain questions where the keyed
//  option and the Correct-labelled reason describe different things:
//
//    prompt: "Which command shows block device I/O statistics per device?"
//    options  A vmstat  B top  C free -h  D iostat -x
//    correct  A
//    reason   "Correct: iostat -x reports extended per-device I/O statistics"
//
//  The key points at vmstat; the reason explains iostat. check-answer-key-alignment
//  passes it, because label index == key index. The label and the key agree with
//  each other and both disagree with the text. This gate compares the reason's
//  wording against every option and flags the item when the reason clearly talks
//  about a DIFFERENT option than the one the key names.
//
//  It is a heuristic, not a proof: it reports candidates with full text for a
//  human to confirm. It never edits anything.
//
//  Usage:
//    node tools/check-reason-option-match.mjs                  # seed/courses
//    node tools/check-reason-option-match.mjs --only=ct-linux-plus
//    node tools/check-reason-option-match.mjs --json=out.json
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const ONLY = (process.argv.find((a) => a.startsWith('--only=')) || '').split('=')[1] || '';
const JSON_OUT = (process.argv.find((a) => a.startsWith('--json=')) || '').split('=')[1] || '';

const STOP = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'to', 'of', 'in', 'on', 'for', 'and', 'or', 'it',
  'that', 'this', 'which', 'with', 'as', 'by', 'be', 'not', 'from', 'at', 'you', 'your', 'its', 'can', 'does',
  'do', 'only', 'all', 'but', 'if', 'then', 'than', 'so', 'no', 'has', 'have', 'had', 'will', 'would', 'may']);

const tokens = (s) => new Set(
  String(s || '').toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ')
    .filter((w) => w.length > 1 && !STOP.has(w)),
);

const overlap = (a, b) => {
  let n = 0;
  for (const t of a) if (b.has(t)) n += 1;
  return n;
};

const LABEL = /^(correct|right|true|wrong|incorrect|false)\s*[:.\-–—]\s*/i;
const strip = (s) => String(s || '').replace(LABEL, '').trim();

const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json'))
  .filter((f) => !ONLY || f.includes(ONLY));

const flagged = [];
let checked = 0;

for (const f of files) {
  let def;
  try { def = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8')); } catch { continue; }
  for (const mod of def.modules || []) for (const lesson of mod.lessons || []) for (const q of lesson.questions || []) {
    const options = Array.isArray(q.options) ? q.options : [];
    const reasons = Array.isArray(q.optionReasons) ? q.optionReasons : [];
    if (options.length < 2 || reasons.length !== options.length) continue;
    if (Array.isArray(q.correctIndices) && q.correctIndices.length > 1) continue;

    const correctReason = reasons.find((r) => /^(correct|right|true)\b/i.test(String(r).trim()));
    if (!correctReason) continue;
    const key = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
    if (!Number.isInteger(key) || key < 0 || key >= options.length) continue;
    checked += 1;

    const rTok = tokens(strip(correctReason));
    const scores = options.map((o) => overlap(rTok, tokens(o)));
    const best = scores.indexOf(Math.max(...scores));
    const keyScore = scores[key];

    // Flag only when another option matches the reason clearly better AND the
    // keyed option barely matches it at all.
    if (best !== key && scores[best] >= 2 && keyScore === 0) {
      flagged.push({
        file: f,
        lesson: lesson.title || '',
        prompt: String(q.prompt ?? ''),
        key: String.fromCharCode(65 + key),
        keyText: options[key],
        suggested: String.fromCharCode(65 + best),
        suggestedText: options[best],
        reason: strip(correctReason),
        options,
      });
    }
  }
}

console.log(`checked ${checked} keyed question(s) with a Correct-labelled reason across ${files.length} file(s)`);
console.log(`reason appears to describe a different option: ${flagged.length}\n`);

const byFile = {};
for (const f of flagged) byFile[f.file] = (byFile[f.file] || 0) + 1;
for (const [file, n] of Object.entries(byFile).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${file}`);

if (flagged.length) {
  console.log('\nFIRST 25 CANDIDATES — confirm each before changing a key:\n');
  for (const f of flagged.slice(0, 25)) {
    console.log(`  ${f.file} :: ${f.prompt.slice(0, 78)}`);
    console.log(`     key ${f.key}) ${String(f.keyText).slice(0, 60)}`);
    console.log(`     reason describes ${f.suggested}) ${String(f.suggestedText).slice(0, 60)}`);
    console.log(`     " ${f.reason.slice(0, 110)}"`);
  }
}

if (JSON_OUT) {
  fs.writeFileSync(path.join(ROOT, JSON_OUT), JSON.stringify(flagged, null, 1), 'utf8');
  console.log(`\nreport written to ${JSON_OUT}`);
}
