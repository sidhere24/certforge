// Confirm the pass marks and the score scales, by asking a model that can
// browse the page.
//
// The plain fetch cannot read a client-rendered page, so a number the body
// does publish comes back as "not found". A pass mark is the one number a
// candidate acts on, so it is checked properly: the model is asked to quote
// the sentence, and the quote is kept in the contract so the reader can see
// where it came from.
//
//   node tools/confirm-pass-marks.mjs
import fs from 'node:fs';

const MODEL = process.env.CERTFORGE_MODEL || 'nvidia/nemotron-3-ultra-550b-a55b:free';
const key = process.env.OPENROUTER_API_KEY;
if (!key) { console.error('no OPENROUTER_API_KEY'); process.exit(2); }

const contracts = JSON.parse(fs.readFileSync('C:/CertForge/seed/raw/EXAM_CONTRACTS.json', 'utf8'));

// The examinations whose marking line states a pass mark or a scale.
const targets = Object.entries(contracts).filter(([, c]) => {
  const m = String(c.taking?.marking || '');
  return /\b(pass|cut-?off|score)\b/i.test(m) && /\d{3}/.test(m);
});
console.log(`${targets.length} examinations state a pass mark or a scale\n`);

async function callModel(prompt) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://certforge.local', 'X-Title': 'CertForge verification' },
    body: JSON.stringify({ model: MODEL, messages: [{ role: 'user', content: prompt }], temperature: 0 }),
    signal: AbortSignal.timeout(600000),
  });
  const body = JSON.parse(await res.text());
  if (body.error) throw new Error(String(body.error.message || body.error.code).slice(0, 120));
  return { text: String(body.choices?.[0]?.message?.content || ''), cost: Number(body.usage?.cost || 0) };
}

const results = {};
let spent = 0;
const BATCH = 5;

for (let i = 0; i < targets.length; i += BATCH) {
  const batch = targets.slice(i, i + BATCH);
  const list = batch.map(([exam, c]) => `- ${exam}: the body is ${c.vendor}, the page is ${c.examUrl}. The claim to check is: "${String(c.taking.marking).slice(0, 200)}"`).join('\n');

  const prompt = `For each examination below, open the examining body's own page and find the sentence that states the passing score, the cut-off score, or the score scale for that examination.

Return ONLY a JSON object of this shape:

{
  "EXAM-CODE": { "quote": "the sentence from the body, quoted exactly", "value": the number, "kind": "pass mark" | "scale" | "not published", "url": "the page you found it on" }
}

If the body does not publish it, the value is null and kind is "not published", and the quote is the nearest sentence that says so. If the claim above is wrong, quote the sentence that shows what is actually published.

The examinations:

${list}`;

  let done = false;
  for (let attempt = 1; attempt <= 3 && !done; attempt += 1) {
    try {
      const { text, cost } = await callModel(prompt);
      spent += cost;
      const start = text.indexOf('{');
      let depth = 0;
      let inString = false;
      let escaped = false;
      let end = -1;
      for (let k = start; k < text.length; k += 1) {
        const c = text[k];
        if (inString) { if (escaped) { escaped = false; continue; } if (c === '\\') { escaped = true; continue; } if (c === '"') inString = false; continue; }
        if (c === '"') { inString = true; continue; }
        if (c === '{') depth += 1;
        else if (c === '}') { depth -= 1; if (depth === 0) { end = k + 1; break; } }
      }
      if (end < 0) throw new Error('the object never closed');
      const parsed = JSON.parse(text.slice(start, end));
      let added = 0;
      for (const [exam, entry] of Object.entries(parsed)) {
        if (!batch.some(([code]) => code === exam)) continue;
        results[exam] = entry;
        added += 1;
      }
      console.log(`  batch: ${added} confirmed ($${cost.toFixed(6)})`);
      done = true;
      fs.writeFileSync('C:/Users/HP/AppData/Local/Temp/opencode/pass-marks.json', `${JSON.stringify(results, null, 2)}\n`);
    } catch (e) {
      console.log(`  batch: attempt ${attempt} failed - ${String(e.message || e).slice(0, 90)}`);
      if (attempt === 3) break;
      await new Promise((r) => setTimeout(r, 15000));
    }
  }
}

fs.writeFileSync('C:/Users/HP/AppData/Local/Temp/opencode/pass-marks.json', `${JSON.stringify(results, null, 2)}\n`);
console.log(`\n${Object.keys(results).length} confirmed; the model cost $${spent.toFixed(6)}`);

// What it found, and what did not match the claim.
let confirmed = 0;
let notPublished = 0;
const mismatches = [];
for (const [exam, entry] of Object.entries(results)) {
  if (entry.kind === 'not published' || entry.value == null) { notPublished += 1; continue; }
  const claim = String(contracts[exam].taking.marking);
  const stated = [...new Set(claim.match(/\b\d{3}\b/g) || [])];
  const value = String(entry.value);
  if (stated.some((n) => value.includes(n) || n === value)) confirmed += 1;
  else mismatches.push({ exam, claim: stated.join(','), found: value, quote: String(entry.quote).slice(0, 150) });
}
console.log(`${confirmed} confirmed against the claim, ${notPublished} the body publishes none, ${mismatches.length} to look at:`);
for (const m of mismatches.slice(0, 20)) console.log(`  ${m.exam}: the claim says ${m.claim}, the page says ${m.found} — "${m.quote}"`);
