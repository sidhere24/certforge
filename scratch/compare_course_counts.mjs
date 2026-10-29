import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const files = fs.readdirSync('seed/courses').filter(f => f.endsWith('.json') && !f.includes('.baseline.'));
console.log('Total JSON files in seed/courses:', files.length);

const db = new DatabaseSync('data/lms.db');
const coursesInDb = db.prepare('SELECT id, slug, title FROM courses').all();
console.log('Total courses in data/lms.db:', coursesInDb.length);

// Compare slugs
const fileSlugs = new Set();
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(`seed/courses/${f}`, 'utf8'));
  fileSlugs.add(data.slug);
}

const dbSlugs = new Set(coursesInDb.map(c => c.slug));

console.log('File slugs count:', fileSlugs.size);
console.log('DB slugs count:', dbSlugs.size);

const inFilesNotDb = [...fileSlugs].filter(s => !dbSlugs.has(s));
const inDbNotFiles = [...dbSlugs].filter(s => !fileSlugs.has(s));

console.log('In files but not in DB:', inFilesNotDb);
console.log('In DB but not in files:', inDbNotFiles);
