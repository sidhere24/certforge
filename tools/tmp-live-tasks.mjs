import { all } from '../src/db.js';
const CONSOLE = [
  /\b(admin center|admin console|management console|azure portal|aws console|google cloud console|google admin console|servicenow instance|cockpit)\b/i,
  /\b(identity|users|groups|storage|networking|compute|security|subscriptions?|resource|settings|console|vault|key vault|admin|tenant|organization)\s*>\s*\w/i,
  /\b(open|go to|navigate to|click|select|choose|press)\b[^.]{0,40}\b(panel|screen|blade|dashboard)\b/i,
  /\b(create|add|configure|set up|define|enable|disable|assign|deploy|upload|install|register|import|export)\b[^.]{0,60}\b(in|from|on)\b[^.]{0,30}\b(portal|console|admin|panel|dashboard|tenant)\b/i,
];
const DOABLE = /free trial|free tier|trial account|trial tenant|sandbox|documentation|docs|guide|page|article|example/i;
const rows = all(`SELECT c.slug, l.title AS lesson, t.text FROM lesson_tasks t
  JOIN lessons l ON l.id=t.lesson_id JOIN modules m ON m.id=l.module_id JOIN courses c ON c.id=m.course_id`);
for (const r of rows) {
  const s = String(r.text);
  if (CONSOLE.some((re) => re.test(s)) && !DOABLE.test(s)) console.log(`[${r.slug}] ${r.lesson}\n   ${s}`);
}
