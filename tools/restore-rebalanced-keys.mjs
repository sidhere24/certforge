// Undo the 2026-10-23 library-wide answer-position corruption.
//
// On 2026-10-23 an answer-position tool was run over the whole library. It
// moved `optionReasons` and the key with a different permutation from the one
// used for `options`, so the key started pointing at the slot where the
// "Correct:" label landed rather than at the option whose text the explanation
// supports. 5,699 questions still have exactly the same prompt, options,
// explanation and reason strings as the commit before that run, but a
// different key. Restoring the key and the reason order from that commit is an
// exact repair, not a guess.
//
// The tool only touches a question when all of the following hold:
//   * the prompt is unchanged,
//   * the option texts are unchanged (order may differ),
//   * the explanation is unchanged,
//   * the reason strings are unchanged as a set, and
//   * option texts are unique, so the mapping is unambiguous.
// Anything else is a real content edit and is left alone.
//
// Usage:
//   node tools/restore-rebalanced-keys.mjs                # dry run + report
//   node tools/restore-rebalanced-keys.mjs --apply
//   node tools/restore-rebalanced-keys.mjs --ref=<commit>
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pickFromExplanation } from './lib/explain-score.mjs';

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'seed/courses');
const APPLY = process.argv.includes('--apply');
const USE_EXCEPTION = process.argv.includes('--use-explanation-exception');
const REF = (process.argv.find((a) => a.startsWith('--ref=')) || '--ref=72b10be').slice('--ref='.length);
const ONLY = (process.argv.find((a) => a.startsWith('--only=')) || '').slice('--only='.length);
const REVIEW = path.join(ROOT, 'data/question-review/rebalance-restore.json');

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').replace(/\s+/g, ' ').trim();
const keyOf = (q) => (Array.isArray(q.correctIndices) && q.correctIndices.length > 1
  ? [...q.correctIndices].sort((a, b) => a - b)
  : [q.correct]);
const reasonArr = (q) => (Array.isArray(q.optionReasons) ? q.optionReasons : (Array.isArray(q.r) ? q.r : [])).map(String);
const multiset = (arr) => JSON.stringify([...arr].sort());

const files = ONLY
  ? [ONLY]
  : fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();

const records = [];
const exceptions = [];
const skipped = { notInRef: 0, promptChanged: 0, optionSetChanged: 0, explanationChanged: 0, reasonsChanged: 0, duplicateOptionText: 0, explanationDefendsCurrent: 0 };
let scanned = 0;

for (const file of files) {
  const p = path.join(DIR, file);
  if (!fs.existsSync(p)) continue;
  let raw;
  try {
    raw = execFileSync('git', ['show', `${REF}:seed/courses/${file}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1e8 });
  } catch { continue; }
  const refBank = JSON.parse(raw);
  const refMap = new Map();
  for (const m of refBank.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    const k = norm(q.prompt);
    if (!refMap.has(k)) refMap.set(k, []);
    refMap.get(k).push(q);
  }

  const bank = JSON.parse(fs.readFileSync(p, 'utf8'));
  let touched = 0;

  for (const m of bank.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    scanned += 1;
    const hits = refMap.get(norm(q.prompt));
    if (!hits || hits.length !== 1) { skipped.notInRef += 1; continue; }
    const ref = hits[0];
    if (String(ref.prompt) !== String(q.prompt)) { skipped.promptChanged += 1; continue; }

    const optA = (q.options || []).map(String);
    const optB = (ref.options || []).map(String);
    if (JSON.stringify([...optA].sort()) !== JSON.stringify([...optB].sort())) { skipped.optionSetChanged += 1; continue; }
    if (String(ref.explanation || '') !== String(q.explanation || '')) { skipped.explanationChanged += 1; continue; }
    if (new Set(optA).size !== optA.length) { skipped.duplicateOptionText += 1; continue; }

    const rA = reasonArr(q);
    const rB = reasonArr(ref);
    if (rA.length !== optA.length || rB.length !== optB.length || multiset(rA) !== multiset(rB)) {
      skipped.reasonsChanged += 1; continue;
    }

    const keyA = keyOf(q);
    const keyB = keyOf(ref);
    const restoredKey = keyB.map((i) => optA.indexOf(optB[i])).sort((a, b) => a - b);
    if (restoredKey.some((i) => i < 0)) { skipped.optionSetChanged += 1; continue; }

    // The reference reason at index i belongs to the reference option at index
    // i, so it belongs to the current option with the same text.
    const restoredReasons = new Array(optA.length);
    for (let i = 0; i < optB.length; i += 1) {
      restoredReasons[optA.indexOf(optB[i])] = rB[i];
    }

    const keySame = JSON.stringify(keyA) === JSON.stringify(restoredKey);
    const reasonsSame = JSON.stringify(rA) === JSON.stringify(restoredReasons);
    if (keySame && reasonsSame) continue;

    // The reference commit is right in most disputes but not all: it can hold a
    // key that the question's own explanation contradicts. When the explanation
    // decisively picks the current key and gives the reference key almost no
    // support, keep the current key (and the reason order that goes with it).
    //
    // This is opt-in. The scorer is a secondary oracle: on a 65-item sample of
    // these very exceptions it was right about half the time (it reads "ADAL is
    // deprecated" as support for ADAL, and it rewards a distractor that the
    // explanation names only in order to rule it out), so it must not silently
    // override a reference that is right in roughly seven disputes out of
    // eight. Run with --use-explanation-exception to collect candidates.
    if (USE_EXCEPTION && !keySame && keyA.length === 1 && restoredKey.length === 1) {
      const pick = pickFromExplanation(q.explanation, optA);
      const currentScore = pick.scores[keyA[0]];
      const referenceScore = pick.scores[restoredKey[0]];
      if (pick.best === keyA[0] && pick.margin >= 1.0 && referenceScore <= Math.max(0.3, currentScore * 0.25)) {
        exceptions.push({
          file,
          module: m.title,
          lesson: l.title,
          prompt: q.prompt,
          explanation: q.explanation,
          options: optA,
          keyKept: keyA,
          keyNotRestored: restoredKey,
          scores: pick.scores.map((s) => Number(s.toFixed(3))),
          margin: Number(pick.margin.toFixed(3)),
          referenceCommit: REF,
        });
        skipped.explanationDefendsCurrent += 1;
        continue;
      }
    }

    records.push({
      file,
      module: m.title,
      lesson: l.title,
      prompt: q.prompt,
      explanation: q.explanation,
      options: optA,
      keyBefore: keyA,
      keyAfter: restoredKey,
      reasonsBefore: rA,
      reasonsAfter: restoredReasons,
      referenceCommit: REF,
    });

    if (APPLY) {
      if (restoredKey.length > 1) {
        q.correctIndices = restoredKey;
        q.correct = restoredKey[0];
      } else {
        delete q.correctIndices;
        q.correct = restoredKey[0];
      }
      q.optionReasons = restoredReasons;
      if (Array.isArray(q.r)) q.r = restoredReasons.slice();
      touched += 1;
    }
  }

  if (APPLY && touched) {
    fs.writeFileSync(p, JSON.stringify(bank, null, 2) + '\n', 'utf8');
    console.log(`${file}: ${touched} item(s) restored`);
  }
}

const keyChanges = records.filter((r) => JSON.stringify(r.keyBefore) !== JSON.stringify(r.keyAfter)).length;
const reasonOnly = records.length - keyChanges;
console.log(`\nscanned ${scanned} questions against ${REF}`);
console.log(`  restorable: ${records.length} (${keyChanges} key change(s), ${reasonOnly} reason-order-only)`);
console.log(`  skipped: ${JSON.stringify(skipped)}`);

const EXCEPTIONS = path.join(ROOT, 'docs/audit/key-restore-exceptions.json');
fs.mkdirSync(path.dirname(EXCEPTIONS), { recursive: true });
fs.writeFileSync(EXCEPTIONS, JSON.stringify(exceptions, null, 2) + '\n', 'utf8');
console.log(`  explanation-defends-current exceptions: ${exceptions.length} (${path.relative(ROOT, EXCEPTIONS)})`);

if (!records.length) process.exit(0);

if (APPLY) {
  let existing = [];
  if (fs.existsSync(REVIEW)) {
    try { existing = JSON.parse(fs.readFileSync(REVIEW, 'utf8')); } catch { existing = []; }
    if (!Array.isArray(existing)) existing = [];
  }
  const inRun = new Set(records.map((r) => `${r.file}\u0000${r.prompt}`));
  const kept = existing.filter((x) => !inRun.has(`${x.file}\u0000${x.prompt}`));
  fs.mkdirSync(path.dirname(REVIEW), { recursive: true });
  fs.writeFileSync(REVIEW, JSON.stringify([...kept, ...records], null, 2) + '\n', 'utf8');
  console.log(`\nreview record: ${path.relative(ROOT, REVIEW)} (${kept.length + records.length} item(s))`);
  console.log('WROTE seed files. Run tools/validate-content.mjs --all --strict and the consistency gate next.');
} else {
  fs.writeFileSync(REVIEW, JSON.stringify(records, null, 2) + '\n', 'utf8');
  console.log(`\nDRY RUN - nothing written. Full record: ${path.relative(ROOT, REVIEW)}`);
  console.log('Re-run with --apply to write.');
}
