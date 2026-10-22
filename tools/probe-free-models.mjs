// Which OpenRouter models cost nothing?
//
// The free tier is the ":free" variants and the models whose prompt price is
// zero. Earlier probes found the ":free" ids returning 404 on some routes,
// so this lists what the API says is free and then tests each one with a
// tiny call - a model that is listed as free but cannot be called is not
// usable.
import fs from 'node:fs';

const key = process.env.OPENROUTER_API_KEY;
if (!key) { console.error('no OPENROUTER_API_KEY'); process.exit(2); }

const res = await fetch('https://openrouter.ai/api/v1/models', { headers: { Authorization: `Bearer ${key}` } });
const body = JSON.parse(await res.text());
const models = body.data || [];

// The models whose price is zero, or whose id carries the free marker.
const free = models.filter((m) => {
  const p = m.pricing || {};
  const prompt = Number(p.prompt);
  const completion = Number(p.completion);
  const zero = (prompt === 0 || prompt === '0') && (completion === 0 || completion === '0');
  return zero || /:free\b/i.test(m.id);
});
console.log(`${models.length} models listed; ${free.length} are free\n`);

// Test each one with the smallest call that proves it works.
const working = [];
for (const m of free) {
  const started = Date.now();
  try {
    const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://certforge.local', 'X-Title': 'CertForge probe' },
      body: JSON.stringify({ model: m.id, messages: [{ role: 'user', content: 'Reply with the single word: ready' }], max_tokens: 10 }),
      signal: AbortSignal.timeout(30000),
    });
    const b = await r.json();
    if (b.error) { console.log(`  ${m.id.padEnd(46)} ${b.error.code || 'error'}: ${String(b.error.message).slice(0, 60)}`); continue; }
    const content = String(b.choices?.[0]?.message?.content || '').trim();
    const cost = Number(b.usage?.cost || 0);
    working.push({ id: m.id, cost, ms: Date.now() - started, context: m.context_length, name: m.name });
    console.log(`  ${m.id.padEnd(46)} OK  $${cost.toFixed(6)}  ${Date.now() - started}ms  "${content.slice(0, 20)}"`);
  } catch (e) {
    console.log(`  ${m.id.padEnd(46)} failed: ${String(e.message || e).slice(0, 50)}`);
  }
}

fs.writeFileSync('C:/Users/HP/AppData/Local/Temp/opencode/free-models.json', JSON.stringify(working, null, 2));
console.log(`\n${working.length} model(s) answer and cost nothing:`);
for (const w of working.sort((a, b) => b.context - a.context)) {
  console.log(`  ${w.id.padEnd(46)} context ${w.context || '?'}  $${w.cost.toFixed(6)}`);
}
