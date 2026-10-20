// Which terms are still undefined, and how often?
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { checkLesson, termsFor, isDefined } from './check-teaching-content.mjs';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
const published = new Set(db.prepare('SELECT slug FROM courses WHERE published = 1').all().map((r) => r.slug));
const termsFile = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'key-terms.json'), 'utf8'));

const counts = new Map();
const samples = new Map();
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  if (!published.has(j.slug)) continue;
  const exam = String(j.exam || '').toUpperCase();
  const terms = termsFor(exam, termsFile);
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      const content = String(l.content || '');
      for (const t of terms) {
        if (!new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(content)) continue;
        if (isDefined(content, t)) continue;
        counts.set(t, (counts.get(t) || 0) + 1);
        if (!samples.has(t)) samples.set(t, `${f.replace('.json', '')} > ${l.title.slice(0, 40)}`);
      }
    }
  }
}
const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
console.log(`${sorted.length} distinct terms are used and not defined:`);
for (const [t, n] of sorted.slice(0, 25)) console.log(`  ${String(n).padStart(3)}x  ${t.padEnd(38)} ${samples.get(t)}`);
db.close();
