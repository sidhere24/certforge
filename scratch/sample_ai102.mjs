import fs from 'node:fs';
const ai102 = JSON.parse(fs.readFileSync('seed/courses/ai-102.json', 'utf8'));
const sampleQ = ai102.modules[0].lessons[0].questions[0];
console.log('Sample AI-102 question:');
console.log(JSON.stringify(sampleQ, null, 2));
