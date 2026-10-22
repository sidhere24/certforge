// A second panel, this time on OpenRouter, run against a budget.
//
// The first panel read the product through the harness. This one is pointed:
// it is given the material inline (these models cannot open the repository),
// it is given one question each, and it is asked for a specification rather
// than an opinion.
//
// Usage:
//   node tools/run-panel.mjs                 (run every brief)
//   node tools/run-panel.mjs 03             (run one brief)
//
// A brief is a markdown file under docs/panel2/. It may start with:
//
//   MODEL: <openrouter model id>
//   FILES: <repo file>[;<repo file>...]
//
// and everything under FILES is inlined into the prompt, so the model sees the
// real code rather than a description of it.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const BRIEFS = path.join(ROOT, 'docs', process.env.PANEL_DIR || 'panel2');
const OUT = path.join(ROOT, 'docs', 'audits', process.env.PANEL_DIR || '2');
const key = process.env.OPENROUTER_API_KEY;

if (!key) { console.error('no OPENROUTER_API_KEY'); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });

const only = process.argv[2];
const files = fs.readdirSync(BRIEFS).filter((f) => f.endsWith('.md')).sort();
const briefs = only ? files.filter((f) => f.startsWith(only)) : files;

const run = async (file) => {
  let text = fs.readFileSync(path.join(BRIEFS, file), 'utf8');
  const modelMatch = text.match(/^MODEL:\s*(.+)$/m);
  const model = modelMatch ? modelMatch[1].trim() : 'nvidia/nemotron-3-ultra-550b-a55b:free';
  const filesMatch = text.match(/^FILES:\s*(.+)$/m);
  let prompt = text.replace(/^MODEL:.*$/m, '').replace(/^FILES:.*$/m, '').trim();

  if (filesMatch) {
    const wanted = filesMatch[1].split(';').map((f) => f.trim()).filter(Boolean);
    const parts = [];
    for (const rel of wanted) {
      const p = path.join(ROOT, rel);
      if (!fs.existsSync(p)) { parts.push(`\n--- ${rel} (missing) ---`); continue; }
      let body = fs.readFileSync(p, 'utf8');
      if (body.length > 60000) body = `${body.slice(0, 60000)}\n... (truncated)`;
      parts.push(`\n--- ${rel} ---\n${body}`);
    }
    prompt += `\n\n# The material\n${parts.join('\n')}`;
  }

  const started = Date.now();
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://certforge.local',
      'X-Title': 'CertForge panel 2',
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      // A reasoning model spends its budget thinking and can return an empty
      // answer. Give the reasoning its own allowance and leave the rest of
      // the budget for the answer, or the report comes back silent.
      reasoning: { max_tokens: 16000, exclude: true },
      max_tokens: 32000,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    console.log(`${file.padEnd(34)} ${model.padEnd(38)} FAILED ${res.status} ${String(data?.error?.message || '').slice(0, 120)}`);
    return { file, model, cost: 0, ok: false };
  }
  const answer = data.choices?.[0]?.message?.content || '';
  const cost = Number(data.usage?.cost ?? 0);
  if (!answer.trim()) {
    console.log(`${file.padEnd(34)} ${model.padEnd(38)} EMPTY  (${data.usage?.completion_tokens ?? 0} tokens, $${cost.toFixed(4)}) - the model reasoned and said nothing`);
    return { file, model, cost, ok: false };
  }
  const outFile = path.join(OUT, file.replace(/\.md$/, '.md'));
  fs.writeFileSync(outFile, `<!-- ${model} · ${new Date().toISOString()} · $${cost.toFixed(6)} -->\n\n${answer}`);
  console.log(
    `${file.padEnd(34)} ${model.padEnd(38)} ok ${String(Date.now() - started).padStart(6)}ms`
    + ` in ${data.usage?.prompt_tokens ?? '?'} out ${data.usage?.completion_tokens ?? '?'}  $${cost.toFixed(6)}`,
  );
  return { file, model, cost, ok: true };
};

const results = [];
for (const file of briefs) {
  results.push(await run(file));           // one at a time: the credit is tiny, the noise is not
}
const total = results.reduce((a, r) => a + (r.cost || 0), 0);
const spent = Number(JSON.parse((await (await fetch('https://openrouter.ai/api/v1/credits', { headers: { Authorization: `Bearer ${key}` } })).text())).data.total_credits) - 10;
console.log(`\nthis run cost $${total.toFixed(4)}  ·  the account has spent $${(10 - spent).toFixed(4)} of $10`);
