// Register ITIL 5 Foundation (the current version) and note the ITIL 4
// transition. ITIL 4 Foundation is still offered by PeopleCert until
// 31 December 2027, so the v4 bank stays, and v5 joins the build queue.
import fs from 'node:fs';

const statusPath = 'data/exam-status.json';
const status = JSON.parse(fs.readFileSync(statusPath, 'utf8'));

status.exams['ITIL4-FDN'] = {
  vendor: 'PeopleCert (ITIL)',
  status: 'current',
  name: 'ITIL 4 Foundation',
  source: 'https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565',
  note: 'ITIL 5 Foundation went live on 12 February 2026. ITIL 4 Foundation is still sold and can be sat until 31 December 2027, so this bank stays live; new learners should look at ITIL5-FDN.',
};
status.exams['ITIL5-FDN'] = {
  vendor: 'PeopleCert (ITIL)',
  status: 'current',
  name: 'ITIL Foundation (Version 5)',
  source: 'https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154',
  note: 'Current version. Foundation v5 went live 12 February 2026; an ITIL 4 Foundation Bridge is offered for people who already hold v4.',
};
fs.writeFileSync(statusPath, JSON.stringify(status, null, 2) + '\n');

const BADGE = 'bg-blue-600/15 text-blue-300 border-blue-600/35';
const catPath = 'seed/raw/MICROSOFT_EXAM_CATALOG.json';
const cat = JSON.parse(fs.readFileSync(catPath, 'utf8'));
if (!cat.find((e) => e.id === 'ITIL5-FDN')) {
  cat.push({
    id: 'ITIL5-FDN',
    code: 'ITIL5-FDN',
    shortCode: 'ITIL5-FDN',
    name: 'ITIL Foundation (Version 5)',
    level: 'Foundation',
    workloadHours: 30,
    passingScore: 65,
    badgeClass: BADGE,
    status: 'current',
    description: 'ITIL Foundation Version 5 - the current version, live since 12 February 2026. Covers the service value system, the guiding principles, the four dimensions and the practices in the ITIL 5 syllabus.',
    studyGuideUrl: 'https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154',
    domains: [
      { name: 'Service value system and the value chain', weight: '20%' },
      { name: 'Guiding principles', weight: '20%' },
      { name: 'The four dimensions of service management', weight: '15%' },
      { name: 'Practices, service value system components and governance', weight: '45%' },
    ],
    relevantSections: [],
  });
}
fs.writeFileSync(catPath, JSON.stringify(cat, null, 2) + '\n');

const qPath = 'data/content-queue.json';
const q = JSON.parse(fs.readFileSync(qPath, 'utf8'));
q._held = q._held || [];
if (!q.queue.find((e) => e.code === 'ITIL5-FDN') && !q._held.find((e) => e.code === 'ITIL5-FDN')) {
  q._held.push({
    code: 'ITIL5-FDN',
    slug: 'itil5-fdn',
    courseSlug: 'itil5-fdn',
    name: 'ITIL Foundation (Version 5)',
    vendor: 'PeopleCert (ITIL)',
    level: 'Foundation',
    questions: 0,
    lessons: 0,
    replace: false,
  });
}
fs.writeFileSync(qPath, JSON.stringify(q, null, 2) + '\n');
console.log('ITIL5-FDN registered in the status registry, the catalog and the (held) build queue');
console.log('ITIL4-FDN now carries its transition note and the 2027 end date');
