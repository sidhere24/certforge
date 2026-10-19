import fs from 'node:fs';
let s = fs.readFileSync('docs/KILO_BUILD_PROMPTS.md', 'utf8');
const before = s;

s = s.replace('## 4. ABAP with SAP NetWeaver 7.5 (C_TAW12) → `seed/courses/sap-abap.json`',
  '## 4. SAP Back-End Developer - ABAP Cloud (C_ABAPD) → `seed/courses/sap-abapd.json`');
s = s.replace('BUILD: ABAP with SAP NetWeaver 7.5 (SAP certification C_TAW12)',
  'BUILD: SAP Certified Associate - Back-End Developer - ABAP Cloud (SAP certification C_ABAPD)');
s = s.replace('C:\\CertForge\\seed\\courses\\sap-abap.json   (create it - it does not exist)',
  'C:\\CertForge\\seed\\courses\\sap-abapd.json   (create it - it does not exist)');
s = s.replace(
  "Use SAP Learning's CURRENT official objectives for C_TAW12 (learning.sap.com)\n- the ABAP workbench, data types, internal tables, Open SQL, modularization,\n  ALV and the dictionary - and SAP's own documentation for every fact.\nConfirm the certification is still offered before you start.",
  "Use SAP Learning's CURRENT official objectives for C_ABAPD (learning.sap.com):\ncore ABAP principles, the ABAP Cloud programming model with Eclipse ADT, data\nmodelling and persistence, RAP and OData, and development and testing in\nABAP Cloud. Use SAP's own documentation for every fact. NOTE: the older\nC_TAW12_750 exam was retired by SAP on 31 July 2023 - do not build that one.");
s = s.replace('slug = "sap-abap" and exam = "SAP-ABAP"', 'slug = "sap-abapd" and exam = "SAP-ABAPD"');
s = s.replace('seed\\courses\\sap-abap.json --strict', 'seed\\courses\\sap-abapd.json --strict');
s = s.replace('node tools\\gold-check.mjs seed\\courses\\sap-abap.json', 'node tools\\gold-check.mjs seed\\courses\\sap-abapd.json');
s = s.replace("- **SAP-ABAP** — the SAP track's core technical exam, nothing built.",
  "- **SAP-ABAPD** — the SAP track's current ABAP exam (C_ABAPD). The older C_TAW12_750 was retired by SAP on 31 July 2023, so that is what we build instead.");
if (s !== before) { fs.writeFileSync('docs/KILO_BUILD_PROMPTS.md', s); console.log('Kilo prompt 4 retargeted to C_ABAPD'); }
else console.log('no change made - check the text');
