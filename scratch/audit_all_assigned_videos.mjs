import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const rows = db.prepare(`
  SELECT c.slug, c.title as course_title, c.exam_id, e.vendor as exam_vendor,
         m.title as module_title, l.id as lesson_id, l.title as lesson_title,
         l.video_url, l.video_title, l.video_channel, l.video_duration
  FROM lessons l
  JOIN modules m ON m.id = l.module_id
  JOIN courses c ON c.id = m.course_id
  LEFT JOIN exams e ON e.id = c.exam_id
  WHERE l.video_url IS NOT NULL AND trim(l.video_url) != ''
`).all();

console.log(`Auditing ${rows.length} assigned videos in live DB...`);

const conflicts = [];
const placeholders = [];
const duplicates = new Map();

for (const r of rows) {
  const url = r.video_url.trim();
  const vTitle = (r.video_title || '').toLowerCase();
  const vChan = (r.video_channel || '').toLowerCase();
  const lTitle = r.lesson_title.toLowerCase();
  const vendor = (r.exam_vendor || '').toLowerCase();
  const courseSlug = r.slug.toLowerCase();

  // 1. Search placeholders
  if (url.includes('search_query=')) {
    placeholders.push(r);
    continue;
  }

  // 2. Track video ID duplicates
  const m = url.match(/v=([A-Za-z0-9_-]{11})/);
  const vidId = m ? m[1] : url;
  if (!duplicates.has(vidId)) duplicates.set(vidId, []);
  duplicates.get(vidId).push(r);

  // 3. Cross-vendor conflicts
  // Microsoft course with AWS video
  if ((vendor.includes('microsoft') || courseSlug.startsWith('ms-') || courseSlug.startsWith('md-') || courseSlug.startsWith('az-') || courseSlug.startsWith('sc-') || courseSlug.startsWith('dp-') || courseSlug.startsWith('ai-') || courseSlug.startsWith('pl-')) &&
      (vTitle.includes('aws ') || vTitle.includes('amazon web services') || vTitle.includes('cognito') || vTitle.includes('dynamodb') || vChan.includes('amazon web services'))) {
    conflicts.push({ type: 'CROSS_VENDOR_AWS_IN_MS', r, reason: `Microsoft course has AWS video: "${r.video_title}"` });
  }

  // AWS course with Azure/Microsoft video
  if ((vendor.includes('aws') || courseSlug.startsWith('aws-') || courseSlug.startsWith('clf-') || courseSlug.startsWith('saa-') || courseSlug.startsWith('dva-')) &&
      (vTitle.includes('azure') || vTitle.includes('microsoft entra') || vTitle.includes('microsoft 365') || vChan.includes('microsoft mechanics'))) {
    conflicts.push({ type: 'CROSS_VENDOR_MS_IN_AWS', r, reason: `AWS course has Microsoft/Azure video: "${r.video_title}"` });
  }

  // Cisco course with non-Cisco vendor
  if ((vendor.includes('cisco') || courseSlug.startsWith('ccna') || courseSlug.startsWith('ccnp') || courseSlug.startsWith('cisco')) &&
      (vTitle.includes('aws ') || vTitle.includes('azure ') || vTitle.includes('gcp '))) {
    conflicts.push({ type: 'CROSS_VENDOR_CLOUD_IN_CISCO', r, reason: `Cisco course has cloud video: "${r.video_title}"` });
  }

  // Google Cloud course with AWS/Azure video
  if ((vendor.includes('google') || courseSlug.startsWith('gcp-')) &&
      (vTitle.includes('aws ') || vTitle.includes('azure ') || vTitle.includes('microsoft entra'))) {
    conflicts.push({ type: 'CROSS_VENDOR_IN_GCP', r, reason: `GCP course has foreign cloud video: "${r.video_title}"` });
  }

  // Off-topic or bizarre titles (e.g. marketing/sales for ITIL or medical)
  if (courseSlug.includes('itil') && (vTitle.includes('marketing & sales') || vTitle.includes('real estate') || vTitle.includes('weight loss'))) {
    conflicts.push({ type: 'OFF_TOPIC', r, reason: `ITIL course has off-topic video: "${r.video_title}"` });
  }
}

console.log(`\nFound ${conflicts.length} cross-vendor / off-topic conflicts:`);
for (const c of conflicts) {
  console.log(`  [${c.r.slug}] L${c.r.lesson_id} "${c.r.lesson_title}" -> ${c.reason}`);
}

console.log(`\nFound ${placeholders.length} search_query placeholders.`);

const heavyDuplicates = [...duplicates.entries()].filter(([k, arr]) => arr.length >= 3);
console.log(`\nFound ${heavyDuplicates.length} videos reused across 3 or more lessons:`);
for (const [vidId, arr] of heavyDuplicates.slice(0, 10)) {
  console.log(`  Video https://youtu.be/${vidId} (${arr[0].video_title?.slice(0, 45)}) used in ${arr.length} lessons:`);
  for (const item of arr.slice(0, 3)) {
    console.log(`    - [${item.slug}] ${item.lesson_title.slice(0, 50)}`);
  }
}
