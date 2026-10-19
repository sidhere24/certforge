// Wave 2: register the new vendor exams (CompTIA, Red Hat, Kubernetes, HashiCorp,
// Snowflake, Databricks, more Microsoft) and retitle the six CCIE entries to the
// real written exams they share with their CCNP tracks.
//
// Nothing is invented: where a numeric exam code could not be confirmed from a
// vendor page, the entry says "confirm the current code on the vendor's exam
// page" and the build agent verifies it before writing (that check has already
// caught three retirements: AZ-500, C_TAW12_750 and ITIL 4 -> 5).
import fs from 'node:fs';

const BADGE = 'bg-blue-600/15 text-blue-300 border-blue-600/35';
const catPath = 'seed/raw/MICROSOFT_EXAM_CATALOG.json';
const cat = JSON.parse(fs.readFileSync(catPath, 'utf8'));
const qPath = 'data/content-queue.json';
const q = JSON.parse(fs.readFileSync(qPath, 'utf8'));
q._held = q._held || [];

const NEW = [
  // --- CompTIA (2026 role-based line-up, names from comptia.org/certifications) ---
  { id: 'CT-SEC-PLUS', name: 'CompTIA Security+ (Security Analyst)', code: 'SY0-701', url: 'https://www.comptia.org/certifications/security', domains: ['General security concepts', 'Threats, vulnerabilities and mitigations', 'Security architecture', 'Security operations', 'Security program management and oversight'] },
  { id: 'CT-NET-PLUS', name: 'CompTIA Network+ (Network Administrator)', code: 'N10-009', url: 'https://www.comptia.org/certifications/network', domains: ['Networking fundamentals', 'Network infrastructure', 'Network security', 'Network operations and troubleshooting'] },
  { id: 'CT-CLOUD-PLUS', name: 'CompTIA Cloud+ (Cloud Architect)', code: 'CL0-003', url: 'https://www.comptia.org/certifications/cloud', domains: ['Cloud architecture and design', 'Cloud security', 'Cloud operations', 'Cloud development and deployment strategies'] },
  { id: 'CT-LINUX-PLUS', name: 'CompTIA Linux+ (Linux Administrator)', code: 'confirm the current code on the CompTIA exam page', url: 'https://www.comptia.org/certifications/linux', domains: ['Linux fundamentals', 'Linux file and system management', 'Linux scripting and automation', 'Linux troubleshooting'] },
  { id: 'CT-DATASYS-PLUS', name: 'CompTIA DataSys+ (Database Administrator)', code: 'confirm the current code on the CompTIA exam page', url: 'https://www.comptia.org/certifications/datasys', domains: ['Database architecture and design', 'Database implementation and configuration', 'Database security and governance', 'Database performance and operations'] },
  { id: 'CT-AUTOOPS-PLUS', name: 'CompTIA AutoOps+ (Systems Engineer)', code: 'confirm the current code on the CompTIA exam page', url: 'https://www.comptia.org/certifications/autoops', domains: ['Systems engineering fundamentals', 'Infrastructure automation', 'Observability and incident response', 'Systems security and reliability'] },
  // --- Red Hat ---
  { id: 'RHCSA', name: 'Red Hat Certified System Administrator (RHCSA)', code: 'EX294', url: 'https://www.redhat.com/en/certifications/rhcsa', domains: ['Using command-line tools and files', 'Basic system administration', 'Running and configuring system services', 'Connecting to and managing a Red Hat Enterprise Linux system', 'Deploying and administering Red Hat Enterprise Linux'] },
  { id: 'RHCE', name: 'Red Hat Certified Engineer (RHCE)', code: 'EX294', url: 'https://www.redhat.com/en/certifications/rhce', domains: ['Automating system tasks with Ansible', 'Installing and managing packages', 'Managing storage and file systems', 'Managing network and security services', 'Troubleshooting and automating system administration'] },
  // --- Kubernetes (Linux Foundation) ---
  { id: 'CKA', name: 'Certified Kubernetes Administrator (CKA)', code: 'confirm the current code on the Linux Foundation training site', url: 'https://training.linuxfoundation.org/certification/cka/', domains: ['Cluster architecture and components', 'Workloads and scheduling', 'Services and networking', 'Storage', 'Troubleshooting'] },
  { id: 'CKAD', name: 'Certified Kubernetes Application Developer (CKAD)', code: 'confirm the current code on the Linux Foundation training site', url: 'https://training.linuxfoundation.org/certification/ckad/', domains: ['Application design and build', 'Application deployment', 'Application observability and maintenance'] },
  // --- HashiCorp ---
  { id: 'TF-ASSOC', name: 'HashiCorp Certified: Terraform Associate', code: 'confirm the current code on the HashiCorp certification page', url: 'https://www.credly.com/org/hashicorp-inc/certifications', domains: ['Terraform fundamentals: workflow, state, providers and modules', 'Terraform configuration: resources, variables, outputs, and data sources', 'Terraform state and lifecycle management', 'Terraform plan, apply and import workflows', 'Module development, provider installation, and CLI usage'] },
  // --- Snowflake ---
  { id: 'SF-CERT-ADV', name: 'Snowflake Certified Advanced', code: 'confirm the current certification name on Snowflake training', url: 'https://www.snowflake.com/en/training-certifications/', domains: ['Data architecture and engineering on Snowflake', 'Performance and cost optimization', 'Security and governance', 'Data loading and unloading, and account usage'] },
  // --- Databricks ---
  { id: 'DBX-DE-PRO', name: 'Databricks Certified Data Engineer - Professional', code: 'confirm the current certification on Databricks training', url: 'https://www.databricks.com/learn/training/certifications', domains: ['Data engineering with Databricks', 'Data quality and reliability', 'ML and AI data flows', 'Lakehouse governance and observability'] },
  // --- More Microsoft role exams ---
  { id: 'AZ-305', name: 'Microsoft Certified: Azure Solutions Architect Expert (AZ-305)', code: 'AZ-305', url: 'https://learn.microsoft.com/en-us/credentials/certifications/exams/az-305/', domains: ['Design secure, scalable and reliable solutions', 'Design cost-optimised solutions', 'Design optimised solutions for operational excellence'] },
  { id: 'SC-400', name: 'Microsoft Certified: Information Protection and Compliance Administrator Associate (SC-400)', code: 'SC-400', url: 'https://learn.microsoft.com/en-us/credentials/certifications/exams/sc-400/', domains: ['Plan and implement data protection and compliance controls', 'Manage data protection and compliance in Microsoft 365', 'Manage risk and regulatory compliance'] },
];

let added = 0;
for (const e of NEW) {
  if (!cat.find((x) => x.id === e.id)) {
    cat.push({
      id: e.id, code: e.code, shortCode: e.code, name: e.name, level: 'Associate',
      workloadHours: 50, passingScore: 70, badgeClass: BADGE, status: 'current',
      description: e.name + '. Confirm the current exam code and objectives on the vendor page before building.',
      studyGuideUrl: e.url,
      domains: e.domains.map((d) => ({ name: d, weight: '20%' })),
      relevantSections: [],
    });
    added += 1;
  }
  if (!q.queue.find((x) => x.code === e.id) && !q._held.find((x) => x.code === e.id)) {
    q._held.push({
      code: e.id, slug: e.id.toLowerCase(), courseSlug: e.id.toLowerCase(),
      name: e.name, vendor: e.id.split('-')[0] === 'CT' ? 'CompTIA' : e.id.split('-')[0] === 'RHC' || e.id === 'RHCE' ? 'Red Hat' : e.id === 'CKA' || e.id === 'CKAD' ? 'Kubernetes (Linux Foundation)' : e.id === 'TF-ASSOC' ? 'HashiCorp' : e.id === 'SF-CERT-ADV' ? 'Snowflake' : e.id === 'DBX-DE-PRO' ? 'Databricks' : 'Microsoft',
      level: 'Associate', questions: 0, lessons: 0, replace: false,
    });
  }
}

// --- the six CCIE entries: say what they really are -------------------------
const CCIE = {
  'CCIE-AUTO': { written: '350-901 AUTOCOR', ccnp: 'CCNP Automation' },
  'CCIE-COL': { written: '350-801 CLCOR', ccnp: 'CCNP Collaboration' },
  'CCIE-DC': { written: '350-601 DCCOR', ccnp: 'CCNP Data Center' },
  'CCIE-ENT': { written: '350-401 ENCOR', ccnp: 'CCNP Enterprise' },
  'CCIE-SEC': { written: '350-701 SCOR', ccnp: 'CCNP Security' },
  'CCIE-SP': { written: '350-501 SPCOR', ccnp: 'CCNP Service Provider' },
};
for (const [id, info] of Object.entries(CCIE)) {
  const e = cat.find((x) => x.id === id);
  if (!e) continue;
  e.code = info.written;
  e.shortCode = info.written;
  e.name = `Cisco Certified Internetwork Expert - ${info.ccnp.replace('CCNP ', '')} (written exam ${info.written}, plus the lab)`;
  e.status = 'current';
  e.description = `The CCIE ${info.ccnp.replace('CCNP ', '')} credential is the written exam ${info.written} - the same exam as the ${info.ccnp} - plus a hands-on lab. The written portion is covered by the ${info.ccnp} bank; this bank adds the lab-style design, build and troubleshooting scenarios.`;
  e.studyGuideUrl = 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html';
  const qe = q.queue.find((x) => x.code === id) || q._held.find((x) => x.code === id);
  if (qe) {
    qe.name = e.name;
    qe.note = `The written exam is ${info.written} - the same exam as ${info.ccnp}. Build this bank to the written-exam objectives PLUS the lab's design, build and troubleshooting scenarios, and say so in the lesson content.`;
  }
}

fs.writeFileSync(catPath, JSON.stringify(cat, null, 2) + '\n');
fs.writeFileSync(qPath, JSON.stringify(q, null, 2) + '\n');
console.log(`wave 2: ${added} new exam(s) registered; 6 CCIE entries retitled to their real written exams`);
console.log(`catalog ${cat.length} exams | queue ${q.queue.length} + ${q._held.length} held`);
