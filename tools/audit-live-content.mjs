import { all } from '../src/db.js';
// The live database, checked against the same rules the file audit uses.
const COMPLETE = /[.!?:;)"']\s*$/;
const CONSOLE = [
  /\b(admin center|admin console|management console|azure portal|aws console|google cloud console|google admin console|servicenow instance|cockpit)\b/i,
  /\b(identity|users|groups|storage|networking|compute|security|subscriptions?|resource|settings|console|vault|key vault|admin|tenant|organization)\s*>\s*\w/i,
  /\b(open|go to|navigate to|click|select|choose|press)\b[^.]{0,40}\b(panel|screen|blade|dashboard)\b/i,
  /\b(create|add|configure|set up|define|enable|disable|assign|deploy|upload|install|register|import|export)\b[^.]{0,60}\b(in|from|on)\b[^.]{0,30}\b(portal|console|admin|panel|dashboard|tenant)\b/i,
];
const DOABLE = /free trial|free tier|trial account|trial tenant|sandbox|documentation|docs|guide|page|article|example/i;

let reasons = 0;
let truncated = 0;
for (const r of all(`SELECT option_reasons FROM questions WHERE option_reasons <> '[]'`)) {
  for (const x of JSON.parse(r.option_reasons || '[]')) {
    reasons += 1;
    const s = String(x).trim();
    if (s && !COMPLETE.test(s)) truncated += 1;
  }
}
let tasks = 0;
let consoleTasks = 0;
for (const t of all('SELECT text FROM lesson_tasks')) {
  tasks += 1;
  const s = String(t.text);
  if (CONSOLE.some((re) => re.test(s)) && !DOABLE.test(s)) consoleTasks += 1;
}
console.log(`live option reasons: ${reasons} | truncated: ${truncated}`);
console.log(`live checklist items: ${tasks} | that need a tenant the learner does not have: ${consoleTasks}`);
