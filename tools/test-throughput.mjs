// How many calls can we actually make right now, and how long does one take?
import fs from 'node:fs';
import path from 'node:path';

const HOME = process.env.USERPROFILE || process.env.HOME;
const KEY = fs.readFileSync(path.join(HOME, '.certforge', 'openrouter.key'), 'utf8').trim();
const MODEL = String(process.argv[2] || 'minimax/minimax-m3.1-flash:free').replace(/^openrouter\//, '');
const N = Number(process.argv[3] || 10);

async function one(i) {
  const t0 = Date.now();
  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'user', content: `Write 60 words about DNS TXT records for a beginner. JSON: {"text":"..."}` }],
        max_tokens: 4000,
        temperature: 0.4,
        reasoning: { effort: 'minimal' },
        response_format: { type: 'json_object' },
      }),
    });
    const j = await res.json();
    if (!res.ok) return { ok: false, ms: Date.now() - t0, why: String(j?.error?.message || res.status).slice(0, 70) };
    const out = String(j?.choices?.[0]?.message?.content || '');
    return { ok: out.length > 40, ms: Date.now() - t0, chars: out.length, why: out.slice(0, 40) };
  } catch (e) {
    return { ok: false, ms: Date.now() - t0, why: String(e.message).slice(0, 70) };
  }
}

let good = 0;
const t0 = Date.now();
for (let i = 0; i < N; i += 1) {
  const r = await one(i);
  if (r.ok) good += 1;
  console.log(`  ${String(i + 1).padStart(3)} ${r.ok ? 'ok  ' : 'FAIL'} ${String(r.ms).padStart(6)}ms  ${r.why}`);
  if (!r.ok && /credit|limit|quota/i.test(r.why)) { console.log('  (stopping - the pool is exhausted)'); break; }
  await new Promise((s) => setTimeout(s, 1200));
}
console.log(`\n${good}/${N} calls ok in ${Math.round((Date.now() - t0) / 1000)}s`);
