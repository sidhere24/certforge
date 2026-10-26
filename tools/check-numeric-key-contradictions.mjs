// Find questions whose keyed option contradicts the figure in its own "Correct"
// reason.
//
// WHY THIS EXISTS
//   A GMAT item keyed "$94" carried the explanation "$40 + 5 x $12 = $100, and
//   10% off $100 leaves the customer paying $90". The keyed option held none of
//   the figures in its own reason, while a different option held exactly the
//   reason's answer. Reading the reason and the key together catches that class
//   without needing a human to redo every calculation. The explanation scorer in
//   tools/audit-question-bank.mjs cannot see it, because it only asks where the
//   explanation points, not whether the arithmetic agrees.
//
// WHAT IT CHECKS
//   Single-answer items only. For each item it takes the reason labelled
//   Correct/Right/True and pulls out the money, percentage and decimal figures.
//   If none of those figures appears in the keyed option, but one appears in
//   exactly one other option, the item is reported as a contradiction
//   candidate. Intermediate figures (a subtotal that is not an option) cause no
//   report, which is what keeps the list short enough to read.
//
// WHAT IT DOES NOT DO
//   It does not decide the right answer. It reports candidates with full text so
//   a human can confirm the arithmetic, because re-keying from a regex would
//   repeat the mistake it is meant to catch.
//
// Usage:
//   node tools/check-numeric-key-contradictions.mjs
//   node tools/check-numeric-key-contradictions.mjs --json=docs/audit/numeric-key-contradictions.json
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const DIR = path.join(ROOT, 'seed', 'courses');
const JSON_ARG = process.argv.find((a) => a.startsWith('--json='));
const OUT = JSON_ARG ? path.join(ROOT, JSON_ARG.slice('--json='.length)) : null;

const LABEL = /^(correct|right|true|wrong|incorrect|false)(?=\s*[:.\-–—]\s|\s*$)/i;
const labelOf = (r) => {
  const m = String(r || '').trim().match(LABEL);
  return m ? m[1].toLowerCase() : '';
};
const isCorrectLabel = (l) => l === 'correct' || l === 'right' || l === 'true';

// A figure that can be an answer: money, a percentage, or a decimal. Bare small
// integers are excluded because they are usually counts of steps, not answers.
const figures = (text) => {
  const out = new Set();
  for (const m of String(text || '').matchAll(/\$\s?\d[\d,]*(?:\.\d+)?|\d[\d,]*(?:\.\d+)?\s?%|\d+\.\d+/g)) {
    const norm = m[0].replace(/[$,\s%]/g, '');
    if (norm) out.add(norm);
  }
  return out;
};

const report = [];
let scanned = 0;
let singleWithLabel = 0;

for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort()) {
  const bank = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
  for (const mod of bank.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const q of lesson.questions || []) {
        scanned += 1;
        if (Array.isArray(q.correctIndices) && q.correctIndices.length > 1) continue;
        const key = Number(q.correct);
        if (!Number.isInteger(key) || key < 0) continue;
        const reasons = (q.optionReasons || q.r || []).map(String);
        if (reasons.length !== (q.options || []).length) continue;
        const correctAt = reasons.map((r, i) => ({ i, label: labelOf(r) })).filter((x) => isCorrectLabel(x.label));
        if (correctAt.length !== 1) continue;
        singleWithLabel += 1;
        const correctReason = reasons[correctAt[0].i];
        const reasonFigures = figures(correctReason);
        if (!reasonFigures.size) continue;
        const optionFigures = (q.options || []).map((o) => figures(o));
        const keyFigures = optionFigures[key] || new Set();
        const inKey = [...reasonFigures].filter((f) => keyFigures.has(f));
        if (inKey.length) continue;
        const matches = [];
        optionFigures.forEach((set, i) => {
          if (i === key) return;
          const shared = [...reasonFigures].filter((f) => set.has(f));
          if (shared.length) matches.push({ option: i, figures: shared });
        });
        if (!matches.length) continue;
        report.push({
          file,
          module: mod.title,
          lesson: lesson.title,
          prompt: q.prompt,
          key,
          options: q.options,
          optionReasons: reasons,
          correctReason,
          reasonFigures: [...reasonFigures],
          matchedOptions: matches,
        });
      }
    }
  }
}

console.log(`scanned ${scanned} questions`);
console.log(`single-answer items with exactly one Correct-labelled reason: ${singleWithLabel}`);
console.log(`numeric key contradictions: ${report.length}`);
const byFile = {};
for (const r of report) byFile[r.file] = (byFile[r.file] || 0) + 1;
console.log(Object.entries(byFile).sort((a, b) => b[1] - a[1]).slice(0, 15).map(([f, n]) => `  ${n}\t${f}`).join('\n'));

if (OUT) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(report, null, 2) + '\n', 'utf8');
  console.log(`\nreport written to ${path.relative(ROOT, OUT)}`);
}
