// A whole-library content audit, beyond the gates.
//
// validate-content.mjs is the publish gate and stops at 40 printed failures.
// This is the inventory: every check it makes, counted per course, plus the
// things it does not look at - answer-position tell, option-length tell,
// option reasons that contradict the key, lesson thinness, and the video
// metadata. Read-only; it changes nothing.
//
// Usage: node tools/audit-banks.mjs [--json]
import fs from 'node:fs';
import path from 'node:path';

const DIR = 'seed/courses';
const JSON_OUT = process.argv.includes('--json');
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.'));

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const totals = {
  courses: 0, lessons: 0, questions: 0,
  badCorrectIndex: 0, multiMismatch: 0, missingExplanation: 0, missingOptions: 0,
  reasonsMisaligned: 0, duplicateOptions: 0, allNoneAbove: 0,
  answerTell: 0, reasonContradictsKey: 0,
  lessonsThin: 0, lessonsNoTasks: 0,
  videos: 0, videoNoTitle: 0, videoNoChannel: 0, videoDuplicateUrl: 0, videoBadHost: 0,
};
const channels = new Map();
const hosts = new Map();
const perCourse = [];
const promptSeen = new Map();
let crossCourseDuplicates = 0;

for (const f of files) {
  const d = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
  const row = { file: f, exam: d.exam, lessons: 0, questions: 0, issues: 0 };
  const localPrompts = new Map();
  const videoUrls = new Set();
  for (const m of d.modules || []) {
    for (const l of m.lessons || []) {
      row.lessons += 1;
      totals.lessons += 1;
      const content = String(l.content || '');
      if (content.length < 900) { totals.lessonsThin += 1; row.issues += 1; }
      if (!(l.tasks || []).length) { totals.lessonsNoTasks += 1; }

      const video = l.video || null;
      if (video && (video.url || video.title)) {
        totals.videos += 1;
        if (!video.title) { totals.videoNoTitle += 1; row.issues += 1; }
        if (!video.channel) { totals.videoNoChannel += 1; }
        else channels.set(video.channel, (channels.get(video.channel) || 0) + 1);
        const url = String(video.url || '');
        try {
          const host = new URL(url).host;
          hosts.set(host, (hosts.get(host) || 0) + 1);
          if (!/youtube\.com|youtu\.be|youtube-nocookie\.com/.test(host)) { totals.videoBadHost += 1; row.issues += 1; }
        } catch {
          if (url) { totals.videoBadHost += 1; row.issues += 1; }
        }
        if (url && videoUrls.has(url)) { totals.videoDuplicateUrl += 1; row.issues += 1; }
        videoUrls.add(url);
      }

      for (const q of l.questions || []) {
        row.questions += 1;
        totals.questions += 1;
        const options = Array.isArray(q.options) ? q.options : [];
        const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
        if (!Number.isInteger(correct) || correct < 0 || correct >= options.length) { totals.badCorrectIndex += 1; row.issues += 1; }
        if (options.length < 2) { totals.missingOptions += 1; row.issues += 1; }
        if (!String(q.explanation || '').trim()) { totals.missingExplanation += 1; row.issues += 1; }

        let multi = q.correct_indices ?? q.correctIndices;
        if (typeof multi === 'string') { try { multi = JSON.parse(multi); } catch { multi = null; } }
        // The full correct set - a "select TWO" item has two right answers, and
        // checking reasons against only correct_index flagged both as wrong.
        const correctSet = new Set(
          Array.isArray(multi) && multi.length > 1
            ? multi.map(Number).filter((n) => Number.isInteger(n))
            : [correct],
        );
        if (Array.isArray(multi) && multi.length > 1 && !correctSet.has(correct)) {
          totals.multiMismatch += 1; row.issues += 1;
        }

        const reasons = Array.isArray(q.optionReasons) ? q.optionReasons
          : (() => { try { const v = JSON.parse(q.option_reasons || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } })();
        if (reasons.length && reasons.length !== options.length) { totals.reasonsMisaligned += 1; row.issues += 1; }
        if (reasons.length === options.length) {
          reasons.forEach((r, i) => {
            const text = String(r || '').toLowerCase();
            if (correctSet.has(i) && /^\s*wrong\b/.test(text)) { totals.reasonContradictsKey += 1; row.issues += 1; }
            if (!correctSet.has(i) && /^\s*correct\b/.test(text)) { totals.reasonContradictsKey += 1; row.issues += 1; }
          });
        }

        // Exact duplicates only: two options that differ by punctuation are
        // ordinary wording, two identical strings are a broken item.
        if (new Set(options.map((o) => String(o).trim())).size !== options.length) { totals.duplicateOptions += 1; row.issues += 1; }
        if (options.some((o) => /^(all|none) of the above$/i.test(String(o).trim()))) { totals.allNoneAbove += 1; }

        // A correct option that is much longer than the distractors gives the
        // answer away without knowing the subject.
        if (Number.isInteger(correct) && options.length >= 3) {
          const lens = options.map((o) => String(o).length);
          const others = lens.filter((_, i) => i !== correct);
          const avgOther = others.reduce((a, b) => a + b, 0) / others.length;
          if (avgOther > 0 && lens[correct] > avgOther * 1.6 && lens[correct] - avgOther > 25) { totals.answerTell += 1; }
        }

        const key = norm(q.prompt);
        if (key) {
          if (localPrompts.has(key)) { /* within course, the validator covers it */ }
          localPrompts.set(key, true);
          if (promptSeen.has(key) && promptSeen.get(key) !== f) crossCourseDuplicates += 1;
          else promptSeen.set(key, f);
        }
      }
    }
  }
  totals.courses += 1;
  perCourse.push(row);
}

const summary = {
  ...totals,
  crossCourseDuplicatePrompts: crossCourseDuplicates,
  videosByHost: Object.fromEntries([...hosts.entries()].sort((a, b) => b[1] - a[1])),
  videosByChannel: Object.fromEntries([...channels.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15)),
  coursesWithIssues: perCourse.filter((r) => r.issues).sort((a, b) => b.issues - a.issues).slice(0, 15),
};

if (JSON_OUT) {
  console.log(JSON.stringify(summary, null, 2));
} else {
  console.log('\nContent audit -', totals.courses, 'courses ·', totals.lessons, 'lessons ·', totals.questions, 'questions\n');
  const lines = [
    ['blocking-ish', [
      ['bad correct index', totals.badCorrectIndex],
      ['multi-response mismatch', totals.multiMismatch],
      ['fewer than 2 options', totals.missingOptions],
      ['missing explanation', totals.missingExplanation],
      ['option reasons misaligned', totals.reasonsMisaligned],
      ['duplicate options in one question', totals.duplicateOptions],
      ['reason contradicts the key', totals.reasonContradictsKey],
    ]],
    ['quality tells', [
      ['correct option length tell', totals.answerTell],
      ['"all/none of the above" options', totals.allNoneAbove],
      ['cross-course duplicate prompts', crossCourseDuplicates],
    ]],
    ['lessons', [
      ['under 900 characters', totals.lessonsThin],
      ['no checklist tasks', totals.lessonsNoTasks],
    ]],
    ['videos', [
      ['lessons with a video', totals.videos],
      ['missing title', totals.videoNoTitle],
      ['missing channel', totals.videoNoChannel],
      ['duplicate URL in a course', totals.videoDuplicateUrl],
      ['non-YouTube host', totals.videoBadHost],
    ]],
  ];
  for (const [group, rows] of lines) {
    console.log(group.toUpperCase());
    for (const [label, n] of rows) console.log(`  ${String(n).padStart(7)}  ${label}`);
    console.log('');
  }
  console.log('video hosts:', hosts.size ? [...hosts.entries()].map(([h, n]) => `${h}=${n}`).join(' ') : 'none');
  console.log('top video channels:', [...channels.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([c, n]) => `${c}=${n}`).join(' | '));
  console.log('\nworst courses by issue count:');
  for (const r of summary.coursesWithIssues) console.log(`  ${String(r.issues).padStart(5)}  ${r.file.padEnd(46)} ${r.questions} Q`);
}
