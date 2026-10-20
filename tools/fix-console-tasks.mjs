// Rewrite the checklist items that send the learner into a console they do
// not have.
//
// The product's own contract says the learner has "no access to the product's
// console, and no budget for one", and then the checklist says "Open
// Identity > Groups > New group, create a group named 'Contoso Support'" -
// a walkthrough of a tenant the learner cannot open.
//
// Each of these becomes a task the learner CAN do: the same technical
// content, but read off a documentation page, a screenshot in the vendor's
// own guide, a free trial, or by comparing two documented options.
//
// Usage: node tools/fix-console-tasks.mjs [--file=seed/courses/x.json] [--bucket=N/M] [--dry-run]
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
const BUCKET = arg('bucket');
const DRY = process.argv.includes('--dry-run');

// A task that walks the learner into a product they may not have.
//
// The same list the audit uses (tools/audit-console-tasks.mjs), so the number
// the audit reports and the number this tool repairs mean the same thing.
// "Open the <product> console" counts; "open the exam guide page" does not -
// reading a documentation page is a task the learner can do.
const CONSOLE = [
  /\b(admin center|admin console|management console|azure portal|aws console|google cloud console|google admin console|servicenow instance|cockpit)\b/i,
  /\b(identity|users|groups|storage|networking|compute|security|subscriptions?|resource|settings|console|vault|key vault|admin|tenant|organization)\s*>\s*\w/i,
  /\b(open|go to|navigate to|click|select|choose|press)\b[^.]{0,40}\b(panel|screen|blade|dashboard)\b/i,
  /\b(create|add|configure|set up|define|enable|disable|assign|deploy|upload|install|register|import|export)\b[^.]{0,60}\b(in|from|on)\b[^.]{0,30}\b(portal|console|admin|panel|dashboard|tenant)\b/i,
];
const needsConsole = (t) => CONSOLE.some((re) => re.test(String(t)));

const CONTRACT = `You rewrite the checklist of a certification lesson so that a learner can actually do it.

The learner is studying alone, at night, without access to the product. The checklist item you are given walks them through a console they cannot open. Rewrite it so the same technical content can be learned WITHOUT a tenant, a subscription or a paid account.

Output: ONE JSON object, nothing else:
{"lessons":[{"id":"<the id you were given>","tasks":["...","..."]}]}

RULES
- Keep the same technical substance: the same product, the same feature, the same numbers and names.
- Make it doable from: the vendor's own documentation page, a screenshot in the vendor's guide, a free trial or free tier, the vendor's own sandbox or sample, or a comparison of two documented options. Say which one.
- Start with a verb. One line. 20 to 180 characters.
- Keep the item concrete: the exact setting, the exact value, the exact page to read.
- Never say "open the portal and click through" as the whole task.
- Do not change the number of items.`;

async function callModel(payload) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: 'You rewrite certification checklists so a learner can do them without a product. You follow the output contract exactly.' },
        { role: 'user', content: `${CONTRACT}\n\n${JSON.stringify(payload, null, 1)}` },
      ],
      max_tokens: 6000,
      temperature: 0.35,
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
  return obj.lessons || obj;
}

let files;
if (BUCKET) {
  const [n, m] = BUCKET.split('/').map(Number);
  const all = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();
  files = all.filter((_, i) => i % m === n);
} else {
  files = FILE ? [FILE.replace(/^seed\/courses\//, '')]
    : fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();
}

let rewritten = 0;
let lessons = 0;
let calls = 0;
const errors = [];

for (const f of files) {
  const p = path.join(COURSES, f);
  if (!fs.existsSync(p)) continue;
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  const batch = [];
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      const tasks = l.tasks || [];
      const bad = tasks.filter(needsConsole);
      if (!bad.length) continue;
      batch.push({ lesson: l, id: null, title: l.title, tasks: bad.map((t) => String(t)) });
    }
  }
  if (!batch.length) continue;
  let changed = false;

  for (let i = 0; i < batch.length; i += 6) {
    const chunk = batch.slice(i, i + 6).map((b, n) => ({ ...b, id: `L${n + 1}` }));
    calls += 1;
    try {
      const out = await callModel(chunk);
      const byId = new Map(out.map((x) => [String(x.id), x.tasks]));
      let changed = false;
      for (const [n, item] of chunk.entries()) {
        const rewrittenTasks = byId.get(item.id);
        if (!Array.isArray(rewrittenTasks) || rewrittenTasks.length !== item.tasks.length) continue;
        const clean = rewrittenTasks.every((t) => typeof t === 'string' && t.trim().length >= 20 && t.trim().length <= 200 && !needsConsole(t));
        if (!clean) continue;
        // Replace only the items that needed it, keeping the order.
        let n2 = 0;
        item.lesson.tasks = item.lesson.tasks.map((t) => (needsConsole(t) ? String(rewrittenTasks[n2++]).trim() : t));
        changed = true;
        rewritten += item.tasks.length;
        lessons += 1;
      }
      if (changed && !DRY) fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
    } catch (e) {
      errors.push(`${f}: ${String(e.message).slice(0, 80)}`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  if (changed) console.log(`  ${f}: checklist rewritten`);
}

console.log(`\nitems rewritten: ${rewritten} across ${lessons} lesson(s) | calls: ${calls} | errors: ${errors.length}`);
for (const e of errors.slice(0, 4)) console.log('  ' + e);
