import fs from 'node:fs';
const p = 'incoming/sc-900-security-compliance-identity-fundamentals-depth2.json';
let s = fs.readFileSync(p, 'utf8');
s = s.replace(/(?<!")correct: (\d)/g, '"correct": $1');
s = s.replace(/"options": "([^"]*)", "([^"]*)", "([^"]*)", "([^"]*)"\]/g, '"options": ["$1", "$2", "$3", "$4"]');
s = s.replace(/"options": "([^"]*)", "([^"]*)", "([^"]*)", "([^"]*)", "correct"/g, '"options": ["$1", "$2", "$3", "$4"], "correct"');
fs.writeFileSync(p, s);
try { JSON.parse(s); console.log('valid'); } catch (e) { console.log('invalid', e.message.slice(0, 120)); }