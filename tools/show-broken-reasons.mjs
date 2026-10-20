import fs from 'node:fs';
import path from 'node:path';

const COURSES = path.join(process.cwd(), 'seed', 'courses');
for (const f of ['gcp-pdo.json', 'ai-200.json', 'rhcsa.json']) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  console.log(`\n=== ${f} ===`);
  let shown = 0;
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        for (const r of q.optionReasons || []) {
          const s = String(r);
          if (!/[.!?:;)"']\s*$/.test(s.trim()) && shown < 3) {
            console.log(`  [${s.length}c] ${JSON.stringify(s)}`);
            shown += 1;
          }
        }
      }
    }
  }
}
