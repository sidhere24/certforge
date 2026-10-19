import fs from 'node:fs';
import path from 'node:path';
const HOME = process.env.USERPROFILE || process.env.HOME;
const KEY = fs.readFileSync(path.join(HOME, '.certforge', 'openrouter.key'), 'utf8').trim();
const model = process.argv[2] || 'minimax/minimax-m3.1-flash:free';
const body = {
  model,
  messages: [
    { role: 'system', content: 'You are an exam author. Follow the output contract exactly.' },
    { role: 'user', content: 'Rewrite this question to a 200-260 character exam vignette. Return ONLY a JSON object: {"questions":[{"prompt":"...","options":["a","b","c","d"],"correct":0,"difficulty":3,"explanation":"...","optionReasons":["Correct: ...","Wrong: ...","Wrong: ...","Wrong: ..."]}]}\n\nQUESTION: {"prompt":"Which S3 storage class is cheapest for data accessed less than once a quarter?","options":["S3 Standard","S3 Glacier","S3 Intelligent-Tiering","S3 One Zone-IA"],"correct":0,"difficulty":2,"explanation":"Standard is for frequent access.","optionReasons":["Correct: yes","Wrong: no","Wrong: no","Wrong: no"]}' },
  ],
  max_tokens: 4000,
  temperature: 0.5,
  response_format: { type: 'json_object' },
};
const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST', headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' }, body: JSON.stringify(body),
});
const raw = await res.text();
console.log('status', res.status);
let j = null;
try { j = JSON.parse(raw); } catch { console.log('body:', raw.slice(0, 300)); process.exit(0); }
if (!res.ok) { console.log('error:', JSON.stringify(j).slice(0, 300)); process.exit(0); }
const m = j.choices?.[0]?.message || {};
console.log('finish:', j.choices?.[0]?.finish_reason, '| usage:', JSON.stringify(j.usage));
console.log('message keys:', Object.keys(m).join(','));
console.log('content len:', (m.content || '').length, '| reasoning len:', (m.reasoning || '').length);
console.log('content head:', String(m.content || '').slice(0, 300).replace(/\n/g, ' '));
console.log('reasoning head:', String(m.reasoning || '').slice(0, 200).replace(/\n/g, ' '));
