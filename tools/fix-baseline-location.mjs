import fs from 'node:fs';
import path from 'node:path';

// 1. baselines must live OUTSIDE seed/courses, or the bank scanners see the
//    snapshot as a second copy of the same bank.
let s = fs.readFileSync('tools/polish-exam.mjs', 'utf8');
s = s.replace(
  "  : FILE + '.baseline.json';",
  "  : path.join(path.dirname(path.dirname(FILE)), 'incoming', 'work', 'baselines', path.basename(FILE) + '.baseline.json');");
s = s.replace(
  "if (!baseline && !BASELINE_ARG) {\n  try {\n    fs.writeFileSync(baselinePath, fs.readFileSync(FILE, 'utf8'));",
  "if (!baseline && !BASELINE_ARG) {\n  try {\n    fs.mkdirSync(path.dirname(baselinePath), { recursive: true });\n    fs.writeFileSync(baselinePath, fs.readFileSync(FILE, 'utf8'));");
fs.writeFileSync('tools/polish-exam.mjs', s);
console.log('polish-exam.mjs: baselines now go to incoming/work/baselines/');

// 2. move any baseline snapshots that are already sitting in seed/courses
const courses = path.join(process.cwd(), 'seed', 'courses');
const dest = path.join(process.cwd(), 'incoming', 'work', 'baselines');
fs.mkdirSync(dest, { recursive: true });
let moved = 0;
for (const f of fs.readdirSync(courses).filter((x) => x.endsWith('.baseline.json'))) {
  fs.renameSync(path.join(courses, f), path.join(dest, f));
  moved += 1;
}
console.log(`moved ${moved} baseline snapshot(s) out of seed/courses`);

// 3. the scanners must ignore baseline snapshots wherever they are
for (const tool of ['tools/scan-bank-integrity.mjs', 'tools/scan-duplicate-options.mjs', 'tools/gold-check.mjs']) {
  let t = fs.readFileSync(tool, 'utf8');
  const before = t;
  t = t.replace(/\.filter\(\(f\) => f\.endsWith\('\.json'\)\)/g, ".filter((f) => f.endsWith('.json') && !f.includes('.baseline.'))");
  t = t.replace(/\.filter\(\(x\) => x\.endsWith\('\.json'\)\)/g, ".filter((x) => x.endsWith('.json') && !x.includes('.baseline.'))");
  if (t !== before) { fs.writeFileSync(tool, t); console.log(`${tool}: now ignores baseline snapshots`); }
}
