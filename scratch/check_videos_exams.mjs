import fs from 'node:fs';

const v = JSON.parse(fs.readFileSync('data/videos.json', 'utf8')).videos || {};
const examsInVideos = new Set();
for (const k of Object.keys(v)) {
  const [exam] = k.split('::');
  examsInVideos.add(exam);
}
console.log('Total distinct exams in videos.json:', examsInVideos.size);
console.log('Sample exams in videos.json:', [...examsInVideos].slice(0, 15));
