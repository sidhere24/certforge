// Two registry entries the build agents found to be wrong.
//
// OR-OCAAP-1067: our catalogue said "Oracle Cloud Infrastructure Architect
// Professional (1Z0-1067)". 1Z0-1067 is the OCI Cloud Operations
// Professional exam. The DBA professional exam is 1Z0-183, "Oracle AI
// Database Administration Professional".
//
// SAP-ABAPD: our catalogue's domains were a placeholder, and the exam it
// stood in for (C_TAW12_750, retired 31 July 2023) is gone. The current ABAP
// certification is C_ABAPD, "SAP Certified - Back-End Developer - ABAP Cloud".
import fs from 'node:fs';
import path from 'node:path';

const catPath = path.join('seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const cat = JSON.parse(fs.readFileSync(catPath, 'utf8'));

const ORACLE = {
  name: 'Oracle AI Database Administration Professional (1Z0-183)',
  code: '1Z0-183',
  shortCode: '1Z0-183',
  description: 'Oracle AI Database Administration Professional: 65 questions, 120 minutes, 60% to pass. Multitenant architecture, backup and recovery, performance, patching and upgrades, and the new features in Oracle AI Database.',
  studyGuideUrl: 'https://mylearn.oracle.com/ou/exam/oracle-database-23ai-administration-professional-1z0-183/',
  domains: [
    { name: 'Managing Multitenant Architecture', weight: '20%' },
    { name: 'Performing Backup and Recovery', weight: '20%' },
    { name: 'Managing and Tuning Performance', weight: '25%' },
    { name: 'Deploying, Patching and Upgrades', weight: '15%' },
    { name: 'New Feature in Oracle AI Database', weight: '20%' },
  ],
};

const ABAP = {
  name: 'SAP Certified - Back-End Developer - ABAP Cloud (C_ABAPD)',
  code: 'C_ABAPD',
  shortCode: 'C_ABAPD',
  description: 'SAP Certified - Back-End Developer - ABAP Cloud: a system-based assessment, 3 hours, 67% to pass. Using ABAP and building data models, designing effective object-oriented code, and applying basic techniques and concepts.',
  studyGuideUrl: 'https://learning.sap.com/certifications/sap-certified-associate-back-end-developer-abap-cloud',
  domains: [
    { name: 'Using ABAP and Building Data Models', weight: '61%' },
    { name: 'Designing Effective Object-Oriented Code', weight: '21-30%' },
    { name: 'Applying Basic Techniques and Concepts', weight: '11-20%' },
  ],
};

for (const [id, patch] of [['OR-OCAAP-1067', ORACLE], ['SAP-ABAPD', ABAP]]) {
  const e = cat.find((x) => x.id === id);
  if (!e) { console.log(`${id}: not in the catalogue`); continue; }
  Object.assign(e, patch);
  console.log(`${id}: ${e.name}`);
}
fs.writeFileSync(catPath, JSON.stringify(cat, null, 2) + '\n');

const stPath = path.join('data', 'exam-status.json');
const st = JSON.parse(fs.readFileSync(stPath, 'utf8'));
st.exams = st.exams || {};
st.exams['OR-OCAAP-1067'] = {
  ...(st.exams['OR-OCAAP-1067'] || {}),
  vendor: 'Oracle',
  status: 'current',
  name: ORACLE.name,
  source: 'https://mylearn.oracle.com/ou/exam/oracle-database-23ai-administration-professional-1z0-183/',
  note: 'The registry previously said 1Z0-1067, which is the OCI Cloud Operations Professional exam. The DBA professional exam is 1Z0-183.',
};
st.exams['SAP-ABAPD'] = {
  ...(st.exams['SAP-ABAPD'] || {}),
  vendor: 'SAP',
  status: 'current',
  name: ABAP.name,
  source: 'https://learning.sap.com/certifications/sap-certified-associate-back-end-developer-abap-cloud',
  note: 'The exam this entry stood in for (C_TAW12_750) was retired on 31 July 2023. The current ABAP certification is C_ABAPD.',
};
fs.writeFileSync(stPath, JSON.stringify(st, null, 2) + '\n');
console.log('the exam registry is updated for both');
