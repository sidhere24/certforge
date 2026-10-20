import fs from 'node:fs';
import path from 'node:path';
const dir = 'seed/courses';
const COMPLETE = /[.!?:;)"']\s*$/;
let n = 0;
const rows = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        (q.optionReasons || []).forEach((r, i) => {
          const s = String(r).trim();
          if (s && !COMPLETE.test(s)) { n++; rows.push({ f, lesson: l.title, prompt: String(q.prompt).slice(0, 60), i, s }); }
        });
      }
    }
  }
}
for (const r of rows) {
  console.log(`--- ${r.f} | ${r.lesson} | idx ${r.i} | len ${r.s.length}`);
  console.log(r.s);
}
console.error(`total ${n}`);
