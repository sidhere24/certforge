import fs from 'node:fs';
import { syncCourseFile } from './sync_seed_files_to_db.mjs';

const tasksMap = {
  'seed/courses/az-500-microsoft-azure-security-technologies.json': [
    'Review the retirement notice for AZ-500 and the transition roadmap',
    'Navigate to the successor certification course: SC-500 Cloud and AI Security Engineer'
  ],
  'seed/courses/ccie-auto-ccie-auto.json': [
    'Review the two-step CCIE Automation qualification requirements (Written + Lab)',
    'Navigate to the core written exam preparation course: 350-901 AUTOCOR'
  ],
  'seed/courses/ccie-col-ccie-col.json': [
    'Review the two-step CCIE Collaboration qualification requirements (Written + Lab)',
    'Navigate to the core written exam preparation course: 350-801 CLCOR'
  ],
  'seed/courses/ccie-dc-ccie-dc.json': [
    'Review the two-step CCIE Data Center qualification requirements (Written + Lab)',
    'Navigate to the core written exam preparation course: 350-601 DCCOR'
  ],
  'seed/courses/ccie-sec-ccie-sec.json': [
    'Review the two-step CCIE Security qualification requirements (Written + Lab)',
    'Navigate to the core written exam preparation course: 350-701 SCOR'
  ],
  'seed/courses/ccie-sp-ccie-sp.json': [
    'Review the two-step CCIE Service Provider qualification requirements (Written + Lab)',
    'Navigate to the core written exam preparation course: 350-501 SPCOR'
  ]
};

for (const [file, tasks] of Object.entries(tasksMap)) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  data.modules[0].lessons[0].tasks = tasks;
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
  syncCourseFile(file);
  console.log(`[OK] Updated tasks for ${file}`);
}
