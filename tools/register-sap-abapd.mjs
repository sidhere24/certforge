// C_TAW12_750 (ABAP with SAP NetWeaver 7.5) was retired by SAP on 31 July 2023.
// The current exam is C_ABAPD - SAP Certified Associate - Back-End Developer -
// ABAP Cloud. Retire the old entry, register the successor, and move the build
// slot to it.
import fs from 'node:fs';

const statusPath = 'data/exam-status.json';
const status = JSON.parse(fs.readFileSync(statusPath, 'utf8'));
status.exams['SAP-ABAP'] = {
  vendor: 'SAP',
  status: 'retired',
  retired: '2023-07-31',
  name: 'ABAP with SAP NetWeaver 7.5 (C_TAW12_750)',
  successor: 'SAP-ABAPD',
  source: 'https://learning.sap.com/certifications',
  note: 'SAP retired C_TAW12_750 on 31 July 2023 and no longer offers it. The current ABAP exam is C_ABAPD (Back-End Developer - ABAP Cloud).',
};
status.exams['SAP-ABAPD'] = {
  vendor: 'SAP',
  status: 'current',
  name: 'SAP Certified Associate - Back-End Developer - ABAP Cloud (C_ABAPD)',
  source: 'https://learning.sap.com/certifications/sap-certified-associate-back-end-developer-abap-cloud',
  note: 'The current ABAP exam (practical, ABAP Cloud, Eclipse ADT). Replaces the retired C_TAW12_750.',
};
fs.writeFileSync(statusPath, JSON.stringify(status, null, 2) + '\n');

const BADGE = 'bg-blue-600/15 text-blue-300 border-blue-600/35';
const catPath = 'seed/raw/MICROSOFT_EXAM_CATALOG.json';
const cat = JSON.parse(fs.readFileSync(catPath, 'utf8'));
const old = cat.find((e) => e.id === 'SAP-ABAP');
if (old) {
  old.status = 'retired';
  old.retiresOn = '2023-07-31';
  old.successor = 'SAP-ABAPD';
  old.description = 'RETIRED 31 July 2023. SAP no longer offers C_TAW12_750; the current ABAP exam is C_ABAPD. Kept for legacy reference only.';
}
if (!cat.find((e) => e.id === 'SAP-ABAPD')) {
  cat.push({
    id: 'SAP-ABAPD',
    code: 'SAP-ABAPD',
    shortCode: 'SAP-ABAPD',
    name: 'SAP Certified Associate - Back-End Developer - ABAP Cloud (C_ABAPD)',
    level: 'Associate',
    workloadHours: 50,
    passingScore: 60,
    badgeClass: BADGE,
    status: 'current',
    description: 'The current SAP ABAP exam: core ABAP principles and developing robust applications on the ABAP Cloud platform with the Cloud Programming Model and Eclipse ADT.',
    studyGuideUrl: 'https://learning.sap.com/certifications/sap-certified-associate-back-end-developer-abap-cloud',
    domains: [
      { name: 'ABAP Cloud core principles and the Cloud Programming Model', weight: '25%' },
      { name: 'Data modelling, persistence and RAP in ABAP Cloud', weight: '25%' },
      { name: 'Application development, testing and debugging in ABAP Cloud', weight: '25%' },
      { name: 'ABAP SQL, OData and integration in the ABAP Cloud platform', weight: '25%' },
    ],
    relevantSections: [],
  });
}
fs.writeFileSync(catPath, JSON.stringify(cat, null, 2) + '\n');

const qPath = 'data/content-queue.json';
const q = JSON.parse(fs.readFileSync(qPath, 'utf8'));
q._held = q._held || [];
const heldEntry = q._held.find((e) => e.code === 'SAP-ABAP');
if (heldEntry) {
  q._held = q._held.filter((e) => e.code !== 'SAP-ABAP');
  q._held.push({
    code: 'SAP-ABAPD',
    slug: 'sap-abapd',
    courseSlug: 'sap-abapd',
    name: 'SAP Certified Associate - Back-End Developer - ABAP Cloud (C_ABAPD)',
    vendor: 'SAP',
    level: 'Associate',
    questions: 0,
    lessons: 0,
    replace: false,
  });
}
fs.writeFileSync(qPath, JSON.stringify(q, null, 2) + '\n');
console.log('SAP-ABAP retired; SAP-ABAPD registered in the registry, catalog and build queue');
