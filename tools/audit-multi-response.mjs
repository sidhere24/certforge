import fs from 'node:fs';
import path from 'node:path';

// "Select TWO" items whose key is a single index. Where the option reasons mark
// exactly two options correct, the multi-key can be set mechanically; where
// they do not, it is reported for review rather than guessed.
const DIR = 'C:/CertForge/seed/courses';
const FIX = process.argv.includes('--fix');
const TWO = /\b(which|select|choose|pick)\s+(two|2)\b|select\s+all\s+that\s+apply/i;
let total = 0;
let fixable = 0;
let unclear = 0;
const byCourse = new Map();
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.'))) {
  const file = path.join(DIR, f);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  let changed = 0;
  for (const m of data.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    if (!TWO.test(q.prompt || '')) continue;
    if (Array.isArray(q.correct_indices ?? q.correctIndices) && (q.correct_indices ?? q.correctIndices).length > 1) continue;
    total += 1;
    const reasons = q.optionReasons || [];
    const right = reasons.map((r, k) => (/^\s*correct\b/i.test(String(r)) ? k : null)).filter((k) => k !== null);
    const single = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
    if (right.length === 2 && right.includes(single)) {
      fixable += 1;
      if (FIX) { q.correct_indices = right; changed += 1; }
    } else {
      unclear += 1;
    }
  }
  if (FIX && changed) fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
  if (changed) byCourse.set(f, changed);
}
console.log({ multiPromptSingleKey: total, fixableFromReasons: fixable, needsReview: unclear });
for (const [f, n] of byCourse) console.log(`  fixed ${n} in ${f}`);
