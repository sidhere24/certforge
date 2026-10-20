// Which queue entries does the watcher still consider unbuilt?
//
// The watcher decides the shutdown on the queue, so the queue and the library
// have to agree. Where a queue entry points at a slug that no file has, the
// exam is listed as unbuilt forever.
import fs from 'node:fs';
import path from 'node:path';

const COURSES = path.join(process.cwd(), 'seed', 'courses');
const q = JSON.parse(fs.readFileSync('data/content-queue.json', 'utf8'));
const list = Array.isArray(q) ? q : (q.queue || q.exams || []);

const files = new Map();
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json'))) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  const n = (j.modules || []).flatMap((m) => (m.lessons || []).flatMap((l) => l.questions || []).length);
  files.set(f.replace(/\.json$/, ''), n);
  if (j.slug) files.set(j.slug, n);
}
const byExam = new Map();
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json'))) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  const n = (j.modules || []).flatMap((m) => (m.lessons || []).flatMap((l) => l.questions || []).length);
  if (j.exam) byExam.set(String(j.exam).toUpperCase(), { slug: j.slug, n });
}

const missing = [];
for (const e of list) {
  // An entry marked sharedWith is covered by another course, and a retired
  // exam is never built.
  if (e.sharedWith || e.retired) continue;
  const slug = e.slug || e.courseSlug;
  const code = String(e.code || e.exam || e.id || '').toUpperCase();
  const bySlug = files.get(slug);
  const byCode = byExam.get(code);
  const n = bySlug ?? byCode?.n ?? 0;
  if (n < 150) missing.push({ code, slug, n, hasFile: !!bySlug, codeSlug: byCode?.slug });
}
console.log(`queue entries: ${list.length} | the watcher sees ${missing.length} unbuilt:\n`);
for (const m of missing) {
  console.log(`  ${String(m.code).padEnd(16)} slug ${String(m.slug).padEnd(46)} ${m.n}Q  file:${m.hasFile ? 'yes' : 'NO'}  exam file slug: ${m.codeSlug || '-'}`);
}
