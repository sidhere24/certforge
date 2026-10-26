// Realign option reasons with the options they actually describe.
//
// The answer-position rebalance was run across the library on 2026-10-23 with a
// tool that moved `optionReasons` (and the key) with a different permutation
// from the one used for `options`. The visible effect is that an option says
// one thing and its reason explains a different option, and the key marks the
// slot where the "Correct:" label landed rather than the option whose text the
// explanation supports. The gate never caught it because the label and the key
// moved together.
//
// This tool rebuilds the reason -> option mapping from the content of the two
// strings: section numbers, quoted phrases, product names, acronyms and shared
// significant words. It only rewrites an item when
//   * every reason maps to exactly one option,
//   * the mapping is a bijection,
//   * the best mapping beats the second best by a clear margin, and
//   * the best mapping is not the identity.
// It then moves the reasons into option order and moves the key to the option
// that carries the "Correct:" reason.
//
// Usage:
//   node tools/realign-option-reasons.mjs                 # dry run, report
//   node tools/realign-option-reasons.mjs --apply         # write seed files
//   node tools/realign-option-reasons.mjs --apply --only=acrp-ccrp.json
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'seed/courses');
const APPLY = process.argv.includes('--apply');
const ONLY = (process.argv.find((a) => a.startsWith('--only=')) || '').slice('--only='.length);
const REVIEW = path.join(ROOT, 'data/question-review/reason-realign.json');

const STOP = new Set(('the a an and or of to in on for with that this these those is are was were be been being it its as at by from not no but if then than so such which who whom whose what when where why how all any both each few more most other some only own same very can may must should would could will shall do does did done have has had also into over under about after before between during through up within without between per via using used uses use').split(/\s+/));

const stripLabel = (r) => String(r)
  .replace(/^(correct|right|true|wrong|incorrect|false)(?=\s*[:.\-–—]\s|\s*$)\s*[:.\-–—]?\s*/i, '')
  .trim();

const labelOf = (r) => {
  const t = String(r).trim();
  if (/^(correct|right|true)(?=\s*[:.]\s|\s*[–—]\s|\s+-\s|\s*$)/i.test(t)) return 'correct';
  if (/^(wrong|incorrect|false)(?=\s*[:.]\s|\s*[–—]\s|\s+-\s|\s*$)/i.test(t)) return 'wrong';
  return 'unknown';
};

const words = (s) => String(s || '')
  .toLowerCase()
  .replace(/[^a-z0-9+#/.]+/g, ' ')
  .split(/\s+/)
  .filter((w) => w.length >= 4 && !STOP.has(w));

const anchors = (s) => {
  const text = stripLabel(s);
  const out = new Set();
  // Section and version numbers such as 4.2.2 or 3.11.4.6.
  for (const m of text.matchAll(/\b\d+(?:\.\d+){1,}\b/g)) out.add(m[0].toLowerCase());
  // Acronyms and product tokens that are written in capitals.
  for (const m of text.matchAll(/\b[A-Z][A-Z0-9-]{1,}\b/g)) out.add(m[0].toLowerCase());
  // Quoted phrases.
  for (const m of text.matchAll(/["“'`]([^"”'`]{3,60})["”'`]/g)) {
    for (const w of words(m[1])) out.add(w);
  }
  return out;
};

const wordSet = (s) => new Set(words(s));

function score(reason, option) {
  const rAnchors = anchors(reason);
  const oAnchors = anchors(option);
  let s = 0;
  for (const a of rAnchors) if (oAnchors.has(a)) s += 3;
  const rWords = wordSet(reason);
  const oWords = wordSet(option);
  for (const w of rWords) if (oWords.has(w)) s += 1;
  // A long shared token (product name, protocol term) is a stronger signal.
  for (const w of rWords) if (w.length >= 8 && oWords.has(w)) s += 1;
  return s;
}

function permutations(n) {
  if (n === 0) return [[]];
  const out = [];
  for (const p of permutations(n - 1)) {
    for (let i = 0; i <= p.length; i += 1) out.push([...p.slice(0, i), n - 1, ...p.slice(i)]);
  }
  return out;
}
const permCache = new Map();
const permsFor = (n) => {
  if (!permCache.has(n)) permCache.set(n, permutations(n));
  return permCache.get(n);
};

const files = ONLY
  ? [ONLY]
  : fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();

const changed = [];
let scanned = 0, considered = 0, ambiguous = 0, already = 0;

for (const file of files) {
  const p = path.join(DIR, file);
  if (!fs.existsSync(p)) continue;
  const bank = JSON.parse(fs.readFileSync(p, 'utf8'));
  let touched = 0;

  for (const m of bank.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    scanned += 1;
    const options = q.options || [];
    const reasons = q.optionReasons || q.r || [];
    if (options.length < 2 || options.length > 6 || reasons.length !== options.length) continue;
    considered += 1;

    const matrix = reasons.map((r) => options.map((o) => score(r, o)));
    const total = (perm) => perm.reduce((s, j, i) => s + matrix[i][j], 0);
    const identityPerm = options.map((_, i) => i);
    const identity = total(identityPerm);

    const scored = permsFor(options.length)
      .map((perm) => ({ perm, value: total(perm) }))
      .sort((a, b) => b.value - a.value);
    const best = scored[0];
    const second = scored[1];
    if (best.perm.every((j, i) => j === i)) { already += 1; continue; }
    if (best.value < 2.5) { ambiguous += 1; continue; }
    if (best.value - second.value < 0.75) { ambiguous += 1; continue; }
    if (best.value - identity < 1.0) { ambiguous += 1; continue; }

    // How much unique evidence supports the mapping? Count reasons that have a
    // distinctive anchor held by exactly one option and placed on that option.
    let anchored = 0;
    const anchorCounts = options.map((o) => anchors(o));
    for (let i = 0; i < reasons.length; i += 1) {
      const rA = anchors(reasons[i]);
      const owners = anchorCounts
        .map((set, j) => ([...rA].some((a) => set.has(a)) ? j : -1))
        .filter((j) => j >= 0);
      if (owners.length === 1 && owners[0] === best.perm[i]) anchored += 1;
    }
    if (anchored < 1) { ambiguous += 1; continue; }

    const key = q.correctIndices && q.correctIndices.length > 1
      ? [...q.correctIndices].sort((a, b) => a - b)
      : [q.correct];
    const correctReasonIdx = reasons.map((r, i) => (labelOf(r) === 'correct' ? i : -1)).filter((i) => i >= 0);
    const newReasons = new Array(reasons.length);
    for (let i = 0; i < reasons.length; i += 1) newReasons[best.perm[i]] = reasons[i];
    const newKey = correctReasonIdx.map((i) => best.perm[i]).sort((a, b) => a - b);

    changed.push({
      file,
      module: m.title,
      lesson: l.title,
      prompt: q.prompt,
      before: {
        key,
        options,
        reasons: reasons.map((r) => String(r)),
        correctReasonIdx,
      },
      after: {
        key: newKey.length ? newKey : key,
        perm: best.perm,
        margin: Number((best.value - second.value).toFixed(2)),
        anchored,
      },
      explanation: q.explanation,
    });

    if (APPLY) {
      q.optionReasons = newReasons;
      if (Array.isArray(q.r)) q.r = newReasons.slice();
      if (newKey.length > 1) {
        q.correctIndices = newKey;
        q.correct = newKey[0];
      } else if (newKey.length === 1) {
        delete q.correctIndices;
        q.correct = newKey[0];
      }
      touched += 1;
    }
  }

  if (APPLY && touched) fs.writeFileSync(p, JSON.stringify(bank, null, 2) + '\n', 'utf8');
  if (APPLY && touched) console.log(`${file}: ${touched} item(s) realigned`);
}

console.log(`\nscanned ${scanned} questions, ${considered} with aligned reason arrays`);
console.log(`  already aligned: ${already}`);
console.log(`  ambiguous: ${ambiguous}`);
console.log(`  realignable: ${changed.length}`);
if (changed.length) {
  const keyMoves = changed.filter((c) => c.before.key.join(',') !== c.after.key.join(',')).length;
  console.log(`  key changes: ${keyMoves}`);
}

fs.mkdirSync(path.dirname(REVIEW), { recursive: true });
if (APPLY) {
  let existing = [];
  if (fs.existsSync(REVIEW)) {
    try { existing = JSON.parse(fs.readFileSync(REVIEW, 'utf8')); } catch { existing = []; }
    if (!Array.isArray(existing)) existing = [];
  }
  const kept = existing.filter((x) => !changed.some((c) => c.file === x.file && c.prompt === x.prompt));
  fs.writeFileSync(REVIEW, JSON.stringify([...kept, ...changed], null, 2) + '\n', 'utf8');
  console.log(`\nreview record: ${path.relative(ROOT, REVIEW)} (${kept.length + changed.length} item(s))`);
  console.log('WROTE seed files. Run tools/validate-content.mjs --all --strict next.');
} else {
  fs.writeFileSync(REVIEW, JSON.stringify(changed, null, 2) + '\n', 'utf8');
  console.log(`\nDRY RUN - nothing written to seed. Sample written to ${path.relative(ROOT, REVIEW)}`);
  console.log('Re-run with --apply to write.');
}
