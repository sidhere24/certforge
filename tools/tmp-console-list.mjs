import fs from 'node:fs';
import path from 'node:path';
const dir = 'seed/courses';
const CONSOLE = [
  /\b(admin center|admin console|management console|azure portal|aws console|google cloud console|google admin console|servicenow instance|cockpit)\b/i,
  /\b(identity|users|groups|storage|networking|compute|security|subscriptions?|resource|settings|console|vault|key vault|admin|tenant|organization)\s*>\s*\w/i,
  /\b(open|go to|navigate to|click|select|choose|press)\b[^.]{0,40}\b(panel|screen|blade|dashboard)\b/i,
  /\b(create|add|configure|set up|define|enable|disable|assign|deploy|upload|install|register|import|export)\b[^.]{0,60}\b(in|from|on)\b[^.]{0,30}\b(portal|console|admin|panel|dashboard|tenant)\b/i,
];
const needsConsole = (t) => CONSOLE.some((re) => re.test(String(t)));
const allowed = (t) => /free trial|free tier|trial account|sandbox|sample|documentation|docs|guide|page|article|read\b/i.test(String(t));
const out = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const t of l.tasks || []) {
        if (needsConsole(t) && !allowed(t)) out.push({ file: f, lesson: l.title, task: String(t) });
      }
    }
  }
}
console.log(JSON.stringify(out, null, 1));
console.error(`\n${out.length} items`);
