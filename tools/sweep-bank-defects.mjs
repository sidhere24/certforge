// Structural sweeps the gate tools do not cover.
//
// These are not style opinions: each class below makes an item unanswerable or
// self-contradictory, so a learner who meets one is being marked on something
// other than their knowledge.
//
//   1. two options inside one item with identical text
//   2. two questions in one bank with an identical prompt
//   3. an explanation that names option letters and never names the keyed one
//   4. an explanation that says "the correct answer is X" for a different X
//   5. an empty option, or an item whose option count is outside 2..6
//   6. a reason count that does not match the option count
//   7. an empty reason, a placeholder ("..."), or "No reason provided"
//   8. two reasons inside one item with identical text (the audit calls this
//      "two options share the same reason")
//
// Usage:
//   node tools/sweep-bank-defects.mjs [--json=path]
//
// Read-only: it prints the counts and writes the detail. Nothing is repaired
// here, because a repair has to say what the right answer is.
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), 'seed', 'courses');
const arg = process.argv.find((a) => a.startsWith('--json='));
const JSON_OUT = arg ? arg.slice('--json='.length) : 'docs/audit/bank-wide-sweep.json';

const LETTERS = 'ABCDEFGH';
const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
const clip = (s, n = 160) => (String(s || '').length > n ? String(s).slice(0, n) + '…' : String(s || ''));

const report = {
  optionDuplicates: [],
  promptDuplicates: [],
  letterMismatch: [],
  answerStatement: [],
  badOptionCount: [],
  emptyOption: [],
  reasonCountMismatch: [],
  emptyReason: [],
  reasonDuplicates: [],
};

let scanned = 0;
let files = 0;
for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith('.json'))) {
  files += 1;
  const bank = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
  const seenPrompts = new Map();
  for (const m of bank.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    scanned += 1;
    const multi = Array.isArray(q.correctIndices) && q.correctIndices.length > 1 ? [...q.correctIndices].sort((a, b) => a - b) : null;
    const key = multi ? multi[0] : q.correct;
    const base = {
      file, module: m.title, lesson: l.title,
      key, keyIndices: multi || [q.correct],
      prompt: clip(q.prompt, 200),
    };

    // 1: identical option text
    const optionText = new Map();
    (q.options || []).forEach((opt, i) => {
      const k = norm(opt);
      if (!k) return;
      if (optionText.has(k)) report.optionDuplicates.push({ ...base, a: optionText.get(k), b: i, text: clip(opt) });
      else optionText.set(k, i);
    });

    // 2: identical prompt inside the bank
    const p = norm(q.prompt);
    if (p) {
      if (seenPrompts.has(p)) report.promptDuplicates.push({ ...base, otherLesson: seenPrompts.get(p) });
      else seenPrompts.set(p, l.title);
    }

    // 5: option count and empty options
    const options = Array.isArray(q.options) ? q.options : [];
    if (options.length < 2 || options.length > 6) report.badOptionCount.push({ ...base, options: options.length });
    options.forEach((opt, i) => {
      if (!String(opt || '').trim()) report.emptyOption.push({ ...base, index: i });
    });

    // 6: reason count
    const reasons = q.optionReasons || q.r || [];
    if (reasons.length && reasons.length !== options.length) {
      report.reasonCountMismatch.push({ ...base, options: options.length, reasons: reasons.length });
    }

    // 7: empty reason, placeholder, or the "No reason provided" stub
    reasons.forEach((r, i) => {
      const text = String(r || '').replace(/^(correct|right|true|wrong|incorrect|false)\s*[:.\-–—]\s*/i, '').trim();
      if (!text || /^[.…\s]+$/.test(text) || /^no reason provided\.?$/i.test(text)) {
        report.emptyReason.push({ ...base, index: i, reason: clip(r, 80) });
      }
    });

    // 8: two reasons with identical text
    const reasonText = new Map();
    reasons.forEach((r, i) => {
      const body = String(r || '').replace(/^(correct|right|true|wrong|incorrect|false)\s*[:.\-–—]\s*/i, '').trim().toLowerCase();
      if (!body) return;
      if (reasonText.has(body)) report.reasonDuplicates.push({ ...base, a: reasonText.get(body), b: i, text: clip(r) });
      else reasonText.set(body, i);
    });

    // 3 / 4: letters named in the explanation. The letter is matched
    // case-sensitively so that prose such as "does not answer a question"
    // is not read as "answer A".
    const explanation = String(q.explanation || '');
    const named = [...explanation.matchAll(/\b(?:option|choice|answer)\s+([A-H])\b/g)].map((x) => x[1]);
    if (named.length) {
      const inKey = named.filter((ch) => (multi ? multi.map((i) => LETTERS[i]) : [LETTERS[key]]).includes(ch));
      const outside = [...new Set(named.filter((ch) => !inKey.includes(ch)))];
      if (outside.length && !inKey.length) {
        report.letterMismatch.push({ ...base, named: [...new Set(named)], why: 'explanation names non-key letters only' });
      }
    }
    for (const mm of explanation.matchAll(/\b(?:correct|right)\s+(?:answer|option|choice)\s+is\s+([A-H])\b/g)) {
      const letters = multi ? multi.map((i) => LETTERS[i]) : [LETTERS[key]];
      if (!letters.includes(mm[1])) report.answerStatement.push({ ...base, says: mm[1] });
    }
  }
}

const total = Object.values(report).reduce((a, v) => a + v.length, 0);
console.log(`scanned ${scanned} questions in ${files} files`);
console.log(`defects found: ${total}`);
for (const [k, v] of Object.entries(report)) console.log(`  ${String(v.length).padStart(4)}  ${k}`);

fs.mkdirSync(path.dirname(JSON_OUT), { recursive: true });
fs.writeFileSync(JSON_OUT, JSON.stringify({ scannedAt: new Date().toISOString(), scanned, files, ...report }, null, 2) + '\n', 'utf8');
console.log(`\nreport written to ${JSON_OUT}`);

for (const [k, v] of Object.entries(report)) {
  if (!v.length) continue;
  console.log(`\n### ${k} (${v.length})`);
  for (const item of v.slice(0, 12)) {
    const extra = [
      item.text ? `text="${item.text}"` : '',
      item.says ? `says=${item.says}` : '',
      item.named ? `names=${item.named.join('')}` : '',
      item.index !== undefined ? `index=${item.index}` : '',
      item.options !== undefined ? `options=${item.options}` : '',
      item.reasons !== undefined ? `reasons=${item.reasons}` : '',
    ].filter(Boolean).join(' | ');
    console.log(`  ${item.file} | key ${item.key} | ${extra || item.prompt.slice(0, 90)}`);
  }
}
process.exit(total ? 1 : 0);
