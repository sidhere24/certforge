import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');

// Check OKTA-OCP
const oktaDb = db.prepare(`
  SELECT l.id, l.title 
  FROM lessons l 
  JOIN modules m ON l.module_id = m.id 
  JOIN courses c ON m.course_id = c.id 
  WHERE c.exam_id = 'OKTA-OCP' 
  ORDER BY l.id
`).all();
const oktaSeed = JSON.parse(fs.readFileSync('seed/courses/okta-ocp.json', 'utf8'));
const oktaSeedLessons = oktaSeed.modules.flatMap(m => m.lessons.map(l => l.title));
console.log('OKTA-OCP: db has', oktaDb.length, 'seed has', oktaSeedLessons.length);
let oktaMatch = 0;
for (let i = 0; i < oktaDb.length; i++) {
  if (oktaDb[i]?.title === oktaSeedLessons[i]) oktaMatch++;
  else console.log('Mismatch at', i, oktaDb[i]?.title, 'vs', oktaSeedLessons[i]);
}
console.log('OKTA-OCP titles match exactly:', oktaMatch === oktaDb.length);

// Check ITIL4-FDN
const itilDb = db.prepare(`
  SELECT l.id, l.title 
  FROM lessons l 
  JOIN modules m ON l.module_id = m.id 
  JOIN courses c ON m.course_id = c.id 
  WHERE c.exam_id = 'ITIL4-FDN' 
  ORDER BY l.id
`).all();
const itilSeed = JSON.parse(fs.readFileSync('seed/courses/itil4-fdn.json', 'utf8'));
const itilSeedLessons = itilSeed.modules.flatMap(m => m.lessons.map(l => l.title));
console.log('ITIL4-FDN: db has', itilDb.length, 'seed has', itilSeedLessons.length);
let itilMatch = 0;
for (let i = 0; i < itilDb.length; i++) {
  if (itilDb[i]?.title === itilSeedLessons[i]) itilMatch++;
  else console.log('Mismatch at', i, itilDb[i]?.title, 'vs', itilSeedLessons[i]);
}
console.log('ITIL4-FDN titles match exactly:', itilMatch === itilDb.length);
