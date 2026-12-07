// The gate for a lab batch.
//
// A lab is a command script plus the expected transcript, and the two are
// matched by position: the sandbox prints chunk i when the learner enters
// command i. A batch with four commands and three chunks therefore teaches a
// wrong result on the last command, and nothing at runtime complains - the
// learner just sees the wrong output. This checks that before it is seeded.
//
// It also enforces the structure apply-labs.mjs assumes (a four-step flow) and
// rejects placeholder commands, so a draft cannot be applied by accident.
//
// Usage: node tools/validate-labs.mjs <batch.mjs> [...more]
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const COMMENTS_ONLY = /^\s*(#|\/\/)/;
const PLACEHOLDER = /(^|\s)(\.\.\.|<[^>]+>|\$\{?[A-Z_]+\}?)(\s|$)/;

function commandsIn(code) {
  const out = [];
  let buf = '';
  for (const raw of String(code || '').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || (!buf && COMMENTS_ONLY.test(line))) continue;
    buf = buf ? `${buf} ${line}` : line;
    if (buf.endsWith('\\')) continue;
    out.push(buf);
    buf = '';
  }
  if (buf.trim()) out.push(buf);
  return out;
}

let failures = 0;
let checked = 0;
for (const file of process.argv.slice(2)) {
  const mod = await import(pathToFileURL(path.resolve(file)).href);
  const labs = mod.LABS || {};
  console.log(`\n${file}: ${Object.keys(labs).length} lab(s)`);
  for (const [key, lab] of Object.entries(labs)) {
    checked += 1;
    const problems = [];
    if (!lab.title) problems.push('no title');
    if (!Array.isArray(lab.arch_flow) || lab.arch_flow.length !== 4) problems.push('arch_flow must have exactly 4 steps');
    const commands = commandsIn(lab.code);
    const chunks = String(lab.output || '').split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
    if (!commands.length) problems.push('no commands in code');
    if (commands.length !== chunks.length) problems.push(`${commands.length} command(s) but ${chunks.length} output chunk(s)`);
    for (const c of commands) if (PLACEHOLDER.test(c)) problems.push(`placeholder command: ${c.slice(0, 60)}`);
    if (problems.length) {
      failures += 1;
      console.log(`  FAIL  ${key} :: ${problems.join(' | ')}`);
    } else {
      console.log(`  PASS  ${key} :: ${commands.length} command(s) with matching transcript`);
    }
  }
}
console.log(`\n${checked - failures}/${checked} lab(s) valid`);
process.exitCode = failures ? 1 : 0;
