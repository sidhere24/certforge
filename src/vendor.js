// Vendor identity for a course, taken from the exam's own vendor field.
//
// The vendor used to be guessed from the exam code prefix, which only knew
// Microsoft, AWS, Cisco and Google Cloud - so every other vendor's exams fell
// into one "Other" bucket and the Vendors page showed three names. The exam
// registry now carries the vendor, so the pages group by a fact.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const GROUPS_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'seed', 'raw', 'VENDOR_GROUPS.json');

let manifest = { order: [], vendors: [], examVendor: {} };
try {
  manifest = JSON.parse(fs.readFileSync(GROUPS_FILE, 'utf8'));
} catch { /* fall back to the built-in list */ }

// The colour dot per vendor. The original four keep their colours; the rest
// share a neutral dot rather than borrowing another vendor's colour.
const DOT = {
  'Microsoft': 'azure', 'AWS': 'aws', 'Google Cloud': 'gcp', 'Cisco': 'cisco',
};

const ORDER = manifest.order?.length ? manifest.order : [
  'Microsoft', 'IITs', 'Cisco', 'Google Cloud', 'CompTIA', 'AWS', 'ISC2',
  'College Board', 'Salesforce', 'PeopleCert', 'SailPoint', 'Oracle', 'SAP',
  'Kubernetes', 'ISACA', 'AICPA', 'National Testing Agency', 'Red Hat', 'Okta',
  'PMI', 'NCSBN', 'UPSC', 'ETS', 'GitHub', 'ServiceNow', 'HashiCorp',
  'Snowflake', 'Databricks', 'Other',
];

export const VENDOR_ORDER = ORDER;
export const VENDOR_EXAM_COUNTS = Object.fromEntries((manifest.vendors || []).map((v) => [v.vendor, v.exams]));

// The vendor of a course: from the exam row, then from the exam code, then
// from the course title.
export function vendorName(course = {}) {
  const direct = String(course.exam_vendor || '').trim();
  if (direct) return direct;
  const code = String(course.exam_code || '').trim().toUpperCase();
  if (code && manifest.examVendor?.[code]) return manifest.examVendor[code];
  const title = String(course.title || '').toLowerCase();
  if (/microsoft|azure|entra|microsoft 365|sc-300|ms-102|md-102/.test(title)) return 'Microsoft';
  if (/aws|amazon/.test(title)) return 'AWS';
  if (/google cloud|gcp/.test(title)) return 'Google Cloud';
  if (/cisco|ccna|ccnp|ccie/.test(title)) return 'Cisco';
  if (/oracle/.test(title)) return 'Oracle';
  if (/\bsap\b/.test(title)) return 'SAP';
  if (/salesforce/.test(title)) return 'Salesforce';
  if (/servicenow/.test(title)) return 'ServiceNow';
  if (/itil|peoplecert/.test(title)) return 'PeopleCert';
  if (/comptia/.test(title)) return 'CompTIA';
  if (/red hat/.test(title)) return 'Red Hat';
  if (/kubernetes/.test(title)) return 'Kubernetes';
  if (/hashicorp|terraform/.test(title)) return 'HashiCorp';
  if (/snowflake/.test(title)) return 'Snowflake';
  if (/databricks/.test(title)) return 'Databricks';
  return 'Other';
}

// Keeps the old shape so the row renderer and the dot classes still work.
// Any vendor without its own dedicated chip in ORDER falls back to the 'other'
// filter group, guaranteeing that chip counts always sum to the library total.
export function vendorFamily(course = {}) {
  const vendor = vendorName(course);
  const isPrimary = ORDER.includes(vendor) && vendor !== 'Other';
  const group = isPrimary ? vendor.toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'other';
  return { id: DOT[vendor] || 'other', label: vendor, group };
}

// The chips shown on the catalogue, in the order they should be read.
export const VENDOR_GROUPS = ORDER.map((v) => ({ id: v.toLowerCase().replace(/[^a-z0-9]+/g, '-'), label: v, vendor: v }));

// Real counts per vendor, so a chip can never promise more than the page shows.
// Keyed by the same id the chips and the rows use.
export function vendorCounts(courses = []) {
  const counts = {};
  for (const c of courses) {
    const g = vendorFamily(c).group;
    counts[g] = (counts[g] || 0) + 1;
  }
  return counts;
}
