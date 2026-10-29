import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');

const allCourses = db.prepare('SELECT id, slug, title, published FROM courses').all();
console.log('Total courses in DB:', allCourses.length);

const unpublished = allCourses.filter(c => c.published !== 1);
console.log('Unpublished courses (published != 1):', unpublished.length);
unpublished.forEach(c => console.log(`  - [ID ${c.id}] ${c.slug}: published=${c.published}`));

const published = allCourses.filter(c => c.published === 1);
console.log('Published courses (published == 1):', published.length);
