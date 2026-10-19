// Flags the placeholder exam files for replacement by the content runner.
//
// The runner's rule: an exam counts as built at 150+ questions; a file that exists
// but holds less is skipped, NOT extended - so placeholders would be parked forever.
// `replace: true` in the queue is the designed way out ("A placeholder file must go
// before real content is added"), and it archives the old file into
// seed/superseded/ before overwriting.
//
// Excluded on purpose:
//   sc-900, aws-security-specialty - small but real, strict-clean banks worth keeping
//   ccna - a fan-out agent may still be writing it
// Everything >= 150 questions is left alone.
import fs from 'node:fs';

const Q = 'C:/CertForge/data/content-queue.json';
const C = 'C:/CertForge/seed/courses';
const SKIP = new Set(['sc-900', 'aws-security-specialty', 'ccna']);

const queue = JSON.parse(fs.readFileSync(Q, 'utf8'));
let flagged = 0; const skipped = [];
for (const e of queue.queue) {
  const f = `${C}/${e.slug || e.code.toLowerCase()}.json`;
  let questions = 0;
  if (fs.existsSync(f)) {
    try { for (const m of JSON.parse(fs.readFileSync(f, 'utf8')).modules || []) for (const l of m.lessons || []) questions += (l.questions || []).length; } catch { /* counts as 0 */ }
  }
  if (questions >= 150) continue;
  if (SKIP.has(e.slug)) { skipped.push(`${e.code} (${questions} Q, kept)`); continue; }
  if (!e.replace) { e.replace = true; flagged += 1; skipped.push(`${e.code} (${questions} Q, replace=true)`); }
}
fs.writeFileSync(Q, `${JSON.stringify(queue, null, 2)}\n`, 'utf8');
console.log(`flagged ${flagged} placeholder exams for replacement; spared:`);
console.log(skipped.join(', '));
console.log('total exams in queue:', queue.queue.length);
