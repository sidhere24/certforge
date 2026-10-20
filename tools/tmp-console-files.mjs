import fs from 'node:fs';
import path from 'node:path';
const dir = 'seed/courses';
const CONSOLE = [
  /\b(admin center|admin console|management console|azure portal|aws console|google cloud console|cockpit|service now instance)\b/i,
  /\b(identity|users|groups|storage|networking|compute|security|subscriptions?|resource|settings|console|vault|key vault|admin)\s*>\s*\w/i,
  /\b(open|go to|navigate to|click|select|choose|press)\b[^.]{0,40}\b(panel|page|screen|blade|tab)\b/i,
  /\b(create|add|configure|set up|define|enable|disable|assign|deploy|upload|install|register|import|export)\b[^.]{0,60}\b(in|from|on)\b[^.]{0,30}\b(portal|console|admin|panel|dashboard|tenant)\b/i,
];
const needsConsole = (t) => CONSOLE.some((re) => re.test(String(t)));
const out = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  let n = 0;
  let lessons = 0;
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      const bad = (l.tasks || []).filter(needsConsole);
      if (bad.length) { n += bad.length; lessons++; }
    }
  }
  if (n) out.push({ f, n, lessons });
}
out.sort((a, b) => b.n - a.n);
console.log(`files with console tasks: ${out.length}, items: ${out.reduce((s, x) => s + x.n, 0)}`);
for (const o of out) console.log(`${String(o.n).padStart(3)} items in ${String(o.lessons).padStart(2)} lessons  ${o.f}`);
