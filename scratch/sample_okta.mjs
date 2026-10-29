import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('seed/courses/okta-ocp.json', 'utf8'));
const qs = c.modules.flatMap(m => m.lessons.flatMap(l => l.questions));
console.log('Total Q in okta-ocp:', qs.length);
console.log('Sample Q:', JSON.stringify(qs[0], null, 2));
