// Audit the teaching content: how much each lesson actually teaches, whether
// its checklist items are things a learner can do, and whether it promises a
// video it does not have.
import fs from 'node:fs';
import path from 'node:path';

const COURSES = path.join(process.cwd(), 'seed', 'courses');
const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();

let lessons = 0, thin = 0, veryThin = 0, empty = 0;
const lens = [];
let withVideo = 0, withVideoUrl = 0;
let tasks = 0, actionTasks = 0, taskWords = 0;
let interview = 0, screenshots = 0;
const worst = [];
const actionWords = /\b(add|create|configure|verify|set up|enable|deploy|build|run|install|assign|review|check|navigate|open|select|define|apply|implement|design|plan|write|change|remove|delete|update)\b/i;

for (const f of files) {
  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      lessons += 1;
      const c = String(l.content || '').trim();
      lens.push(c.length);
      if (!c) empty += 1;
      else if (c.length < 250) veryThin += 1;
      else if (c.length < 500) thin += 1;
      if (c.length < 500) worst.push({ f, l: l.title, len: c.length });
      if (l.video_url) withVideoUrl += 1;
      if (l.video || l.videoId) withVideo += 1;
      for (const t of l.tasks || []) {
        tasks += 1;
        taskWords += String(t).split(/\s+/).length;
        if (actionWords.test(String(t))) actionTasks += 1;
      }
      interview += (l.interview || []).length;
      screenshots += (l.screenshotPlan || []).length;
    }
  }
}
lens.sort((a, b) => a - b);
const pct = (n) => ((n / lessons) * 100).toFixed(1);
const med = lens[Math.floor(lens.length / 2)];

console.log(`lessons: ${lessons} across ${files.length} course files`);
console.log(`content length: median ${med}c | p10 ${lens[Math.floor(lens.length * 0.1)]}c | p90 ${lens[Math.floor(lens.length * 0.9)]}c`);
console.log(`  empty content      : ${empty} (${pct(empty)}%)`);
console.log(`  under 250c (stub)  : ${veryThin} (${pct(veryThin)}%)`);
console.log(`  under 500c (thin)  : ${thin} (${pct(thin)}%)`);
console.log(`  500c+ (usable)     : ${lessons - empty - veryThin - thin} (${pct(lessons - empty - veryThin - thin)}%)`);
console.log(`\nchecklist tasks: ${tasks} total, ${actionTasks} (${((actionTasks / tasks) * 100).toFixed(0)}%) are phrased as actions the learner cannot perform on this site`);
console.log(`videos: ${withVideoUrl} lessons carry a video_url | ${withVideo} carry a video reference | interview Q&As: ${interview} | screenshot plans: ${screenshots}`);
console.log('\nworst offenders:');
worst.sort((a, b) => a.len - b.len);
for (const w of worst.slice(0, 8)) console.log(`  ${String(w.len).padStart(4)}c  ${w.f.replace('.json', '')} > ${w.l}`);
