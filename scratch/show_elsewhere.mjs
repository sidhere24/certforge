import fs from 'node:fs';

const report = JSON.parse(fs.readFileSync('docs/audit/question-audit.json', 'utf8'));
const elsewhere = report.issues.filter((i) => i.code === 'explanation_points_elsewhere');

console.log(`Total explanation_points_elsewhere: ${elsewhere.length}`);
for (const e of elsewhere.slice(0, 10)) {
  console.log(`\n${e.file} > ${e.lesson} > Q${e.index + 1}:`);
  console.log(`  Message: ${e.message}`);
}
