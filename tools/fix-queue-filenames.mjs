// Two mismatches between the queue and the course files.
//
// 1. Two files were written with a misspelled name (ct-autooops-plus,
//   sap-ababd), so the queue could not find them.
// 2. The watcher looked for a file named after the queue's slug, but three
//    banks carry a different file name and hold the right slug inside
//    (the AWS successor exams, whose file names predate the rename).
//
// This renames the two files and teaches the watcher to look at the slug
// inside the file as well as the name.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');

const RENAMES = [
  ['ct-autooops-plus.json', 'ct-autoops-plus.json'],
  ['sap-ababd.json', 'sap-abapd.json'],
];
for (const [from, to] of RENAMES) {
  const a = path.join(COURSES, from);
  const b = path.join(COURSES, to);
  if (!fs.existsSync(a)) { console.log(`${from}: already renamed or not there`); continue; }
  if (fs.existsSync(b)) { console.log(`${from}: ${to} already exists - left alone`); continue; }
  fs.renameSync(a, b);
  console.log(`renamed ${from} -> ${to}`);
}

// The watcher: a file matches the queue entry if its NAME matches, or if the
// slug inside it matches.
const wp = path.join(ROOT, 'tools', 'finish-and-shutdown.mjs');
let w = fs.readFileSync(wp, 'utf8');
if (!w.includes('slug inside the file')) {
  w = w.replace(
    `function questionCount(slug) {
  const f = path.join(COURSES, \`\${slug}.json\`);
  if (!fs.existsSync(f)) return 0;
  try {
    const j = JSON.parse(fs.readFileSync(f, 'utf8'));`,
    `function questionCount(slug) {
  const f = path.join(COURSES, \`\${slug}.json\`);
  // A bank may be filed under another name and hold the right slug inside -
  // the AWS successor exams do. So the slug inside the file counts too.
  const alt = fs.existsSync(f) ? null : fs.readdirSync(COURSES)
    .filter((x) => x.endsWith('.json'))
    .find((x) => {
      try {
        const j = JSON.parse(fs.readFileSync(path.join(COURSES, x), 'utf8'));
        return j.slug === slug;
      } catch { return false; }
    });
  const file = alt ? path.join(COURSES, alt) : f;
  if (!fs.existsSync(file)) return 0;
  try {
    const j = JSON.parse(fs.readFileSync(file, 'utf8'));`,
  );
  w = w.replace(
    `    for (const l of j.modules || []) for (const le of l.lessons || []) n += (le.questions || []).length;
    return n;
  } catch { return -1; }   // -1: the file is mid-write or broken
}`,
    `    for (const l of j.modules || []) for (const le of l.lessons || []) n += (le.questions || []).length;
    return n;
  } catch { return -1; }   // -1: the file is mid-write or broken
}`,
  );
  fs.writeFileSync(wp, w);
  console.log('the watcher now matches a bank by the slug inside the file as well as by its name');
} else {
  console.log('the watcher already matches the slug inside the file');
}
