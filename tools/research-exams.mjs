// Research the published format of a set of entrance examinations.
//
// The models here can browse, so they are asked for the blueprint from the
// examining body's own page and are made to give the URL they read. The
// answers are checked afterwards: the URL has to resolve, and the page has
// to say the numbers.
//
//   node tools/research-exams.mjs <group-file.json>
import fs from 'node:fs';

const model = process.argv[3] || 'nvidia/nemotron-3-ultra-550b-a55b:free';
const group = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const key = process.env.OPENROUTER_API_KEY;
if (!key) { console.error('no OPENROUTER_API_KEY'); process.exit(2); }

const question = `For each entrance examination below, read the examining body's OWN official website (the body that runs the exam, not a coaching site or an aggregator) and report the published format.

For each exam return a JSON object with exactly these keys:
  "code": a short upper-case code I give you
  "name": the examination's full name
  "body": the organisation that runs it
  "url": the exact official URL on the examining body's own domain where you found the format
  "items": the total number of questions in the paper, as an integer, or null if the body does not publish one
  "minutes": the total time in minutes, or null
  "scoring": one short sentence on how it is marked, or null
  "passMark": the pass mark ONLY if the body itself publishes a fixed numeric pass mark; otherwise null
  "sections": an array of {"name": the section or subtest name as the body writes it, "items": the number of questions in that section as an integer or null, "weight": the percentage of the marks for that section if the body publishes one, otherwise null}
  "note": one short sentence on anything a candidate would need to know that the body publishes (for example a recent format change)

Rules: use only the examining body's own domain. If you cannot find the format on the body's own site for one exam, return that exam with "items", "minutes" and "sections" empty and a "note" saying the official page could not be read - do not fill it from memory or from a third party.

Return ONLY a JSON array of these objects, no prose.

The examinations:
${group.map((e) => `- code: ${e.code}, name: ${e.name}`).join('\n')}`;

const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://certforge.local', 'X-Title': 'CertForge entrance research' },
  body: JSON.stringify({ model, messages: [{ role: 'user', content: question }], temperature: 0 }),
});
const body = JSON.parse(await res.text());
if (body.error) { console.log('ERROR', body.error.code || '', String(body.error.message || '').slice(0, 300)); process.exit(1); }
console.log('model:', body.model, '| cost: $' + (Number(body.usage?.cost || 0)).toFixed(5));

const raw = String(body.choices?.[0]?.message?.content || '');
const cleaned = raw.replace(/```json\s*/i, '').replace(/```\s*$/, '').trim();
const fence = cleaned.match(/\[[\s\S]*\]/);
const parsed = fence ? JSON.parse(fence[0]) : JSON.parse(cleaned);
console.log(`${parsed.length} exam(s) returned`);
for (const e of parsed) {
  console.log(`  ${e.code}: ${e.items} items, ${e.minutes} min, ${e.sections.length} sections — ${e.url}`);
}
fs.writeFileSync(process.argv[4] || 'C:/Users/HP/AppData/Local/Temp/opencode/exam-research.json', `${JSON.stringify(parsed, null, 2)}\n`);
console.log('written');
