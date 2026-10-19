// Close the last correctness hole in the polish pipeline: a question whose
// correct option was replaced by a DIFFERENT concept (the model reworded the
// right answer into a wrong one) must be restored from the baseline.
//
// 1. Every run takes a baseline snapshot of the file it is about to polish
//    (or uses --baseline=<path> for a known pre-polish copy).
// 2. For every question - including ones already at target and therefore
//    skipped - the correct option is compared with the baseline's correct
//    option. If the substance moved (token overlap below 50%), the baseline
//    text is restored, because the explanation and the answer key were
//    written for the original wording.
// 3. After writing, the file is scanned again for that same drift, so a
//    survivor is reported rather than silently shipped.
import fs from 'node:fs';
import path from 'node:path';

const p = 'tools/polish-exam.mjs';
let s = fs.readFileSync(p, 'utf8');

// --baseline option + a helper that restores drifted correct options
if (!s.includes('function restoreDriftedAnswers(')) {
  s = s.replace(
    "const DRY = process.argv.includes('--dry-run');",
    `const DRY = process.argv.includes('--dry-run');
const BASELINE_ARG = (() => {
  const flag = '--baseline';
  for (let i = 0; i < process.argv.length; i += 1) {
    if (process.argv[i] === flag && process.argv[i + 1]) return process.argv[i + 1];
    if (process.argv[i].startsWith(flag + '=')) return process.argv[i].slice(flag.length + 1);
  }
  return null;
})();`);

  s = s.replace(
    "function validate(original, rewritten) {", // may not exist any more
    "function validate(original, rewritten) {");

  const helper = `
// The answer key must keep pointing at the same thing. If the model reworded
// the correct option into a DIFFERENT concept (an HSRP "Active" state became
// "Standby state"), the original text is restored - the question, the
// explanation and the answer key were all written for the original wording.
function restoreDriftedAnswers(def, baseline) {
  if (!baseline) return 0;
  const flat = (j) => {
    const out = [];
    for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) out.push(q);
    return out;
  };
  const now = flat(def);
  const then = flat(baseline);
  let restored = 0;
  now.forEach((q, i) => {
    const o = then[i];
    if (!o || !Array.isArray(q.options) || !Array.isArray(o.options)) return;
    const before = o.options[o.correct];
    const after = q.options[q.correct];
    if (typeof before !== 'string' || typeof after !== 'string') return;
    if (before.trim() === after.trim()) return;
    if (overlap(before, after) < 0.5) {
      q.options[q.correct] = before;
      restored += 1;
      console.log(\\\`      restored a drifted correct option: "\\\${after.slice(0, 60)}" -> "\\\${before.slice(0, 60)}"\\\`);
    }
  });
  return restored;
}

`;
  s = s.replace('function metrics(questions) {', helper + 'function metrics(questions) {');
}

// take the baseline snapshot after the file is loaded
if (!s.includes('const baseline =')) {
  s = s.replace(
    "const def = JSON.parse(fs.readFileSync(FILE, 'utf8'));",
    `const def = JSON.parse(fs.readFileSync(FILE, 'utf8'));
// The baseline is what the correct options are compared against. Use an
// explicit --baseline when the file on disk has already been altered, otherwise
// snapshot it now so a later pass can still tell what the original said.
const baselinePath = BASELINE_ARG
  ? (path.isAbsolute(BASELINE_ARG) ? BASELINE_ARG : path.join(process.cwd(), BASELINE_ARG))
  : FILE + '.baseline.json';
let baseline = null;
if (fs.existsSync(baselinePath)) {
  try { baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8')); } catch { baseline = null; }
}
if (!baseline && !BASELINE_ARG) {
  try {
    fs.writeFileSync(baselinePath, fs.readFileSync(FILE, 'utf8'));
    baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
    console.log(\\\`baseline snapshot: \\\${baselinePath}\\\`);
  } catch { /* not fatal */ }
}`);

}

// run the restore right before the file is written
if (!s.includes('restoreDriftedAnswers(def, baseline)')) {
  s = s.replace(
    "    if (!DRY) fs.writeFileSync(FILE, `${JSON.stringify(def, null, 2)}\\n`, 'utf8');",
    `    if (!DRY) {
      const drifted = restoreDriftedAnswers(def, baseline);
      if (drifted) console.log(\\\`      \\\${drifted} correct option(s) restored to the baseline wording\\\`);
      fs.writeFileSync(FILE, \\\`\\\${JSON.stringify(def, null, 2)}\\n\\\`, 'utf8');
    }`);

  // and once more at the very end, for questions that were skipped as already good
  s = s.replace(
    "if (!DRY) {\n  const all = [];",
    `if (!DRY) {
  const driftedAtEnd = restoreDriftedAnswers(def, baseline);
  if (driftedAtEnd) {
    console.log(\\\`  \\\${driftedAtEnd} drifted correct option(s) restored at the end\\\`);
    fs.writeFileSync(FILE, \\\`\\\${JSON.stringify(def, null, 2)}\\n\\\`, 'utf8');
  }
  const all = [];`);
}

fs.writeFileSync(p, s);
console.log('drift protection added (baseline + restore)');
