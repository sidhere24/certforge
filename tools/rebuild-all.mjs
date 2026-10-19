// Rebuild every published course from its course file, so the live site stops
// serving the thin legacy lessons that sat next to the new ones.
//
// A course with no file on disk is reported, not touched.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');

const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
const courses = db.prepare('SELECT id, slug, exam_id, published FROM courses ORDER BY published DESC, slug').all();
db.close();

// The file that owns each slug.
const bySlug = new Map();
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.'))) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  const slug = j.slug || path.basename(f, '.json');
  bySlug.set(slug, f);
  bySlug.set(path.basename(f, '.json'), f);
}

let rebuilt = 0, noFile = 0, removed = 0;
const report = [];
for (const c of courses) {
  const file = bySlug.get(c.slug);
  if (!file) {
    noFile += 1;
    report.push(`  NO FILE   ${c.slug} (${c.published ? 'published' : 'hidden'})`);
    continue;
  }
  const out = execFileSync(process.execPath, ['tools/publish-exam.mjs', `--file=seed/courses/${path.basename(file)}`, '--rebuild'], {
    cwd: ROOT, encoding: 'utf8',
  });
  const line = (out.split('\n').find((l) => l.includes('rebuilt') || l.includes('created')) || '').trim();
  const m = line.match(/(\d+) legacy lesson\(s\) and (\d+) module\(s\) removed/);
  if (m) removed += Number(m[1]);
  rebuilt += 1;
  report.push(`  ${line.replace(/^\s*[~+]\s*/, '')}`);
}

console.log(report.join('\n'));
console.log(`\n${rebuilt} course(s) rebuilt | ${removed} legacy lesson(s) removed | ${noFile} course(s) with no file on disk`);
