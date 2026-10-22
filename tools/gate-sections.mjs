// Ask a web-grounded model for the section headings of the official GATE
// syllabus PDFs.
//
// The PDFs use subset fonts with custom encodings, so a plain text reader
// cannot read them; the model can.
//
//   node tools/gate-sections.mjs EE,ME,CE
import fs from 'node:fs';

const model = process.argv[3] || 'nvidia/nemotron-3-ultra-550b-a55b:free';
const codes = (process.argv[2] || 'EE').split(',');
const list = JSON.parse(fs.readFileSync('C:/Users/HP/AppData/Local/Temp/opencode/gate-syllabi.json', 'utf8'));
const wanted = list.filter((p) => codes.includes(p.code));

const key = process.env.OPENROUTER_API_KEY;
if (!key) { console.error('no OPENROUTER_API_KEY'); process.exit(2); }

const question = `For each of these official GATE syllabus PDFs, read the PDF and list the exact top-level SECTION headings of the syllabus, in the order they appear, as they are written in the document (for example "Electric Circuits", "Magnetic Circuits"). Give only the section headings, one per line, under the paper code. Do not summarise the content of a section; give its heading. If a PDF cannot be read, say so for that paper only.

${wanted.map((p) => `${p.code}: ${p.url}`).join('\n')}`;

const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://certforge.local', 'X-Title': 'CertForge GATE research' },
  body: JSON.stringify({ model, messages: [{ role: 'user', content: question }], temperature: 0 }),
});
const body = JSON.parse(await res.text());
if (body.error) { console.log('ERROR', body.error.code || '', String(body.error.message || '').slice(0, 300)); process.exit(1); }
console.log('model:', body.model, '| cost: $' + (Number(body.usage?.cost || 0)).toFixed(5));
const answer = String(body.choices?.[0]?.message?.content || '');
console.log(answer);
const out = 'C:/Users/HP/AppData/Local/Temp/opencode/gate-sections.txt';
fs.appendFileSync(out, `\n===== ${codes.join(',')} =====\n${answer}\n`);
