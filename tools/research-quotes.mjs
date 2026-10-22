// Fetch one official page per examination and take the sentences that state
// the format, quoted rather than summarised.
//
//   node tools/research-quotes.mjs <list.json> <out.json>
import fs from 'node:fs';

const model = process.argv[3] || 'nvidia/nemotron-3-ultra-550b-a55b:free';
const list = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const key = process.env.OPENROUTER_API_KEY;
if (!key) { console.error('no OPENROUTER_API_KEY'); process.exit(2); }

const results = [];
for (const exam of list) {
  const question = `Open this page: ${exam.url}

It is the examining body's own page for the ${exam.name}. Read it and report, in one line each, the exact sentences that state:
- how many questions the paper has
- how long the paper runs
- what the sections or subtests are, and how many questions are in each
- how it is marked (negative marking or not)
- any pass mark the body publishes (say "none published" if it does not)

Quote the sentences verbatim. If the page does not state one of these, say "not on this page". Do not add anything the page does not say, and do not use knowledge from anywhere else.

Then give the JSON object with keys: code, name, body, url, items, minutes, sections (array of {name, items}), scoring, passMark, quotes (array of the verbatim sentences), and "note" (one sentence: anything on the page about a recent change to the format, or "no change noted").

Return ONLY the JSON object.`;

  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://certforge.local', 'X-Title': 'CertForge entrance research' },
    body: JSON.stringify({ model, messages: [{ role: 'user', content: question }], temperature: 0 }),
  });
  const body = JSON.parse(await res.text());
  if (body.error) { console.log(`${exam.code}: ERROR ${body.error.message?.slice(0, 120)}`); continue; }
  const raw = String(body.choices?.[0]?.message?.content || '');
  const cleaned = raw.replace(/```json\s*/i, '').replace(/```\s*$/, '').trim();
  const obj = /\{[\s\S]*\}/.exec(cleaned);
  let parsed = null;
  try { parsed = JSON.parse(obj ? obj[0] : cleaned); } catch { parsed = { raw: cleaned.slice(0, 900) }; }
  results.push(parsed);
  console.log(`${exam.code}: ${parsed.items} items, ${parsed.minutes} min, ${(parsed.sections || []).length} sections`);
  for (const q of (parsed.quotes || []).slice(0, 3)) console.log(`    "${String(q).slice(0, 190)}"`);
}

fs.writeFileSync(process.argv[4] || 'C:/Users/HP/AppData/Local/Temp/opencode/exam-quotes.json', `${JSON.stringify(results, null, 2)}\n`);
console.log('\nwritten');
