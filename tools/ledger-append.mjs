import fs from 'node:fs';
const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
t += [
  '',
  '- WAVE 2 OPENED (user: "go"). 15 new exams registered across six new vendors:',
  '    CompTIA (CT-SEC-PLUS Security+, CT-NET-PLUS Network+, CT-CLOUD-PLUS Cloud+, CT-LINUX-PLUS, CT-DATASYS-PLUS, CT-AUTOOPS-PLUS - names taken from comptia.org/certifications, the 2026 role-based line-up), Red Hat (RHCSA EX294, RHCE EX294), Kubernetes (CKA, CKAD), HashiCorp (TF-ASSOC Terraform Associate), Snowflake (SF-CERT-ADV), Databricks (DBX-DE-PRO), and two more Microsoft role exams (AZ-305 Architect Expert, SC-400 Information Protection and Compliance Administrator).',
  '    Where a numeric exam code could not be confirmed from a vendor page, the entry says "confirm the current code on the vendor exam page" - the build agents verify currency as step 0, which has already caught three retirements (AZ-500, C_TAW12_750, ITIL 4 -> 5).',
  '- CCIE ENTRIES RETITLED: all six now carry their real written exam (CCIE-AUTO 350-901 AUTOCOR, CCIE-COL 350-801 CLCOR, CCIE-DC 350-601 DCCOR, CCIE-ENT 350-401 ENCOR, CCIE-SEC 350-701 SCOR, CCIE-SP 350-501 SPCOR) and say plainly that the written exam is the same exam as the matching CCNP, with the lab adding the design/build/troubleshooting scenarios.',
  '- NEW TOOL: tools/gen-kilo-prompt.mjs prints a drop-in Kilo build prompt for any catalogued exam (gen-kilo-prompt.mjs <CODE> | --wave2 | --queue). docs/KILO_BUILD_PROMPTS_3.md holds all fifteen wave-2 prompts, generated from the catalog so they never drift from it.',
  '- WAVE 2 BUILD AGENTS DISPATCHED: AZ-305, CT-SEC-PLUS, RHCSA.',
  '',
].join('\n');
fs.writeFileSync(f, t);
console.log('ledger updated');
