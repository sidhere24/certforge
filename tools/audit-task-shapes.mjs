import fs from 'node:fs';
import path from 'node:path';

const COURSES = path.join(process.cwd(), 'seed', 'courses');
const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.'));
const shapes = new Map();
let objects = 0, strings = 0;
const samples = [];
for (const f of files) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const t of l.tasks || []) {
        if (typeof t === 'object' && t !== null) {
          objects += 1;
          const keys = Object.keys(t).sort().join(',');
          shapes.set(keys, (shapes.get(keys) || 0) + 1);
          if (samples.length < 3) samples.push({ file: f, lesson: l.title, task: t });
        } else strings += 1;
      }
    }
  }
}
console.log(`tasks: ${strings} plain strings, ${objects} objects`);
console.log('object shapes:');
for (const [k, v] of shapes) console.log(`  {${k}} x${v}`);
for (const s of samples) console.log(`\n${s.file} > ${s.lesson}\n${JSON.stringify(s.task, null, 1)}`);
