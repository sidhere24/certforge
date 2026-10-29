import { DatabaseSync } from 'node:sqlite';
import { vendorName, vendorFamily } from '../src/vendor.js';

const db = new DatabaseSync('data/lms.db');
const courses = db.prepare(`
  SELECT c.*, e.short_code AS exam_code, e.vendor AS exam_vendor
  FROM courses c
  LEFT JOIN exams e ON e.id = c.exam_id
  WHERE c.published = 1
`).all();

const counts = {};
for (const c of courses) {
  const v = vendorName(c);
  counts[v] = (counts[v] || 0) + 1;
}

console.log('Real course counts by vendorName():');
console.log(Object.entries(counts).sort((a, b) => b[1] - a[1]));
