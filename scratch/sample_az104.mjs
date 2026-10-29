import fs from 'node:fs';
const az104 = JSON.parse(fs.readFileSync('seed/courses/az-104.json', 'utf8'));
const sampleQ = az104.modules[0].lessons[0].questions[0];
console.log('Sample AZ-104 question:');
console.log(JSON.stringify(sampleQ, null, 2));
