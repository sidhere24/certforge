// Two exams were added to the catalog after the vendor field was introduced,
// so they carry no vendor. This fixes them from the exam's own code.
import fs from 'node:fs';
import path from 'node:path';

const p = path.join('seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const cat = JSON.parse(fs.readFileSync(p, 'utf8'));

const FIX = {
  'CT-SEC-PLUS': 'CompTIA',
  'CT-NET-PLUS': 'CompTIA',
  'CT-CLOUD-PLUS': 'CompTIA',
  'CT-DATASYS-PLUS': 'CompTIA',
  'CT-AUTOOPS-PLUS': 'CompTIA',
  'CT-LINUX-PLUS': 'CompTIA',
  RHCSA: 'Red Hat',
  RHCE: 'Red Hat',
  CKA: 'Kubernetes',
  CKAD: 'Kubernetes',
  'TF-ASSOC': 'HashiCorp',
  'SF-CERT-ADV': 'Snowflake',
  'DBX-DE-PRO': 'Databricks',
  'SN-CSA': 'ServiceNow',
  'SF-PDI': 'Salesforce',
  'SAP-FIN': 'SAP',
  'SAP-ABAPD': 'SAP',
  'OR-OCAAP-1067': 'Oracle',
  'AWS-SAP3': 'AWS',
  'AWS-DVA3': 'AWS',
  'AZ-305': 'Microsoft',
  'SC-400': 'Microsoft',
};

let fixed = 0;
for (const e of cat) {
  const want = FIX[e.id];
  if (want && e.vendor !== want) {
    e.vendor = want;
    fixed += 1;
  }
}
fs.writeFileSync(p, JSON.stringify(cat, null, 2) + '\n');
console.log(`catalog: ${fixed} exam(s) given their vendor`);

const manifest = {
  generated: new Date().toISOString(),
  order: [
    'Microsoft', 'IITs', 'Cisco', 'Google Cloud', 'CompTIA', 'AWS', 'ISC2',
    'College Board', 'Salesforce', 'PeopleCert', 'SailPoint', 'Oracle', 'SAP',
    'Kubernetes', 'ISACA', 'AICPA', 'National Testing Agency', 'Red Hat', 'Okta',
    'PMI', 'NCSBN', 'UPSC', 'ETS', 'GitHub', 'ServiceNow', 'HashiCorp',
    'Snowflake', 'Databricks', 'Other',
  ],
  vendors: [],
  examVendor: Object.fromEntries(cat.map((e) => [e.id, e.vendor || 'Other'])),
};
const counts = {};
for (const e of cat) counts[e.vendor || 'Other'] = (counts[e.vendor || 'Other'] || 0) + 1;
manifest.vendors = manifest.order.filter((v) => counts[v]).map((vendor) => ({ vendor, exams: counts[vendor] }));
fs.writeFileSync(path.join('seed', 'raw', 'VENDOR_GROUPS.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('vendor manifest rebuilt:', manifest.vendors.map((v) => `${v.vendor}=${v.exams}`).join(' '));
