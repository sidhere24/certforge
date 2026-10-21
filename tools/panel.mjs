// A panel of auditors on the free models.
//
// The harness cannot pick a model for a subagent, but the machine has an
// OpenRouter key, so the panel is called directly. Each role sees the real
// product: the code, the copy, the numbers, and the reports the other roles
// could not see.
//
// Usage:
//   node tools/panel.mjs <model> <prompt-file> <out-file>
import fs from 'node:fs';

const model = process.argv[2];
const promptFile = process.argv[3];
const outFile = process.argv[4];

if (!model || !promptFile) {
  console.error('usage: node tools/panel.mjs <model> <prompt-file> <out-file>');
  process.exit(2);
}

const key = process.env.OPENROUTER_API_KEY;
if (!key) { console.error('no OPENROUTER_API_KEY'); process.exit(2); }

const prompt = fs.readFileSync(promptFile, 'utf8');

const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${key}`,
    'Content-Type': 'application/json',
    'HTTP-Referer': 'https://certforge.local',
    'X-Title': 'CertForge audit panel',
  },
  body: JSON.stringify({
    model,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
    max_tokens: 6000,
  }),
});

const text = await res.text();
let data;
try { data = JSON.parse(text); } catch { console.error('status', res.status, text.slice(0, 600)); process.exit(1); }

if (!res.ok) {
  console.error('status', res.status, JSON.stringify(data).slice(0, 600));
  process.exit(1);
}
const answer = data.choices?.[0]?.message?.content || '';
console.log(`${model}: ${answer.length} characters`);
if (outFile) {
  fs.writeFileSync(outFile, answer);
  console.log(`  written to ${outFile}`);
} else {
  console.log(answer.slice(0, 3000));
}
