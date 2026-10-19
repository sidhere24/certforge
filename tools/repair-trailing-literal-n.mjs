// Strip a literal backslash-n that a write bug appended after the JSON, then
// confirm the file parses. Usage: node tools/repair-trailing-literal-n.mjs <file...>
import fs from 'node:fs';

for (const f of process.argv.slice(2)) {
  if (!fs.existsSync(f)) { console.log(`${f}: missing`); continue; }
  const raw = fs.readFileSync(f, 'utf8');
  const cleaned = raw.replace(/\\n\s*$/, '\n');
  try {
    const j = JSON.parse(cleaned);
    if (cleaned !== raw) fs.writeFileSync(f, cleaned);
    let q = 0;
    for (const m of j.modules || []) for (const l of m.lessons || []) q += (l.questions || []).length;
    console.log(`${f}: valid JSON, ${q} questions${cleaned !== raw ? ' (repaired)' : ''}`);
  } catch (e) {
    console.log(`${f}: still broken - ${e.message.slice(0, 90)}`);
  }
}
