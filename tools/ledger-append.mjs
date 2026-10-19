import fs from 'node:fs';
const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
t += [
  '',
  '- SOURCE POLICY (explicit): agents must NOT hunt for exam dumps, braindumps, "real questions" sites or leaked exam PDFs. The build spec now names the legitimate sources they may use instead - the official exam guide and its task statements, the vendor free official practice assessment and sample questions (Microsoft Learn, AWS Skill Builder, Cisco practice questions), the vendor documentation and the certification guide PDF - and says to use those to match the real item style and difficulty, never to copy items. The polish spec says the same for dump-derived banks: preserve the original meaning, add no new facts, do not go looking for leaked material.',
  '- Rationale: leaked material is stolen and usually out of date; putting it in the product creates a copyright and certification-fraud problem, and the sites that host it are a malware vector. A learner who already has their own copy of a dump (like the AZ-104 PDF) can have it imported and cleaned deterministically for their own study, which is a different thing from scraping dumps into the product.',
  '',
].join('\n');
fs.writeFileSync(f, t);
console.log('ledger updated');
