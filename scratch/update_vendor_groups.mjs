import fs from 'node:fs';
import path from 'node:path';

const p = path.join('seed', 'raw', 'VENDOR_GROUPS.json');
const current = JSON.parse(fs.readFileSync(p, 'utf8'));

const updatedOrder = [
  'Microsoft',
  'AWS',
  'Google Cloud',
  'Cisco',
  'CompTIA',
  'ISC2',
  'ISACA',
  'Oracle',
  'SAP',
  'Salesforce',
  'PeopleCert',
  'Kubernetes',
  'Red Hat',
  'PMI',
  'Okta',
  'CyberArk',
  'Linux Foundation',
  'LPI',
  'Offensive Security',
  'ServiceNow',
  'HashiCorp',
  'Snowflake',
  'Databricks',
  'Other'
];

current.order = updatedOrder;
fs.writeFileSync(p, JSON.stringify(current, null, 2) + '\n');
console.log('Updated seed/raw/VENDOR_GROUPS.json order.');
