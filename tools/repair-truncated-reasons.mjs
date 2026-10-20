// Repair the option reasons that were cut off mid-sentence.
//
// The content contract said an option reason should be 95-120 characters, and
// the model obeyed it by writing a full sentence and then truncating it:
// "Wrong: docker buildx build requires a local Docker engine and is not an
// Azure CLI command. This follows official" - which is nonsense on a quiz
// page, and there were 2,649 of them.
//
// This finds every reason that does not end in punctuation, has the model
// rewrite it as one complete sentence of the same meaning, and checks that
// the Correct:/Wrong: prefixes still line up with the answer key.
//
// Usage: node tools/repair-truncated-reasons.mjs [--file=seed/courses/x.json] [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const COURSES = path.join(ROOT, 'seed', 'courses');
const HOME = process.env.USERPROFILE || process.env.HOME;
const KEY = fs.readFileSync(path.join(HOME, '.certforge', 'openrouter.key'), 'utf8').trim();
const MODEL = 'minimax/minimax-m3.1-flash:free';

const arg = (n, d = null) => {
  const f = process.argv.find((a) => a.startsWith(`--${n}=`));
  return f ? f.split('=')[1] : d;
};
const FILE = arg('file');
const DRY = process.argv.includes('--dry-run');

const COMPLETE = /[.!?:;)"']\s*$/;

const CONTRACT = `You repair the per-option notes on a certification exam question.

The notes were cut off mid-sentence. Rewrite each one so that it is ONE COMPLETE sentence that ends with full stop punctuation, keeps the SAME MEANING, and stays under 160 characters.

Output: ONE JSON object, nothing else:
{"questions":[{"id":"<the id you were given>","reasons":["...","...","...","..."]}]}

RULES
- The array has one entry per option, in the same order.
- The entry for the correct option still starts with "Correct: " and the others still start with "Wrong: ".
- Keep the technical content exactly as it is - the same product, the same behaviour, the same reason. Only the sentence has to be finished and shortened to fit.
- Never end a note with a dangling word, an unfinished clause, or a phrase like "This follows official".
- No markdown, no quotation marks around the whole thing, no newlines inside a note.`;

async function callModel(payload) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: 'You repair certification quiz notes. You follow the output contract exactly.' },
        { role: 'user', content: `${CONTRACT}\n\nQUESTIONS:\n${JSON.stringify(payload, null, 1)}` },
      ],
      max_tokens: 8000,
      temperature: 0.3,
      reasoning: { effort: 'minimal' },
      response_format: { type: 'json_object' },
    }),
  });
  if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 120)}`);
  const json = await res.json();
  const raw = String(json?.choices?.[0]?.message?.content || '');
  const s = raw.indexOf('{');
  const e = raw.lastIndexOf('}');
  if (s < 0 || e <= s) throw new Error('no JSON in the reply');
  const obj = JSON.parse(raw.slice(s, e + 1));
  return obj.questions || obj;
}

const broken = (r) => {
  const s = String(r || '').trim();
  if (!s) return true;
  if (!COMPLETE.test(s)) return true;
  // A note that ends mid-clause ("...the stated availability,") is also cut.
  if (/,\s*$/.test(s)) return true;
  const last = s.split(/\s+/).pop().replace(/[^a-z]/gi, '').toLowerCase();
  const dangling = ['and', 'or', 'the', 'a', 'an', 'of', 'to', 'in', 'on', 'for', 'with', 'by', 'that', 'which', 'from', 'is', 'are', 'as', 'this', 'it', 'its', 'not', 'but', 'without', 'under', 'over', 'between', 'via', 'using', 'local', 'official', 'consistency', 'cost', 'instance', 'availability'];
  return dangling.includes(last);
};

const files = FILE
  ? [FILE.replace(/^seed\/courses\//, '')]
  : fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();

let fixed = 0;
let questionsSent = 0;
let calls = 0;
const errors = [];

for (const f of files) {
  const p = path.join(COURSES, f);
  if (!fs.existsSync(p)) continue;
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  const batch = [];
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        const reasons = Array.isArray(q.optionReasons) ? q.optionReasons : [];
        if (!reasons.length) continue;
        if (!reasons.some((r) => broken(r))) continue;
        batch.push({
          id: q.id,
          question: q.prompt,
          options: q.options,
          correctIndex: q.correct,
          notes: reasons.map((r) => ({ text: String(r), cut: broken(r) })),
        });
      }
    }
  }
  if (!batch.length) continue;

  // Ten questions a call keeps the reply inside the budget.
  for (let i = 0; i < batch.length; i += 10) {
    const chunk = batch.slice(i, i + 10);
    questionsSent += chunk.length;
    calls += 1;
    try {
      const out = await callModel(chunk);
      // The ids come back as strings whatever they were, so the keys are
      // compared as strings too - a number-to-string mismatch made every
      // repair silently miss.
      const byId = new Map(out.map((x) => [String(x.id), x.reasons]));
      if (process.env.DEBUG_REPAIR && !byId.size) {
        console.log('  DEBUG: no ids in the reply:', JSON.stringify(out).slice(0, 200));
      }
      let changed = false;
      for (const item of chunk) {
        const reasons = byId.get(item.id);
        if (!Array.isArray(reasons) || reasons.length !== item.notes.length) continue;
        // The prefixes still have to line up with the answer key.
        const okPrefix = item.notes.every((n, idx) => {
          const want = idx === item.correctIndex ? /^correct:/i : /^wrong:/i;
          return want.test(String(reasons[idx] || ''));
        });
        if (!okPrefix) continue;
        if (!reasons.every((r) => !broken(r))) continue;
        if (reasons.every((r, idx) => String(r).trim() === String(item.notes[idx].text).trim())) continue;
        item.notes.forEach((n, idx) => { n.text = String(reasons[idx]).trim(); });
        changed = true;
        fixed += item.notes.length;
      }
      if (changed) {
        // Write the repaired notes back onto the questions.
        const byId = new Map(batch.map((x) => [x.id, x]));
        for (const m of j.modules || []) {
          for (const l of m.lessons || []) {
            for (const q of l.questions || []) {
              const item = byId.get(q.id);
              if (item) q.optionReasons = item.notes.map((n) => n.text);
            }
          }
        }
        if (!DRY) fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
        console.log(`  ${f}: repaired notes in this chunk`);
      }
    } catch (e) {
      errors.push(`${f}: ${String(e.message).slice(0, 80)}`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

console.log(`\nnotes repaired: ${fixed} | questions sent: ${questionsSent} | calls: ${calls} | errors: ${errors.length}`);
for (const e of errors.slice(0, 5)) console.log('  ' + e);
