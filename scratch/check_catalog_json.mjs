import fs from 'node:fs';
const catalog = JSON.parse(fs.readFileSync('seed/raw/MICROSOFT_EXAM_CATALOG.json', 'utf8'));
console.log('Total entries in MICROSOFT_EXAM_CATALOG.json:', catalog.length);
const searchCodes = ['AI-900', 'AZ-140', 'AZ-400', 'AZ-700', 'DP-420', 'DP-600', 'GH-300', 'GH-900', 'PL-400'];
for (const sc of searchCodes) {
  const found = catalog.filter(e => e.id === sc || e.shortCode === sc || e.code === sc);
  console.log(`Found for ${sc}:`, found);
}
