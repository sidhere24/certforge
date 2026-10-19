import fs from 'node:fs';
const p = 'tools/polish-exam.mjs';
let s = fs.readFileSync(p, 'utf8');

// 1. the baseline path: repo-root-relative, not "one above seed/courses" twice
s = s.replace(
  "  : path.join(path.dirname(path.dirname(FILE)), 'incoming', 'work', 'baselines', path.basename(FILE) + '.baseline.json');",
  "  : path.join(process.cwd(), 'incoming', 'work', 'baselines', path.basename(FILE) + '.baseline.json');");

// 2. a PRISTINE baseline: the first clean copy of the file, never overwritten.
//    The per-run baseline can already contain a broken question (from an
//    earlier run), and the repair refuses to restore from a broken source.
if (!s.includes('pristinePath')) {
  s = s.replace(
    "let baseline = null;",
    `let baseline = null;
// The pristine copy: the file as it was BEFORE any polish. The per-run
// baseline can itself contain a broken question from an earlier run, and the
// repair must never restore from a broken source.
const pristinePath = path.join(process.cwd(), 'incoming', 'work', 'baselines', path.basename(FILE) + '.pristine.json');
let pristine = null;
if (fs.existsSync(pristinePath)) {
  try { pristine = JSON.parse(fs.readFileSync(pristinePath, 'utf8')); } catch { pristine = null; }
} else {
  try {
    fs.mkdirSync(path.dirname(pristinePath), { recursive: true });
    fs.copyFileSync(FILE, pristinePath);
    pristine = JSON.parse(fs.readFileSync(pristinePath, 'utf8'));
  } catch { /* not fatal */ }
}`);

  // 3. the repair prefers the pristine copy
  s = s.replace(
    "    const fixed = repairDuplicates(def, baseline);",
    "    const fixed = repairDuplicates(def, pristine || baseline);");
}
fs.writeFileSync(p, s);
console.log('pristine baseline added; baseline path fixed to the repo root');
