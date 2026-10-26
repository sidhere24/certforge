// Detect questions whose answer key was transposed with another option.
//
// WHY THIS EXISTS
//   A rebalancer run moved the key to a different slot and moved the option
//   reasons with it, but did not move the option text. The result is a pair of
//   swapped slots: the keyed option carries the reason for another option, and
//   that other option carries the keyed option's reason. The item is internally
//   consistent (the Correct reason sits on the key), so the earlier consistency
//   and contradiction checks do not see it; only the figures tie a reason back
//   to the option it describes.
//
// WHAT IT REPORTS
//   Single-answer items whose keyed option shares no figure with its own Correct
//   reason, where exactly one other option does, and where swapping the two
//   reasons makes every slot's reason share a figure with its option. That is a
//   transposition with both halves evidenced, so the repair is mechanical: swap
//   the two reasons and move the key. Items where the evidence is weaker are
//   reported separately as needing a human.
//
// Usage:
//   node tools/detect-key-transpositions.mjs --json=docs/audit/key-transpositions.json
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'seed', 'courses');
const JSON_ARG = process.argv.find((a) => a.startsWith('--json='));
const OUT = JSON_ARG ? path.join(ROOT, JSON_ARG.slice('--json='.length)) : null;

const label = (r) => {
  const m = String(r).trim().match(/^(correct|right|true|wrong|incorrect|false)(?=\s*[:.\-–—]\s|\s*$)/i);
  return m ? m[1].toLowerCase() : '';
};
const figures = (t) => {
  const out = new Set();
  for (const m of String(t).matchAll(/\$\s?\d[\d,]*(?:\.\d+)?|\d[\d,]*(?:\.\d+)?\s?%|\d[\d,]*(?:\.\d+)?/g)) {
    const n = m[0].replace(/[$,\s%]/g, '');
    if (n) out.add(n);
  }
  return out;
};
const shares = (a, b) => [...a].some((x) => b.has(x));

const candidates = [];
const weak = [];
let scanned = 0;

for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort()) {
  const bank = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
  for (const mod of bank.modules || []) for (const les of mod.lessons || []) for (const q of les.questions || []) {
    scanned += 1;
    if (Array.isArray(q.correctIndices) && q.correctIndices.length > 1) continue;
    const options = (q.options || []).map(String);
    const reasons = (q.optionReasons || q.r || []).map(String);
    if (options.length !== reasons.length || options.length < 3) continue;
    const labels = reasons.map(label);
    if (labels.filter((l) => l === 'correct').length !== 1) continue;
    const key = Number(q.correct);
    if (!Number.isInteger(key) || key < 0 || key >= options.length) continue;
    const correctIdx = labels.indexOf('correct');
    const optFigs = options.map(figures);
    if (optFigs.filter((s) => s.size).length < 3) continue;
    const reasonFigs = reasons.map(figures);
    if (!shares(reasonFigs[correctIdx], optFigs[key])) {
      const targets = optFigs.map((s, i) => ({ i, hit: shares(reasonFigs[correctIdx], s) })).filter((x) => x.hit && x.i !== key);
      if (targets.length !== 1) {
        if (targets.length > 1) weak.push({ file, module: mod.title, lesson: les.title, prompt: q.prompt, options, reasons, key, why: 'several options hold a figure from the Correct reason' });
        continue;
      }
      const target = targets[0].i;
      // Verify the transposition: swap the two reasons and every slot that has a
      // figure must then share one with its own option.
      const swapped = [...reasons];
      [swapped[key], swapped[target]] = [swapped[target], swapped[key]];
      const swappedFigs = swapped.map(figures);
      const allTie = swapped.every((r, i) => (swappedFigs[i].size ? shares(swappedFigs[i], optFigs[i]) : true));
      const labelsAfter = swapped.map(label);
      const correctAfter = labelsAfter.indexOf('correct');
      const record = {
        file, module: mod.title, lesson: les.title, prompt: q.prompt,
        options, reasons, key, target,
        after: { reasons: swapped, key: target },
      };
      if (allTie && correctAfter === target) candidates.push(record);
      else weak.push({ ...record, why: 'the swap does not make every reason describe its option' });
    }
  }
}

console.log(`scanned ${scanned} questions`);
console.log(`transposition candidates: ${candidates.length}`);
console.log(`needs a human (figure evidence incomplete): ${weak.length}`);
const byFile = {};
for (const c of candidates) byFile[c.file] = (byFile[c.file] || 0) + 1;
console.log(Object.entries(byFile).sort((a, b) => b[1] - a[1]).map(([f, n]) => `  ${n}\t${f}`).join('\n'));

if (OUT) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ candidates, weak }, null, 2) + '\n', 'utf8');
  console.log(`\nreport written to ${path.relative(ROOT, OUT)}`);
}
