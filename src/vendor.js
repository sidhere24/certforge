// Vendor identity for a course, derived from its exam code.
//
// The catalogue mixes several vendors and the codes are inconsistent — "az-900",
// "SC/AZ-500", "CLF-C02: AWS Certified Cloud Practitioner". So the code is stripped
// to A-Z0-9 before anything is matched; a naive startsWith() files "SC/AZ-500" as
// "Other", which is how 40 of 53 courses ended up unfilterable.
//
// `id` is the fine-grained family (used for the one colour dot on a row), `group`
// is the coarse bucket the catalogue filter chips use.

const RULES = [
  { id: 'multi', label: 'Multi-track', group: 'microsoft', re: /^ALL$/ },
  { id: 'aws', label: 'AWS', group: 'aws', re: /^(CLF|SAA|DVA|SOA|SAP|DOP|DEA|MLA|AIF|ANS|SCS)/ },
  { id: 'cisco', label: 'Cisco', group: 'cisco', re: /^(CCIE|CCDE|CCNA|CCNP|CCST)/ },
  { id: 'gcp', label: 'Google Cloud', group: 'gcp', re: /^(GCP|ACE)/ },
  { id: 'sec', label: 'Security', group: 'microsoft', re: /^SC/ },
  { id: 'azure', label: 'Azure', group: 'microsoft', re: /^(AZ|AI|DP)/ },
  { id: 'dyn', label: 'Dynamics 365', group: 'microsoft', re: /^(MB|PL)/ },
  { id: 'm365', label: 'Microsoft 365', group: 'microsoft', re: /^(MS|MD|MO)/ },
];

const OTHER = { id: 'other', label: 'Other', group: 'other' };

export function vendorFamily(course = {}) {
  const key = String(course.exam_code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const title = String(course.title || '').toLowerCase();
  const hay = `${key} ${title}`;
  for (const rule of RULES) {
    if (rule.re.test(key)) return { id: rule.id, label: rule.label, group: rule.group };
  }
  if (title.startsWith('aws')) return { id: 'aws', label: 'AWS', group: 'aws' };
  if (title.startsWith('google')) return { id: 'gcp', label: 'Google Cloud', group: 'gcp' };
  if (title.startsWith('cisco')) return { id: 'cisco', label: 'Cisco', group: 'cisco' };
  if (title.includes('multi-track')) return { id: 'multi', label: 'Multi-track', group: 'microsoft' };
  if (!hay.trim()) return OTHER;
  return OTHER;
}

// The chips shown on the catalogue, in the order they should be read.
export const VENDOR_GROUPS = [
  { id: 'microsoft', label: 'Microsoft' },
  { id: 'aws', label: 'AWS' },
  { id: 'cisco', label: 'Cisco' },
  { id: 'gcp', label: 'Google Cloud' },
  { id: 'other', label: 'Other' },
];

// Real counts per group, so a chip can never promise more than the page shows.
export function vendorCounts(courses = []) {
  const counts = {};
  for (const c of courses) {
    const g = vendorFamily(c).group;
    counts[g] = (counts[g] || 0) + 1;
  }
  return counts;
}
