import fs from 'node:fs';

const files = [
  'aws-advanced-networking-specialty.json',
  'az-500-microsoft-azure-security-technologies.json',
  'ccie-auto-ccie-auto.json',
  'ccie-col-ccie-col.json',
  'ccie-dc-ccie-dc.json',
  'ccie-sec-ccie-sec.json',
  'ccie-sp-ccie-sp.json'
];

for (const f of files) {
  const p = 'seed/courses/' + f;
  const d = JSON.parse(fs.readFileSync(p, 'utf8'));
  console.log(`\n=== ${f} (${d.exam || d.exam_id}) ===`);
  console.log('Title:', d.title);
  console.log('Summary:', d.summary?.slice(0, 80));
  for (const m of d.modules || []) {
    console.log(`  Module: ${m.title}`);
    for (const l of m.lessons || []) {
      console.log(`    Lesson: ${l.title} (questions: ${(l.questions || []).length})`);
    }
  }
}
