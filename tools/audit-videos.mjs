// What is actually embedded as a lesson video?
//
// A lesson's video is rendered as an iframe. YouTube search results and vendor
// documentation pages are not videos: they cannot be embedded, and they were
// inflating the "1,838 lessons with video" number with links that show nothing.
// This classifies every entry, and with --fix it removes the non-playable ones
// and de-duplicates a video that is attached to several lessons of the same
// course (kept on the lesson whose title it matches best).
//
// Usage:
//   node tools/audit-videos.mjs            report only
//   node tools/audit-videos.mjs --fix      rewrite seed/courses/*.json
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'seed/courses';
const FIX = process.argv.includes('--fix');
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.'));

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const tokens = (s) => new Set(norm(s).split(' ').filter((w) => w.length > 3));

function classify(url) {
  const u = String(url || '').trim();
  if (!u) return { kind: 'none' };
  try {
    const parsed = new URL(u);
    const host = parsed.host.replace(/^www\./, '');
    if (host === 'youtu.be') return { kind: 'video', id: parsed.pathname.slice(1).split('/')[0] };
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') {
        const id = parsed.searchParams.get('v');
        return id ? { kind: 'video', id } : { kind: 'search' };
      }
      const m = parsed.pathname.match(/^\/(embed|shorts|live)\/([\w-]{6,})/);
      if (m) return { kind: 'video', id: m[2] };
      if (parsed.pathname.startsWith('/results')) return { kind: 'search' };
      return { kind: 'other' };
    }
    return { kind: 'other', host };
  } catch {
    return { kind: 'other' };
  }
}

const stats = { video: 0, search: 0, other: 0, none: 0, missingChannel: 0, missingTitle: 0, deduped: 0, removed: 0, crossCourse: 0 };
const crossSeen = new Map();
const perCourse = [];

for (const f of files) {
  const full = path.join(DIR, f);
  const data = JSON.parse(fs.readFileSync(full, 'utf8'));
  let changed = false;
  const byVideo = new Map();
  for (const m of data.modules || []) {
    for (const l of m.lessons || []) {
      const v = l.video;
      if (!v || !(v.url || v.title)) { stats.none += 1; continue; }
      const c = classify(v.url);
      stats[c.kind] += 1;
      if (!v.channel) stats.missingChannel += 1;
      if (!v.title) stats.missingTitle += 1;
      if (c.kind === 'video') {
        if (!crossSeen.has(c.id)) crossSeen.set(c.id, new Set());
        crossSeen.get(c.id).add(f);
        if (!byVideo.has(c.id)) byVideo.set(c.id, []);
        byVideo.get(c.id).push({ lesson: l, video: v });
      } else if (FIX) {
        delete l.video;
        changed = true;
        stats.removed += 1;
      }
    }
  }
  if (FIX) {
    for (const group of byVideo.values()) {
      if (group.length < 2) continue;
      // Keep the lesson whose title best matches the video's own title.
      const scored = group.map((g) => {
        const a = tokens(g.lesson.title);
        const b = tokens(g.video.title);
        let hit = 0;
        for (const w of b) if (a.has(w)) hit += 1;
        return { ...g, score: hit };
      }).sort((x, y) => y.score - x.score);
      for (const extra of scored.slice(1)) {
        delete extra.lesson.video;
        changed = true;
        stats.deduped += 1;
      }
    }
  }
  if (changed) fs.writeFileSync(full, `${JSON.stringify(data, null, 2)}\n`);
  const count = (data.modules || []).flatMap((m) => m.lessons || []).filter((l) => l.video).length;
  if (count) perCourse.push({ f, count });
}

for (const sets of crossSeen.values()) if (sets.size > 1) stats.crossCourse += 1;

console.log(`playable videos: ${stats.video}`);
console.log(`YouTube search links (not videos): ${stats.search}`);
console.log(`other non-video links: ${stats.other}`);
console.log(`lessons with no video: ${stats.none}`);
console.log(`video entries missing a channel: ${stats.missingChannel}`);
console.log(`video entries missing a title: ${stats.missingTitle}`);
console.log(`same video reused across different courses (distinct videos): ${stats.crossCourse}`);
if (FIX) {
  console.log(`\nfixed: removed ${stats.removed} non-playable link(s), de-duplicated ${stats.deduped} repeated video(s)`);
} else {
  console.log('\nRun with --fix to remove the non-playable links and the in-course duplicates.');
}
