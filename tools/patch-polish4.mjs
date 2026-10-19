import fs from 'node:fs';
const p = 'tools/polish-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const bad = s.match(/^\s*console\.log\(\\.*`[\s\S]*?^.*\$/m);
s = s.replace(/console\.log\(\\?`\\n!! \\\$\{dupes\.length\} question\(s\) have two identical options \(duplicated options in the file you just wrote\):\\`\);/,
  'console.log(`\\n!! ${dupes.length} question(s) have two identical options (duplicated options in the file you just wrote):`);');
s = s.replace(/for \(const d of dupes\) console\.log\(\\?`   #\\\$\{d\.i \+ 1\} "\\\$\{d\.text\}"\\`\);/,
  'for (const d of dupes) console.log(`   #${d.i + 1} "${d.text}"`);');
fs.writeFileSync(p, s);
console.log('escaping fixed');
