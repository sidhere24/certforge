// Move each option reason onto the option whose text it actually describes.
//
// The answer keys are trusted after the 72b10be restoration. A reason belongs
// under the option it names: section numbers, quoted phrases, product tokens and
// rare words are the evidence. An item is rewritten only when
//   * every reason has one clear best option (a score of at least 2, ahead of
//     the runner-up by at least 1),
//   * the mapping is a bijection, and
//   * the reason labelled "Correct:" lands on the keyed option.
// The last condition is what keeps a plausible-looking but wrong mapping from
// moving the answer's own reasoning away from the answer. When the correct
// reason instead points at a different option, the item contradicts itself and
// is recorded for review, not rewritten.
//
// Moving is content-only: the reason strings travel with their text, and the
// key does not move. Labels therefore stay attached to the text they describe,
// and the "Correct:" reason ends up under the correct option by construction.
//
// Usage:
//   node tools/realign-option-reasons.mjs                 # dry run, report
//   node tools/realign-option-reasons.mjs --apply         # write seed files
//   node tools/realign-option-reasons.mjs --only=acrp-ccrp.json
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'seed/courses');
const APPLY = process.argv.includes('--apply');
const ONLY = (process.argv.find((a) => a.startsWith('--only=')) || '').slice('--only='.length);
const RECORD = path.join(ROOT, 'data/question-review/reason-realign.json');
const PREVIEW = path.join(ROOT, 'docs/audit/reason-realign-preview.json');
const REVIEW = path.join(ROOT, 'docs/audit/reason-realign-review.json');

const STOP = new Set(('the a an and or of to in on for with that this these those is are was were be been being it its as at by from not no but if then than so such which who whom whose what when where why how all any both each few more most other some only own same very can may must should would could will shall do does did done have has had also into over under about after before between during through up within without per via using used uses use one two three four five').split(/\s+/));

const labelOf = (text) => {
  const s = String(text || '').trim();
  if (/^(correct|right|true)(?=\s*[:.]\s|\s*[–—]\s|\s+-\s|\s*$)/i.test(s)) return 'correct';
  if (/^(wrong|incorrect|false)(?=\s*[:.]\s|\s*[–—]\s|\s+-\s|\s*$)/i.test(s)) return 'wrong';
  return 'unlabelled';
};
const stripLabel = (r) => String(r)
  .replace(/^(correct|right|true|wrong|incorrect|false)(?=\s*[:.]\s|\s*[–—]\s|\s+-\s|\s*$)\s*[:.–—-]?\s*/i, '')
  .trim();
const words = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9+#/._-]+/g, ' ').split(/\s+/).filter((w) => w.length >= 4 && !STOP.has(w));
const anchors = (s) => {
  const text = stripLabel(s);
  const out = new Set();
  for (const m of text.matchAll(/\b\d+(?:\.\d+){1,}\b/g)) out.add(m[0].toLowerCase());
  for (const m of text.matchAll(/\b[A-Z][A-Z0-9-]{1,}\b/g)) if (!/^(A|I)$/.test(m[0])) out.add(m[0].toLowerCase());
  for (const m of text.matchAll(/["“'`]([^"”'`]{3,60})["”'`]/g)) for (const w of words(m[1])) out.add(w);
  return out;
};

function score(reason, option) {
  const rw = new Set(words(reason));
  const ow = new Set(words(option));
  let s = 0;
  for (const a of anchors(reason)) if (anchors(option).has(a)) s += 3;
  for (const w of rw) if (ow.has(w)) s += 1;
  for (const w of rw) if (w.length >= 8 && ow.has(w)) s += 1;
  return s;
}

const files = ONLY ? [ONLY] : fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();

const applied = [];
const review = [];
let scanned = 0;
let identity = 0;
let ambiguous = 0;

for (const file of files) {
  const p = path.join(DIR, file);
  if (!fs.existsSync(p)) continue;
  const bank = JSON.parse(fs.readFileSync(p, 'utf8'));
  let touched = 0;

  for (const m of bank.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    scanned += 1;
    const options = (q.options || []).map(String);
    const reasons = (Array.isArray(q.optionReasons) ? q.optionReasons : (Array.isArray(q.r) ? q.r : [])).map(String);
    if (options.length < 2 || reasons.length !== options.length) continue;
    if (Array.isArray(q.correctIndices) && q.correctIndices.length > 1) continue;
    const labels = reasons.map(labelOf);
    if (labels.filter((x) => x === 'correct').length !== 1) continue;

    const matrix = reasons.map((r) => options.map((o) => score(r, o)));
    const bestFor = matrix.map((row) => {
      const ranked = row.map((v, i) => ({ i, v })).sort((a, b) => b.v - a.v);
      return { best: ranked[0].i, top: ranked[0].v, second: ranked[1] ? ranked[1].v : 0 };
    });
    if (bestFor.every((b, i) => b.best === i)) { identity += 1; continue; }

    const unique = bestFor.every((b) => b.top >= 2 && b.top - b.second >= 1);
    const bijection = new Set(bestFor.map((b) => b.best)).size === options.length;
    const key = q.correct;
    if (!unique || !bijection) { ambiguous += 1; continue; }

    const correctReasonIdx = labels.indexOf('correct');
    const landsOn = bestFor[correctReasonIdx].best;
    if (landsOn !== key) {
      review.push({
        file, module: m.title, lesson: l.title, prompt: q.prompt,
        reason: 'the Correct-labelled reason describes a different option than the key',
        options, reasons, key, landsOn,
        perm: bestFor.map((b) => b.best),
        scores: matrix.map((row) => row.map((v) => Number(v.toFixed(2)))),
      });
      continue;
    }

    // Reason at source index i belongs at option bestFor[i].
    const moved = new Array(reasons.length);
    for (let i = 0; i < reasons.length; i += 1) moved[bestFor[i].best] = reasons[i];

    applied.push({
      file, module: m.title, lesson: l.title, prompt: q.prompt,
      before: { key, reasons },
      after: { perm: bestFor.map((b) => b.best), reasons: moved },
      explanation: q.explanation,
    });

    if (APPLY) {
      q.optionReasons = moved;
      if (Array.isArray(q.r)) q.r = moved.slice();
      touched += 1;
    }
  }

  if (APPLY && touched) {
    fs.writeFileSync(p, JSON.stringify(bank, null, 2) + '\n', 'utf8');
    console.log(`${file}: ${touched} item(s) realigned`);
  }
}

console.log(`\nscanned ${scanned} questions`);
console.log(`  already consistent: ${identity}`);
console.log(`  ambiguous mapping: ${ambiguous}`);
console.log(`  self-contradictory (key vs Correct reason): ${review.length}`);
console.log(`  realignable: ${applied.length}`);

fs.mkdirSync(path.dirname(RECORD), { recursive: true });
fs.mkdirSync(path.dirname(REVIEW), { recursive: true });
fs.writeFileSync(REVIEW, JSON.stringify(review, null, 2) + '\n', 'utf8');
console.log(`  review record: ${path.relative(ROOT, REVIEW)}`);

if (APPLY) {
  let existing = [];
  if (fs.existsSync(RECORD)) {
    try { existing = JSON.parse(fs.readFileSync(RECORD, 'utf8')); } catch { existing = []; }
    if (!Array.isArray(existing)) existing = [];
  }
  const inRun = new Set(applied.map((r) => `${r.file}\u0000${r.prompt}`));
  const kept = existing.filter((x) => !inRun.has(`${x.file}\u0000${x.prompt}`));
  fs.writeFileSync(RECORD, JSON.stringify([...kept, ...applied], null, 2) + '\n', 'utf8');
  console.log(`\nreview record: ${path.relative(ROOT, RECORD)} (${kept.length + applied.length} item(s))`);
  console.log('WROTE seed files. Run tools/check-question-consistency.mjs next.');
} else {
  fs.writeFileSync(PREVIEW, JSON.stringify(applied, null, 2) + '\n', 'utf8');
  console.log(`\nDRY RUN - nothing written. Full record: ${path.relative(ROOT, PREVIEW)}`);
  console.log('Re-run with --apply to write.');
}
