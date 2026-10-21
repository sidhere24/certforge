// ===========================================================================
//  The feedback digest.
//
//  What a builder reads before it starts work. It is the open reports,
//  grouped by the thing they are about, with the ones that have been
//  reported most often first - a question reported four times is a question
//  that is wrong four times.
//
//  Usage:
//    node tools/feedback-report.mjs             everything open
//    node tools/feedback-report.mjs --exam=CISM just one exam
//    node tools/feedback-report.mjs --all      everything, including the closed
// ===========================================================================
import fs from 'node:fs';

import { listFeedback, feedbackHotspots, feedbackCounts, FEEDBACK_KINDS, FEEDBACK_REASONS } from '../src/feedback.js';

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const ALL = process.argv.includes('--all');
const exam = arg('exam');

let rows = listFeedback({ status: ALL ? 'all' : 'open', limit: 500 });
if (exam) rows = rows.filter((r) => r.exam_id === exam);

const counts = feedbackCounts();
const hotspots = feedbackHotspots(10);

console.log('The feedback queue');
console.log(`  ${counts.total} report(s) in all: ${counts.byStatus.new || 0} new, ${counts.byStatus.acknowledged || 0} acknowledged, ${counts.byStatus.fixed || 0} fixed, ${counts.byStatus.dismissed || 0} dismissed\n`);

if (!rows.length) {
  console.log(exam ? `  nothing open for ${exam}.` : '  nothing open.');
  console.log('\n  (nothing to act on - the libraries are as they should be)');
  process.exit(0);
}

if (hotspots.length && !exam) {
  console.log('The most reported things:');
  for (const h of hotspots) {
    console.log(`  ${String(h.n).padStart(3)}  ${FEEDBACK_KINDS[h.kind] || h.kind}${h.target_id ? ` - ${h.target_id}` : ''}${h.exam_id ? ` [${h.exam_id}]` : ''}`);
  }
  console.log('');
}

for (const r of rows) {
  const where = r.exam_id ? ` [${r.exam_id}]` : '';
  const what = r.target_id ? ` - ${r.target_id}` : '';
  console.log(`  #${r.id}  ${FEEDBACK_KINDS[r.kind] || r.kind}${what}${where}`);
  console.log(`      why: ${FEEDBACK_REASONS[r.kind]?.[r.reason] || r.reason}`);
  console.log(`      said: ${String(r.message).slice(0, 300)}`);
  console.log(`      from: ${r.user_id ? `${r.user_name || r.user_email} (signed in)` : (r.email || 'anonymous')}   when: ${r.created_at}`);
  if (r.note) console.log(`      note: ${r.note}`);
  console.log('');
}

console.log('To act on one: check the question, fix the bank, publish it, then mark the report fixed.');
console.log('  node tools/publish-exam.mjs --file=seed/courses/<file>.json --rebuild');
console.log('  (the report is marked fixed from the admin queue: /admin/feedback)');
