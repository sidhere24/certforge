import fs from 'node:fs';
// Read a question file that a model wrote.
//
// The model's JSON is nearly right but sometimes has an unescaped quote
// inside an option - a System Log query, say, where the option is
//     "outcome.result eq "DENY""
// That is not valid JSON, but it is not ambiguous: a quote inside a string
// only ends the string if what follows is a comma, a bracket, a brace, a
// colon or the end of the text. Anything else is a quote in the content, and
// it gets escaped.
//
//   node tools/read-question-file.mjs <file> [out.json]
import fsSync from 'node:fs';

export function repairJson(text) {
  let out = '';
  let inString = false;
  let escaped = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (!inString) {
      out += c;
      if (c === '"') inString = true;
      continue;
    }
    if (escaped) { out += c; escaped = false; continue; }
    if (c === '\\') { out += c; escaped = true; continue; }
    if (c === '"') {
      // What comes after this quote decides whether it ends the string.
      let j = i + 1;
      while (j < text.length && /\s/.test(text[j])) j += 1;
      const next = text[j];
      if (next === undefined || next === ',' || next === ']' || next === '}' || next === ':') {
        out += c;
        inString = false;
      } else {
        out += '\\"';
      }
      continue;
    }
    out += c;
  }
  return out;
}

export function readQuestions(file) {
  let text = fsSync.readFileSync(file, 'utf8').trim();
  try {
    const outer = JSON.parse(text);
    if (outer && typeof outer.response === 'string') text = outer.response;
  } catch { /* not an envelope */ }
  const fence = text.match(/```json\s*([\s\S]*?)```/);
  if (fence) text = fence[1];
  text = text.replace(/\\n/g, '\n').replace(/\\t/g, '\t');
  try {
    return JSON.parse(text);
  } catch {
    return JSON.parse(repairJson(text));
  }
}

if (process.argv[1] && process.argv[1].endsWith('read-question-file.mjs')) {
  const items = readQuestions(process.argv[2]);
  const list = Array.isArray(items) ? items : (items.questions || []);
  console.log(`${list.length} questions`);
  const spread = {};
  for (const it of list) {
    const a = Array.isArray(it.c) ? it.c.join('') : it.c;
    spread[a] = (spread[a] || 0) + 1;
  }
  console.log('answer spread:', JSON.stringify(spread));
  console.log('multiple-response:', list.filter((i) => Array.isArray(i.c)).length);
  console.log('sources:');
  for (const s of [...new Set(list.map((i) => i.s))]) console.log('  ', String(s).slice(0, 110));
  if (process.argv[3]) {
    fsSync.writeFileSync(process.argv[3], `${JSON.stringify(list, null, 2)}\n`);
    console.log(`written to ${process.argv[3]}`);
  }
}
