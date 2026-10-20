// Which files with blocking validator errors are actually on the site?
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const published = new Set(db.prepare('SELECT slug FROM courses WHERE published = 1').all().map((r) => r.slug));

let out = '';
try {
  out = execFileSync(process.execPath, ['tools/validate-content.mjs', '--all', '--strict'], { encoding: 'utf8', maxBuffer: 1e9 });
} catch (e) {
  out = String(e.stdout || '') + String(e.stderr || '');
}
const failing = [...new Set(out.split('\n').filter((l) => /^\s*\[FAIL\]/.test(l)).map((l) => l.replace(/^\s*\[FAIL\]\s*/, '').trim()))];

const toDelete = [];
for (const f of failing) {
  const clean = f.replace(/^seed\/courses\//, '').replace(/\.json$/, '');
  const p = `seed/courses/${clean}.json`;
  if (!fs.existsSync(p)) { console.log(`${f}: no file at ${p}`); continue; }
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  const q = (j.modules || []).flatMap((m) => (m.lessons || []).flatMap((l) => l.questions || []));
  const isPublished = published.has(j.slug);
  console.log(`${f.padEnd(52)} ${String(q.length).padStart(4)}Q  published=${isPublished}  slug=${j.slug || '(none)'}`);
  if (!isPublished && q.length < 100) toDelete.push(p);
}

console.log(`\n${toDelete.length} placeholder file(s) are not on the site and hold fewer than 100 questions:`);
for (const p of toDelete) console.log('  ' + p);
db.close();
