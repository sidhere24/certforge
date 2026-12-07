// Where could more labs come from?
//
// A lab in CertForge is a lesson_labs row: a shell, a command script and the
// expected transcript. 153 lessons have one, across 7,532. This scans the seed
// for lessons that already contain the raw material and classifies them by how
// much is actually there:
//
//   ready   shell commands AND a following block that reads as output
//   draft   shell commands, but the expected output still has to be authored
//   author  no commands in the text, but a hands-on section or command-like
//           checklist - the lab has to be written, not extracted
//
// It writes nothing unless --write=<dir> or --queue=<dir> is given, and then
// only drafts/queue entries, never into seed/. The rule stays: a lab's
// expected output is authored or verified, never invented by a script.
//
// The pipeline is: --queue (what exists) -> author a batch -> validate-labs
// -> apply-labs. The queue file is the same triage in machine-readable form,
// so a big "1,700 lessons could have labs" becomes a finite list with status.
//
// Usage: node tools/lab-candidates.mjs [--course=<slug>] [--json] [--write=<dir>] [--queue=<dir>]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const ONLY = arg('course');
const JSON_OUT = process.argv.includes('--json');
const WRITE = arg('write');
const QUEUE = arg('queue');

const SHELL = /^(bash|sh|shell|powershell|ps1|console|cmd|terminal|zsh|fish)$/i;
const CONFIG_LANG = /^(json|yaml|yml|dockerfile|ini|xml|toml|hcl|python|javascript|ts|sql|html|css)$/i;
const COMMAND_TASK = /\b(run|execute|create|configure|deploy|install|type|connect|query|write|build)\b/i;
const HANDS_ON = /^#{2,4}\s+.*(hands[- ]on|lab|exercise|walkthrough|try it)/im;

const commandsIn = (code) => {
  let count = 0;
  let pending = '';
  for (const raw of String(code || '').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    pending = pending ? `${pending} ${line}` : line;
    if (pending.endsWith('\\')) continue;
    count += 1;
    pending = '';
  }
  return count;
};

// A block after a shell block is output when it is plain-ish and does not look
// like a config file - "yaml after bash" is context, not a transcript.
const looksLikeOutput = (lang, text) => {
  if (CONFIG_LANG.test(lang)) return false;
  const lines = String(text).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return false;
  const configish = lines.filter((l) => /^[\[{<]/.test(l) || /^[\w.-]+:\s/.test(l) || /^FROM\s/.test(l)).length;
  return configish / lines.length < 0.3;
};

const files = fs.readdirSync(COURSES)
  .filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.'))
  .filter((f) => !ONLY || f.includes(ONLY))
  .sort();

const totals = { ready: 0, draft: 0, author: 0, commands: 0 };
const perCourse = [];
const readyList = [];

for (const f of files) {
  const data = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  let labs = 0;
  const hits = [];
  for (const mod of data.modules || []) {
    for (const lesson of mod.lessons || []) {
      if (lesson.lab) { labs += 1; continue; }
      const content = String(lesson.content || '');
      const blocks = [...content.matchAll(/```([a-z0-9+#-]*)\r?\n([\s\S]*?)```/gi)]
        .map((b) => ({ lang: b[1].trim().toLowerCase(), text: b[2] }));
      const shell = blocks.filter((b) => SHELL.test(b.lang));
      const commands = shell.reduce((a, b) => a + commandsIn(b.text), 0);
      let hasOutput = false;
      for (let i = 0; i < blocks.length - 1; i += 1) {
        if (SHELL.test(blocks[i].lang) && looksLikeOutput(blocks[i + 1].lang, blocks[i + 1].text)) hasOutput = true;
      }
      const tasks = (lesson.tasks || []).map((t) => String(t.text || t));
      const commandTasks = tasks.filter((t) => COMMAND_TASK.test(t)).length;
      const handsOn = HANDS_ON.test(content);

      let kind = null;
      if (commands && hasOutput) kind = 'ready';
      else if (commands) kind = 'draft';
      else if (handsOn || commandTasks >= 2) kind = 'author';
      if (!kind) continue;
      totals[kind] += 1;
      totals.commands += commands;
      hits.push({ kind, sourceKey: lesson.source_key, title: lesson.title, module: mod.title, commands, commandTasks, handsOn });
      if (kind === 'ready') readyList.push({ file: f, ...hits[hits.length - 1] });
    }
  }
  if (hits.length) perCourse.push({ file: f, exam: data.exam, labs, hits });
}

perCourse.sort((a, b) => b.hits.length - a.hits.length);

if (JSON_OUT) {
  console.log(JSON.stringify({ totals, perCourse: perCourse.slice(0, 30), ready: readyList }, null, 2));
} else {
  console.log(`\nLab candidates across ${files.length} course file(s) - ${totals.ready + totals.draft + totals.author} lessons`);
  console.log(`  ready  ${String(totals.ready).padStart(5)}  shell commands AND a following block that reads as output`);
  console.log(`  draft  ${String(totals.draft).padStart(5)}  shell commands, expected output must be authored`);
  console.log(`  author ${String(totals.author).padStart(5)}  hands-on section or command-like tasks, commands must be written`);
  console.log(`  ${totals.commands} shell commands already sit in unlabbed lessons\n`);
  console.log('Top courses:');
  for (const c of perCourse.slice(0, 12)) {
    const by = { ready: 0, draft: 0, author: 0 };
    for (const h of c.hits) by[h.kind] += 1;
    console.log(`  ${String(c.file).padEnd(48)} ready ${by.ready} · draft ${by.draft} · author ${by.author}  (labs now: ${c.labs})`);
  }
  if (readyList.length) {
    console.log('\nReady to wrap as-is:');
    for (const r of readyList) console.log(`  ${r.file} :: ${r.sourceKey || '(no key)'} :: ${r.title}`);
  }
}

if (QUEUE) {
  fs.mkdirSync(QUEUE, { recursive: true });
  const entries = [];
  for (const c of perCourse) {
    for (const h of c.hits) {
      entries.push({
        course: c.file.replace(/\.json$/, ''),
        exam: c.exam || null,
        sourceKey: h.sourceKey || null,
        title: h.title,
        module: h.module,
        status: h.kind,
        shellCommands: h.commands,
        commandTasks: h.commandTasks,
        handsOnSection: h.handsOn,
      });
    }
  }
  const queueFile = path.join(QUEUE, 'labs.queue.json');
  fs.writeFileSync(queueFile, `${JSON.stringify({ generatedAt: new Date().toISOString(), totals, entries }, null, 2)}\n`);
  console.log(`\nQueue written: ${queueFile} (${entries.length} entries, ${Object.keys(perCourse).length} courses)`);
}

if (WRITE) {
  fs.mkdirSync(WRITE, { recursive: true });
  let written = 0;
  for (const c of perCourse) {
    const labs = {};
    for (const h of c.hits) {
      if (h.kind === 'author' || !h.sourceKey) continue;
      const data = JSON.parse(fs.readFileSync(path.join(COURSES, c.file), 'utf8'));
      const lesson = (data.modules || []).flatMap((m) => m.lessons || []).find((l) => l.source_key === h.sourceKey);
      const blocks = [...String(lesson?.content || '').matchAll(/```([a-z0-9+#-]*)\r?\n([\s\S]*?)```/gi)]
        .map((b) => ({ lang: b[1].trim().toLowerCase(), text: b[2] }));
      const code = blocks.filter((b) => SHELL.test(b.lang)).map((b) => b.text).join('\n\n');
      const outputs = [];
      for (let i = 0; i < blocks.length - 1; i += 1) {
        if (!SHELL.test(blocks[i].lang)) continue;
        outputs.push(looksLikeOutput(blocks[i + 1].lang, blocks[i + 1].text) ? blocks[i + 1].text.trim() : '');
      }
      labs[h.sourceKey] = {
        title: `Lab: ${h.title}`,
        shell_type: 'bash',
        arch_flow: [h.module, h.title, 'Run the commands', 'Verify the output'],
        code,
        // Empty means "author this": the sandbox prints nothing for that
        // command until a real transcript is written.
        output: outputs.join('\n\n'),
      };
    }
    if (!Object.keys(labs).length) continue;
    const name = `labs-draft.${c.file.replace(/\.json$/, '')}.mjs`;
    fs.writeFileSync(path.join(WRITE, name), `// Draft only - review every output before applying.\n// Generated by tools/lab-candidates.mjs from ${c.file}.\nexport const LABS = ${JSON.stringify(labs, null, 2)};\n`);
    written += 1;
  }
  console.log(`\nWrote ${written} draft batch file(s) to ${WRITE}`);
}
