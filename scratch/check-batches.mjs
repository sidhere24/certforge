import fs from 'node:fs';

const batches = ['batch1_healthcare.mjs', 'batch2_finance.mjs', 'batch3_legal_public.mjs', 'batch4_admissions.mjs'];
for (const b of batches) {
  const p = 'C:\\CertForge\\scratch\\' + b;
  if (!fs.existsSync(p)) continue;
  const content = fs.readFileSync(p, 'utf8');
  console.log('=== ' + b + ' ===');
  const urlMatches = content.match(/https?:\/\/[^\s\"\']+/g);
  if (urlMatches) {
    console.log('URLs found:', urlMatches.length);
    console.log(urlMatches.slice(0, 10).join('\n'));
  }
  const takingMatches = content.match(/(taking|delivery|session|proctor|Pearson|OnVUE|test center)/gi);
  if (takingMatches) {
    console.log('Taking-related mentions:', takingMatches.length);
  }
  console.log('');
}
