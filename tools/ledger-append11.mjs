// Append the closing entry to the ledger.
import fs from 'node:fs';

const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
const before = t.length;

t += `
## Every exam is built

The last five banks came in, and the queue is closed:
- HashiCorp Terraform Associate (004, Terraform 1.12): 192 questions, gold.
  The agent found the certification URL we had on file now 404s and that the
  003 page is retired.
- Snowflake: 198 questions, gold. THERE IS NO EXAM CALLED "Snowflake
  Certified Advanced" - the catalogue entry was a generic placeholder. The
  exam it stood in for is SnowPro Advanced: Data Engineer (DEA-C02), which is
  what the bank is now, and the registry says so.
- SAP ABAP: 200 questions, gold. The exam our catalogue named (C_TAW12_750)
  was retired on 31 July 2023; the current one is C_ABAPD, Back-End Developer
  - ABAP Cloud, a system-based assessment.
- Oracle AI Database Administration Professional: 200 questions, gold. 1Z0-1067
  is NOT the DBA exam - it is the OCI Cloud Operations Professional. The DBA
  exam is 1Z0-183. The registry was wrong and is now right.
- SAP S/4HANA Financial Accounting (C_TS4FI): 200 questions, gold. The
  multiple-choice exam the catalogue named has been superseded by a
  system-based assessment.

92 of 92 exams now have a real bank.

THE FINAL NUMBERS
- 75 published courses, 17,713 questions, 1,220 lessons.
- 1,004 lessons with a walkthrough video.
- 4,062 cards in Recall, built from the lessons' own key terms.
- 380 exam domains, 288 of them carrying the vendor's own weight.
- The teaching gate: every lesson on the site passes it. The strict
  validator: 0 errors. No duplicated options anywhere. Nine case studies,
  all clean. No question with an out-of-range answer index.
`;

fs.writeFileSync(f, t);
console.log(`ledger updated (+${t.length - before} characters)`);
