// Repair items whose "Correct:" reason describes a different option than the key.
//
// The 2026-10-23 rebalance, and some authoring before it, left items where the
// reason text and the labels disagree with the option order: the reason labelled
// "Correct:" explains option X while the key marks option Y. The content mapping
// (which option the reason names) is computed with the same evidence the
// realignment tool uses. The question's own explanation then acts as the
// arbiter:
//   * explanation decisively supports the key  -> keep the key, move the reasons
//     onto the options they describe, and relabel by position;
//   * explanation decisively supports the option the Correct reason describes
//     -> move that option into the key as well, then relabel;
//   * explanation is silent or split           -> leave untouched, for the
//     quarantine pass.
// In both repaired cases the reason that lands on the key must be a positive
// statement about that option. A negative one ("Settings > Service does not
// provide the path") sitting on the option it describes means the labels were
// inverted by whoever wrote the item, and it goes to review rather than being
// relabelled into a false claim.
//
// Usage:
//   node tools/repair-contradictory-reasons.mjs             # dry run
//   node tools/repair-contradictory-reasons.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { pickFromExplanation } from './lib/explain-score.mjs';

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'seed/courses');
const APPLY = process.argv.includes('--apply');
const RECORD = path.join(ROOT, 'data/question-review/reason-contradiction-repair.json');

const STOP = new Set(('the a an and or of to in on for with that this these those is are was were be been being it its as at by from not no but if then than so such which who whom whose what when where why how all any both each few more most other some only own same very can may must should would could will shall do does did done have has had also into over under about after before between during through up within without per via using used uses use one two three four five').split(/\s+/));

// A reason that says the option does not do the thing argues against it. If the
// reason sitting on the keyed option has this shape, the key and the reason text
// disagree in a way this tool cannot settle, so the item goes to review.
const NEG = /\b(?:not|never|cannot|can't|doesn't|don't|isn't|aren't|wasn't|weren't|without|fails?|lacks?|omits?|ignores?)\b/i;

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
  const ra = anchors(reason);
  const oa = anchors(option);
  for (const a of ra) if (oa.has(a)) s += 3;
  for (const w of rw) if (ow.has(w)) s += 1;
  for (const w of rw) if (w.length >= 8 && ow.has(w)) s += 1;
  return s;
}

const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();
const records = [];
const left = [];
let scanned = 0;

for (const file of files) {
  const p = path.join(DIR, file);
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
    if (bestFor.every((b, i) => b.best === i)) continue; // already consistent
    const unique = bestFor.every((b) => b.top >= 2 && b.top - b.second >= 1);
    const bijection = new Set(bestFor.map((b) => b.best)).size === options.length;
    if (!unique || !bijection) continue;

    const correctReasonIdx = labels.indexOf('correct');
    const landsOn = bestFor[correctReasonIdx].best;
    if (landsOn === q.correct) continue; // the realignment tool handles this class

    const pick = pickFromExplanation(q.explanation, options);
    const decisive = pick.bestScore >= 0.5 && pick.margin >= 0.45;
    let newKey;
    let verdict;
    if (decisive && pick.best === q.correct) { newKey = q.correct; verdict = 'key-supported'; }
    else if (decisive && pick.best === landsOn) { newKey = landsOn; verdict = 'key-wrong'; }
    else {
      left.push({
        file, module: m.title, lesson: l.title, prompt: q.prompt, options, reasons, key: q.correct,
        landsOn, pick: pick.best, margin: Number(pick.margin.toFixed(3)),
        reason: 'explanation does not decide between the key and the option the Correct reason describes',
      });
      continue;
    }

    const moved = new Array(reasons.length);
    for (let i = 0; i < reasons.length; i += 1) moved[bestFor[i].best] = reasons[i];

    // The sentence that lands on the key must argue for the option, not against
    // it. "Settings > Service does not provide the path" sitting on the option
    // "Settings > Service" means the labels were inverted by whoever wrote the
    // item, and no reordering settles which answer was meant.
    if (NEG.test(stripLabel(moved[newKey]))) {
      left.push({
        file, module: m.title, lesson: l.title, prompt: q.prompt, options, reasons, key: q.correct,
        landsOn, pick: pick.best, margin: Number(pick.margin.toFixed(3)),
        reason: 'the reason that would sit on the key argues against that option',
      });
      continue;
    }

    const relabelled = moved.map((r, i) => `${i === newKey ? 'Correct' : 'Wrong'}: ${stripLabel(r)}`);

    records.push({
      file, module: m.title, lesson: l.title, prompt: q.prompt,
      verdict,
      before: { key: q.correct, reasons },
      after: { key: newKey, reasons: relabelled, perm: bestFor.map((b) => b.best) },
      explanation: q.explanation,
      scores: pick.scores.map((s) => Number(s.toFixed(3))),
    });

    if (APPLY) {
      q.correct = newKey;
      delete q.correctIndices;
      q.optionReasons = relabelled;
      if (Array.isArray(q.r)) q.r = relabelled.slice();
      touched += 1;
    }
  }

  if (APPLY && touched) {
    fs.writeFileSync(p, JSON.stringify(bank, null, 2) + '\n', 'utf8');
    console.log(`${file}: ${touched} item(s) repaired`);
  }
}

const byVerdict = { 'key-supported': 0, 'key-wrong': 0 };
for (const r of records) byVerdict[r.verdict] += 1;
console.log(`\nscanned ${scanned} questions`);
console.log(`  repaired: ${records.length} (${byVerdict['key-supported']} key kept, ${byVerdict['key-wrong']} key corrected)`);
console.log(`  left for quarantine: ${left.length}`);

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
  fs.writeFileSync(path.join(ROOT, 'docs/audit/reason-contradiction-left.json'), JSON.stringify(left, null, 2) + '\n', 'utf8');
  console.log(`\nreview record: ${path.relative(ROOT, RECORD)} (${kept.length + records.length} item(s))`);
  console.log(`left record: docs/audit/reason-contradiction-left.json`);
  console.log('WROTE seed files. Run tools/check-question-consistency.mjs next.');
} else {
  fs.writeFileSync(RECORD, JSON.stringify(records, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(ROOT, 'docs/audit/reason-contradiction-left.json'), JSON.stringify(left, null, 2) + '\n', 'utf8');
  console.log(`\nDRY RUN - nothing written. Full record: ${path.relative(ROOT, RECORD)}`);
  console.log('Re-run with --apply to write.');
}
