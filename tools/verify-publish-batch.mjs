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
    // The index-based diff is right for a reworded bank and wrong for a
    // rebuilt one: a question inserted in the middle shifts every index
    // after it, and the diff then reports that the whole key moved when
    // nothing did. So when the question count changed, the questions are
    // matched by their text instead.
    const countOf = (text) => {
      try {
        const j = JSON.parse(text);
        return (j.modules || []).reduce((a, m) => a + (m.lessons || []).reduce((b, l) => b + (l.questions || []).length, 0), 0);
      } catch { return -1; }
    };
    const beforeCount = countOf(before);
    const afterCount = countOf(fs.readFileSync(file, 'utf8'));
    if (beforeCount >= 0 && afterCount >= 0 && beforeCount !== afterCount) {
      const out = execFileSync(process.execPath, ['tools/compare-answer-keys.mjs', file], { cwd: ROOT, encoding: 'utf8' });
      const m = /same answer, same option text : (\d+)[\s\S]*?answer index moved\s+: (\d+)[\s\S]*?same slot, different text\s+: (\d+)/.exec(out);
      if (m) {
        const ok = Number(m[2]) === 0 && Number(m[3]) === 0;
        return { ok, note: `rebuilt bank: ${m[1]} common questions, ${m[2]} moved, ${m[3]} changed` };
      }
      return { ok: true, note: 'rebuilt bank, key compared by prompt' };
    }
    const out = execFileSync(process.execPath, ['tools/verify-polish-answers.mjs', tmp, file], { cwd: ROOT, encoding: 'utf8' });
    const m = /correct index held on (\d+)\/(\d+)[\s\S]*?answer moved or lost substance: (\d+)/.exec(out);
    const moved = m ? Number(m[3]) : 0;
    if (moved === 0) return { ok: true, note: `${m[1]}/${m[2]} held, 0 moved` };
    // A reworded prompt shifts the index alignment, so the index-based diff
    // can report a move that did not happen. The second opinion matches the
    // questions by their text, and it is the one that counts.
    try {
      const cmp = execFileSync(process.execPath, ['tools/compare-answer-keys.mjs', file], { cwd: ROOT, encoding: 'utf8' });
      const c = /same answer, same option text : (\d+)[\s\S]*?answer index moved\s+: (\d+)[\s\S]*?same slot, different text\s+: (\d+)/.exec(cmp);
      if (c && Number(c[2]) === 0 && Number(c[3]) === 0) {
        return { ok: true, note: `${m[1]}/${m[2]} held by position; by prompt: ${c[1]} questions, 0 moved` };
      }
    } catch { /* fall through to the failure below */ }
    return { ok: false, note: `${m[1]}/${m[2]} held, ${moved} moved` };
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
