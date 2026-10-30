import fs from 'node:fs';
import { scoutVideoForLesson } from './scout_engine.mjs';

const data = JSON.parse(fs.readFileSync('seed/courses/isc2-ccsp.json', 'utf8'));
const lessons = data.modules.flatMap(m => m.lessons.map(l => l.title));

console.log(`Scouting ${lessons.length} ISC2 CCSP lessons...`);

const results = [];
for (const title of lessons) {
  const vid = await scoutVideoForLesson(title, 'ISC2', 'ISC2-CCSP');
  if (vid) {
    console.log(`[CCSP] "${title.slice(0, 35)}" -> "${vid.title.slice(0, 45)}" (${vid.channel}, ${Math.round(vid.duration/60)}m)`);
    results.push({ title, video: vid });
  } else {
    console.log(`[CCSP] "${title.slice(0, 35)}" -> NO MATCH`);
  }
}

fs.writeFileSync('scratch/isc2_ccsp_results.json', JSON.stringify(results, null, 2));
console.log(`\nFinished ISC2 CCSP: ${results.length}/${lessons.length} matched.`);
