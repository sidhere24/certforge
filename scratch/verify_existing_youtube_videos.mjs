import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const rows = db.prepare(`
  SELECT id, video_url, video_title
  FROM lessons
  WHERE video_url IS NOT NULL AND video_url LIKE '%watch?v=%'
`).all();

const urlToRows = new Map();
for (const r of rows) {
  const m = r.video_url.match(/v=([A-Za-z0-9_-]{11})/);
  if (m) {
    const id = m[1];
    if (!urlToRows.has(id)) urlToRows.set(id, []);
    urlToRows.get(id).push(r);
  }
}

console.log(`Checking ${urlToRows.size} distinct YouTube video IDs via oEmbed...`);

const broken = [];
let checked = 0;
const ids = [...urlToRows.keys()];

// Check in batches of 10 concurrently
for (let i = 0; i < ids.length; i += 15) {
  const batch = ids.slice(i, i + 15);
  await Promise.all(batch.map(async (id) => {
    try {
      const res = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
      if (!res.ok) {
        broken.push({ id, status: res.status, rows: urlToRows.get(id) });
      }
    } catch (err) {
      broken.push({ id, status: err.message, rows: urlToRows.get(id) });
    }
  }));
  checked += batch.length;
  if (checked % 150 === 0 || checked === ids.length) {
    console.log(`  checked ${checked}/${ids.length} videos... (broken so far: ${broken.length})`);
  }
}

console.log(`\nVerification complete. Found ${broken.length} broken/inaccessible videos:`);
for (const b of broken) {
  console.log(`  Video https://youtu.be/${b.id} (Status: ${b.status}) used in ${b.rows.length} lessons:`);
  for (const r of b.rows) {
    console.log(`    Lesson ${r.id}: "${r.video_title}"`);
  }
}
