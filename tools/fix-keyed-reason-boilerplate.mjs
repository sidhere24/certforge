// Remove the generation boilerplate that was appended to the CORRECT option's
// rationale in nine banks.
//
// The pattern is the same in every file: the keyed option's reason ends with a
// sentence that rejects the option, e.g.
//
//   "Correct: Application groups publish applications to users.
//    This setting fails the Azure Virtual Desktop standard."
//
// A learner who reads the rationale is told the scored answer is wrong. The
// sentence before it is the real, factually correct rationale, so the repair is
// to strip the trailing sentence from the correct option only. Wrong options
// keep their wording untouched.
//
// The tool refuses to strip a reason that would be left empty or too short to
// stand on its own; those rows are reported for manual review instead.
//
// Usage:
//   node tools/fix-keyed-reason-boilerplate.mjs            # dry run
//   node tools/fix-keyed-reason-boilerplate.mjs --apply    # write seed banks
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const APPLY = process.argv.includes('--apply');

// The nine distinct trailing sentences found in the audit. Matching is exact
// (case-insensitive, trailing period optional) so the tool never eats a real
// explanation that happens to use similar words.
const SUFFIXES = [
  'This practice does not satisfy the specified Azure DevOps pipeline requirement.',
  'This option fails the Microsoft Fabric design standard.',
  'This capability does not fulfill the stated architectural requirement.',
  'This pattern fails the Cosmos DB architecture standard.',
  'This selection does not fulfill the stated Azure AI architecture principle.',
  'This action does not satisfy the specified threat mitigation requirement.',
  'This setting fails the Azure Virtual Desktop standard.',
  'This alternative does not satisfy the specified operational requirement.',
  'This design does not satisfy the specified Azure development requirement.',
  // Found by the second sweep, after the first nine were stripped: the same
  // artefact was written with four other sentences in four other banks.
  'This approach does not meet the specified analytical database requirement.',
  'This does not fit the requirement.',
  'This Azure AI capability does not address the required objective.',
  'This design choice does not fulfill the documented Azure networking specification.',
];

const normalise = (s) => String(s || '').trim().replace(/\s+/g, ' ');
const matches = (text) => {
  const t = normalise(text).replace(/\.$/, '');
  return SUFFIXES.find((s) => normalise(s).replace(/\.$/, '').toLowerCase() === t.toLowerCase()) || null;
};

const perFile = {};
let scanned = 0;
let fixed = 0;
let skipped = 0;
const skippedRows = [];

for (const file of fs.readdirSync(COURSES).filter((f) => f.endsWith('.json'))) {
  const full = path.join(COURSES, file);
  const raw = fs.readFileSync(full, 'utf8');
  const data = JSON.parse(raw);
  let changed = 0;

  for (const mod of data.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const q of lesson.questions || []) {
        scanned += 1;
        const reasons = q.optionReasons;
        if (!Array.isArray(reasons)) continue;
        const key = Number.isInteger(q.correct) ? q.correct : null;
        if (key === null || !reasons[key]) continue;

        const reason = normalise(reasons[key]);
        const sentences = reason.split(/(?<=[.!?])\s+/);
        if (sentences.length < 2) continue;

        const tail = sentences[sentences.length - 1];
        if (!matches(tail)) continue;

        const kept = sentences.slice(0, -1).join(' ').trim();
        // A reason that is only boilerplate carries no fact; leave it for a
        // human rather than deleting the rationale entirely.
        if (kept.replace(/^(correct|wrong|incorrect)\s*[:\-]\s*/i, '').length < 12) {
          skipped += 1;
          skippedRows.push(`${file} | ${String(q.prompt).slice(0, 80)} | ${reason.slice(0, 120)}`);
          continue;
        }

        reasons[key] = kept;
        changed += 1;
        fixed += 1;
      }
    }
  }

  if (changed) {
    perFile[file] = changed;
    if (APPLY) fs.writeFileSync(full, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  }
}

console.log(`scanned ${scanned} questions`);
console.log(`${APPLY ? 'fixed' : 'would fix'} ${fixed} correct-option rationales in ${Object.keys(perFile).length} files`);
console.log(Object.entries(perFile).sort((a, b) => b[1] - a[1]).map(([f, c]) => `  ${String(c).padStart(4)}  ${f}`).join('\n'));
if (skipped) {
  console.log(`\nleft for manual review (${skipped}):`);
  console.log(skippedRows.map((r) => `  ${r}`).join('\n'));
}
if (!APPLY) console.log('\ndry run — pass --apply to write the seed banks');
