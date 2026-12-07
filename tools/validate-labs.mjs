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
// A placeholder is an unfilled template, not a shell variable: `$AMP` or
// `$SUB` are real variables a learner types, `...` and `<your-id>` are not.
const PLACEHOLDER = /(^|\s)(\.\.\.|<[^>]+>)(\s|$)/;

// The same rules the lesson sandbox uses (public/lesson.js parseLabCommands):
// comments are skipped, backslash continuations join, quotes keep a command
// open across lines, and a heredoc body belongs to the command that opened it.
// The gate has to agree with the runtime or it reports mismatches that do not
// exist - and misses the ones that do.
function commandsIn(code) {
  const lines = String(code || '').split(/\r?\n/);
  const out = [];
  let buf = '';
  let quote = null;
  let heredoc = null;
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (heredoc) {
      if (line.trim() === heredoc) {
        heredoc = null;
        if (buf.trim()) out.push(buf.trim());
        buf = '';
      } else if (buf) {
        buf += `\n${raw}`;
      }
      continue;
    }
    if (!buf && COMMENTS_ONLY.test(line)) continue;
    if (!buf && !line.trim()) continue;
    buf = buf ? `${buf}\n${line.trim()}` : line.trim();
    const sansComments = buf.replace(/'[^']*'/g, '').replace(/"[^"]*"/g, '');
    const singles = (sansComments.match(/'/g) || []).length;
    const doubles = (sansComments.match(/"/g) || []).length;
    quote = singles % 2 === 1 ? "'" : (doubles % 2 === 1 ? '"' : null);
    const hd = buf.match(/<<-?['"]?([A-Za-z_][A-Za-z0-9_]*)['"]?/);
    if (hd && !quote) {
      heredoc = hd[1];
      buf = buf.replace(/<<-?['"]?[A-Za-z_][A-Za-z0-9_]*['"]?/, '').trimEnd();
      if (!buf) { buf = ''; continue; }
    }
    if (quote) continue;
    out.push(buf.trim());
    buf = '';
  }
  if (buf.trim()) out.push(buf.trim());
  return out.filter((c) => c.length > 1);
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
