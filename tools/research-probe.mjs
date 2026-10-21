// A research probe against OpenRouter's web-grounded models.
//
// The plain models cannot open a page, so a blueprint fact asked of them is
// only their memory of it. The ":online" variants search first, which is
// what a blueprint of record needs.
//
//   node tools/research-probe.mjs <model> "<question>"
import fs from 'node:fs';

const model = process.argv[2];
const question = process.argv.slice(3).join(' ');
const key = process.env.OPENROUTER_API_KEY;
if (!key) { console.error('no OPENROUTER_API_KEY'); process.exit(2); }

const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://certforge.local', 'X-Title': 'CertForge research' },
  body: JSON.stringify({
    model,
    messages: [{ role: 'user', content: question }],
    temperature: 0,
  }),
});
const text = await res.text();
let body;
try { body = JSON.parse(text); } catch { console.log('status', res.status, text.slice(0, 500)); process.exit(1); }

if (body.error) {
  console.log('ERROR', body.error.code || '', String(body.error.message || '').slice(0, 200));
  process.exit(1);
}
const choice = body.choices?.[0];
console.log('model:', body.model);
console.log('cost: $' + (Number(body.usage?.cost || 0)).toFixed(5));
console.log('---');
console.log(String(choice?.message?.content || '').slice(0, 6000));
const citations = choice?.message?.citations || choice?.message?.annotations || [];
if (citations.length) {
  console.log('\n--- citations ---');
  for (const c of citations.slice(0, 12)) console.log('  ', JSON.stringify(c).slice(0, 220));
}
