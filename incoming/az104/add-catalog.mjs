// Adds the AZ-104 exam entry to seed/raw/MICROSOFT_EXAM_CATALOG.json.
// The validator refuses a course whose "exam" is not in this catalog, so the exam
// has to be registered before seed/courses/az-104.json can be seeded. The entry
// mirrors the shape of the AZ-900 entry and uses the five official domain weights
// printed in the source PDF.
import fs from 'node:fs';

const FILE = 'C:/CertForge/seed/raw/MICROSOFT_EXAM_CATALOG.json';
const catalog = JSON.parse(fs.readFileSync(FILE, 'utf8'));

const entry = {
  id: 'AZ-104',
  code: 'AZ-104',
  shortCode: 'az-104',
  name: 'Microsoft Certified: Azure Administrator Associate',
  level: 'Associate',
  badgeClass: 'bg-sky-600/15 text-sky-300 border-sky-600/30',
  workloadHours: 40,
  passingScore: 700,
  description: 'Administer Azure identities and governance, storage, compute, virtual networking, and monitoring and backup as an Azure administrator.',
  studyGuideUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104',
  domains: [
    { name: 'Manage Azure identities and governance', weight: '15–20%' },
    { name: 'Implement and manage storage', weight: '15–20%' },
    { name: 'Deploy and manage Azure compute resources', weight: '20–25%' },
    { name: 'Implement and manage virtual networking', weight: '20–25%' },
    { name: 'Monitor and maintain Azure resources', weight: '10–15%' },
  ],
  relevantSections: ['d1s1', 'd1s2', 'd2s1', 'd2s2', 'd3s1', 'd3s2', 'd4s1', 'd4s2', 'd5s1', 'd5s2'],
};

if (catalog.some((e) => String(e.id).toLowerCase() === 'az-104')) {
  console.log('AZ-104 already present - nothing to do');
} else {
  const at = catalog.findIndex((e) => e.id === 'AZ-900');
  catalog.splice(at === -1 ? catalog.length : at + 1, 0, entry);
  fs.writeFileSync(FILE, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');
  console.log('inserted AZ-104 after AZ-900; catalog entries:', catalog.length);
}
