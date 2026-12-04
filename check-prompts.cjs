const d = JSON.parse(require('fs').readFileSync('seed/courses/gate-ey.json', 'utf8'));
const prompts = new Set();
d.modules.forEach(m => m.lessons.forEach(l => l.questions.forEach(q => prompts.add(q.prompt))));
console.log('Total unique prompts:', prompts.size);
// Show some prompts to avoid
const arr = [...prompts];
for (let i = 0; i < Math.min(20, arr.length); i++) console.log(i + ':', arr[i]);