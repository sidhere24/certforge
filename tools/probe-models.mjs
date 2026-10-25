// Which free models can actually be used right now.
//
// The account has no credits, so only the :free models work, and OpenRouter
// caps free requests per day. This probes the pool and prints what is left.
import fs from 'node:fs';
import path from 'node:path';

const HOME = process.env.USERPROFILE || process.env.HOME;
const KEY = fs.readFileSync(path.join(HOME, '.certforge', 'openrouter.key'), 'utf8').trim();

const POOL = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
      'minimax/minimax-m3.1-flash:free',
      'deepseek/deepseek-v4.1-flash-1017:free',
      'google/gemma-4-26b-a4b-it:free',
      'nvidia/nemotron-3.5-super-vl-free',
      'mimo-v2.6-flash-free',
      'z-ai/glm-5.3-flash-free',
      'meituan/longcat-2.5-preview-free',
      'stepfun/step-3.5-flash-free',
      'openrouter/free',
    ];

async function probe(model) {
  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://certforge.local',
        'X-Title': 'CertForge',
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: 'Reply with the single word: ok' }],
        max_tokens: 4000,
      }),
    });
    const j = await res.json();
    if (!res.ok) {
      const msg = String(j?.error?.message || j?.error || `HTTP ${res.status}`);
      return { model, ok: false, why: msg.slice(0, 80) };
    }
    const text = String(j?.choices?.[0]?.message?.content || '');
    return { model, ok: Boolean(text.trim()), why: text.trim().slice(0, 30) || '(empty reply)' };
  } catch (e) {
    return { model, ok: false, why: String(e.message).slice(0, 80) };
  }
}

const out = [];
for (const m of POOL) {
  const r = await probe(m);
  out.push(r);
  console.log(`${r.ok ? 'OK  ' : 'no  '} ${m.padEnd(42)} ${r.why}`);
  await new Promise((r2) => setTimeout(r2, 1200));
}
console.log(`\n${out.filter((o) => o.ok).length}/${out.length} model(s) available`);
fs.writeFileSync('data/model-pool.json', JSON.stringify({ checked: new Date().toISOString(), out }, null, 2));
