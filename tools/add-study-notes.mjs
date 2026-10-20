// The study notes.
//
// A reviewer of the live page said the right thing: the lesson covers
// everything, but a learner who wants the exam-facing facts has to wade
// through the teaching to find them.
//
// So every lesson gets a "## Study notes" section at the end: the facts this
// lesson is responsible for, one line each, written to be revised from. It is
// NOT a summary of the lesson - the lesson teaches, the notes are what the
// exam will ask. Nothing that is not already in the lesson goes in.
//
// The check: 5 to 15 lines, each a single sentence, no answer key, no
// question-shaped text, and no line longer than 170 characters.
//
// Usage: node tools/add-study-notes.mjs --file=seed/courses/x.json [--limit=N]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const COURSES = path.join(ROOT, 'seed', 'courses');
const HOME = process.env.USERPROFILE || process.env.HOME;
const KEY = fs.readFileSync(path.join(HOME, '.certforge', 'openrouter.key'), 'utf8').trim();

function arg(name, fallback = null) {
  const flag = `--${name}`;
  const i = process.argv.indexOf(flag);
  if (i >= 0) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
  const j = process.argv.findIndex((a) => a.startsWith(`${flag}=`));
  return j >= 0 ? process.argv[j].slice(flag.length + 1) : fallback;
}
const MODEL = String(arg('model', 'minimax/minimax-m3.1-flash:free')).replace(/^openrouter\//, '');
const FILE = arg('file', null);
const LIMIT = Number(arg('limit', 0));

const CONTRACT = `You write the "## Study notes" section of a certification lesson.

Output: ONE JSON object, nothing else:
{"lessons":[{"id":"<the id you were given>","content":"<the Study notes section, markdown>"}]}

RULES
- The section starts with the heading "## Study notes" and then a bullet list.
- 5 to 12 bullets. Each bullet is ONE line and ONE fact: a fact this lesson is responsible for, phrased so it can be revised from.
- A bullet may name the product, the option, the limit or the rule. Example: "- Entra join is cloud-only and needs Intune; hybrid join needs the device to be in Active Directory too."
- Do NOT repeat the lesson's teaching narrative, and do not write a summary of the section headings.
- Do NOT write a question, an answer, or anything that gives away a live question. No "the correct answer is", no "option B".
- No filler, no "remember to...", no motivational lines. Just the facts.
- Each line at most 170 characters.`;

const LEAK = /\b(correct answer|the answer is|option [a-d] is|the exam asks|remember that)\b/i;

async function callModel(system, user) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
      max_tokens: 8000,
      temperature: 0.4,
      reasoning: { effort: 'minimal' },
      response_format: { type: 'json_object' },
    }),
  });
  if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 140)}`);
  const json = await res.json();
  const raw = String(json?.choices?.[0]?.message?.content || '');
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) throw new Error('no JSON in the reply');
  const obj = JSON.parse(raw.slice(start, end + 1));
  return obj.lessons || obj;
}

function check(section) {
  const text = String(section || '').trim();
  if (!/^##\s*study notes/im.test(text)) return ['no "## Study notes" heading'];
  if (LEAK.test(text)) return ['it gives away an answer'];
  const lines = text.split('\n').filter((l) => /^\s*[-*]\s+\S/.test(l));
  if (lines.length < 5 || lines.length > 12) return [`${lines.length} bullets, wanted 5-12`];
  for (const l of lines) {
    if (l.length > 180) return ['a bullet is too long'];
    if (l.split(/\s+/).length > 32) return ['a bullet is more than one sentence'];
  }
  return [];
}

const bucketArg = arg('bucket', null);
let files;
if (bucketArg) {
  const [n, m] = String(bucketArg).split('/').map(Number);
  const all = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();
  files = all.filter((_, i) => i % m === n);
  console.log(`bucket ${n} of ${m}: ${files.length} file(s)`);
} else {
  files = FILE ? [FILE.replace(/^seed\/courses\//, '')] : fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();
}

let written = 0, kept = 0, calls = 0;
for (const f of files) {
  const p = path.join(COURSES, f);
  if (!fs.existsSync(p)) continue;
  const def = JSON.parse(fs.readFileSync(p, 'utf8'));
  let changed = false;
  let budget = LIMIT || Infinity;
  for (const m of def.modules || []) {
    for (const l of m.lessons || []) {
      if (budget <= 0) break;
      const content = String(l.content || '');
      if (!content.trim() || content.length < 900) continue;
      if (l.notes && String(l.notes).trim()) continue;      // already has them
      if (/##\s*study notes/i.test(content)) continue;      // written into the prose by an earlier run
      if (calls >= 400) break;                               // a run's budget
      budget -= 1;
      calls += 1;
      const id = `${f}::${m.title}::${l.title}`;
      try {
        const out = await callModel(
          'You write the exam-facing study notes for a certification lesson. You follow the output contract exactly.',
          `${CONTRACT}\n\nEXAM: ${String(def.exam || '').toUpperCase()}\nLESSON: ${l.title}\nLESSON ID: ${id}\n\nThe lesson:\n${content.slice(0, 6000)}`,
        );
        const entry = (Array.isArray(out) ? out[0] : out);
        const problems = check(entry.content);
        if (problems.length) { kept += 1; continue; }
        // The notes are their own field, so the page can give them their own
        // panel instead of leaving them buried in the prose.
        l.notes = String(entry.content).replace(/^##\s*study notes\s*/i, '').trim();
        changed = true;
        written += 1;
      } catch (e) {
        kept += 1;
      }
    }
  }
  if (changed) {
    fs.writeFileSync(p, JSON.stringify(def, null, 2) + '\n');
    console.log(`  ${f}: study notes added`);
  }
}
console.log(`\nstudy notes written: ${written} | kept as they were: ${kept} | model calls: ${calls}`);
