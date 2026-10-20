import fs from 'node:fs';
import { checkLesson, termsFor, isDefined } from './check-teaching-content.mjs';

const file = process.argv[2];
const want = process.argv[3];
const termsFile = JSON.parse(fs.readFileSync('data/key-terms.json', 'utf8'));
const j = JSON.parse(fs.readFileSync(file, 'utf8'));
const exam = String(j.exam || '').toUpperCase();
const terms = termsFor(exam, termsFile);
for (const m of j.modules || []) {
  for (const l of m.lessons || []) {
    if (!l.title.startsWith(want)) continue;
    console.log(`=== ${l.title} ===`);
    const problems = checkLesson(l, { exam, terms });
    console.log('problems:', problems.slice(0, 8));
    const content = String(l.content || '');
    const i = content.search(/##\s+key terms/i);
    if (i >= 0) {
      console.log('\n--- the key terms section as it stands ---');
      console.log(content.slice(i, i + 1800));
    } else {
      console.log('\n(no key terms section)');
    }
  }
}
