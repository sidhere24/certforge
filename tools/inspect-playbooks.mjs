import fs from 'node:fs';

const j = JSON.parse(fs.readFileSync('seed/raw/MODULE_LAB_PLAYBOOKS.json', 'utf8'));
const keys = Object.keys(j);
console.log(`${keys.length} playbooks`);
for (const k of keys.slice(0, 30)) {
  const v = j[k];
  console.log(`  ${k.padEnd(34)} title: ${String(v.labTitle || v.title || '').slice(0, 60)}`);
}
const first = j[keys[0]];
console.log('\nfields:', Object.keys(first).join(', '));
