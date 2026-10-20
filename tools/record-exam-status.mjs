// Record an exam's currency in the registry.
//
// The registry (data/exam-status.json) is the single source of truth for
// whether an exam can still be sat. The build agent for SC-400 found the
// exam page says it was retired on 31 May 2025, so the registry says so
// too, and the site labels the course instead of selling it as current.
import fs from 'node:fs';

const p = 'data/exam-status.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
j.exams = j.exams || {};

const ENTRIES = {
  'SC-400': {
    vendor: 'Microsoft',
    status: 'retired',
    name: 'Microsoft Certified: Information Protection and Compliance Administrator',
    retiredOn: '2025-05-31',
    source: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-400',
    note: 'The study guide still carries the skills measured as of 22 August 2023, and the exam page records the retirement. The bank is kept for reference and for learners on legacy systems.',
  },
};

for (const [id, entry] of Object.entries(ENTRIES)) {
  const before = j.exams[id];
  j.exams[id] = { ...(before || {}), ...entry };
  console.log(`${id}: ${before ? before.status : '(new)'} -> ${entry.status}`);
}

fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
console.log(`registry now holds ${Object.keys(j.exams).length} exams`);
