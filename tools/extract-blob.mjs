import { execSync } from 'node:child_process';
import fs from 'node:fs';
const rev = process.argv[2];
const out = process.argv[3];
const blob = execSync(`git show ${rev}:seed/courses/ccst-net.json`, { cwd: process.cwd(), maxBuffer: 1e9 });
fs.writeFileSync(out, blob);
console.log('extracted', rev, '->', out, blob.length, 'bytes');
