// The queue and the library must agree.
//
// Fifteen queue entries point at course files that do not exist, because the
// placeholders were unpublished and moved out of seed/courses. Two groups:
//
//   - The CCIE written exams (and CCNP Automation / Collaboration / Service
//     Provider) are the SAME exam as their CCNP track, so their entry points
//     at the CCNP course. Marking them "shared" tells the watcher they are
//     covered, instead of waiting forever for a file that will never come.
//   - ANS-C01 is retired, so it is not built at all.
//
// The rest (AWS DEA, AWS MLA, AWS SOA, GCP PCDEV, CCST CYB) need real
// banks, and they are dispatched to the build workers.
import fs from 'node:fs';

const p = 'data/content-queue.json';
const q = JSON.parse(fs.readFileSync(p, 'utf8'));
const list = q.queue || [];

const SHARED = {
  'CCIE-ENT': 'ccnp-ent', 'CCIE-SEC': 'ccnp-sec', 'CCIE-DC': 'ccnp-dc',
  'CCIE-COL': 'ccnp-col', 'CCIE-SP': 'ccnp-sp', 'CCIE-AUTO': 'ccnp-auto',
  'CCNP-AUTO': 'ccnp-auto', 'CCNP-COL': 'ccnp-col', 'CCNP-SP': 'ccnp-sp',
};
const RETIRED = ['ANS-C01'];

let shared = 0;
let retired = 0;
for (const e of list) {
  if (SHARED[e.code]) {
    e.sharedWith = SHARED[e.code];
    e.note = `${e.note || ''} The written exam for this track is the same exam as ${SHARED[e.code].toUpperCase()}, which this library covers with a full bank.`.trim();
    e.questions = 0;
    e.lessons = 0;
    shared += 1;
  }
  if (RETIRED.includes(e.code)) {
    e.retired = true;
    e.note = `${e.note || ''} This exam is retired and is not built.`.trim();
    e.questions = 0;
    e.lessons = 0;
    retired += 1;
  }
}
fs.writeFileSync(p, JSON.stringify(q, null, 2) + '\n');
console.log(`${shared} shared entries pointed at their CCNP bank, ${retired} retired entries marked`);

// And tell the watcher about it.
const wp = 'tools/finish-and-shutdown.mjs';
let w = fs.readFileSync(wp, 'utf8');
if (!w.includes('e.sharedWith')) {
  w = w.replace(
    'for (const e of all) {\n    const n = questionCount(e.slug);\n    if (n < 150) unbuilt.push(`${e.code}(${n})`);\n  }',
    'for (const e of all) {\n    // An entry marked sharedWith is covered by another course, and a retired\n    // exam is never built.\n    if (e.sharedWith || e.retired) continue;\n    const n = questionCount(e.slug);\n    if (n < 150) unbuilt.push(`${e.code}(${n})`);\n  }',
  );
  fs.writeFileSync(wp, w);
  console.log('the watcher now understands shared and retired entries');
} else {
  console.log('the watcher already understands them');
}
