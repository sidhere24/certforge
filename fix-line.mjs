const fs=require('fs');
const p='seed/courses/clat-ug.json';
const lines=fs.readFileSync(p,'utf8').split('\n');
console.log('Line 3692:', JSON.stringify(lines[3691]));
lines[3691]='                 "JPL"';
fs.writeFileSync(p, lines.join('\n'));
console.log('Fixed.');
