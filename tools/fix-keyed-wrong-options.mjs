// Drop keyed options that the question itself calls wrong.
//
// The answer-position run left some single-answer items with a second index in
// `correctIndices` (a stray neighbour such as [0,3] on an item whose reason for
// D begins "Wrong:"). The label is written prose about that option, so it is
// decisive: an option whose own reason says it is wrong cannot be part of the
// key. This tool removes exactly those indices and leaves the 363 genuine
// multi-answer items, where every keyed option is labelled "Correct:", alone.
//
// Usage:
//   node tools/fix-keyed-wrong-options.mjs            # dry run + report
//   node tools/fix-keyed-wrong-options.mjs --apply
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'seed/courses');
const APPLY = process.argv.includes('--apply');
const RECORD = path.join(ROOT, 'data/question-review/keyed-wrong-repair.json');

const labelOf = (text) => {
  const s = String(text || '').trim();
  if (/^(correct|right|true)(?=\s*[:.]\s|\s*[–—]\s|\s+-\s|\s*$)/i.test(s)) return 'correct';
  if (/^(wrong|incorrect|false)(?=\s*[:.]\s|\s*[–—]\s|\s+-\s|\s*$)/i.test(s)) return 'wrong';
  return 'unlabelled';
};

const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();
const records = [];
let scanned = 0;
let multiItems = 0;

for (const file of files) {
  const p = path.join(DIR, file);
  const bank = JSON.parse(fs.readFileSync(p, 'utf8'));
  let touched = 0;

  for (const m of bank.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    scanned += 1;
    const key = Array.isArray(q.correctIndices) ? [...q.correctIndices] : [];
    if (key.length < 2) continue;
    multiItems += 1;

    const reasons = (Array.isArray(q.optionReasons) ? q.optionReasons : (Array.isArray(q.r) ? q.r : [])).map(String);
    if (reasons.length !== (q.options || []).length) continue;
    const labels = reasons.map(labelOf);
    const dropped = key.filter((i) => labels[i] === 'wrong');
    if (!dropped.length) continue;

    const kept = key.filter((i) => labels[i] !== 'wrong').sort((a, b) => a - b);
    if (!kept.length) continue; // leave for manual review; nothing trustworthy to keep

    records.push({
      file,
      module: m.title,
      lesson: l.title,
      prompt: q.prompt,
      options: q.options,
      reasons,
      keyBefore: key,
      keyAfter: kept,
      dropped,
      droppedReasons: dropped.map((i) => reasons[i]),
    });

    if (APPLY) {
      if (kept.length === 1) {
        delete q.correctIndices;
        q.correct = kept[0];
      } else {
        q.correctIndices = kept;
        q.correct = kept[0];
      }
      touched += 1;
    }
  }

  if (APPLY && touched) {
    fs.writeFileSync(p, JSON.stringify(bank, null, 2) + '\n', 'utf8');
    console.log(`${file}: ${touched} item(s) repaired`);
  }
}

console.log(`\nscanned ${scanned} questions, ${multiItems} carry a multi-answer key`);
console.log(`  keyed options labelled Wrong: ${records.length}`);
if (records.length) {
  const byFile = new Map();
  for (const r of records) byFile.set(r.file, (byFile.get(r.file) || 0) + 1);
  for (const [f, n] of [...byFile.entries()].sort((a, b) => b[1] - a[1])) console.log(`    ${String(n).padStart(3)}  ${f}`);
}

fs.mkdirSync(path.dirname(RECORD), { recursive: true });
if (APPLY) {
  let existing = [];
  if (fs.existsSync(RECORD)) {
    try { existing = JSON.parse(fs.readFileSync(RECORD, 'utf8')); } catch { existing = []; }
    if (!Array.isArray(existing)) existing = [];
  }
  const inRun = new Set(records.map((r) => `${r.file}\u0000${r.prompt}`));
  const kept = existing.filter((x) => !inRun.has(`${x.file}\u0000${x.prompt}`));
  fs.writeFileSync(RECORD, JSON.stringify([...kept, ...records], null, 2) + '\n', 'utf8');
  console.log(`\nreview record: ${path.relative(ROOT, RECORD)} (${kept.length + records.length} item(s))`);
  console.log('WROTE seed files. Re-run the consistency gate next.');
} else {
  fs.writeFileSync(RECORD, JSON.stringify(records, null, 2) + '\n', 'utf8');
  console.log(`\nDRY RUN - nothing written. Full record: ${path.relative(ROOT, RECORD)}`);
  console.log('Re-run with --apply to write.');
}
