import { all } from '../src/db.js';
const ids = ['JEE-MAIN', 'BITSAT', 'CAT', 'CUET-UG', 'UCAT', 'GAMSAT', 'NMAT', 'GATE-CS', 'GATE-DA', 'GATE-EC', 'GATE-ME', 'GATE-CE', 'GATE-EE'];
const placeholders = ids.map(() => '?').join(',');
const rows = all(`SELECT id, short_code, name, vendor, description FROM exams WHERE id IN (${placeholders})`, ...ids);
console.log(rows);
