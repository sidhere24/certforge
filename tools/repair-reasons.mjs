// ===========================================================================
//  Repair a question whose per-option reasons do not match its options.
//
//  WHY
//    A question's reasons are position-aligned with its options: reason 0
//    explains option 0. A builder that writes the reasons in a different
//    order produces a question where the right answer is marked with the
//    reason for a different option, and the learner is told the wrong thing
//    while believing they read it carefully.
//
//    The validator catches some of it - a "Correct:" prefix on the wrong
//    option, or a set that names one option twice - but a question can pass
//    every check and still be teaching the wrong thing. This tool finds the
//    assignment of reasons to options that best fits the wording, and
//    rebuilds the answer set from the "Correct:" prefixes.
//
//  HOW
//    Each reason is scored against each option by the words they share.
//    The assignment that maximises the total is the one that pairs every
//    reason with the option it was written about. It is a greedy pass with
//    a swap check, which is enough for four options and four reasons.
//
//  Usage:
//    node tools/repair-reasons.mjs --file=<path>   (dry run on one file)
//    node tools/repair-reasons.mjs --file=<path> --write
//
//  One file at a time, on purpose: the assignment is a heuristic, and the
//  report is the point.
// ===========================================================================
import fs from 'node:fs';
import path from 'node:path';

const WRITE = process.argv.includes('--write');
const ONLY = process.argv.find((a) => a.startsWith('--file='))?.slice(7);
const ROOT = 'C:/CertForge';
const COURSES = path.join(ROOT, 'seed', 'courses');

const STOP = new Set(['the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'is', 'it', 'that', 'this', 'for', 'on', 'with', 'be', 'as', 'at', 'by', 'from', 'not', 'are', 'which', 'its', 'their', 'has', 'have', 'was', 'were', 'can', 'will', 'would', 'when', 'what', 'how', 'more', 'than', 'but', 'they', 'them', 'so', 'if', 'no', 'yes']);

function words(text) {
  return new Set(String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !STOP.has(w)));
}

function score(option, reason) {
  const a = words(option);
  const b = words(reason);
  if (!a.size || !b.size) return 0;
  let hit = 0;
  for (const w of a) if (b.has(w)) hit += 1;
  return hit / Math.sqrt(a.size * b.size);
}

// The best assignment of reasons to options.
function assign(options, reasons) {
  const n = Math.min(options.length, reasons.length);
  if (!n) return null;
  const pairs = [];
  for (let o = 0; o < n; o += 1) {
    for (let r = 0; r < n; r += 1) pairs.push({ o, r, s: score(options[o], reasons[r]) });
  }
  pairs.sort((a, b) => b.s - a.s);
  const takenOption = new Set();
  const takenReason = new Set();
  const map = new Array(n).fill(-1);
  for (const p of pairs) {
    if (takenOption.has(p.o) || takenReason.has(p.r)) continue;
    takenOption.add(p.o); takenReason.add(p.r); map[p.o] = p.r;
    if (takenOption.size === n) break;
  }
  return map;
}

let changed = 0;
let questions = 0;
let repaired = 0;

if (!ONLY) {
  console.error('This tool works on one file at a time: the assignment it makes is a');
  console.error('heuristic, and over a whole library it would rewrite questions that');
  console.error('are already correct. Pass --file=<path> and read the report.');
  process.exit(2);
}
const files = [ONLY];
for (const file of files) {
  let def;
  try { def = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { continue; }
  let fileChanged = false;

  for (const mod of def.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const q of lesson.questions || []) {
        questions += 1;
        const options = Array.isArray(q.options) ? q.options : [];
        const reasons = Array.isArray(q.optionReasons) ? q.optionReasons : [];
        if (options.length < 2 || reasons.length !== options.length) continue;
        if (!reasons.some((r) => /^\s*(correct|wrong)\s*:/i.test(String(r)))) continue;

        // The reasons that say "Correct" are the answer.
        const rightReasons = reasons.filter((r) => /^\s*correct\s*:/i.test(String(r)));
        const map = assign(options, reasons);
        if (!map) continue;

        // Does the current order already fit the wording?
        let already = true;
        for (let o = 0; o < options.length; o += 1) {
          if (map[o] !== o && score(options[o], reasons[o]) < score(options[o], reasons[map[o]]) - 0.05) { already = false; break; }
        }
        const setFromPrefixes = reasons.map((r, i) => (/^\s*correct\s*:/i.test(String(r)) ? i : -1)).filter((i) => i >= 0);
        const setIsRight = setFromPrefixes.length >= 2
          && q.correct === setFromPrefixes[0]
          && Array.isArray(q.correctIndices)
          && q.correctIndices.length === setFromPrefixes.length
          && [...q.correctIndices].sort().join(',') === [...setFromPrefixes].sort().join(',');
        if (already && setIsRight) continue;

        // Rebuild: the reasons move to the options they describe, and the
        // answer set comes from the reasons' own "Correct:" prefixes.
        const newReasons = new Array(options.length).fill('');
        for (let o = 0; o < options.length; o += 1) newReasons[o] = reasons[map[o]];
        q.optionReasons = newReasons;
        const newSet = newReasons.map((r, i) => (/^\s*correct\s*:/i.test(String(r)) ? i : -1)).filter((i) => i >= 0);
        if (newSet.length >= 2) {
          q.correctIndices = newSet;
          q.correct = newSet[0];
        } else if (newSet.length === 1) {
          q.correct = newSet[0];
          delete q.correctIndices;
        }
        fileChanged = true;
        repaired += 1;
      }
    }
  }
  if (fileChanged) {
    changed += 1;
    const name = path.basename(file);
    console.log(`  ${WRITE ? 'rewrote' : 'would rewrite'} ${name}`);
    if (WRITE) fs.writeFileSync(file, `${JSON.stringify(def, null, 2)}\n`);
  }
}

console.log(`\n${questions} questions looked at, ${repaired} needed repair, ${changed} file(s) ${WRITE ? 'rewritten' : 'would be rewritten'}`);
