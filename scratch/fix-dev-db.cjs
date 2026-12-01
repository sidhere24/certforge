const { DatabaseSync } = require('node:sqlite');
const dbPath = process.argv[2] || 'data/lms.db';
const d = new DatabaseSync(dbPath);
const updates = [
  ['SC-900-d1s1', 'Security, Compliance, Identity Concepts (Depth 2)'],
  ['SC-900-d2s1', 'Microsoft Entra Capabilities (Depth 2)'],
  ['SC-900-d3s1', 'Microsoft Security Solutions (Depth 2)'],
  ['SC-900-d4s1', 'Microsoft Compliance Solutions (Depth 2)'],
  ['SC-900-d4s2', 'Compliance Management and Trust (Depth 2)'],
];
let n = 0;
for (const [sk, title] of updates) {
  const info = d.run(
    `UPDATE lessons SET source_key = ?
     WHERE source_key IS NULL AND title = ?
     AND module_id IN (SELECT m.id FROM modules m JOIN courses c ON c.id=m.course_id WHERE c.slug = 'sc-900-security-compliance-identity-fundamentals')`,
    sk, title
  );
  console.log(sk, '->', title, 'updated:', info.changes);
  n += info.changes;
}
const missing = d.prepare(
  `SELECT COUNT(*) n FROM lessons l JOIN modules m ON m.id=l.module_id JOIN courses c ON c.id=m.course_id WHERE c.slug='sc-900-security-compliance-identity-fundamentals' AND l.source_key IS NULL`
).get().n;
console.log('remaining SC-900 lessons missing source_key:', missing);
d.close();
