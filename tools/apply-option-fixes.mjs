// ===========================================================================
//  Apply a batch of option rewrites to a content file.
//
//  This is the tool for the "repair" pass: a model rewrites only the wrong
//  options so they stop being guessable, and this applies them without letting
//  anything else move.
//
//  Usage:
//      node tools/apply-option-fixes.mjs <patch.json>            # dry run
//      node tools/apply-option-fixes.mjs <patch.json> --write    # apply
//
//  Patch format:
//      {
//        "source": "seed/courses/sc-900.json",
//        "fixes": [
//          {
//            "i": 0,                       // question index in file order
//            "correct": "exact current text of the correct option",
//            "wrong": ["new option", "new option", "new option"],
//            "reasons": ["...", "...", "...", "..."]   // optional (raw banks)
//          }
//        ]
//      }
//
//  Safety: the correct option must match byte-for-byte or the fix is refused,
//  so a shifted index can never silently rewrite the right answer. A timestamped
//  copy of the file is written to backups/ before any change.
//
//  Read-only unless --write is passed.
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const WRITE = process.argv.includes('--write');
const patchPath = process.argv[2];

if (!patchPath) {
  console.error('Usage: node tools/apply-option-fixes.mjs <patch.json> [--write]');
  process.exit(2);
}

const patch = JSON.parse(fs.readFileSync(path.resolve(patchPath), 'utf8'));
const rel = patch.source;
const abs = path.join(ROOT, ...rel.split('/'));

if (!fs.existsSync(abs)) {
  console.error(`No such content file: ${rel}`);
  process.exit(2);
}

const key = path.basename(rel, '.json');
const data = JSON.parse(fs.readFileSync(abs, 'utf8'));

// Same deterministic order the validator and the dump use.
function flatten() {
  const out = [];
  if (Array.isArray(data)) {
    for (const day of data) {
      for (const sec of day.sections || []) {
        for (const q of sec.quiz || []) out.push({ q, id: q.id, chunk: sec });
      }
    }
  } else if (Array.isArray(data.modules)) {
    for (const m of data.modules) {
      for (const l of m.lessons || []) for (const q of l.questions || []) out.push({ q, id: null, chunk: l });
    }
  } else {
    for (const [secId, val] of Object.entries(data)) {
      for (const q of val.extraQuiz || []) out.push({ q, id: null, chunk: val, secId });
    }
  }
  return out;
}

const flat = flatten();
const problems = [];
const applied = [];

for (const fix of patch.fixes) {
  const target = flat[fix.i];
  if (!target) {
    problems.push(`fix for question ${fix.i}: there is no question at that index`);
    continue;
  }
  const { q } = target;
  const label = `question ${fix.i}${target.id ? ` (${target.id})` : ''}`;
  const options = q.options;
  const correct = q.correct;

  if (typeof correct !== 'number' || correct < 0 || correct >= options.length) {
    problems.push(`${label}: existing "correct" index is out of range`);
    continue;
  }
  const current = options[correct];
  if (current !== fix.correct) {
    problems.push(`${label}: correct option mismatch.\n`
      + `      expected (from patch): ${JSON.stringify(fix.correct)}\n`
      + `      actually in file:     ${JSON.stringify(current)}`);
    continue;
  }

  const wrongCount = options.length - 1;
  const wrongs = fix.wrong;
  if (wrongs !== undefined && (!Array.isArray(wrongs) || wrongs.length !== wrongCount)) {
    problems.push(`${label}: patch supplies ${wrongs?.length ?? 0} replacement option(s) `
      + `but the question has ${wrongCount} wrong option(s)`);
    continue;
  }
  if (wrongs) {
    const bad = wrongs.findIndex((o) => typeof o !== 'string' || o.trim() === '');
    if (bad !== -1) {
      problems.push(`${label}: replacement ${bad + 1} is empty`);
      continue;
    }
    if (new Set(wrongs).size !== wrongs.length) {
      problems.push(`${label}: replacements are not all distinct`);
      continue;
    }
  }

  // A raw-bank correct option often repeats the explanation that is already
  // stored in the reason array, so it can be shortened to a plain answer.
  const newCorrect = fix.correctNew === undefined ? current : fix.correctNew;
  if (typeof newCorrect !== 'string' || newCorrect.trim() === '') {
    problems.push(`${label}: "correctNew" is empty`);
    continue;
  }
  if (wrongs?.includes(newCorrect)) {
    problems.push(`${label}: a replacement duplicates the new correct option`);
    continue;
  }

  // Rebuild the options in the same positions, swapping only what changed.
  let wi = 0;
  const next = options.map((o, i) => {
    if (i === correct) return newCorrect;
    return wrongs && wrongs.length === wrongCount ? wrongs[wi++] : o;
  });
  applied.push({
    i: fix.i, id: target.id, chunk: target.chunk, q,
    from: options.slice(), to: next, reasons: fix.reasons,
  });
}

if (problems.length) {
  console.error(`\nREFUSED - ${problems.length} problem(s), nothing written:\n`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}

console.log(`\n${rel}`);
console.log(`  ${applied.length} question(s) to rewrite:\n`);
const before = applied.map((a) => {
  const c = a.q.options[a.q.correct];
  const w = a.from.filter((_, i) => i !== a.q.correct);
  return c.length / (w.reduce((x, y) => x + y.length, 0) / w.length);
});
const after = applied.map((a) => {
  const c = a.to[a.q.correct];
  const w = a.to.filter((_, i) => i !== a.q.correct);
  return c.length / (w.reduce((x, y) => x + y.length, 0) / w.length);
});
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const longestAfter = applied.filter((a) => {
  const c = a.to[a.q.correct].length;
  return c > Math.max(...a.to.filter((_, i) => i !== a.q.correct).map((x) => x.length));
}).length;

console.log(`  length ratio on these questions: ${mean(before).toFixed(2)}x -> ${mean(after).toFixed(2)}x`);
console.log(`  correct-still-longest among them: ${longestAfter}/${applied.length}\n`);
for (const a of applied.slice(0, 3)) {
  const text = a.q.prompt ?? a.q.q ?? '(no prompt)';
  console.log(`  [${a.i}] ${text.slice(0, 78)}`);
  a.to.forEach((o, i) => console.log(`     ${i === a.q.correct ? '*' : ' '}[${i}] ${o}`));
}

if (!WRITE) {
  console.log('\nDry run. Re-run with --write to apply.\n');
  process.exit(0);
}

// Apply, plus optional reason arrays for the raw banks.
for (const a of applied) {
  a.q.options = a.to;
  if (a.reasons && Array.isArray(a.q.optionReasons)) a.q.optionReasons = a.reasons;
}

const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupDir = path.join(ROOT, 'backups', `repair-${stamp}`);
fs.mkdirSync(backupDir, { recursive: true });
fs.copyFileSync(abs, path.join(backupDir, path.basename(abs)));

// Write beside the file, prove the result parses, then swap it in. A crash
// part-way through can then never leave a half-written content file behind.
const body = `${JSON.stringify(data, null, 2)}\n`;
const tmp = `${abs}.tmp`;
fs.writeFileSync(tmp, body, 'utf8');
try {
  const check = JSON.parse(fs.readFileSync(tmp, 'utf8'));
  if (JSON.stringify(check) !== JSON.stringify(data)) throw new Error('re-read does not match what was written');
} catch (e) {
  fs.rmSync(tmp, { force: true });
  console.error(`\nWrite ABORTED - the rebuilt file failed verification: ${e.message}`);
  console.error(`The original is untouched, and a copy is in backups/repair-${stamp}/\n`);
  process.exit(1);
}
fs.renameSync(tmp, abs);

console.log(`\nWritten: ${rel}`);
console.log(`Backup:  backups/repair-${stamp}/${path.basename(abs)}\n`);
