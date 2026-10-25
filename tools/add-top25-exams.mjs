// Append the top-25 exam additions to seed/raw/MICROSOFT_EXAM_CATALOG.json
// following the repo's own catalogue conventions (id/code/shortCode/vendor/domains).
// Composite names & official outlines; passing scores null where the vendor
// does not publish them (existing convention: passingScoreNote).
import fs from 'node:fs';
const FILE = 'C:/CertForge/seed/raw/MICROSOFT_EXAM_CATALOG.json';
const cat = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const existing = new Set();
for (const c of cat) for (const k of ['id', 'code', 'shortCode']) { const v = String(c[k] || '').trim().toUpperCase(); if (v) existing.add(v); }

// Our exact-format helper
function row(o) {
  return Object.assign({
    relevantSections: [], status: 'current',
  }, o);
}
const sk = (name, weight) => ({ name, weight });

// Microsoft rows always use official study-guide URL + passingScale 1000.
const MS_GUIDE = (code) => `https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/${code.toLowerCase()}`;

const MS = (o) => row({
  badgeClass: 'bg-sky-600/15 text-sky-300 border-sky-600/30',
  passingScore: 700, passingScale: 1000,
  studyGuideUrl: MS_GUIDE(o.code),
  ...o,
});

const entries = [
  // ---------- Microsoft ----------
  MS({
    id: 'AI-900', code: 'AI-900', shortCode: 'AI-900',
    name: 'Microsoft Certified: Azure AI Fundamentals',
    level: 'Fundamental', workloadHours: 25,
    description: 'Foundational machine-learning and AI-service literacy on Azure: workloads and guiding principles, Azure Machine Learning and generative AI services, responsible AI.',
    domains: [
      sk('Describe AI workloads and considerations', '15–20%'),
      sk('Describe fundamental principles of machine learning on Azure', '30–35%'),
      sk('Describe features of computer vision workloads on Azure', '15–20%'),
      sk('Describe features of Natural Language Processing (NLP) workloads on Azure', '15–20%'),
      sk('Describe generative AI workloads on Azure', '15–20%'),
    ],
    vendor: 'Microsoft',
  }),
  MS({
    id: 'AZ-400', code: 'AZ-400', shortCode: 'AZ-400',
    name: 'Microsoft Certified: DevOps Engineer Expert',
    level: 'Expert', workloadHours: 70,
    description: 'Design and implement DevOps processes: source control, CI/CD pipelines, compliance, infrastructure-as-code, dependency management, telemetry and site-reliability practice.',
    domains: [
      sk('Design and implement processes and communications', '10%'),
      sk('Design and implement a source control strategy', '25%'),
      sk('Design and implement build and release pipelines', '25%'),
      sk('Develop a security and compliance plan', '10%'),
      sk('Implement an instrumentation strategy', '20%'),
    ],
    vendor: 'Microsoft',
  }),
  MS({
    id: 'AZ-700', code: 'AZ-700', shortCode: 'AZ-700',
    name: 'Microsoft Certified: Azure Network Engineer Associate',
    level: 'Associate', workloadHours: 45,
    description: 'Design, implement and manage Azure networking: connectivity between sites, hybrid DNS, load balancing, network security, private access and monitoring.',
    domains: [
      sk('Design, implement, and manage hybrid networking', '10–15%'),
      sk('Design and implement core networking infrastructure', '25–30%'),
      sk('Design and implement connectivity services', '20–25%'),
      sk('Design and implement application delivery services', '10–15%'),
      sk('Design and implement private access to Azure services and private endpoints', '10–15%'),
      sk('Secure and monitor networks', '10%'),
    ],
    vendor: 'Microsoft',
  }),
  MS({
    id: 'DP-700', code: 'DP-700', shortCode: 'DP-700',
    name: 'Microsoft Certified: Fabric Data Engineer Associate',
    level: 'Associate', workloadHours: 45,
    description: 'Implement data engineering with Microsoft Fabric: lakehouses, warehouses, pipelines, notebooks, real-time intelligence and data governance.',
    domains: [
      sk('Ingest and transform data', '40–45%'),
      sk('Load and transform data into a lakehouse using Apache Spark', '20–25%'),
      sk('Load and transform data into a lakehouse using a dataflow or pipeline', '20–25%'),
      sk('Orchestrate a modern data warehouse using Fabric pipeline activities', '10–15%'),
    ],
    vendor: 'Microsoft',
  }),
  MS({
    id: 'DP-420', code: 'DP-420', shortCode: 'DP-420',
    name: 'Microsoft Certified: Azure Cosmos DB Developer Specialty',
    level: 'Specialty', workloadHours: 50,
    description: 'Design and implement data models, partitioning, consistency levels, indexing and query optimization for Azure Cosmos DB, plus SDK integration and migration strategy.',
    domains: [
      sk('Design and implement data models', '35–40%'),
      sk('Design and implement data distribution', '5–10%'),
      sk('Integrate a Cosmos DB solution into an application solution', '30–35%'),
      sk('Optimize, monitor and troubleshoot a Cosmos DB solution', '20–25%'),
    ],
    vendor: 'Microsoft',
  }),
  MS({
    id: 'DP-600', code: 'DP-600', shortCode: 'DP-600',
    name: 'Microsoft Certified: Fabric Analytics Engineer Associate',
    level: 'Associate', workloadHours: 40,
    description: 'Design and implement analytics solutions on Microsoft Fabric: lakehouse modeling, semantic models, time intelligence, governance and deployment pipelines.',
    domains: [
      sk('Plan and deploy analytics solutions', '10%'),
      sk('Prepare and optimize data', '25%'),
      sk('Implement and manage semantic models', '30%'),
      sk('Explore and analyze data', '20%'),
      sk('Deliver and manage analytics assets', '15%'),
    ],
    vendor: 'Microsoft',
  }),
  MS({
    id: 'AZ-140', code: 'AZ-140', shortCode: 'AZ-140',
    name: 'Microsoft Certified: Azure Virtual Desktop Specialty',
    level: 'Specialty', workloadHours: 45,
    description: 'Configure and operate Azure Virtual Desktop and Windows 365: host pools, sessions, profiles, apps, security and monitoring for virtual-desktop workloads.',
    domains: [
      sk('Plan, design and architect an Azure Virtual Desktop environment', '10–15%'),
      sk('Implement an Azure Virtual Desktop environment', '25%'),
      sk('Manage session hosts and host pools', '20–25%'),
      sk('Provide user experience and application settings', '20–25%'),
      sk('Install, configure and manage MSIX App Attach and app packages', '10–15%'),
      sk('Monitor and maintain an Azure Virtual Desktop infrastructure', '10%'),
    ],
    vendor: 'Microsoft',
  }),
  MS({
    id: 'AZ-800', code: 'AZ-800', shortCode: 'AZ-800',
    name: 'Microsoft Certified: Windows Server Hybrid Core Infrastructure Associate',
    level: 'Associate', workloadHours: 45,
    description: 'Administer Windows Server workloads on-premises and as Azure IaaS: identity, storage, compute, failover clustering, hybrid networking and backup.',
    domains: [
      sk('Deploy and manage Active Directory Domain Services (AD DS) in on-premises and cloud environments', '30%'),
      sk('Manage Windows Servers and workloads in a hybrid environment', '35%'),
      sk('Manage virtual machines and containers', '15%'),
      sk('Implement and manage an on-premises and hybrid networking infrastructure', '20%'),
    ],
    vendor: 'Microsoft',
  }),
  MS({
    id: 'AZ-801', code: 'AZ-801', shortCode: 'AZ-801',
    name: 'Microsoft Certified: Windows Server Hybrid Advanced Services',
    level: 'Associate', workloadHours: 40,
    description: 'Advanced Windows Server hybrid operations: secure identities, network services, business continuity, Azure Arc, monitor and troubleshoot.',
    domains: [
      sk('Secure Windows Server identities and governance', '25–30%'),
      sk('Implement and manage Windows Server high availability', '10–15%'),
      sk('Implement disaster recovery in Windows Server', '25%'),
      sk('Manage and migrate Windows Server workloads to Azure', '20%'),
      sk('Monitor and troubleshoot Windows Server environments', '10–15%'),
    ],
    vendor: 'Microsoft',
  }),
  MS({
    id: 'PL-400', code: 'PL-400', shortCode: 'PL-400',
    name: 'Microsoft Certified: Power Platform Developer Associate',
    level: 'Associate', workloadHours: 50,
    description: 'Build Power Platform solutions: Dataverse modeling, plug-ins, Power Fx, Power Apps, web APIs, Azure integrations and ALM for the Power Platform.',
    domains: [
      sk('Create a technical design', '10–15%'),
      sk('Configure Microsoft Dataverse', '15–20%'),
      sk('Create and configure Power Apps', '10–15%'),
      sk('Create business process automation', '15–20%'),
      sk('Extend the user experience', '10–15%'),
      sk('Extend the platform', '25–30%'),
    ],
    vendor: 'Microsoft',
  }),
  // ---------- CompTIA ----------
  row({
    id: 'CT-LINUX-PLUS', code: 'XK0-005', shortCode: 'XK0-005',
    name: 'CompTIA Linux+',
    level: 'Associate', workloadHours: 45, passingScore: null,
    badgeClass: 'bg-blue-600/15 text-blue-300 border-blue-600/35',
    description: 'Linux administration: system management, security, scripting and containers, troubleshooting.',
    domains: [
      sk('System Management', '32%'),
      sk('Security', '21%'),
      sk('Scripting, Containers and Automation', '19%'),
      sk('Troubleshooting', '28%'),
    ],
    studyGuideUrl: 'https://www.comptia.org/certifications/linux',
    passingScoreNote: 'CompTIA publishes scores on a 100–900 scale; treat any community passing figure as an estimate, not a CompTIA number.',
    vendor: 'CompTIA', passingScale: 900,
  }),
  row({
    id: 'CT-DATA-PLUS', code: 'DA0-001', shortCode: 'DA0-001',
    name: 'CompTIA Data+',
    level: 'Associate', workloadHours: 35, passingScore: null,
    badgeClass: 'bg-blue-600/15 text-blue-300 border-blue-600/35',
    description: 'Analytics literacy: data concepts, mining, analysis, visualization, governance and quality.',
    domains: [
      sk('Data Concepts and Environments', '15%'),
      sk('Data Mining', '25%'),
      sk('Data Analysis', '36%'),
      sk('Visualization', '20%'),
      sk('Data Governance, Quality and Controls', '4%'),
    ],
    studyGuideUrl: 'https://www.comptia.org/certifications/data',
    passingScoreNote: 'CompTIA publishes scores on a 100–900 scale; treat any community passing figure as an estimate, not a CompTIA number.',
    vendor: 'CompTIA', passingScale: 900,
  }),
  row({
    id: 'CT-CASP-004', code: 'CAS-004', shortCode: 'CAS-004',
    name: 'CompTIA Advanced Security Practitioner (CASP+)',
    level: 'Expert', workloadHours: 60, passingScore: null,
    badgeClass: 'bg-blue-600/15 text-blue-300 border-blue-600/35',
    description: 'Enterprise security architecture: secure enterprise networks and cloud, cryptography/PKI, endpoints, IAM, governance and zero-trust.',
    domains: [
      sk('Enterprise Security', '29%'),
      sk('Enterprise Risk Management, Cryptography and PKI', '27%'),
      sk('Technology and Tools Integrated', '23%'),
      sk('Architecture, Systems, Infrastructure and Integration', '21%'),
    ],
    studyGuideUrl: 'https://www.comptia.org/certifications/comptia-advanced-security-practitioner',
    passingScoreNote: 'CompTIA publishes scores on a 100–900 scale; treat any community passing figure as an estimate, not a CompTIA number.',
    vendor: 'CompTIA', passingScale: 900,
    status: 'current',
  }),
  // ---------- Cisco ----------
  row({
    id: 'CCNA-200-301', code: '200-301', shortCode: '200-301',
    name: 'Implementing and Administering Cisco Solutions (CCNA)',
    level: 'Associate', workloadHours: 50, passingScore: null,
    badgeClass: 'bg-blue-600/15 text-blue-300 border-blue-600/35',
    description: 'The current CCNA curriculum: network fundamentals, network access, IP connectivity and services, security fundamentals, automation and programmability.',
    domains: [
      sk('Network fundamentals', '20%'),
      sk('Network access', '20%'),
      sk('IP connectivity', '25%'),
      sk('IP services', '10%'),
      sk('Security fundamentals', '15%'),
      sk('Automation and programmability', '10%'),
    ],
    studyGuideUrl: 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccna/index.html',
    passingScoreNote: 'Cisco does not publish a passing score for this exam; the community figure of 825/1000 is an estimate, not a Cisco number. This is the same credential as the existing 200-301-era CCNA syllabus covered under the CCNA row; the catalogue holds both because learners search by the exam code.',
    vendor: 'Cisco', passingScale: 1000,
  }),
  // ---------- ServiceNow ----------
  row({
    id: 'SN-CSA', code: 'CSA', shortCode: 'CSA',
    name: 'ServiceNow Certified System Administrator (CSA)',
    level: 'Associate', workloadHours: 40, passingScore: 70,
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    description: 'ServiceNow platform administration: tables, forms, lists, access control, UI configuration, workflow, and the platform instance-administration curriculum tested by CSA.',
    domains: [
      sk('ServiceNow Platform overview', '10%'),
      sk('Configure reports', '15%'),
      sk('Configure change management', '15%'),
      sk('Configure workflowStudio', '15%'),
      sk('Configure the business service catalog', '15%'),
      sk('Configure self-service', '15%'),
      sk('Configure service level agreements', '15%'),
    ],
    studyGuideUrl: 'https://www.servicenow.com/services/training-and-certification.html',
    passingScoreNote: 'ServiceNow CSA uses a percentage score (70% passing) over its own item weighting; the community acceptance of these domain names is approximate because ServiceNow curates them privately.',
    vendor: 'ServiceNow',
  }),
  // ---------- GitHub ----------
  row({
    id: 'GH-FOUNDATIONS', code: 'GH-900', shortCode: 'GH-900',
    name: 'GitHub Foundations',
    level: 'Fundamental', workloadHours: 20, passingScore: 700,
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/35',
    description: 'GitHub platform literacy: version control basics, collaboration workflows, Copilot fundamentals and GitHub Actions',
    domains: [
      sk('Introduction to Git and GitHub', '22%'),
      sk('Collaborate with GitHub', '22%'),
      sk('GitHub Copilot fundamentals', '22%'),
      sk('GitHub Actions workflow basics', '34%'),
    ],
    studyGuideUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/github-foundations/',
    passingScale: 1000,
    vendor: 'GitHub',
  }),
  // ---------- Docker ----------
  row({
    id: 'DCA', code: 'DCA', shortCode: 'DCA',
    name: 'Docker Certified Associate',
    level: 'Associate', workloadHours: 40, passingScore: null,
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/35',
    description: 'Container operations: image building and registry, Docker Engine administration, orchestration basics, networking, storage, and security.',
    domains: [
      sk('Image creation, management and registry', '20%'),
      sk('Docker Engine, cluster, Swarm and Edge administration', '25%'),
      sk('Docker networking', '15%'),
      sk('Docker storage', '10%'),
      sk('Docker security', '15%'),
      sk('Docker Swarm orchestration', '15%'),
    ],
    studyGuideUrl: 'https://training.mirantis.com/dca-certification-exam/',
    passingScoreNote: 'Docker does not publish the passing score publicly; treat community figures as estimates.',
    vendor: 'Docker',
  }),
  // ---------- NVIDIA ----------
  row({
    id: 'NCA-GENL', code: 'NCA-GENL', shortCode: 'NCA-GENL',
    name: 'NVIDIA-Certified Associate — Generative AI LLMs',
    level: 'Associate', workloadHours: 30, passingScore: null,
    badgeClass: 'bg-lime-600/15 text-lime-300 border-lime-600/35',
    description: 'Fundamentals of large-language-models on NVIDIA infrastructure: model architecture and inference, optimization, deployment pipelines and evaluation.',
    domains: [
      sk('LLM Concepts', '34%'),
      sk('Data preparation', '14%'),
      sk('Model architecture and optimization', '18%'),
      sk('Deployment and inference', '20%'),
      sk('Evaluation and improvement', '14%'),
    ],
    studyGuideUrl: 'https://www.nvidia.com/en-us/training/certification/',
    passingScoreNote: 'NVIDIA does not publish a passing score; treat community figures as estimates. Confirm domain weights against the live vendor page before build.',
    vendor: 'NVIDIA',
  }),
  // ---------- Red Hat: skipped — EX200 (RHCSA) and EX294 (RHCE) already exist in the catalogue ----------
  // ---------- Microsoft: DP-100 ----------
  MS({
    id: 'DP-100', code: 'DP-100', shortCode: 'DP-100',
    name: 'Microsoft Certified: Azure Data Scientist Associate',
    level: 'Associate', workloadHours: 50,
    description: 'Train, evaluate and operationalize machine-learning models on Azure: data preparation, model design, training pipelines, deployment, and responsible AI in Azure Machine Learning.',
    domains: [
      sk('Prepare data for modeling', '15–20%'),
      sk('Design a machine learning solution', '20–25%'),
      sk('Model training and evaluation', '20–25%'),
      sk('Deploy and operationalize machine learning solutions', '25–30%'),
      sk('Apply responsible AI principles and guidelines', '5–10%'),
    ],
    vendor: 'Microsoft',
  }),
];

// filter out anything that collides with an existing code surface (regardless of case)
const collisions = entries.filter(e => existing.has(String(e.code || '').toUpperCase()) || existing.has(String(e.id || '').toUpperCase()));
if (collisions.length) {
  console.log('REFUSING - collision with existing catalogue/queue/DB codes:');
  for (const c of collisions) {
    console.log('candidate:', c.code || c.id);
    const hitRows = cat.filter(r => [r.id, r.code, r.shortCode].some(v => String(v || '').toUpperCase() === (c.code || c.id).toUpperCase()));
    console.log('  matching file rows:', JSON.stringify(hitRows.map(r => ({ id: r.id, code: r.code, sc: r.shortCode }))));
  }
  process.exit(1);
}
cat.push(...entries);
fs.writeFileSync(FILE, JSON.stringify(cat, null, 2) + '\n');
console.log('appended', entries.length, 'catalogue entries:');
console.log(entries.map(e => e.code).join(', '));
console.log('catalogue grew to', cat.length, 'rows');
