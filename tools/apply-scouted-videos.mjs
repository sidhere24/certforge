// Apply scouted high-quality, verified lesson videos to:
// 1. data/videos.json
// 2. seed/courses/*.json
// 3. data/lms.db (lessons table)
//
// Usage: node tools/apply-scouted-videos.mjs [--dry-run]

import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DRY_RUN = process.argv.includes('--dry-run');
const ROOT = process.cwd();
const VIDEOS_JSON_PATH = path.join(ROOT, 'data', 'videos.json');
const COURSES_DIR = path.join(ROOT, 'seed', 'courses');
const DB_PATH = path.join(ROOT, 'data', 'lms.db');

console.log(`Starting video application (dryRun=${DRY_RUN})...`);

const videosData = JSON.parse(fs.readFileSync(VIDEOS_JSON_PATH, 'utf8'));
if (!videosData.videos) videosData.videos = {};

const db = new DatabaseSync(DB_PATH);

// Helper to look up lesson ID in DB by course exam_id (or slug) and lesson title
const stmtFindLessonByExam = db.prepare(`
  SELECT l.id, l.title, l.video_url, c.slug, c.exam_id
  FROM lessons l
  JOIN modules m ON l.module_id = m.id
  JOIN courses c ON m.course_id = c.id
  WHERE (c.exam_id = ? OR c.slug = ?) AND l.title = ?
`);

const stmtFindLessonById = db.prepare(`
  SELECT l.id, l.title, l.video_url, c.slug, c.exam_id
  FROM lessons l
  JOIN modules m ON l.module_id = m.id
  JOIN courses c ON m.course_id = c.id
  WHERE l.id = ?
`);

const stmtUpdateLesson = db.prepare(`
  UPDATE lessons
  SET video_url = ?, video_title = ?, video_channel = ?, video_duration = ?
  WHERE id = ?
`);

const courseFilesToUpdate = new Set();
let dbUpdates = 0;
let jsonUpdates = 0;

db.exec('BEGIN TRANSACTION');

try {
  // 1. Apply conflict replacements
  const conflicts = JSON.parse(fs.readFileSync('scratch/conflict_replacements.json', 'utf8'));
  console.log(`\nProcessing ${conflicts.length} conflict / broken link replacements...`);
  for (const item of conflicts) {
    const vid = item.replacement;
    const key = `${item.exam}::${item.title}`;
    
    // Update videos.json
    videosData.videos[key] = {
      id: vid.id,
      title: vid.title,
      channel: vid.channel,
      duration: vid.duration,
      url: vid.url,
      topic: vid.topic || item.title,
      vendor: item.vendor,
      file: `${item.slug}.json`
    };
    jsonUpdates++;

    // Update DB
    const row = stmtFindLessonById.get(item.lessonId);
    if (row) {
      if (!DRY_RUN) {
        stmtUpdateLesson.run(vid.url, vid.title, vid.channel, vid.duration, item.lessonId);
      }
      dbUpdates++;
      console.log(`  [DB & JSON] Fixed lesson ${item.lessonId} (${item.exam}): "${item.title.slice(0, 35)}" -> "${vid.title.slice(0, 40)}"`);
    } else {
      console.warn(`  [WARN] DB lesson ID ${item.lessonId} not found!`);
    }

    courseFilesToUpdate.add(item.slug);
  }

  // 2. Apply Okta OCP videos
  const okta = JSON.parse(fs.readFileSync('scratch/okta_curated.json', 'utf8'));
  console.log(`\nProcessing ${okta.length} Okta OCP videos...`);
  for (const item of okta) {
    const vid = item.video;
    const key = `OKTA-OCP::${item.lesson}`;

    videosData.videos[key] = {
      id: vid.id,
      title: vid.title,
      channel: vid.channel,
      duration: vid.duration,
      url: vid.url,
      topic: item.lesson,
      vendor: 'Okta',
      file: 'okta-ocp.json'
    };
    jsonUpdates++;

    const row = stmtFindLessonByExam.get('OKTA-OCP', 'okta-certified-professional', item.lesson);
    if (row) {
      if (!DRY_RUN) {
        stmtUpdateLesson.run(vid.url, vid.title, vid.channel, vid.duration, row.id);
      }
      dbUpdates++;
    } else {
      console.warn(`  [WARN] OKTA lesson not found in DB: "${item.lesson}"`);
    }
  }
  courseFilesToUpdate.add('okta-ocp');

  // 3. Apply ITIL 4 Foundation videos
  const itil4 = JSON.parse(fs.readFileSync('scratch/itil4_curated.json', 'utf8'));
  console.log(`\nProcessing ${itil4.length} ITIL 4 Foundation videos...`);
  for (const item of itil4) {
    const vid = item.video;
    const key = `ITIL4-FDN::${item.lesson}`;

    videosData.videos[key] = {
      id: vid.id,
      title: vid.title,
      channel: vid.channel,
      duration: vid.duration,
      url: vid.url,
      topic: item.lesson,
      vendor: 'PeopleCert',
      file: 'itil4-fdn.json'
    };
    jsonUpdates++;

    const row = stmtFindLessonByExam.get('ITIL4-FDN', 'itil-4-foundation', item.lesson);
    if (row) {
      if (!DRY_RUN) {
        stmtUpdateLesson.run(vid.url, vid.title, vid.channel, vid.duration, row.id);
      }
      dbUpdates++;
    } else {
      console.warn(`  [WARN] ITIL4 lesson not found in DB: "${item.lesson}"`);
    }
  }
  courseFilesToUpdate.add('itil4-fdn');

  // 4. Apply ISC2 CC videos
  const isc2cc = JSON.parse(fs.readFileSync('scratch/isc2_cc_results.json', 'utf8'));
  console.log(`\nProcessing ${isc2cc.length} ISC2 CC videos...`);
  for (const item of isc2cc) {
    const vid = item.video;
    const key = `ISC2-CC::${item.title}`;

    videosData.videos[key] = {
      id: vid.id,
      title: vid.title,
      channel: vid.channel,
      duration: vid.duration,
      url: vid.url,
      topic: vid.topic || item.title,
      vendor: 'ISC2',
      file: 'isc2-cc.json'
    };
    jsonUpdates++;

    const row = stmtFindLessonByExam.get('ISC2-CC', 'isc2-certified-in-cybersecurity', item.title);
    if (row) {
      if (!DRY_RUN) {
        stmtUpdateLesson.run(vid.url, vid.title, vid.channel, vid.duration, row.id);
      }
      dbUpdates++;
    } else {
      console.warn(`  [WARN] ISC2-CC lesson not found in DB: "${item.title}"`);
    }
  }
  courseFilesToUpdate.add('isc2-cc');

  // 5. Apply ISC2 CCSP videos
  if (fs.existsSync('scratch/isc2_ccsp_results.json')) {
    const isc2ccsp = JSON.parse(fs.readFileSync('scratch/isc2_ccsp_results.json', 'utf8'));
    console.log(`\nProcessing ${isc2ccsp.length} ISC2 CCSP videos...`);
    for (const item of isc2ccsp) {
      const vid = item.video;
      const key = `ISC2-CCSP::${item.title}`;

      videosData.videos[key] = {
        id: vid.id,
        title: vid.title,
        channel: vid.channel,
        duration: vid.duration,
        url: vid.url,
        topic: vid.topic || item.title,
        vendor: 'ISC2',
        file: 'isc2-ccsp.json'
      };
      jsonUpdates++;

      const row = stmtFindLessonByExam.get('ISC2-CCSP', 'isc2-certified-cloud-security-professional', item.title);
      if (row) {
        if (!DRY_RUN) {
          stmtUpdateLesson.run(vid.url, vid.title, vid.channel, vid.duration, row.id);
        }
        dbUpdates++;
      } else {
        console.warn(`  [WARN] ISC2-CCSP lesson not found in DB: "${item.title}"`);
      }
    }
    courseFilesToUpdate.add('isc2-ccsp');
  }

  if (!DRY_RUN) {
    db.exec('COMMIT');
    console.log(`\nCommitted ${dbUpdates} DB lesson updates.`);
  } else {
    db.exec('ROLLBACK');
    console.log(`\nDry run: would have updated ${dbUpdates} DB lessons.`);
  }
} catch (err) {
  db.exec('ROLLBACK');
  db.close();
  console.error('Error during database update:', err);
  throw err;
}

db.close();

// Save data/videos.json
if (!DRY_RUN) {
  fs.writeFileSync(VIDEOS_JSON_PATH, JSON.stringify(videosData, null, 2) + '\n');
  console.log(`Updated data/videos.json with ${jsonUpdates} video entries.`);
}

// Update seed/courses/*.json files
console.log(`\nUpdating course seed files in ${COURSES_DIR}...`);
let seedLessonUpdates = 0;
const seedFiles = fs.readdirSync(COURSES_DIR).filter(f => f.endsWith('.json'));

for (const sf of seedFiles) {
  const filePath = path.join(COURSES_DIR, sf);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const exam = String(data.exam || data.exam_id || '').toUpperCase();
  let modified = false;

  for (const mod of data.modules || []) {
    for (const l of mod.lessons || []) {
      const entry = videosData.videos[`${exam}::${l.title}`];
      if (entry && entry.id) {
        if (!l.video || l.video.id !== entry.id || l.video.url !== entry.url) {
          l.video = {
            id: entry.id,
            title: entry.title,
            channel: entry.channel,
            duration: entry.duration,
            url: entry.url,
            topic: entry.topic
          };
          modified = true;
          seedLessonUpdates++;
        }
      }
    }
  }

  if (modified && !DRY_RUN) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
    console.log(`  Updated seed file: ${sf}`);
  }
}

console.log(`\nSuccessfully applied scouted videos!`);
console.log(`  - DB lessons updated: ${dbUpdates}`);
console.log(`  - Seed lessons updated: ${seedLessonUpdates}`);
console.log(`  - data/videos.json updated entries: ${jsonUpdates}`);
