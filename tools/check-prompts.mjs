// ===========================================================================
//  Do the prompt documents actually fill in?
//
//      node tools/check-prompts.mjs
//
//  Every prompt document holds a block wrapped in BEGIN/END comments with a
//  fenced code block inside. tools/generate-content.mjs fills the {{...}}
//  placeholders in that block before sending it, and throws if any survive.
//
//  This runs the real fill path over every block in every document and checks
//  the result is something a model could actually act on. It exists because a
//  prompt pasted with the placeholders still in it costs a whole turn - the
//  model cannot know which exam to build and must not guess one. That has
//  already happened once.
//
//  Exit code 0 when every block fills cleanly, 1 when one does not.
// ===========================================================================

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const RUNNER = path.join(ROOT, 'tools', 'generate-content.mjs');

let passed = 0;
const failures = [];
function check(name, ok, detail = '') {
  if (ok) { passed += 1; console.log(`  ok   ${name}`); } else {
    failures.push(`${name}${detail ? ` - ${detail}` : ''}`);
    console.log(`  FAIL ${name}${detail ? ` - ${detail}` : ''}`);
  }
}

// Fill one block and hand back the text. Spawned rather than imported: the
// runner does its work at import time (it opens a log file and parses argv),
// so importing it from here would run a second copy of it.
function fill({ doc, block = '', exams = '', extra = [] }) {
  const args = [RUNNER, `--prompt=${doc}`, '--print-prompt'];
  if (block) args.push(`--prompt-block=${block}`);
  if (exams) args.push('--exams', exams);
  args.push(...extra);
  const res = spawnSync(process.execPath, args, { cwd: ROOT, encoding: 'utf8' });
  return { code: res.status, out: res.stdout || '', err: res.stderr || '' };
}

// The blocks that exist today, and an exam to fill each with. The code matters:
// AWS shorthand (SAA-C03) and Microsoft codes exercise different vendor paths.
const BLOCKS = [
  {
    doc: 'docs/EXAM_AFTER_EXAM_PROMPT.md',
    block: 'EXAM AFTER EXAM (all models)',
    exams: '',
    expect: { mode: 'CHAT', guard: true, queue: true },
  },
  {
    doc: 'docs/EXAM_AFTER_EXAM_PROMPT.md',
    block: 'EXAM AFTER EXAM (all models)',
    exams: 'MS-102',
    expect: { mode: 'CHAT', guard: true, header: 'MS-102' },
  },
  {
    doc: 'docs/KNOWLEDGE_BANK_PROMPT.md',
    block: 'CAMPAIGN PROMPT (Gemini)',
    exams: 'MS-102',
    expect: { mode: 'CHAT' },
  },
  {
    doc: 'docs/RESEARCH_CRAWL_PROMPT.md',
    block: 'RESEARCH PROMPT (Gemini)',
    exams: 'SC-300',
    expect: { guard: true },
  },
  {
    doc: 'docs/RESEARCH_CRAWL_PROMPT.md',
    block: 'RESEARCH PROMPT (other models)',
    exams: 'CLF-C02',
    expect: { guard: true },
  },
  {
    doc: 'docs/STUDY_GUIDE_PROMPT.md',
    block: 'STUDY GUIDE PROMPT (Gemini)',
    exams: 'AZ-900',
    expect: {},
  },
];

console.log('');

// --- the real documents ------------------------------------------------------
for (const b of BLOCKS) {
  const label = `${path.basename(b.doc)} :: ${b.block}${b.exams ? ` (${b.exams})` : ''}`;
  const { code, out, err } = fill(b);
  if (code !== 0) {
    check(label, false, `the run exited ${code}: ${(err || out).trim().split('\n').slice(-2).join(' ')}`);
    continue;
  }
  const problems = [];
  const leftover = [...new Set(out.match(/\{\{[^}]+\}\}/g) || [])];
  if (leftover.length) problems.push(`still holds a placeholder: ${leftover.join(', ')}`);
  if (out.trim().length < 400) problems.push(`only ${out.trim().length} chars came back`);
  if (!out.includes('Exam:') && b.doc.includes('EXAM_AFTER_EXAM')) problems.push('no Exam: header');
  if (b.expect.mode && !new RegExp(`MODE:\\s+${b.expect.mode}\\b`).test(out)) {
    problems.push(`does not say MODE: ${b.expect.mode}`);
  }
  // The guard is the thing that stops a raw copy of the template being used. It only works if
  // it survives filling, so with a filled header the guard must still be readable.
  if (b.expect.guard && !/IS THE HEADER FILLED IN/i.test(out)) problems.push('lost the header guard');
  if (b.expect.header) {
    const m = /^\s*Exam:\s*(\S+)/m.exec(out);
    if (!m || m[1] !== b.expect.header) problems.push(`header says ${m ? m[1] : 'nothing'}`);
  }
  if (b.expect.queue) {
    // The running order must be there and must carry slugs - the prompt copies the slug to
    // stop a made-up name writing a second course instead of updating the real one.
    const listed = (out.match(/^\s+\d+\.\s+[A-Z0-9-]+\s+\|/gm) || []).length;
    if (listed < 1) problems.push('the running order is empty or unreadable');
    else if (!/slug: /.test(out)) problems.push('the running order has no slugs');
  }
  check(`${label} - fills, ${out.trim().length} chars`, problems.length === 0, problems.join('; '));
}

// --- the head of the running order is what the header names ------------------
{
  const { code, out } = fill({ doc: 'docs/EXAM_AFTER_EXAM_PROMPT.md', block: 'EXAM AFTER EXAM (all models)' });
  const head = /^\s+1\.\s+([A-Z0-9-]+)\s+\|/m.exec(out);
  const header = /^\s*Exam:\s+(\S+)/m.exec(out);
  check('with no exam named, the header is the first exam in the running order',
    code === 0 && Boolean(head) && Boolean(header) && head[1] === header[1],
    `list starts at ${head ? head[1] : 'nothing'}, header says ${header ? header[1] : 'nothing'}`);
}

// --- a document that grows an unknown placeholder must stop the run ----------
{
  const tmp = path.join(os.tmpdir(), `certforge-prompt-check-${process.pid}`);
  fs.mkdirSync(tmp, { recursive: true });
  const doc = path.join(tmp, 'bad-prompt.md');
  fs.writeFileSync(doc, [
    '# a deliberately broken prompt',
    '',
    '<!-- BEGIN BROKEN (Gemini) -->',
    '```',
    'Exam: {{EXAM_CODE}}',
    'This block contains {{A_PLACEHOLDER_NOBODY_ADDED_TO_FILLPROMPT}} and must not be sent.',
    '```',
    '<!-- END BROKEN (Gemini) -->',
    '',
  ].join('\n'), 'utf8');
  const { code, err, out } = fill({ doc });
  check('an unknown placeholder stops the run instead of being sent',
    code !== 0 && /unfilled placeholder/i.test(`${err}${out}`),
    `exited ${code}`);
  fs.rmSync(tmp, { recursive: true, force: true });
}

console.log(`\n  ${passed} passed, ${failures.length} failed.\n`);
if (failures.length) {
  for (const f of failures) console.log(`  FAIL ${f}`);
  process.exit(1);
}
