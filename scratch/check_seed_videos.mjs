import fs from 'node:fs';
import path from 'node:path';

const DIR = 'seed/courses';
const files = fs.readdirSync(DIR).filter(f => f.endsWith('.json'));

let totalLessons = 0;
let realYoutubeVideos = 0;
let searchQueries = 0;
let noVideo = 0;
const sampleSearches = [];

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
  for (const m of data.modules || []) {
    for (const l of m.lessons || []) {
      totalLessons++;
      const url = l.video_url || l.video?.url || '';
      if (!url) {
        noVideo++;
      } else if (url.includes('youtube.com/results?search_query=')) {
        searchQueries++;
        if (sampleSearches.length < 5) {
          sampleSearches.push({ file, lesson: l.title, url });
        }
      } else if (url.includes('watch?v=') || url.includes('youtu.be/')) {
        realYoutubeVideos++;
      } else {
        // other host
      }
    }
  }
}

console.log('Total lessons in seed:', totalLessons);
console.log('Real YouTube video URLs:', realYoutubeVideos);
console.log('Search query URLs (placeholders):', searchQueries);
console.log('No video:', noVideo);
console.log('Sample searches:', JSON.stringify(sampleSearches, null, 2));
