// Does a lesson define the terms it uses?
//
// The user studying SC-300 hit "TXT/MX DNS records" with no explanation of
// what they are. This checks, for a list of terms, whether a lesson explains
// the term rather than only using it.
import fs from 'node:fs';
import path from 'node:path';

const COURSES = path.join(process.cwd(), 'seed', 'courses');

// How a definition looks: the term, then a dash or a colon, then words.
const defined = (text, term) => {
  const t = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const patterns = [
    new RegExp(`\\*\\*${t}[^*]{0,40}\\*\\*\\s*[-–—:]`),
    new RegExp(`\\b${t}\\b\\s*(is|are|refers to|means|stands for|describes|is a|is the)`),
    new RegExp(`[-–—:]\\s*\\**${t}\\**`),
    new RegExp(`\\b${t}\\b\\s*[-–—:]\\s+\\w`),
  ];
  return patterns.some((p) => p.test(text));
};

const TERMS = {
  'sc-300': ['Microsoft Entra ID', 'tenant', 'TXT record', 'MX record', 'security group', 'Microsoft 365 group', 'dynamic group', 'conditional access', 'managed identity'],
  'sc-900': ['Microsoft Entra ID', 'tenant', 'security group'],
};

for (const [file, terms] of Object.entries(TERMS)) {
  const p = path.join(COURSES, `${file}.json`);
  if (!fs.existsSync(p)) { console.log(`(no ${file}.json)`); continue; }
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  console.log(`\n=== ${file} ===`);
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      const text = String(l.content || '');
      const missing = terms.filter((t) => {
        const uses = new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(text);
        return uses && !defined(text, t);
      });
      if (missing.length) {
        console.log(`  ${l.title.slice(0, 58).padEnd(60)} undefined: ${missing.join(', ')}`);
      }
    }
  }
}

console.log('\n--- the SC-300 lesson 1.1 content, in full ---');
const sc = JSON.parse(fs.readFileSync(path.join(COURSES, 'sc-300.json'), 'utf8'));
const l11 = sc.modules[0].lessons[0];
console.log(l11.content);
console.log('--- tasks ---');
for (const t of l11.tasks || []) console.log('  * ' + t);
