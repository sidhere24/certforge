import { execSync } from 'node:child_process';
const out = execSync('node tools/gold-check.mjs --pending', { encoding: 'utf8' });
console.log(out);
