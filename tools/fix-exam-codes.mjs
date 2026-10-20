// Correct the exam registry.
//
// Three facts were wrong in the catalogue and are now fixed against the
// vendors' own pages:
//
//   - SC-500 was displayed as "SC/AZ-500". Microsoft renamed AZ-500 to SC-500
//     when the exam was rewritten for cloud and AI security; the learner must
//     read the code the exam room will ask for.
//   - AZ-900 was displayed as "az-900" - lower case, where every other code
//     is upper case.
//   - AWS-AIF was a placeholder left over from a different exam: one domain,
//     "AI/ML concepts", and a passing score of 100. The AWS Certified AI
//     Practitioner guide (version 1.1, 30 April 2026) has five domains, and
//     the pass mark is 700 out of 1000.
//
// Usage: node tools/fix-exam-codes.mjs
import fs from 'node:fs';

const CATALOG = 'seed/raw/MICROSOFT_EXAM_CATALOG.json';
const catalog = JSON.parse(fs.readFileSync(CATALOG, 'utf8'));
const byId = new Map(catalog.map((e) => [e.id, e]));
let changed = 0;

function set(id, fields, why) {
  const e = byId.get(id);
  if (!e) { console.log(`  ! no catalogue entry for ${id}`); return; }
  for (const [k, v] of Object.entries(fields)) {
    if (JSON.stringify(e[k]) === JSON.stringify(v)) continue;
    console.log(`  ${id}: ${k} ${JSON.stringify(e[k])} -> ${JSON.stringify(v)}  (${why})`);
    e[k] = v;
    changed++;
  }
}

set('SC-500', { shortCode: 'SC-500' }, "the exam room asks for SC-500; 'SC/AZ-500' is neither");
set('AZ-900', { shortCode: 'AZ-900' }, 'every other code is upper case');
set('AZ-104', { shortCode: 'AZ-104' }, 'every other code is upper case');
set('SC-400', {
  description: 'RETIRED 2025-05-31. Microsoft Certified: Information Protection and Compliance Administrator can no longer be taken. The study guide still carries the skills measured as of 22 August 2023, and the exam page records the retirement. The bank is kept for reference and for learners on legacy systems.',
}, 'the retirement date was missing from the description');
set('AWS-AIF', {
  shortCode: 'AIF-C01',
  description: 'Foundational AI, ML and generative AI concepts on AWS: how the services fit together, what a foundation model is, and the responsible-AI and security rules that apply.',
  studyGuideUrl: 'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html',
  passingScore: 700,
  domains: [
    { name: 'Fundamentals of AI and ML', weight: '20%' },
    { name: 'Fundamentals of GenAI', weight: '24%' },
    { name: 'Applications of Foundation Models', weight: '28%' },
    { name: 'Guidelines for Responsible AI', weight: '14%' },
    { name: 'Security, Compliance, and Governance for AI Solutions', weight: '14%' },
  ],
}, 'AWS Certified AI Practitioner exam guide v1.1, 30 April 2026');

fs.writeFileSync(CATALOG, JSON.stringify(catalog, null, 2) + '\n');
console.log(`catalogue fields changed: ${changed}`);
