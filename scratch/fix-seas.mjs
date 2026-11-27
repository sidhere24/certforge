import fs from 'node:fs';
const p = 'incoming/seas-depth2.json';
let s = fs.readFileSync(p, 'utf8');
// Pattern with closing bracket: "options": "a","b","c","d"]
s = s.replace(/"options": "([^"]*)", "([^"]*)", "([^"]*)", "([^"]*)"\]/g, '"options": ["$1", "$2", "$3", "$4"]');
// Pattern with "correct": "options": "a","b","c","d", "correct"
s = s.replace(/"options": "([^"]*)", "([^"]*)", "([^"]*)", "([^"]*)", "correct"/g, '"options": ["$1", "$2", "$3", "$4"], "correct"');
fs.writeFileSync(p, s);
try { JSON.parse(s); console.log('valid now'); } catch (e) { console.log('still invalid:', e.message.slice(0, 140)); }