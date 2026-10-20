// Are the option reasons truncated?
//
// The CEO audit claimed 4.4% of the option-reason strings on the public
// pages are cut off mid-word. If that is true it is on every quiz page, and
// it is the kind of thing that makes a product look machine-made.
import fs from 'node:fs';
import path from 'node:path';

const COURSES = path.join(process.cwd(), 'seed', 'courses');
const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();

let total = 0;
let truncated = 0;
const examples = [];
const perFile = [];

for (const f of files) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  let fileTotal = 0;
  let fileTrunc = 0;
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        const reasons = Array.isArray(q.optionReasons) ? q.optionReasons : [];
        for (const r of reasons) {
          const s = String(r);
          total += 1;
          fileTotal += 1;
          // A reason that stops mid-word, or ends without punctuation.
          const endsClean = /[.!?:;)"']\s*$/.test(s.trim());
          const lastWord = s.trim().split(/\s+/).pop() || '';
          const midWord = /[a-z]{1,4}$/.test(lastWord) && !/^(the|a|an|is|it|of|to|and|or|be|as|by|in|on|for|not|but|you|its|this|that|are|was|were|can|may|will|must|each|any|all|one|two|has|have|had|use|used|new|own|out|set|way|via|per)$/i.test(lastWord.replace(/[^a-z]/gi, ''));
          if (!endsClean || midWord) {
            truncated += 1;
            fileTrunc += 1;
            if (examples.length < 12) examples.push(`${f.replace('.json', '')}: "...${s.slice(-70)}"`);
          }
        }
      }
    }
  }
  if (fileTrunc) perFile.push(`${f.replace('.json', '')}: ${fileTrunc}/${fileTotal}`);
}

console.log(`option reasons: ${total} | flagged as truncated: ${truncated} (${((truncated / total) * 100).toFixed(1)}%)\n`);
if (!truncated) {
  console.log('Every option reason ends as a complete sentence.');
  process.exit(0);
}
console.log('worst files:');
for (const p of perFile.sort((a, b) => Number(b.split(': ')[1].split('/')[0]) - Number(a.split(': ')[1].split('/')[0])).slice(0, 12)) console.log('  ' + p);
console.log('\nexamples:');
for (const e of examples) console.log('  ' + e);
