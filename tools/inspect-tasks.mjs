import fs from 'node:fs';

const j = JSON.parse(fs.readFileSync('seed/courses/sc-300.json', 'utf8'));
const l = j.modules[0].lessons[0];
console.log('lesson:', l.title);
console.log('tasks is array?', Array.isArray(l.tasks), '| type:', typeof l.tasks, '| length:', (l.tasks || []).length);
for (const [i, t] of (l.tasks || []).entries()) {
  console.log(`  [${i}] typeof=${typeof t} isArray=${Array.isArray(t)} value=${JSON.stringify(t).slice(0, 160)}`);
}
console.log('\nkeys of the lesson:', Object.keys(l).join(', '));
