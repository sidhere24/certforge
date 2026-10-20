import { all } from '../src/db.js';
const ids = process.argv.slice(2);
const list = ids.length ? ids : ['AWS-AIF', 'SC-900', 'SF-APPB'];
for (const id of list) {
  const rows = all('SELECT label, weight, position, sections FROM exam_domains WHERE exam_id=? ORDER BY position', id);
  console.log(`${id}: ${rows.length} domains`);
  for (const r of rows) {
    const sections = JSON.parse(r.sections || '[]');
    console.log(`   ${r.position} ${r.label}  [weight=${r.weight}]  ${sections.length} lessons: ${sections.join(', ')}`);
  }
}
