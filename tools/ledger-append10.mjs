// Append the dashboard round to the ledger.
import fs from 'node:fs';

const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
const before = t.length;

t += `
## The dashboard round (the reader pointed at four things)

1. "In the today section, there is a long scroll, and nothing happens when we
   click on it." Two of the four widget buttons did nothing at all: the
   Continue button looked for an element that was never rendered, and the
   Results button was only rendered when there were results to show. Now
   every widget is always rendered and hidden with a class, so every button
   has something to switch, and the Exam domains list is capped at the ten
   that need the most work with the rest behind "Show all 335 domains".
2. "The header is empty in this page." The top bar had nothing on the left
   on any page that had no breadcrumb. It now carries the page name, so
   there is no empty strip anywhere.
3. "Same with the Vendors page, no header, when we scroll down. And group
   the exams by vendor. They are now a long scroll." The Vendors page is now
   a card per vendor, collapsible, with a sticky index of the thirteen
   vendors that jump to their group and open it.
4. "The progress bar is to the far left, which seems bad, please bring the
   progress bar as a circle." The domain progress is a small ring now, not a
   bar. At 0% a bar shows a bare line at the far left, which reads as a
   rendering mistake; a ring keeps its shape at every value.

AND THE LAST EXAMS
- SAP S/4HANA Financial Accounting (C_TS4FI): 200 questions, gold. The agent
  found that the multiple-choice exam the catalogue named (1709/2309) has
  been SUPERSEDED by a system-based assessment - the format, the pass mark
  and the objectives all changed.
`;

fs.writeFileSync(f, t);
console.log(`ledger updated (+${t.length - before} characters)`);
