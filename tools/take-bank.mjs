import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

// Move a finished bank from the scratch folder into the library, and publish
// it. The file is checked first: the strict validator, then the teaching
// check, then the publisher (which refuses a bank that is mostly a copy of
// another one).
const files = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!files.length) { console.error('usage: take-bank.mjs <scratch.json> [more.json]'); process.exit(2); }

for (const file of files) {
  const name = path.basename(file);
  const target = path.join('C:/CertForge/seed/courses', name);
  const def = JSON.parse(fs.readFileSync(file, 'utf8'));
  const questions = def.modules.flatMap((m) => m.lessons).flatMap((l) => l.questions || []);
  console.log(`\n=== ${name}: ${def.exam} (${def.slug}) | ${questions.length} questions ===`);

  const v = spawnSync(process.execPath, ['tools/validate-content.mjs', file, '--strict'], { cwd: 'C:/CertForge', encoding: 'utf8' });
  const vOk = /Result: OK/.test(v.stdout || '');
  console.log(`  the strict validator: ${vOk ? 'OK' : (v.stdout || '').split('\n').slice(-4).join(' ')}`);
  if (!vOk) { console.log('  not taken in'); continue; }

  const t = spawnSync(process.execPath, ['tools/check-teaching-content.mjs', `--file=${file}`, '--strict'], { cwd: 'C:/CertForge', encoding: 'utf8' });
  const tOk = /failing: 0/.test(t.stdout || '');
  console.log(`  the teaching check: ${tOk ? 'all lessons pass' : (t.stdout || '').split('\n').slice(-2).join(' ')}`);
  if (!tOk) { console.log('  not taken in'); continue; }

  fs.copyFileSync(file, target);
  console.log(`  copied to seed/courses/${name}`);
}

const names = files.map((f) => path.basename(f));
const res = spawnSync(process.execPath, ['tools/publish-many.mjs', ...names.map((n) => `seed/courses/${n}`)], { cwd: 'C:/CertForge', encoding: 'utf8', timeout: 3600000 });
for (const line of `${res.stdout || ''}${res.stderr || ''}`.split('\n')) {
  if (/rebuilt|replaced|refus|!|domains:|flashcard|weights/i.test(line)) console.log(`  ${line}`);
}
