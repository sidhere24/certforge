// Registers new-vendor + extra-Microsoft exams:
//   1. appends catalog entries to seed/raw/MICROSOFT_EXAM_CATALOG.json (all-vendor despite the name)
//   2. appends queue entries to data/content-queue.json (same shape as existing lines)
// Idempotent: skips ids already present.
import fs from 'node:fs';

const BADGE = 'bg-blue-600/15 text-blue-300 border-blue-600/35';
const D = (name, weight) => ({ name, weight });

const entries = [
  // --- Microsoft top-ups ---
  { id: 'AZ-204', code: 'AZ-204', shortCode: 'AZ-204', name: 'Microsoft Certified: Azure Developer Associate', level: 'Associate', workloadHours: 80, passingScore: 700, badgeClass: BADGE, description: 'Azure compute, storage, security, monitoring and service integration for cloud developers.', studyGuideUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-developer/', domains: [D('Develop Azure compute solutions', '20-25%'), D('Develop for Azure storage', '15-20%'), D('Implement Azure security', '15-20%'), D('Monitor, troubleshoot, optimize', '10-15%'), D('Consume Azure and third-party services', '20-25%')], relevantSections: [] },
  { id: 'AZ-500', code: 'AZ-500', shortCode: 'AZ-500', name: 'Microsoft Certified: Azure Security Engineer Associate', level: 'Associate', workloadHours: 80, passingScore: 700, badgeClass: BADGE, description: 'Identity and access, platform protection, security operations and data security on Azure.', studyGuideUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-security-engineer/', domains: [D('Manage identity and access', '20-25%'), D('Secure networking, compute, storage, databases', '20-25%'), D('Manage security operations', '25-30%'), D('Secure data and applications', '10-15%')], relevantSections: [] },
  { id: 'DP-203', code: 'DP-203', shortCode: 'DP-203', name: 'Microsoft Certified: Azure Data Engineer Associate', level: 'Associate', workloadHours: 80, passingScore: 700, badgeClass: BADGE, description: 'Design and implement data storage, batch/stream pipelines, security and transformation on Azure.', studyGuideUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-data-engineer/', domains: [D('Design and implement data storage', '15-20%'), D('Design and develop data processing', '25-30%'), D('Design and implement data security', '15-20%'), D('Monitor and optimize storage and processing', '15-20%'), D('Explore and integrate data', '5-10%')], relevantSections: [] },
  { id: 'AI-102', code: 'AI-102', shortCode: 'AI-102', name: 'Microsoft Certified: Azure AI Engineer Associate', level: 'Associate', workloadHours: 60, passingScore: 700, badgeClass: BADGE, description: 'Build AI solutions with Azure AI services: vision, NLP, generative AI, knowledge mining.', studyGuideUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/', domains: [D('Plan and manage an Azure AI solution', '15-20%'), D('Implement computer vision solutions', '10-15%'), D('Implement natural language processing solutions', '15-20%'), D('Implement knowledge mining and document intelligence', '10-15%'), D('Implement generative AI solutions', '30-35%')], relevantSections: [] },
  { id: 'PL-300', code: 'PL-300', shortCode: 'PL-300', name: 'Microsoft Certified: Power BI Data Analyst Associate', level: 'Associate', workloadHours: 60, passingScore: 700, badgeClass: BADGE, description: 'Model, visualize and analyze data with Power BI; manage datasets and reports.', studyGuideUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/power-bi-data-analyst-associate/', domains: [D('Prepare data', '20-25%'), D('Model data', '25-30%'), D('Visualize and analyze data', '20-25%'), D('Manage and secure Power BI assets', '25-30%')], relevantSections: [] },
  { id: 'MS-203', code: 'MS-203', shortCode: 'MS-203', name: 'Microsoft 365 Messaging Administrator Associate', level: 'Associate', workloadHours: 60, passingScore: 700, badgeClass: BADGE, description: 'Manage organizational messaging settings, mail flow, transport and Exchange Online protection.', studyGuideUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/m365-messaging-administrator/', domains: [D('Manage organizational settings and resources', '30-35%'), D('Manage mail flow and transport', '20-25%'), D('Manage threat protection and compliance', '20-25%')], relevantSections: [] },
  // --- Oracle ---
  { id: 'OR-SQL-071', code: 'OR-SQL-071', shortCode: 'OR-SQL-071', name: 'Oracle Database SQL (1Z0-071)', level: 'Associate', workloadHours: 50, passingScore: 63, badgeClass: BADGE, description: 'Relational SQL mastery: joins, subqueries, DDL/DML, single-row and group functions, views.', studyGuideUrl: 'https://education.oracle.com/oracle-database-sql/pexam_1Z0-071', domains: [D('Relational database concepts and SQL', '20%'), D('Data retrieval and restriction', '25%'), D('Data manipulation (DML)', '20%'), D('DDL and schema objects', '25%'), D('Control and access (GRANT, users)', '10%')], relevantSections: [] },
  { id: 'OR-OCAA-1072', code: 'OR-OCAA-1072', shortCode: 'OR-OCAA-1072', name: 'Oracle Cloud Infrastructure Architect Associate (1Z0-1072)', level: 'Associate', workloadHours: 60, passingScore: 65, badgeClass: BADGE, description: 'OCI core services: compute, storage, networking, IAM, databases and high-availability basics.', studyGuideUrl: 'https://education.oracle.com/oracle-cloud-infrastructure-2024-architect-associate/pexam_1Z0-1072-24', domains: [D('OCI core services and IAM', '30%'), D('Networking and connectivity', '25%'), D('Compute and instances', '20%'), D('Storage and databases', '25%')], relevantSections: [] },
  { id: 'OR-OCAAP-1067', code: 'OR-OCAAP-1067', shortCode: 'OR-OCAAP-1067', name: 'Oracle Cloud Infrastructure Architect Professional (1Z0-1067)', level: 'Professional', workloadHours: 80, passingScore: 68, badgeClass: BADGE, description: 'Design resilient, secure, cost-optimized OCI solutions: multi-region patterns, DR, migration.', studyGuideUrl: 'https://education.oracle.com/oracle-cloud-infrastructure-architect-professional/pexam_1Z0-1067-24', domains: [D('Design cloud infrastructure and DR', '30%'), D('Networking patterns and hybrid', '20%'), D('Security and compliance design', '20%'), D('Cost, performance and migration', '30%')], relevantSections: [] },
  // --- ITIL ---
  { id: 'ITIL4-FDN', code: 'ITIL4-FDN', shortCode: 'ITIL4-FDN', name: 'ITIL 4 Foundation (PeopleCert)', level: 'Foundation', workloadHours: 30, passingScore: 65, badgeClass: BADGE, description: 'ITIL 4 service value system, four dimensions, guiding principles, practices and service management concepts.', studyGuideUrl: 'https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/itil-version-4/itil-4-foundation-473', domains: [D('Key concepts of service management', '20%'), D('Guiding principles', '20%'), D('Four dimensions of service management', '15%'), D('Service value system and value chain', '15%'), D('ITIL practices', '30%')], relevantSections: [] },
  // --- SAP ---
  { id: 'SAP-ACT', code: 'SAP-ACT', shortCode: 'SAP-ACT', name: 'SAP Activate Project Manager (C_ACT)', level: 'Associate', workloadHours: 50, passingScore: 60, badgeClass: BADGE, description: 'SAP Activate methodology, agile delivery, project manager responsibilities for SAP S/4HANA projects.', studyGuideUrl: 'https://learning.sap.com/certifications', domains: [D('Activate methodology and phases', '30%'), D('Agile project delivery', '25%'), D('Project manager role and governance', '25%'), D('Transition to S/4HANA', '20%')], relevantSections: [] },
  { id: 'SAP-ABAP', code: 'SAP-ABAP', shortCode: 'SAP-ABAP', name: 'ABAP with SAP NetWeaver 7.5 (C_TAW12)', level: 'Associate', workloadHours: 60, passingScore: 60, badgeClass: BADGE, description: 'ABAP development: data types, internal tables, modularization, ALV, Open SQL, enhancements.', studyGuideUrl: 'https://learning.sap.com/certifications', domains: [D('ABAP workbench basics', '25%'), D('Data types and Open SQL', '25%'), D('Modularization and events', '20%'), D('Dictionary (DDIC) objects', '20%'), D('ALV reports and user dialogs', '10%')], relevantSections: [] },
  { id: 'SAP-FIN', code: 'SAP-FIN', shortCode: 'SAP-FIN', name: 'Financial Accounting in SAP S/4HANA (C_FI)', level: 'Associate', workloadHours: 60, passingScore: 62, badgeClass: BADGE, description: 'G/L, AP/AR, asset accounting, closing operations and configuration in S/4HANA FI.', studyGuideUrl: 'https://learning.sap.com/certifications', domains: [D('General ledger accounting', '25%'), D('Accounts payable and receivable', '25%'), D('Asset accounting', '15%'), D('Period-end closing', '20%'), D('Organizational structures and config', '15%')], relevantSections: [] },
  // --- Salesforce ---
  { id: 'SF-ADM', code: 'SF-ADM', shortCode: 'SF-ADM', name: 'Salesforce Certified Administrator', level: 'Associate', workloadHours: 60, passingScore: 65, badgeClass: BADGE, description: 'Admin essentials: org setup, users, security, objects, data, automation, analytics and processes.', studyGuideUrl: 'https://trailhead.salesforce.com/credentials/administratoroverview', domains: [D('Organization setup', '20%'), D('Users and security', '20%'), D('Data management and analytics', '25%'), D('Process automation', '15%'), D('Social, mobile and app deployment', '20%')], relevantSections: [] },
  { id: 'SF-APPB', code: 'SF-APPB', shortCode: 'SF-APPB', name: 'Salesforce Certified Platform App Builder', level: 'Associate', workloadHours: 50, passingScore: 63, badgeClass: BADGE, description: 'Declarative customization: data model, UI, business logic, Lightning apps and basic Apex.', studyGuideUrl: 'https://trailhead.salesforce.com/credentials/platformappbuilderoverview', domains: [D('Salesforce fundamentals and data model', '25%'), D('Business logic and process automation', '30%'), D('UI, Lightning and mobile', '20%'), D('Reporting and deployment', '25%')], relevantSections: [] },
  { id: 'SF-PDI', code: 'SF-PDI', shortCode: 'SF-PDI', name: 'Salesforce Certified Platform Developer I', level: 'Professional', workloadHours: 80, passingScore: 62, badgeClass: BADGE, description: 'Apex, SOQL/SOSL, triggers, LWC, testing, debugging and the Salesforce data model.', studyGuideUrl: 'https://trailhead.salesforce.com/credentials/platformdeveloperioverview', domains: [D('Salesforce fundamentals and data modelling', '20%'), D('Apex and triggers', '30%'), D('SOQL/SOSL, LWC and debugging', '25%'), D('Testing, security and deployment', '25%')], relevantSections: [] },
  // --- ServiceNow ---
  { id: 'SN-CSA', code: 'SN-CSA', shortCode: 'SN-CSA', name: 'ServiceNow Certified System Administrator (CSA)', level: 'Associate', workloadHours: 50, passingScore: 70, badgeClass: BADGE, description: 'Now platform navigation, data tables, users, ACLs, workflows/flow designer and configuration.', studyGuideUrl: 'https://www.servicenow.com/services/training-and-certification/system-administrator.html', domains: [D('Platform navigation and data management', '30%'), D('Users, groups and ACLs', '25%'), D('Workflow automation and flow designer', '25%'), D('Reporting and UI configuration', '20%')], relevantSections: [] },
];

// 1) catalog
const catPath = 'seed/raw/MICROSOFT_EXAM_CATALOG.json';
const cat = JSON.parse(fs.readFileSync(catPath, 'utf8'));
const have = new Set();
for (const e of cat) for (const c of [e.id, e.shortCode, e.code]) if (c) have.add(String(c).toUpperCase());
const addedCat = [];
for (const e of entries) {
  if (have.has(e.id.toUpperCase())) { console.log('catalog: already present, skip ' + e.id); continue; }
  cat.push(e); have.add(e.id.toUpperCase()); addedCat.push(e.id);
}
fs.writeFileSync(catPath, JSON.stringify(cat, null, 2) + '\n');

// 2) queue (new exams go at the end; the runner builds them last)
const qPath = 'data/content-queue.json';
const q = JSON.parse(fs.readFileSync(qPath, 'utf8'));
const qHave = new Set(q.queue.map(e => e.code));
const addedQ = [];
for (const e of entries) {
  if (qHave.has(e.id)) continue;
  q.queue.push({
    code: e.id, slug: e.id.toLowerCase(), courseSlug: e.id.toLowerCase(),
    name: e.name, vendor: e.studyGuideUrl ? (e.id.startsWith('AZ') || e.id.startsWith('DP') || e.id.startsWith('AI') || e.id.startsWith('PL') || e.id.startsWith('MS-') ? 'Microsoft' : e.id.startsWith('OR-') ? 'Oracle' : e.id.startsWith('ITIL') ? 'PeopleCert (ITIL)' : e.id.startsWith('SAP') ? 'SAP' : e.id.startsWith('SF-') ? 'Salesforce' : 'ServiceNow') : 'Unknown',
    level: e.level, questions: 0, lessons: 0, replace: false,
  });
  addedQ.push(e.id);
}
fs.writeFileSync(qPath, JSON.stringify(q, null, 2) + '\n');
console.log('catalog entries added: ' + addedCat.length + ' (' + addedCat.join(', ') + ')');
console.log('queue entries added:  ' + addedQ.length + ' (' + addedQ.join(', ') + ')');
console.log('queue total: ' + q.queue.length + ' exams');
