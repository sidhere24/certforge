// The catalog entry for SF-PDI was stale.
//
// The build agent read Salesforce's own Cert Prep unit and found the current
// domains and weights (27/28/25/20) where the catalog still had the old
// 20/30/25/25, and the study guide URL 404s. The weights are published to
// the learner on the course page, so a stale catalog means a wrong page.
import fs from 'node:fs';
import path from 'node:path';

const p = path.join('seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const cat = JSON.parse(fs.readFileSync(p, 'utf8'));
const e = cat.find((x) => x.id === 'SF-PDI');
if (!e) { console.log('SF-PDI is not in the catalog'); process.exit(0); }

const DOMAINS = [
  { name: 'Developer Fundamentals', weight: '27%' },
  { name: 'Process Automation and Logic', weight: '28%' },
  { name: 'User Interface', weight: '25%' },
  { name: 'Testing, Debugging, and Deployment', weight: '20%' },
];
e.domains = DOMAINS;
e.studyGuideUrl = 'https://trailhead.salesforce.com/en/credentials/platformdeveloperi';
e.description = 'Salesforce Certified Platform Developer I: fundamentals and data modelling, Apex and automation, the user interface, and testing, debugging and deployment.';
fs.writeFileSync(p, JSON.stringify(cat, null, 2) + '\n');
console.log(`SF-PDI: domains and weights updated (${DOMAINS.map((d) => `${d.name} ${d.weight}`).join(' | ')})`);
console.log('SF-PDI: study guide URL set to the live page');
