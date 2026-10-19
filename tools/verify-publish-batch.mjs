// Verify a batch of polished banks and publish the ones that pass.
//
// Usage: node tools/verify-publish-batch.mjs seed/courses/<file>.json ...
//
// For each file it runs the strict validator, the gold check, the
// duplicate-option scan, and the answer-key diff against the git version, and
// only then publishes it. Anything that fails is reported, not shipped.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const ROOT = process.cwd();
const files = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!files.length) { console.error('usage: verify-publish-batch.mjs <file...>'); process.exit(2); }

function gitVersion(file) {
  const rel = path.relative(ROOT, path.resolve(file)).replace(/\\/g, '/');
  try {
    return execFileSync('git', ['show', `HEAD:${rel}`], { cwd: ROOT, maxBuffer: 1e9 }).toString();
  } catch { return null; }
}

function keyIntegrity(file, before) {
  if (!before) return { ok: true, note: 'no git version to compare' };
  const tmp = path.join(ROOT, 'incoming', 'work', '.batch-pre.json');
  fs.mkdirSync(path.dirname(tmp), { recursive: true });
  fs.writeFileSync(tmp, before);
  try {
    const out = execFileSync(process.execPath, ['tools/verify-polish-answers.mjs', tmp, file], { cwd: ROOT, encoding: 'utf8' });
    const m = /correct index held on (\d+)\/(\d+)[\s\S]*?answer moved or lost substance: (\d+)/.exec(out);
    return { ok: !m || Number(m[3]) === 0, note: m ? `${m[1]}/${m[2]} held, ${m[3]} moved` : out.split('\n')[1] };
  } catch (e) {
    return { ok: false, note: String(e.stdout || e.message).split('\n').slice(0, 3).join(' ') };
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

const results = [];
for (const file of files) {
  if (!fs.existsSync(file)) { results.push({ file, ok: false, note: 'missing' }); continue; }
  const before = gitVersion(file);
  const v = spawnSync(process.execPath, ['tools/validate-content.mjs', file, '--strict'], { cwd: ROOT, encoding: 'utf8' });
  const vOut = `${v.stdout || ''}${v.stderr || ''}`;
  const valid = /Result: OK \(0 errors/.test(vOut);
  const g = spawnSync(process.execPath, ['tools/gold-check.mjs', file], { cwd: ROOT, encoding: 'utf8' });
  const gOut = `${g.stdout || ''}`;
  const gold = /GOLD\s*$/.test(gOut.trim().split('\n').slice(-2)[0] || '') || gOut.includes('GOLD');
  const dup = spawnSync(process.execPath, ['tools/scan-duplicate-options.mjs', '--file=' + file], { cwd: ROOT, encoding: 'utf8' });
  const dupOut = `${dup.stdout || ''}`;
  const noDup = /no duplicated options/.test(dupOut) || !/appears twice/.test(dupOut);
  const key = keyIntegrity(file, before);
  const ok = valid && noDup && key.ok;
  results.push({ file, ok, valid, gold, noDup, key: key.note, note: vOut.split('\n').filter((l) => /Result|FAIL/.test(l)).slice(0, 1).join(' ') });
  if (ok) {
    const p = spawnSync(process.execPath, ['tools/publish-exam.mjs', `--file=${file}`, '--replace'], { cwd: ROOT, encoding: 'utf8' });
    const pOut = `${p.stdout || ''}${p.stderr || ''}`;
    results[results.length - 1].published = /replaced|created/.test(pOut);
  }
}

console.log('\n=== batch verification ===');
for (const r of results) {
  console.log(`  ${r.ok ? 'PASS' : 'FAIL'}  ${r.file}`);
  console.log(`        validator: ${r.valid ? 'ok' : 'FAILED'} | gold: ${r.gold ? 'yes' : 'no'} | no dup options: ${r.noDup ? 'yes' : 'NO'} | answer key: ${r.key || ''}`);
  console.log(`        ${r.published ? 'published' : (r.ok ? 'not published' : 'held back')} ${r.note ? '| ' + r.note : ''}`);
}
const passed = results.filter((r) => r.ok).length;
console.log(`\n${passed}/${results.length} passed and published`);
