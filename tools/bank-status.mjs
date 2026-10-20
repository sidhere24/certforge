import fs from 'node:fs';
import path from 'node:path';
const dir = 'seed/courses';
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.') && !f.includes('.bak'));
const rows = [];
for (const f of files) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  const q = (j.modules || []).flatMap((m) => (m.lessons || [])).reduce((n, l) => n + (l.questions || []).length, 0);
  const lessons = (j.modules || []).flatMap((m) => (m.lessons || []));
  const mt = fs.statSync(path.join(dir, f)).mtime;
  rows.push({ f, q, slug: j.slug, exam: j.exam, source: j.source, mt });
}
rows.sort((a, b) => b.mt - a.mt);
console.log('--- 18 most recently changed banks ---');
for (const r of rows.slice(0, 18)) {
  console.log(`${r.mt.toISOString().slice(5, 16)}  ${String(r.q).padStart(4)}Q  ${r.f.padEnd(42)} exam=${String(r.exam).padEnd(10)} src=${r.source}`);
}
const low = rows.filter((r) => r.q < 165 && !/legacy|template|az-500|az-104/.test(r.f));
console.log(`\nbanks under 165 questions (excluding known ones): ${low.length}`);
for (const r of low) console.log(`  ${String(r.q).padStart(4)}Q ${r.f} (${r.source})`);
