// The Snowflake exam's real name.
//
// The registry entry "SF-CERT-ADV / Snowflake Certified Advanced" is a
// generic placeholder: Snowflake's catalogue has no exam by that name. The
// build agent checked the live catalogue and found the exam the entry was
// standing in for - the historical "Snowflake Certified Snowflake Engineer",
// which became "Snowflake Certified Data Engineer" and is now
// "SnowPro Advanced: Data Engineer (DEA-C02)".
//
// The catalogue and the registry now say what the exam actually is.
import fs from 'node:fs';
import path from 'node:path';

const catPath = path.join('seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const cat = JSON.parse(fs.readFileSync(catPath, 'utf8'));
const e = cat.find((x) => x.id === 'SF-CERT-ADV');
if (e) {
  e.name = 'Snowflake Certified Data Engineer (SnowPro Advanced: Data Engineer, DEA-C02)';
  e.code = 'DEA-C02';
  e.shortCode = 'DEA-C02';
  e.description = 'SnowPro Advanced: Data Engineer (DEA-C02). 65 questions, 115 minutes, 750/1000 to pass. SnowPro Core is a prerequisite.';
  e.studyGuideUrl = 'https://learn.snowflake.com/en/certifications/snowpro-advanced-dataengineer-C02/';
  e.domains = [
    { name: 'Data Movement', weight: '28%' },
    { name: 'Performance Optimization', weight: '19%' },
    { name: 'Storage and Data Protection', weight: '14%' },
    { name: 'Data Governance', weight: '14%' },
    { name: 'Data Transformation', weight: '25%' },
  ];
  fs.writeFileSync(catPath, JSON.stringify(cat, null, 2) + '\n');
  console.log(`SF-CERT-ADV: now "${e.name}" with ${e.domains.length} domains`);
}

const stPath = path.join('data', 'exam-status.json');
const st = JSON.parse(fs.readFileSync(stPath, 'utf8'));
st.exams = st.exams || {};
st.exams['SF-CERT-ADV'] = {
  ...(st.exams['SF-CERT-ADV'] || {}),
  vendor: 'Snowflake',
  status: 'current',
  name: 'Snowflake Certified Data Engineer (SnowPro Advanced: Data Engineer, DEA-C02)',
  source: 'https://learn.snowflake.com/en/certifications/',
  note: 'The registry name "Snowflake Certified Advanced" was a placeholder: Snowflake has no exam by that name. The exam covered here is SnowPro Advanced: Data Engineer (DEA-C02).',
};
fs.writeFileSync(stPath, JSON.stringify(st, null, 2) + '\n');
console.log('SF-CERT-ADV: recorded in the exam registry');
