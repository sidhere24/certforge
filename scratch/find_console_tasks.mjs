import fs from 'node:fs';
import path from 'node:path';

const COURSES = path.join(process.cwd(), 'seed', 'courses');
const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();

const CONSOLE = [
  /\b(admin center|admin console|management console|azure portal|aws console|google cloud console|google admin console|servicenow instance|cockpit)\b/i,
  /\b(identity|users|groups|storage|networking|compute|security|subscriptions?|resource|settings|console|vault|key vault|admin|tenant|organization)\s*>\s*\w/i,
  /\b(open|go to|navigate to|click|select|choose|press)\b[^.]{0,40}\b(panel|screen|blade|dashboard)\b/i,
  /\b(create|add|configure|set up|define|enable|disable|assign|deploy|upload|install|register|import|export)\b[^.]{0,60}\b(in|from|on)\b[^.]{0,30}\b(portal|console|admin|panel|dashboard|tenant)\b/i,
];

const DOABLE = /free trial|free tier|trial account|trial tenant|sandbox|documentation|docs|guide|page|article|example/i;

const list = [];
for (const f of files) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const t of l.tasks || []) {
        if (!CONSOLE.some((re) => re.test(String(t)))) continue;
        if (DOABLE.test(String(t))) continue;
        list.push({ file: f, lesson: l.title, task: String(t) });
      }
    }
  }
}

console.log('Total console tasks:', list.length);
console.log(JSON.stringify(list, null, 2));
