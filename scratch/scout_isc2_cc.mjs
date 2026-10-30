import fs from 'node:fs';
import { scoutVideoForLesson } from './scout_engine.mjs';

const data = JSON.parse(fs.readFileSync('seed/courses/isc2-cc.json', 'utf8'));
const lessons = data.modules.flatMap(m => m.lessons.map(l => l.title));

console.log(`Scouting ${lessons.length} ISC2 CC lessons...`);

const results = [];
for (const title of lessons) {
  const vid = await scoutVideoForLesson(title, 'ISC2', 'ISC2-CC');
  if (vid) {
    console.log(`[ISC2-CC] "${title.slice(0, 35)}" -> "${vid.title.slice(0, 45)}" (${vid.channel}, ${Math.round(vid.duration/60)}m)`);
    results.push({ title, video: vid });
  } else {
    console.log(`[ISC2-CC] "${title.slice(0, 35)}" -> NO MATCH`);
  }
}

fs.writeFileSync('scratch/isc2_cc_results.json', JSON.stringify(results, null, 2));
console.log(`\nFinished ISC2 CC: ${results.length}/${lessons.length} matched.`);
