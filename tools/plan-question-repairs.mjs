// Plan repairs for questions whose prompt asks for several answers but whose
// key holds one (or whose key contradicts its own reasons).
//
// The decisions here are deliberately conservative. A question is repaired
// only when its own reasons and explanation agree on the correction; anything
// ambiguous goes to the review queue instead of being guessed at.
//
// Usage: node tools/plan-question-repairs.mjs [--json=path]
import fs from 'node:fs';
import path from 'node:path';

const report = JSON.parse(fs.readFileSync('docs/audit/question-audit.json', 'utf8'));
const OUT = (process.argv.find((a) => a.startsWith('--json=')) || '').split('=')[1] || 'docs/audit/repair-plan.json';
const targets = report.issues.filter((i) => ['pick_mismatch', 'all_that_apply_single_key', 'reasons_key_mismatch', 'explanation_letter_mismatch'].includes(i.code));

const banks = new Map();
const bankOf = (f) => {
  if (!banks.has(f)) banks.set(f, JSON.parse(fs.readFileSync(path.join('seed', 'courses', f), 'utf8')));
  return banks.get(f);
};
function questionAt(i) {
  const b = bankOf(i.file);
  const m = (b.modules || [])[i.moduleIndex];
  const l = (m?.lessons || [])[i.lessonIndex];
  return (l?.questions || [])[i.index];
}

const STOP = new Set(('a an the to of and or in on for with is are was were that this it as be by at from which when you your not no so if can will each other most also than then there these those been being does do use used using into out one two new same only more less such both all any how what why where while after before because about over under between during through per via yet still even much many some every must should would could may might shall need needs make makes made get gets set sets run runs running call calls provide provides provided allows allow helps help means mean based given who first second third last next previous current good bad best better worst large small high low fast slow easy hard simple complex different similar various several few another own etc eg ie vs non pre post mid anti multi semi auto micro meta sub sup trans inter intra ex en de re co un im il ir id ic ig ia iv ix iz').split(/\s+/));
const toks = (s) => new Set(String(s || '').toLowerCase().replace(/[^a-z0-9+#-]+/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)));
function overlap(a, b) {
  const A = toks(a); const B = toks(b);
  if (!A.size || !B.size) return 0;
  let hit = 0;
  for (const x of A) if (B.has(x)) hit += 1;
  return hit / Math.min(A.size, B.size);
}
const NEG = /\b(not|no|cannot|can't|doesn't|isn't|aren't|won't|never|without|instead|rather than|only|unless|except|fails?|unlike|neither|nor|opposite|reverses?|wrong|incorrect|irrelevant|other way round|different)\b/i;
const labelOf = (r) => /^correct\b/i.test(String(r).trim()) ? 'correct' : /^(wrong|incorrect)\b/i.test(String(r).trim()) ? 'wrong' : 'unknown';
const strip = (r) => String(r).replace(/^(correct|wrong|incorrect)\s*[:\-]\s*/i, '').trim();

function analyse(i) {
  const q = questionAt(i);
  if (!q) return null;
  const bank = bankOf(i.file);
  const moduleTitle = bank.modules?.[i.moduleIndex]?.title || '';
  const lessonTitle = bank.modules?.[i.moduleIndex]?.lessons?.[i.lessonIndex]?.title || '';
  const options = q.options || [];
  const reasons = Array.isArray(q.optionReasons) ? q.optionReasons : (Array.isArray(q.r) ? q.r : []);
  const key = i.key || (Number.isInteger(q.correct) ? [q.correct] : []);
  const wanted = i.requested === 'all' ? 'all' : i.requested;
  const explScores = options.map((o) => overlap(q.explanation, o));
  const keySupport = key.length ? key.reduce((a, k) => a + (explScores[k] || 0), 0) / key.length : 0;
  const otherStrong = options.map((_, k) => k).filter((k) => !key.includes(k) && (explScores[k] || 0) >= 0.5 && (explScores[k] || 0) > keySupport + 0.1);
  const pairs = [];
  for (let r = 0; r < reasons.length; r += 1) for (let o = 0; o < options.length; o += 1) pairs.push({ r, o, score: overlap(strip(reasons[r]), options[o]) });
  pairs.sort((a, b) => b.score - a.score);
  const usedR = new Set(); const usedO = new Set(); const assign = new Map();
  for (const p of pairs) { if (usedR.has(p.r) || usedO.has(p.o) || p.score < 0.2) continue; usedR.add(p.r); usedO.add(p.o); assign.set(p.r, p.o); }
  const aligned = [...assign.entries()].map(([r, o]) => ({ r, o, label: labelOf(reasons[r]), text: strip(reasons[r]), sim: overlap(strip(reasons[r]), options[o]) }));
  const correct = aligned.filter((x) => x.label === 'correct').map((x) => x.o).sort((a, b) => a - b);
  const positiveWrong = aligned.filter((x) => x.label === 'wrong' && !NEG.test(x.text) && x.text.length > 25 && x.sim >= 0.3).map((x) => x.o).sort((a, b) => a - b);
  // The reason must be read in the option it actually describes, not at the
  // same array index: several banks have the reasons out of order.
  const reasonByOption = new Map(aligned.map((x) => [x.o, x]));
  const keyReason = reasonByOption.get(key[0])?.label || 'unknown';
  const missingReasons = options.some((_, o) => !reasonByOption.has(o));
  const allNonKeyNegative = !missingReasons && aligned.every((x) => x.o === key[0] || x.label === 'wrong');
  return { q, moduleTitle, lessonTitle, options, reasons, key, wanted, explScores, keySupport, otherStrong, aligned, correct, positiveWrong, keyReason, allNonKeyNegative, missingReasons };
}

const plan = [];
function add(i, a, action, extra = {}) {
  plan.push({
    file: i.file,
    moduleIndex: i.moduleIndex,
    lessonIndex: i.lessonIndex,
    index: i.index,
    moduleTitle: a.moduleTitle,
    lessonTitle: a.lessonTitle,
    prompt: a.q.prompt.slice(0, 160),
    oldPrompt: a.q.prompt,
    options: a.q.options,
    oldReasons: a.q.optionReasons || a.q.r || [],
    explanation: a.q.explanation,
    action,
    key: a.key,
    ...extra,
  });
}
for (const i of targets) {
  const a = analyse(i);
  if (!a) continue;
  const { key, wanted, keySupport, otherStrong, correct, positiveWrong, keyReason, allNonKeyNegative, explScores } = a;
  const candidate = positiveWrong.length === 1 ? positiveWrong[0] : null;
  const candSupport = candidate === null ? 0 : (explScores[candidate] || 0);
  if (keyReason === 'correct' && wanted === 2 && candidate !== null
    && candSupport >= 0.25 && candSupport >= keySupport - 0.15) {
    add(i, a, 'multi_add', { add: candidate });
  } else if (keyReason === 'correct' && wanted !== 'all' && otherStrong.length === 0
    && positiveWrong.length === 0 && keySupport >= 0.4 && allNonKeyNegative) {
    add(i, a, 'single');
  } else if (wanted === 'all' && keyReason === 'correct' && positiveWrong.length >= 1
    && positiveWrong.every((k) => (explScores[k] || 0) >= 0.25)) {
    add(i, a, 'multi_add_all', { add: positiveWrong });
  } else if (correct.length && correct.length === wanted && correct.join(',') !== key.join(',')
    && correct.every((k) => (explScores[k] || 0) >= 0.35) && keySupport < 0.35) {
    add(i, a, 'rekey', { to: correct });
  } else {
    add(i, a, 'review');
  }
}

const counts = {};
for (const p of plan) counts[p.action] = (counts[p.action] || 0) + 1;
console.log(`planned ${plan.length} question repairs`);
for (const [k, n] of Object.entries(counts).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(5)} ${k}`);
fs.writeFileSync(path.resolve(process.cwd(), OUT), JSON.stringify(plan, null, 2) + '\n', 'utf8');
console.log(`plan written to ${OUT}`);
