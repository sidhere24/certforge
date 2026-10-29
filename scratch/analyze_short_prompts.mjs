import fs from 'node:fs';

const files = [
  'acrp-ccrp.json',
  'ccna-automation.json',
  'ccna-cybsec.json',
  'ccna.json',
  'ccnp-auto.json',
  'ccst-cyb.json',
  'cka.json',
  'ckad.json',
  'gcp-pcne.json',
  'raps-rac-drugs.json'
];

for (const f of files) {
  const p = `seed/courses/${f}`;
  if (!fs.existsSync(p)) continue;
  const data = JSON.parse(fs.readFileSync(p, 'utf8'));
  const qs = data.modules.flatMap(m => m.lessons.flatMap(l => l.questions));
  const shortOnes = qs.filter(q => (q.prompt || '').length < 120);
  console.log(`\n=== ${f} (Total ${qs.length}, <120c: ${shortOnes.length}) ===`);
  shortOnes.slice(0, 3).forEach((q, i) => {
    console.log(`  ${i+1}. [${q.prompt.length}c] "${q.prompt}"`);
  });
}
