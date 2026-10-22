// Apply the "how the real exam is taken" research to the contracts.
//
// A blueprint that says what is examined and how long the paper runs is not
// the same as one that says how the exam is actually taken: a test centre or
// a laptop, whether you can go back and change an answer, what you are given,
// how long the exam room takes before the clock starts.
//
// The research comes back from the swarm as staged files, one per group of
// examinations:
//
//   seed/raw/staged/TAKING.<group>.json
//     { "<EXAM-CODE>": { taking: {...}, style: {...}, sources: {...} } }
//
// This applies them. It never invents anything: a field the research left
// null stays null, and the notes say which page the facts came from.
//
//   node tools/merge-taking.mjs            (report)
//   node tools/merge-taking.mjs --apply
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\//, '')), '..');
const STAGED = path.join(ROOT, 'seed', 'raw', 'staged');
const CONTRACTS = path.join(ROOT, 'seed', 'raw', 'EXAM_CONTRACTS.json');
const APPLY = process.argv.includes('--apply');

const files = fs.readdirSync(STAGED).filter((f) => f.startsWith('TAKING.') && f.endsWith('.json')).sort();
if (!files.length) { console.log('  nothing staged'); process.exit(0); }

const contracts = JSON.parse(fs.readFileSync(CONTRACTS, 'utf8'));
let applied = 0;
let skipped = [];
const byExam = new Map();

for (const file of files) {
  let data;
  try { data = JSON.parse(fs.readFileSync(path.join(STAGED, file), 'utf8')); }
  catch (e) { console.log(`  ! ${file} is not valid JSON: ${e.message}`); continue; }
  for (const [exam, addition] of Object.entries(data)) {
    if (!contracts[exam]) { skipped.push(`${exam}: no contract`); continue; }
    byExam.set(exam, addition);
  }
}

for (const [exam, addition] of byExam.entries()) {
  const c = contracts[exam];
  if (addition.taking) c.taking = addition.taking;
  if (addition.style) c.style = { ...(c.style || {}), ...addition.style };
  if (addition.sources) c.sources = { ...(c.sources || {}), ...addition.sources };
  if (addition.checkedAt) c.checkedAt = addition.checkedAt;
  applied += 1;
}

console.log(`  ${byExam.size} contract(s) updated from ${files.length} staged file(s)`);
for (const s of skipped) console.log(`  skipped: ${s}`);

if (APPLY) {
  fs.writeFileSync(CONTRACTS, `${JSON.stringify(contracts, null, 2)}\n`);
  console.log('  written to seed/raw/EXAM_CONTRACTS.json');
} else {
  console.log('  (a report; pass --apply to write it)');
}

// What the contracts look like now.
const withTaking = Object.values(contracts).filter((c) => c.taking).length;
const genericStyle = Object.entries(contracts).filter(([, c]) => {
  const note = c.style?.notes || '';
  return /^The (vendor|subject areas|body publishes)/i.test(note);
}).length;
console.log(`  contracts with a "taking" block: ${withTaking} of ${Object.keys(contracts).length}`);
console.log(`  contracts still carrying a house style note: ${genericStyle}`);
