// The remaining "how the examination is taken" research, on the free tier.
//
// The swarm wrote 115 of the 175. The rest are the cloud examinations, the
// management examinations and the entrance examinations - the groups whose
// agents were cut off.
//
// The free models that can browse are used here, so the research costs
// nothing. They are not trusted blindly: the output is written to a staged
// file for the orchestrator to read, and every fact is checked against the
// body's own page before it is published.
//
//   node tools/research-taking-free.mjs <group> <codes...>
import fs from 'node:fs';

const MODEL = process.env.CERTFORGE_MODEL || 'nvidia/nemotron-3-ultra-550b-a55b:free';
const key = process.env.OPENROUTER_API_KEY;
if (!key) { console.error('no OPENROUTER_API_KEY'); process.exit(2); }

const group = process.argv[2];
const codes = process.argv.slice(3);
if (!group || !codes.length) { console.error('usage: research-taking-free.mjs <group> <code...>'); process.exit(2); }

const contracts = JSON.parse(fs.readFileSync('C:/CertForge/seed/raw/EXAM_CONTRACTS.json', 'utf8'));
const catalog = JSON.parse(fs.readFileSync('C:/CertForge/seed/raw/MICROSOFT_EXAM_CATALOG.json', 'utf8'));
const catList = catalog.exams || catalog;

const BRIEF = `You are researching how an examination is actually taken, for a study site that must not publish anything the examining body does not publish.

For each examination, open the examining body's OWN website - the exam page, the exam-day or candidate-policy page, the item-types page and the FAQ. Not a training provider, not an aggregator, not a forum. Where the body publishes nothing, the value is null and the note says so. A null is a question to answer; a number from memory is a lie the site would repeat.

Report for each examination:
- "delivery": where and how the candidate sits it
- "session": how the session is put together - tutorial time, the exam time, review time, breaks, and whether the clock runs during a break
- "items": the item types the candidate actually meets, and any published item count
- "navigation": whether an answered question can be changed, and whether the candidate can move back and forward
- "marking": scaled or raw, negative marking or not, partial credit or not
- "materials": what the candidate may bring, what is provided
- "proctor": the identity checks and the proctoring, where the body publishes them
- "note": one or two sentences on anything else the body publishes that changes how a candidate should prepare

Also give a "style" object for each examination - how our own practice questions should read for that exam: the scenarioShare (the percentage of questions that should be set in a workplace scenario, a whole number), the promptChars, explanationChars and reasonChars (each a two-number array), and a "notes" string of two or three sentences saying what the items in this exam actually look like and the trap that catches people in it. Make that specific to the exam rather than a sentence that would fit any of them.

And a "sources" object: the pages you read, each with a short name and its URL, all on the body's own domain.

Return ONLY a JSON object of this shape, and nothing else:

{
  "EXAM-CODE": {
    "taking": { "delivery": "...", "session": "...", "items": "...", "navigation": "...", "marking": "...", "materials": "...", "proctor": null, "note": "..." },
    "style": { "scenarioShare": 35, "promptChars": [180, 260], "explanationChars": [200, 280], "reasonChars": [95, 120], "notes": "..." },
    "sources": { "examPage": "https://..." },
    "checkedAt": "2026-10-22"
  }
}`;

async function callModel(prompt) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://certforge.local', 'X-Title': 'CertForge research' },
    body: JSON.stringify({ model: MODEL, messages: [{ role: 'user', content: prompt }], temperature: 0 }),
    signal: AbortSignal.timeout(600000),
  });
  const body = await res.json();
  if (body.error) throw new Error(`${body.error.code || ''} ${body.error.message || ''}`.slice(0, 200));
  return { text: String(body.choices?.[0]?.message?.content || ''), cost: Number(body.usage?.cost || 0) };
}

function parseObject(text) {
  const cleaned = text.replace(/```json\s*/i, '').replace(/```\s*$/, '').trim();
  const start = cleaned.indexOf('{');
  if (start < 0) throw new Error('no object in the reply');
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let i = start; i < cleaned.length; i += 1) {
    const c = cleaned[i];
    if (inString) {
      if (escaped) { escaped = false; continue; }
      if (c === '\\') { escaped = true; continue; }
      if (c === '"') inString = false;
      continue;
    }
    if (c === '"') { inString = true; continue; }
    if (c === '{') depth += 1;
    else if (c === '}') { depth -= 1; if (depth === 0) return JSON.parse(cleaned.slice(start, i + 1)); }
  }
  throw new Error('the object never closed');
}

// The examinations, in small batches so nothing is lost to a long reply.
// The file is merged with what is already in it, so a run for one group does
// not wipe out the work of another.
const outFile = `C:/CertForge/seed/raw/staged/TAKING.${group}.json`;
const out = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
let spent = 0;
const BATCH = 4;

for (let i = 0; i < codes.length; i += BATCH) {
  const batch = codes.slice(i, i + BATCH);
  const detail = batch.map((code) => {
    const c = contracts[code] || {};
    const entry = catList.find((e) => e.id === code || e.code === code) || {};
    return `\n- ${code} (${entry.name || c.vendor || 'the examination'}), body: ${c.vendor || entry.vendor || 'unknown'}, starting page: ${c.examUrl || entry.studyGuideUrl || 'the body\'s own site'}`;
  }).join('');

  const prompt = `${BRIEF}\n\nThe examinations to research:\n${detail}\n\nResearch each one and return the JSON object with a key for each code above.`;

  let done = false;
  for (let attempt = 1; attempt <= 3 && !done; attempt += 1) {
    try {
      const { text, cost } = await callModel(prompt);
      spent += cost;
      const parsed = parseObject(text);
      let added = 0;
      for (const [code, entry] of Object.entries(parsed)) {
        if (!entry || typeof entry !== 'object') continue;
        if (!batch.includes(code)) continue;
        if (!entry.taking || typeof entry.taking !== 'object') continue;
        out[code] = entry;
        added += 1;
      }
      console.log(`  batch ${batch.join(', ')}: ${added} written ($${cost.toFixed(6)})`);
      done = true;
    } catch (e) {
      console.log(`  batch ${batch.join(', ')}: attempt ${attempt} failed - ${String(e.message || e).slice(0, 120)}`);
      if (attempt === 3) break;
    }
  }
  // Written after every batch, so a kill loses at most one batch.
  fs.writeFileSync(outFile, `${JSON.stringify(out, null, 2)}\n`);
}

fs.writeFileSync(outFile, `${JSON.stringify(out, null, 2)}\n`);
console.log(`\n  ${Object.keys(out).length} examinations in ${outFile}; the model cost $${spent.toFixed(6)}`);
const missing = codes.filter((c) => !out[c]);
if (missing.length) console.log(`  not written: ${missing.join(', ')}`);
