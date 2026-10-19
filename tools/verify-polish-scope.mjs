// Prove that a polish changed ONLY quiz text - and that no lesson, module,
// curriculum text, task, interview, doc link or answer key moved.
//
// Usage: node tools/verify-polish-scope.mjs <beforeFile> <afterFile>
//        node tools/verify-polish-scope.mjs --git <file>   (uses the previous
//        git revision of the file as the "before")
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const QUESTION_FIELDS = ['prompt', 'options', 'correct', 'difficulty', 'explanation', 'optionReasons', 'source'];

function load(file) {
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  const structure = [];
  const questions = [];
  for (const m of j.modules || []) {
    structure.push({ kind: 'module', title: m.title, summary: m.summary || '' });
    for (const l of m.lessons || []) {
      structure.push({
        kind: 'lesson',
        title: l.title,
        overview: l.overview || '',
        content: l.content || '',
        doc_url: l.doc_url || '',
        doc_label: l.doc_label || '',
        est_minutes: l.est_minutes ?? null,
        tasks: JSON.stringify(l.tasks || []),
        interview: JSON.stringify(l.interview || []),
        screenshotPlan: JSON.stringify(l.screenshotPlan || []),
        source_key: l.source_key || '',
      });
      for (const q of l.questions || []) questions.push(q);
    }
  }
  const top = { ...j };
  delete top.modules;
  return { structure, questions, top };
}

const args = process.argv.slice(2);
let beforePath = null;
let afterPath = null;
if (args[0] === '--git') {
  afterPath = path.resolve(args[1]);
  const log = execSync(`git log --format=%H -- ${args[1]}`, { cwd: process.cwd() }).toString().trim().split('\n');
  const prev = log[1];
  if (!prev) { console.error('no earlier revision in git for this file'); process.exit(2); }
  beforePath = path.join(process.cwd(), 'data', '.git-before-check.json');
  fs.writeFileSync(beforePath, execSync(`git show ${prev}:${args[1]}`, { cwd: process.cwd(), maxBuffer: 1e9 }));
  console.log(`comparing against git revision ${prev.slice(0, 8)}`);
} else {
  beforePath = args[0];
  afterPath = args[1];
}

const before = load(beforePath);
const after = load(afterPath);

let problems = 0;
const cmp = (label, a, b) => {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    problems += 1;
    console.log(`  CHANGED ${label}`);
    const sa = JSON.stringify(a); const sb = JSON.stringify(b);
    console.log(`    before: ${String(sa).slice(0, 120)}`);
    console.log(`    after : ${String(sb).slice(0, 120)}`);
  }
};

console.log('top-level keys:');
cmp('top-level metadata', before.top, after.top);

console.log('curriculum structure (module/lesson titles, content, tasks, interview, doc links):');
const keys = new Set([...before.structure.map((s) => JSON.stringify(s)), ...after.structure.map((s) => JSON.stringify(s))]);
const beforeMap = new Map(before.structure.map((s) => [`${s.kind}|${s.title}`, s]));
const afterMap = new Map(after.structure.map((s) => [`${s.kind}|${s.title}`, s]));
for (const key of new Set([...beforeMap.keys(), ...afterMap.keys()])) {
  const b = beforeMap.get(key);
  const a = afterMap.get(key);
  if (!b) { problems += 1; console.log(`  ADDED ${key}`); continue; }
  if (!a) { problems += 1; console.log(`  REMOVED ${key}`); continue; }
  for (const f of ['summary', 'overview', 'content', 'doc_url', 'doc_label', 'est_minutes', 'tasks', 'interview', 'screenshotPlan', 'source_key']) {
    if (f in b) cmp(`${key} ${f}`, b[f], a[f]);
  }
}

console.log('question count:', before.questions.length, '->', after.questions.length);
if (before.questions.length !== after.questions.length) problems += 1;

let correctChanged = 0;
let difficultyChanged = 0;
for (let i = 0; i < Math.min(before.questions.length, after.questions.length); i += 1) {
  const b = before.questions[i];
  const a = after.questions[i];
  if (String(b.correct) !== String(a.correct)) { correctChanged += 1; problems += 1; console.log(`  #${i} correct index changed ${b.correct} -> ${a.correct}`); }
  if (String(b.difficulty) !== String(a.difficulty)) { difficultyChanged += 1; problems += 1; console.log(`  #${i} difficulty changed ${b.difficulty} -> ${a.difficulty}`); }
  if ((b.options || []).length !== (a.options || []).length) { problems += 1; console.log(`  #${i} option count changed`); }
}
console.log(`correct index changed on ${correctChanged} question(s); difficulty changed on ${difficultyChanged}`);

console.log(problems === 0
  ? '\nPASS: only quiz text changed. Curriculum, structure and answer keys are untouched.'
  : `\nFAIL: ${problems} structural change(s) outside the quiz text.`);
process.exit(problems === 0 ? 0 : 1);
