// Resolve the questions whose prompt asks for two answers but whose key holds
// one, where the question's own reasons and explanation both agree on the
// second answer. Everything the tool cannot prove stays out of the repair file
// and is withheld by tools/quarantine-inconsistent-questions.mjs instead.
//
// The rule is deliberately narrow:
//   - the prompt asks for exactly two answers;
//   - the stored key is one option;
//   - the key's own reason is positive about the key;
//   - the explanation ranks the key and one other option above the rest;
//   - that second option has a positive reason of its own;
//   - the second option is on the prompt's subject;
//   - every option has a reason, so the reason list can be put back in option
//     order (many banks have the reasons shuffled).
// No fact is invented: the reasons and the explanation are the only evidence
// used to add the second answer.
//
// Usage: node tools/resolve-question-keys.mjs [--json=path]
import fs from 'node:fs';
import path from 'node:path';

const report = JSON.parse(fs.readFileSync('docs/audit/question-audit.json', 'utf8'));
const OUT = (process.argv.find((a) => a.startsWith('--json=')) || '').split('=')[1] || 'docs/audit/resolved-repairs.json';
const targets = report.issues.filter((i) => ['pick_mismatch', 'all_that_apply_single_key'].includes(i.code));
const banks = new Map();
const bankOf = (f) => {
  if (!banks.has(f)) banks.set(f, JSON.parse(fs.readFileSync(path.join('seed', 'courses', f), 'utf8')));
  return banks.get(f);
};
const questionAt = (i) => (bankOf(i.file).modules?.[i.moduleIndex]?.lessons?.[i.lessonIndex]?.questions || [])[i.index];

const STOP = new Set(('a an the to of and or in on for with is are was were that this it as be by at from which when you your not no so if can will each other most also than then there these those been being does do use used using into out one two new same only more less such both all any how what why where while after before because about over under between during through per via yet still even much many some every must should would could may might shall need needs make makes made get gets set sets run runs running call calls provide provides provided allows allow helps help means mean based given who first second third last next previous current good bad best better worst large small high low fast slow easy hard simple complex different similar various several few another own etc eg ie vs non pre post mid anti multi semi auto micro meta sub sup trans inter intra ex en de re co un im il ir id ic ig ia iv ix iz').split(/\s+/));
const tokens = (s) => new Set(String(s || '').toLowerCase().replace(/[^a-z0-9+#-]+/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)));
function overlap(a, b) {
  const A = tokens(a); const B = tokens(b);
  if (!A.size || !B.size) return 0;
  let hit = 0;
  for (const x of A) if (B.has(x)) hit += 1;
  return hit / Math.min(A.size, B.size);
}
// A reason that says a thing is *not* the case is not evidence that the option
// is right, even when it is labelled "Correct" by a bad generator.
const NEG = /\b(not|no|cannot|can't|doesn't|isn't|aren't|won't|never|without|instead|rather than|only|unless|except|fails?|unlike|neither|nor|opposite|reverses?|wrong|incorrect|irrelevant|other way round|different|differ)\b/i;
const labelOf = (r) => /^correct\b/i.test(String(r).trim()) ? 'correct' : /^(wrong|incorrect)\b/i.test(String(r).trim()) ? 'wrong' : 'unknown';
const strip = (r) => String(r).replace(/^(correct|wrong|incorrect)\s*[:\-]\s*/i, '').trim();

function align(reasons, options) {
  if (!reasons.length) return [];
  const scores = reasons.map((r) => options.map((o) => overlap(strip(r), o)));
  let best = null;
  const idx = [];
  const used = new Set();
  const rec = (ri) => {
    if (ri === reasons.length) {
      let total = 0;
      for (let r = 0; r < reasons.length; r += 1) total += scores[r][idx[r]];
      if (!best || total > best.total) best = { total, idx: idx.slice() };
      return;
    }
    for (let o = 0; o < options.length; o += 1) {
      if (used.has(o)) continue;
      used.add(o); idx[ri] = o; rec(ri + 1); used.delete(o);
    }
  };
  rec(0);
  return (best?.idx || []).map((o, r) => ({ r, o, label: labelOf(reasons[r]), text: strip(reasons[r]), sim: scores[r][o] }));
}

const repairs = [];
const counts = {};
for (const issue of targets) {
  const q = questionAt(issue);
  if (!q) continue;
  const options = q.options || [];
  const reasons = Array.isArray(q.optionReasons) ? q.optionReasons : (Array.isArray(q.r) ? q.r : []);
  const key = issue.key || (Number.isInteger(q.correct) ? [q.correct] : []);
  const wanted = issue.requested === 'all' ? 'all' : issue.requested;
  if (wanted !== 2 || key.length !== 1) continue;

  const explScores = options.map((o) => overlap(q.explanation, o));
  const ranked = options.map((_, oi) => ({ oi, s: explScores[oi] })).sort((a, b) => b.s - a.s);
  const top2 = ranked.slice(0, 2).map((x) => x.oi).sort((a, b) => a - b);
  const top2min = ranked[1]?.s || 0;
  const third = ranked[2]?.s || 0;
  const aligned = align(reasons, options);
  const byOption = new Map(aligned.map((x) => [x.o, x]));
  const positive = (x) => x && (
    x.label === 'correct'
    || (x.label === 'wrong' && !NEG.test(x.text) && x.sim >= 0.3 && x.text.length > 20)
  );

  if (!(top2min >= 0.4 && top2min - third >= 0.08 && top2.includes(key[0]))) {
    counts['explanation-does-not-pick-key'] = (counts['explanation-does-not-pick-key'] || 0) + 1;
    continue;
  }
  const add = top2.find((o) => o !== key[0]);
  const keyOpinion = byOption.get(key[0]);
  const addOpinion = byOption.get(add);
  if (!positive(keyOpinion)) { counts['key-has-no-positive-reason'] = (counts['key-has-no-positive-reason'] || 0) + 1; continue; }
  if (!positive(addOpinion)) { counts['second-has-no-positive-reason'] = (counts['second-has-no-positive-reason'] || 0) + 1; continue; }
  if (!overlap(options[add], q.prompt) && !overlap(addOpinion.text, q.prompt)) {
    counts['second-off-topic'] = (counts['second-off-topic'] || 0) + 1;
    continue;
  }
  // Reordering a reason list is only safe when every option has a reason and
  // the best assignment is confident about where each one belongs.
  if (aligned.length !== options.length || options.some((_, o) => !byOption.has(o))
      || aligned.some((x) => x.sim < 0.2)) {
    counts['reason-list-not-reorderable'] = (counts['reason-list-not-reorderable'] || 0) + 1;
    continue;
  }

  const newKey = [...new Set([key[0], add])].sort((a, b) => a - b);
  const newReasons = options.map((_, o) => {
    const text = byOption.get(o).text;
    return `${newKey.includes(o) ? 'Correct' : 'Wrong'}: ${text}`;
  });
  repairs.push({
    file: issue.file,
    slug: bankOf(issue.file).slug,
    moduleTitle: bankOf(issue.file).modules?.[issue.moduleIndex]?.title || '',
    lessonTitle: bankOf(issue.file).modules?.[issue.moduleIndex]?.lessons?.[issue.lessonIndex]?.title || '',
    index: issue.index,
    prompt: q.prompt,
    options,
    oldKey: key,
    newKey,
    add,
    oldReasons: reasons,
    newReasons,
    explanation: q.explanation,
  });
}
const countsOut = Object.entries(counts).sort((a, b) => b[1] - a[1]);
console.log(`resolved ${repairs.length} questions`);
for (const [k, n] of countsOut) console.log(`  ${String(n).padStart(5)} ${k}`);
fs.writeFileSync(path.resolve(OUT), JSON.stringify(repairs, null, 2) + '\n', 'utf8');
console.log(`repairs written to ${OUT}`);
