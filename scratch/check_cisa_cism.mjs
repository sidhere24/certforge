import fs from 'node:fs';

const cisa = JSON.parse(fs.readFileSync('seed/courses/cisa.json', 'utf8'));
console.log('=== CISA Modules ===');
cisa.modules.forEach((m, i) => console.log(i, m.title));

const cism = JSON.parse(fs.readFileSync('seed/courses/cism.json', 'utf8'));
console.log('\n=== CISM Modules ===');
cism.modules.forEach((m, i) => console.log(i, m.title));
