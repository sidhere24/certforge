import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const courses = db.prepare(`
  SELECT c.id, c.slug, c.title, e.vendor as exam_vendor
  FROM courses c
  LEFT JOIN exams e ON e.id = c.exam_id
  WHERE c.published = 1
`).all();

console.log('Total published courses:', courses.length);

const vendorCounts = {};
const unmapped = [];

for (const c of courses) {
  const v = c.exam_vendor || 'NO_VENDOR';
  vendorCounts[v] = (vendorCounts[v] || 0) + 1;
  if (!c.exam_vendor) unmapped.push(c);
}

console.log('Vendor breakdown:');
console.log(vendorCounts);

console.log(`\nCourses with NO vendor (${unmapped.length}):`);
unmapped.forEach(c => console.log(`  - [ID ${c.id}] ${c.slug}: "${c.title}"`));
