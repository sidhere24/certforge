// Compare two versions of a course file lesson by lesson: how many questions
// each has, and which prompts disappeared.
import fs from 'node:fs';

const load = (f) => {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const lessons = [];
  for (const m of j.modules || []) for (const l of m.lessons || []) {
    lessons.push({ title: l.title, module: m.title, prompts: (l.questions || []).map((q) => (q.prompt || '').trim()) });
  }
  return { title: j.title, exam: j.exam, lessons, total: lessons.reduce((a, l) => a + l.prompts.length, 0) };
};

const before = load(process.argv[2]);
const after = load(process.argv[3]);
console.log(`before: ${before.total} questions in ${before.lessons.length} lessons`);
console.log(`after : ${after.total} questions in ${after.lessons.length} lessons`);
let lost = 0;
for (const b of before.lessons) {
  const a = after.lessons.find((x) => x.title === b.title);
  if (!a) { console.log(`  LESSON GONE: ${b.module} > ${b.title} (${b.prompts.length} Q lost)`); lost += b.prompts.length; continue; }
  const missing = b.prompts.filter((p) => !a.prompts.includes(p));
  if (missing.length) {
    console.log(`  ${b.module} > ${b.title}: ${b.prompts.length} -> ${a.prompts.length} (${missing.length} missing)`);
    lost += missing.length;
  }
}
const extra = after.lessons.filter((a) => !before.lessons.find((b) => b.title === a.title));
for (const e of extra) console.log(`  NEW LESSON: ${e.module} > ${e.title} (${e.prompts.length} Q)`);
console.log(`\ntotal questions lost: ${lost}`);
