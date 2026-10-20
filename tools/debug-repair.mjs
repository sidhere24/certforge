import fs from 'node:fs';
import path from 'node:path';

const HOME = process.env.USERPROFILE || process.env.HOME;
const KEY = fs.readFileSync(path.join(HOME, '.certforge', 'openrouter.key'), 'utf8').trim();
const file = process.argv[2] || 'seed/courses/gcp-pdo.json';
const j = JSON.parse(fs.readFileSync(file, 'utf8'));

const broken = (r) => {
  const s = String(r || '').trim();
  if (!s) return true;
  if (!/[.!?:;)"']\s*$/.test(s)) return true;
  if (/,\s*$/.test(s)) return true;
  return false;
};

const batch = [];
for (const m of j.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      const reasons = Array.isArray(q.optionReasons) ? q.optionReasons : [];
      if (!reasons.length || !reasons.some((r) => broken(r))) continue;
      batch.push({ id: q.id, question: q.prompt, options: q.options, correctIndex: q.correct, notes: reasons.map((r) => ({ text: String(r), cut: broken(r) })) });
    }
  }
}
console.log('questions with a cut note:', batch.length);
const chunk = batch.slice(0, 2);
console.log('SENDING:\n', JSON.stringify(chunk, null, 1).slice(0, 1200));

const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST',
  headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
  body: JSON.stringify({
    model: 'minimax/minimax-m3.1-flash:free',
    messages: [
      { role: 'system', content: 'You repair certification quiz notes. You follow the output contract exactly.' },
      { role: 'user', content: `Rewrite each note as ONE COMPLETE sentence under 160 characters, same meaning, same Correct:/Wrong: prefix. Reply with JSON only: {"questions":[{"id":"...","reasons":["...","...","...","..."]}]}\n\n${JSON.stringify(chunk, null, 1)}` },
    ],
    max_tokens: 3000,
    temperature: 0.3,
    reasoning: { effort: 'minimal' },
    response_format: { type: 'json_object' },
  }),
});
const jj = await res.json();
console.log('\nSTATUS', res.status);
console.log('RAW:\n', String(jj?.choices?.[0]?.message?.content || JSON.stringify(jj).slice(0, 400)).slice(0, 1200));
