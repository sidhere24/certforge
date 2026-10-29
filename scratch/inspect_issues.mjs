import fs from 'node:fs';

const report = JSON.parse(fs.readFileSync('docs/audit/question-audit.json', 'utf8'));
const truncated = report.issues.filter((i) => i.code === 'truncated_option');
const allNone = report.issues.filter((i) => i.code === 'all_none_of_above');
const skew = report.issues.filter((i) => i.code === 'answer_slot_skew');

console.log('--- TRUNCATED OPTIONS (19) ---');
for (const t of truncated) {
  console.log(`${t.file} > ${t.lesson} > q${t.index + 1}: ${t.message}`);
}

console.log('\n--- ALL / NONE OF ABOVE (7) ---');
for (const a of allNone) {
  console.log(`${a.file} > ${a.lesson} > q${a.index + 1}: ${a.message}`);
}

console.log('\n--- ANSWER SLOT SKEW (3) ---');
for (const s of skew) {
  console.log(`${s.file}: ${s.message}`);
}
