// The last checklist item is 229 characters - nine over the limit. It is
// trimmed to its instruction, losing the explanatory tail but keeping the
// action.
import fs from 'node:fs';

const file = 'seed/courses/sf-pdi.json';
const j = JSON.parse(fs.readFileSync(file, 'utf8'));

for (const m of j.modules || []) {
  for (const l of m.lessons || []) {
    if (!/^2\.5\s/.test(l.title)) continue;
    l.tasks = (l.tasks || []).map((t) => {
      if (t.length <= 220) return t;
      // Cut at the last sentence boundary that fits.
      const parts = t.split(/(?<=\.)\s+/);
      let out = '';
      for (const p of parts) {
        if ((out + ' ' + p).trim().length > 215) break;
        out = (out ? `${out} ` : '') + p;
      }
      return (out || t.slice(0, 215)).replace(/[,;:]\s*$/, '.');
    });
    console.log(`"${l.title}": longest is now ${Math.max(...l.tasks.map((x) => x.length))}c`);
  }
}
fs.writeFileSync(file, JSON.stringify(j, null, 2) + '\n');
