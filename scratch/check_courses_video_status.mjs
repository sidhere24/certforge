import fs from 'node:fs';
import path from 'node:path';

const DIR = 'seed/courses';
const files = fs.readdirSync(DIR).filter(f => f.endsWith('.json'));

const stats = [];

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
  let total = 0;
  let real = 0;
  let search = 0;
  let none = 0;
  for (const m of data.modules || []) {
    for (const l of m.lessons || []) {
      total++;
      const url = l.video_url || l.video?.url || '';
      if (!url) none++;
      else if (url.includes('search_query=')) search++;
      else if (url.includes('watch?v=') || url.includes('youtu.be/')) real++;
      else none++;
    }
  }
  stats.push({ file, title: data.title || file, total, real, search, none });
}

// Find files with 0 real videos
const zeroReal = stats.filter(s => s.real === 0);
console.log('Courses with ZERO real videos:', zeroReal.length);
for (const s of zeroReal) {
  console.log(`  ${s.file.padEnd(40)} (total: ${s.total}, search: ${s.search}, none: ${s.none})`);
}

// Find files with search query placeholders
const withSearch = stats.filter(s => s.search > 0);
console.log('\nCourses with search query placeholders:', withSearch.length);
for (const s of withSearch) {
  console.log(`  ${s.file.padEnd(40)} (search: ${s.search}, real: ${s.real}, none: ${s.none})`);
}
