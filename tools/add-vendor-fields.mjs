// Give every exam a canonical vendor, and make the site group by it.
//
// Before this, the vendor of an exam was guessed from its code prefix, which
// only knew Microsoft, AWS, Cisco and Google Cloud - so 30+ exams from Oracle,
// SAP, Salesforce, ServiceNow, CompTIA, Red Hat, Kubernetes, HashiCorp,
// Snowflake, Databricks and PeopleCert all fell into one "Other" bucket, and
// the Vendors page listed only three vendors.
//
// The vendor is now written on the exam itself (catalog + exams table), so the
// pages group by a fact rather than by a guess.
import fs from 'node:fs';

const catPath = 'seed/raw/MICROSOFT_EXAM_CATALOG.json';
const cat = JSON.parse(fs.readFileSync(catPath, 'utf8'));

// The canonical vendor for every exam we know, keyed by exam id.
const VENDOR = {
  // Microsoft
  ALL: 'Microsoft', 'SC-100': 'Microsoft', 'SC-200': 'Microsoft', 'SC-300': 'Microsoft',
  'SC-400': 'Microsoft', 'SC-401': 'Microsoft', 'SC-500': 'Microsoft', 'MS-102': 'Microsoft',
  'MS-203': 'Microsoft', 'MS-700': 'Microsoft', 'MS-721': 'Microsoft', 'MD-102': 'Microsoft',
  'MB-230': 'Microsoft', 'AZ-104': 'Microsoft', 'AZ-204': 'Microsoft', 'AZ-305': 'Microsoft',
  'AZ-500': 'Microsoft', 'AZ-900': 'Microsoft', 'AI-102': 'Microsoft', 'AI-103': 'Microsoft',
  'AI-200': 'Microsoft', 'DP-100': 'Microsoft', 'DP-203': 'Microsoft', 'PL-200': 'Microsoft',
  'PL-300': 'Microsoft', 'MS-900': 'Microsoft', 'AZ-800': 'Microsoft', 'AZ-801': 'Microsoft',
  // AWS
  'AWS-AIF': 'AWS', 'AWS-CCP': 'AWS', 'AWS-SAA': 'AWS', 'AWS-SAP': 'AWS', 'AWS-SAP3': 'AWS',
  'AWS-DVA': 'AWS', 'AWS-DVA3': 'AWS', 'AWS-SOA': 'AWS', 'AWS-DEA': 'AWS', 'AWS-DOP': 'AWS',
  'AWS-MLA': 'AWS', 'AWS-ANS': 'AWS', 'AWS-SCS': 'AWS',
  // Google Cloud
  'GCP-ACE': 'Google Cloud', 'GCP-ADP': 'Google Cloud', 'GCP-CDL': 'Google Cloud',
  'GCP-PCA': 'Google Cloud', 'GCP-PCDE': 'Google Cloud', 'GCP-PCDEV': 'Google Cloud',
  'GCP-PCMLE': 'Google Cloud', 'GCP-PCNE': 'Google Cloud', 'GCP-PCS': 'Google Cloud',
  'GCP-PDE': 'Google Cloud', 'GCP-PDO': 'Google Cloud', 'GCP-WSA': 'Google Cloud',
  // Cisco
  'CCDE': 'Cisco', 'CCIE-AUTO': 'Cisco', 'CCIE-COL': 'Cisco', 'CCIE-DC': 'Cisco',
  'CCIE-ENT': 'Cisco', 'CCIE-SEC': 'Cisco', 'CCIE-SP': 'Cisco', 'CCNA': 'Cisco',
  'CCNP-AUTO': 'Cisco', 'CCNP-COL': 'Cisco', 'CCNP-CYB': 'Cisco', 'CCNP-DC': 'Cisco',
  'CCNP-ENT': 'Cisco', 'CCNP-SEC': 'Cisco', 'CCNP-SP': 'Cisco', 'CCST-CYB': 'Cisco',
  'CCST-NET': 'Cisco',
  // Oracle, SAP, Salesforce, ServiceNow
  'OR-SQL-071': 'Oracle', 'OR-OCAA-1072': 'Oracle', 'OR-OCAAP-1067': 'Oracle',
  'SAP-ACT': 'SAP', 'SAP-ABAP': 'SAP', 'SAP-ABAPD': 'SAP', 'SAP-FIN': 'SAP',
  'SF-ADM': 'Salesforce', 'SF-APPB': 'Salesforce', 'SF-PDI': 'Salesforce',
  'SN-CSA': 'ServiceNow',
  // PeopleCert
  'ITIL4-FDN': 'PeopleCert', 'ITIL5-FDN': 'PeopleCert',
  // CompTIA, Red Hat, Kubernetes, HashiCorp, Snowflake, Databricks
  'CT-SEC-PLUS': 'CompTIA', 'CT-NET-PLUS': 'CompTIA', 'CT-CLOUD-PLUS': 'CompTIA',
  'CT-LINUX-PLUS': 'CompTIA', 'CT-DATASYS-PLUS': 'CompTIA', 'CT-AUTOOPS-PLUS': 'CompTIA',
  'RHCSA': 'Red Hat', 'RHCE': 'Red Hat',
  'CKA': 'Kubernetes', 'CKAD': 'Kubernetes',
  'TF-ASSOC': 'HashiCorp',
  'SF-CERT-ADV': 'Snowflake',
  'DBX-DE-PRO': 'Databricks',
};

// A fallback for anything not listed: infer from the id prefix, then the name.
const PREFIX = [
  [/^(SC|MS|MD|MB|AZ|AI|DP|PL)-/, 'Microsoft'],
  [/^(AWS|CLF|SAA|DVA|SOA|SAP|DOP|DEA|MLA|AIF|ANS|SCS)/, 'AWS'],
  [/^GCP-/, 'Google Cloud'],
  [/^(CCDE|CCIE|CCNA|CCNP|CCST)/, 'Cisco'],
  [/^OR-/, 'Oracle'], [/^SAP-/, 'SAP'], [/^SF-(ADM|APPB|PDI)/, 'Salesforce'],
  [/^SN-/, 'ServiceNow'], [/^ITIL/, 'PeopleCert'], [/^CT-/, 'CompTIA'],
  [/^(RHCSA|RHCE)$/, 'Red Hat'], [/^(CKA|CKAD)$/, 'Kubernetes'],
  [/^TF-/, 'HashiCorp'], [/^SF-CERT/, 'Snowflake'], [/^DBX-/, 'Databricks'],
];
const NAME_HINT = [
  [/microsoft|azure|microsoft 365|entra|intune|defender|purview|sharepoint|teams|exchange|sc-300/i, 'Microsoft'],
  [/aws|amazon/i, 'AWS'],
  [/google cloud|gcp/i, 'Google Cloud'],
  [/cisco|ccna|ccnp|ccie/i, 'Cisco'],
  [/oracle|oci/i, 'Oracle'],
  [/sap/i, 'SAP'],
  [/salesforce/i, 'Salesforce'],
  [/servicenow/i, 'ServiceNow'],
  [/itil|peoplecert/i, 'PeopleCert'],
  [/comptia/i, 'CompTIA'],
  [/red hat|rhcsa|rhce/i, 'Red Hat'],
  [/kubernetes|cka|ckad/i, 'Kubernetes'],
  [/hashicorp|terraform/i, 'HashiCorp'],
  [/snowflake/i, 'Snowflake'],
  [/databricks/i, 'Databricks'],
];

function vendorFor(e) {
  const id = String(e.id || '').toUpperCase();
  if (VENDOR[id]) return VENDOR[id];
  for (const [re, v] of PREFIX) if (re.test(id)) return v;
  const name = `${e.name || ''} ${e.description || ''} ${e.studyGuideUrl || ''}`;
  for (const [re, v] of NAME_HINT) if (re.test(name)) return v;
  return 'Other';
}

// Order the vendors appear in the UI - the big ones first.
const ORDER = ['Microsoft', 'AWS', 'Google Cloud', 'Cisco', 'CompTIA', 'Oracle', 'SAP', 'Salesforce', 'ServiceNow', 'PeopleCert', 'Red Hat', 'Kubernetes', 'HashiCorp', 'Snowflake', 'Databricks', 'Other'];

const counts = {};
for (const e of cat) {
  e.vendor = vendorFor(e);
  counts[e.vendor] = (counts[e.vendor] || 0) + 1;
}
fs.writeFileSync(catPath, JSON.stringify(cat, null, 2) + '\n');

// The ordered vendor list the site uses, with counts.
const manifest = {
  generated: new Date().toISOString(),
  order: ORDER.filter((v) => counts[v]),
  vendors: ORDER.filter((v) => counts[v]).map((v) => ({ vendor: v, exams: counts[v] })),
  examVendor: Object.fromEntries(cat.map((e) => [e.id, e.vendor])),
};
fs.writeFileSync('seed/raw/VENDOR_GROUPS.json', JSON.stringify(manifest, null, 2) + '\n');

console.log('exams per vendor:');
for (const v of manifest.vendors) console.log(`  ${v.vendor.padEnd(16)} ${v.exams}`);
const unknown = cat.filter((e) => e.vendor === 'Other');
if (unknown.length) console.log('  still unknown:', unknown.map((e) => e.id).join(' '));
