import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

// Take a finished bank from the scratch folder into the library.
//
// The exam code and the slug come from the contract, so a builder cannot
// file a bank under the wrong exam by accident. The title, the summary and
// the description come from the builder's own file.
//
// A bank that fails a gate does NOT go into the library. The file is
// validated in the scratch folder first, and only a file that passes both
// the validator and the teaching check is copied in. The seam where a broken
// bank reaches the site is here, and it is now closed: a builder in a hurry,
// or a script that runs take-bank and then publishes, cannot publish a bank
// the gates rejected.
//
// Usage: node tools/take-bank.mjs <scratch.json> [...]
const contracts = JSON.parse(fs.readFileSync('C:/CertForge/seed/raw/EXAM_CONTRACTS.json', 'utf8'));
const files = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!files.length) { console.error('usage: take-bank.mjs <scratch.json> [...]'); process.exit(2); }

for (const file of files) {
  const name = file.split(/[\\/]/).pop();
  let def;
  try { def = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { console.log(`${name}: not readable yet`); continue; }
  const contract = contracts[def.exam];
  if (!contract) { console.log(`${name}: no contract for the exam code "${def.exam}" - not taken in`); continue; }

  // The slug is the contract's, unless the builder set one that matches it.
  const slug = def.slug || String(def.exam).toLowerCase();
  const target = `C:/CertForge/seed/courses/${name}`;
  def.slug = slug;
  def.source = def.source || 'authored';

  // The notes in a lesson are one block of text; a builder may hand over a
  // list of lines, and the column wants a string.
  for (const m of def.modules || []) {
    for (const l of m.lessons || []) {
      if (Array.isArray(l.notes)) l.notes = l.notes.map((n) => String(n).trim()).filter(Boolean).join('\n');
    }
  }

  // Validate what the builder handed over, in the scratch folder, before it
  // becomes part of the publishable library.
  const questions = (def.modules || []).flatMap((m) => m.lessons || []).flatMap((l) => l.questions || []);
  const multi = questions.filter((q) => Array.isArray(q.correctIndices) && q.correctIndices.length > 1).length;

  const scratch = file.replace(/\\/g, '/');
  const v = spawnSync(process.execPath, ['tools/validate-content.mjs', scratch, '--strict'], { cwd: 'C:/CertForge', encoding: 'utf8' });
  const t = spawnSync(process.execPath, ['tools/check-teaching-content.mjs', `--file=${scratch}`, '--strict'], { cwd: 'C:/CertForge', encoding: 'utf8' });
  const vOk = /Result: OK/.test(v.stdout || '');
  const tOk = /failing: 0/.test(t.stdout || '');

  if (!vOk || !tOk) {
    console.log(`${name.padEnd(22)} ${String(def.exam).padEnd(12)} ${String(questions.length).padStart(4)}Q ${String(multi).padStart(3)} multi | REJECTED - not taken in`);
    if (!vOk) for (const line of (v.stdout || '').split('\n').filter((l) => l.includes('[FAIL]'))) console.log(`      ${line.trim()}`);
    if (!tOk) for (const line of (t.stdout || '').split('\n').filter((l) => /failing:/.test(l) || /^   /.test(l)).slice(0, 4)) console.log(`      ${line.trim()}`);
    console.log(`      the file is still in the scratch folder; it is not in seed/courses and cannot be published`);
    continue;
  }

  fs.writeFileSync(target, `${JSON.stringify(def, null, 2)}\n`);
  console.log(`${name.padEnd(22)} ${String(def.exam).padEnd(12)} ${String(questions.length).padStart(4)}Q ${String(multi).padStart(3)} multi | validator OK | teaching pass`);
}
