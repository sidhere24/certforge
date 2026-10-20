// How many checklist items assume a console the learner does not have?
//
// The product's own contract says the learner has "no access to the product's
// console, and no budget for one". The checklist says otherwise: "Open
// Identity > Groups > New group, create a group named 'Contoso Support'" -
// which is a walkthrough of the vendor's console, and something the learner
// cannot do without a tenant.
//
// This counts the items that send the learner into a product.
import fs from 'node:fs';
import path from 'node:path';

const COURSES = path.join(process.cwd(), 'seed', 'courses');
const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();

// A task that walks the learner through a product: a menu path, a portal, a
// console, a "create/save/click" instruction.
//
// The pattern has to be about an INSTRUCTION, not a mention. "Read the Azure
// portal documentation page and note the default tier" is a task the learner
// can do; "Open the Azure portal, create a cache and note the tier" is not.
// An earlier version of this counted every task that mentioned a portal and
// reported 306 defects, of which most were tasks the learner could do. The
// list below is the same one the repair tool uses, so the number means the
// same thing on both sides.
const CONSOLE = [
  /\b(admin center|admin console|management console|azure portal|aws console|google cloud console|google admin console|servicenow instance|cockpit)\b/i,
  /\b(identity|users|groups|storage|networking|compute|security|subscriptions?|resource|settings|console|vault|key vault|admin|tenant|organization)\s*>\s*\w/i,
  // "Open the <product> console" is a console task; "open the exam guide page"
  // is a reading task, so the bare word "page" is not enough on its own.
  /\b(open|go to|navigate to|click|select|choose|press)\b[^.]{0,40}\b(panel|screen|blade|dashboard)\b/i,
  /\b(create|add|configure|set up|define|enable|disable|assign|deploy|upload|install|register|import|export)\b[^.]{0,60}\b(in|from|on)\b[^.]{0,30}\b(portal|console|admin|panel|dashboard|tenant)\b/i,
];

// A task that names a free trial, the vendor's own documentation, or a
// sandbox is a task the learner CAN do: the contract allows a free trial, a
// documentation page and a vendor sample. Only a task that needs a tenant
// the learner does not have is a defect.
const DOABLE = /free trial|free tier|trial account|trial tenant|sandbox|documentation|docs|guide|page|article|example/i;

let total = 0;
let consoleish = 0;
let doable = 0;
const worst = [];
for (const f of files) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const t of l.tasks || []) {
        total += 1;
        if (!CONSOLE.some((re) => re.test(String(t)))) continue;
        if (DOABLE.test(String(t))) { doable += 1; continue; }
        consoleish += 1;
        if (worst.length < 10) worst.push(`${f.replace('.json', '')}: ${String(t).slice(0, 90)}`);
      }
    }
  }
}
console.log(`checklist items: ${total} | that need a tenant the learner does not have: ${consoleish} (${((consoleish / total) * 100).toFixed(1)}%)`);
console.log(`(a further ${doable} mention a console but are done in a free trial or from the vendor's own documentation, which the contract allows)`);
if (!consoleish) {
  console.log('\nNo checklist item needs an account the learner does not have.');
  process.exit(0);
}
console.log('\nexamples:');
for (const w of worst) console.log('  ' + w);
