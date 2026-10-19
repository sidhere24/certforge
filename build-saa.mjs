import fs from 'node:fs';
import part1 from './saa-part1.mjs';
import part2 from './saa-part2.mjs';
import part3 from './saa-part3.mjs';
import part4 from './saa-part4.mjs';

const PATH = 'seed/courses/aws-solutions-architect-associate.json';
const j = JSON.parse(fs.readFileSync(PATH, 'utf8'));

const allNew = [...part1, ...part2, ...part3, ...part4];

let qi = 0;
const errors = [];
for (const m of j.modules) {
  for (const l of m.lessons) {
    const qs = l.questions || [];
    for (let i = 0; i < qs.length; i++) {
      const oldQ = qs[i];
      const nw = allNew[qi];
      if (!nw) { errors.push(`missing new data for Q${qi + 1}`); qi++; continue; }
      if (nw.c !== oldQ.correct) errors.push(`Q${qi + 1}: correct index changed ${oldQ.correct}->${nw.c}`);
      if (nw.d !== oldQ.difficulty) errors.push(`Q${qi + 1}: difficulty changed ${oldQ.difficulty}->${nw.d}`);
      if (!Array.isArray(nw.o) || nw.o.length !== 4) errors.push(`Q${qi + 1}: not 4 options`);
      if (nw.o.some((o) => typeof o !== 'string' || o.trim() === '')) errors.push(`Q${qi + 1}: empty option`);
      const dedup = new Set(nw.o.map((o) => o.trim().toLowerCase()));
      if (dedup.size !== 4) errors.push(`Q${qi + 1}: duplicate options`);
      if (nw.r.length !== 4) errors.push(`Q${qi + 1}: not 4 reasons`);
      oldQ.prompt = nw.p;
      oldQ.options = nw.o;
      oldQ.explanation = nw.e;
      oldQ.optionReasons = nw.r;
      qi++;
    }
  }
}

if (qi !== allNew.length) errors.push(`count mismatch: processed ${qi}, have ${allNew.length}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }

fs.writeFileSync(PATH, JSON.stringify(j, null, 2) + '\n');
console.log(`Wrote ${qi} questions to ${PATH}`);
