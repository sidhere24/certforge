// Extract a file from a git revision to a file OUTSIDE the project.
// Usage: node tools/extract-blob.mjs <rev> <path-in-repo> <out-file>
// It refuses to write anywhere inside the repository: a past version of one
// course file must never be able to overwrite a live one.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rev = process.argv[2];
const inRepo = process.argv[3];
const out = process.argv[4];
if (!rev || !inRepo || !out) {
  console.error('usage: node tools/extract-blob.mjs <rev> <path-in-repo> <out-file>');
  process.exit(2);
}
const root = path.resolve(process.cwd());
const outAbs = path.resolve(out);
if (outAbs.startsWith(root + path.sep)) {
  console.error(`refusing to write inside the project: ${outAbs} - choose a path in your temp folder`);
  process.exit(2);
}
const blob = execSync(`git show ${rev}:${inRepo}`, { cwd: root, maxBuffer: 1e9 });
fs.writeFileSync(outAbs, blob);
console.log(`extracted ${rev}:${inRepo} -> ${outAbs} (${blob.length} bytes)`);
