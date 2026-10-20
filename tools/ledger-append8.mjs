// Append the build round to the ledger.
import fs from 'node:fs';

const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
const before = t.length;

t += `
## The build round (workers on the remaining exams)

THE QUESTION WAS: "can you assign the Snowflake exams to other worker". Five
build agents are on the last exams:
- Snowflake Certified Advanced (SF-CERT-ADV)
- SAP S/4HANA Financial Accounting (SAP-FIN)
- SAP ABAP Developer (SAP-ABAPD)
- Oracle Database Administrator Professional (OR-OCAAP-1067)
- HashiCorp Terraform Associate (TF-ASSOC)

WHAT LANDED IN THE MEANTIME
- Databricks Data Engineer Professional: 200 questions, gold. The agent found
  that Databricks' own certification page still shows a STALE ten-domain
  outline while the exam guide PDF (9 October 2026) is the real one - it built
  to the guide.
- Salesforce Platform Developer I: 219 questions, gold, and it caught that our
  catalog still carried the old 20/30/25/25 weights and a study-guide URL that
  404s. Both are fixed (27/28/25/20, and the live URL).
- ServiceNow CSA: 183 questions, gold.
- AWS: the two exam codes that changed are relabelled rather than built twice
  - SAP-C02 becomes SAP-C03 (live 17 Nov 2026) and DVA-C02 becomes DVA-C03
  (live 1 Dec 2026). The catalog's successor entries had no domains, which is
  why their weights could never be published; they are filled in now.
  DOP-C02 is still current, so that bank is untouched.

THE STATE
- 65 of the 92 exams now have a real bank. The 5 that do not are the 5 that
  are being built right now.
- 355 exam domains, 266 of them carrying the vendor's own weight.
- The teaching gate: 926 of 927 lessons pass; the one that does not is in a
  bank that is being written.
`;

fs.writeFileSync(f, t);
console.log(`ledger updated (+${t.length - before} characters)`);
