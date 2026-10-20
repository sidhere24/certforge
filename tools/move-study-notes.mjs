// Move the study notes that an earlier run wrote into the prose into the
// notes field, where the page can give them their own panel.
import fs from 'node:fs';
import path from 'node:path';

const COURSES = path.join(process.cwd(), 'seed', 'courses');
let moved = 0;
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.'))) {
  const p = path.join(COURSES, f);
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  let changed = false;
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      const content = String(l.content || '');
      const m2 = content.match(/##\s*study notes\s*\n([\s\S]*)$/i);
      if (!m2) continue;
      if (!l.notes || !String(l.notes).trim()) l.notes = m2[1].trim();
      l.content = content.slice(0, m2.index).replace(/\s+$/, '');
      changed = true;
      moved += 1;
    }
  }
  if (changed) fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
}
console.log(`study notes moved out of the prose: ${moved}`);
