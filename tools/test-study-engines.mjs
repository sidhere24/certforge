// Unit checks for the pure study engines: SM-2, the week planner, pacing and
// cadence. They run without a server or a database, so a break here is a maths
// break, not an environment one.
// Usage: node tools/test-study-engines.mjs
import assert from 'node:assert/strict';

import { initialCard, levelForInterval, previewIntervals, scheduleReview } from '../src/srs.js';
import { generateStudySchedule } from '../src/studySchedule.js';
import { computeDomainPacing, computeExamCadence, targetSecondsPerItem } from '../src/mockAnalysis.js';

let pass = 0;
let fail = 0;
function check(label, fn) {
  try {
    fn();
    pass += 1;
    console.log(`  PASS  ${label}`);
  } catch (error) {
    fail += 1;
    console.log(`  FAIL  ${label} :: ${error.message}`);
  }
}

console.log('\nSM-2 flashcard schedule');

check('a first good answer schedules 2 days out', () => {
  const next = scheduleReview(initialCard(0), 'good', 0);
  assert.equal(next.repetitions, 1);
  assert.equal(next.intervalDays, 2);
  assert.equal(next.easeFactor, 2.5);
});

check('easy stretches further than hard on the same card', () => {
  const base = initialCard(0);
  const easy = scheduleReview(base, 'easy', 0);
  const hard = scheduleReview(base, 'hard', 0);
  assert.ok(easy.intervalDays > hard.intervalDays);
});

check('a failed recall resets the repetitions and comes back tomorrow', () => {
  const grown = scheduleReview(scheduleReview(initialCard(0), 'good', 0), 'good', 0);
  const lapsed = scheduleReview(grown, 'again', 0);
  assert.equal(lapsed.repetitions, 0);
  assert.equal(lapsed.intervalDays, 1);
});

check('ease never falls below 1.3', () => {
  let state = initialCard(0);
  for (let i = 0; i < 20; i += 1) state = scheduleReview(state, 'again', 0);
  assert.ok(state.easeFactor >= 1.3);
});

check('levels keep the old ladder meaning (3 days = mastered)', () => {
  assert.equal(levelForInterval(0), 0);
  assert.equal(levelForInterval(1), 1);
  assert.equal(levelForInterval(3), 2);
  assert.equal(levelForInterval(60), 5);
});

check('the preview offers all four buttons', () => {
  const preview = previewIntervals(initialCard(0), 0);
  assert.deepEqual(Object.keys(preview), ['again', 'hard', 'good', 'easy']);
  assert.match(preview.good, /^\d+d$/);
});

console.log('\n7-day adaptive plan');

const domains = [
  { id: 'd1', label: 'Strong domain', weightPct: 50, readinessPct: 95 },
  { id: 'd2', label: 'Weak domain', weightPct: 50, readinessPct: 10 },
];
const lessons = Array.from({ length: 8 }, (_, i) => ({
  id: `l${i}`, title: `Lesson ${i}`, domainLabel: i % 2 ? 'Weak domain' : 'Strong domain', estMinutes: 12,
}));

check('the plan is seven days', () => {
  assert.equal(generateStudySchedule({ domains, lessons }).length, 7);
});

check('due mistakes are the first task of today', () => {
  const week = generateStudySchedule({ domains, lessons, dueMistakes: 3 });
  assert.equal(week[0].tasks[0].kind, 'retrieval');
});

check('timed checkpoints land midweek and at the end', () => {
  const week = generateStudySchedule({ domains, lessons });
  assert.ok(week[4].tasks.some((t) => t.kind === 'mock'));
  assert.ok(week[6].tasks.some((t) => t.kind === 'mock'));
});

check('the weakest weighted domain is focused first', () => {
  // Two domains alternate, so the second day belongs to the stronger one and
  // the third is the weak domain's again - the first slot it gets.
  const week = generateStudySchedule({ domains, lessons });
  assert.equal(week[2].focusLabel, 'Weak domain');
});

check('a lesson is never planned twice', () => {
  const week = generateStudySchedule({ domains, lessons });
  const titles = week.flatMap((d) => d.tasks.filter((t) => t.kind === 'lesson').map((t) => t.title));
  assert.equal(new Set(titles).size, titles.length);
});

check('an empty course still produces a usable week', () => {
  const week = generateStudySchedule({});
  assert.equal(week.length, 7);
  assert.ok(week[0].tasks.length >= 1);
});

console.log('\nPacing and cadence');

check('the exam pace is duration over items, floored at 45s', () => {
  assert.equal(targetSecondsPerItem(100, 60), 100);
  assert.equal(targetSecondsPerItem(10, 100), 45);
  assert.equal(targetSecondsPerItem(0, 0), 90);
});

check('a domain over 125% of the pace is flagged as a time sink', () => {
  const result = computeDomainPacing({
    questions: [
      { id: 1, domainLabel: 'Fast' },
      { id: 2, domainLabel: 'Slow' },
      { id: 3, domainLabel: 'Slow' },
    ],
    times: { 1: 30, 2: 200, 3: 220 },
    officialDurationMinutes: 90,
    officialQuestionCount: 60,
  });
  assert.equal(result.targetSecondsPerItem, 90);
  assert.equal(result.domains[0].label, 'Slow');
  assert.equal(result.domains[0].isTimeSink, true);
  assert.equal(result.domains.find((d) => d.label === 'Fast').isTimeSink, false);
  assert.equal(result.slowestQuestion.id, 3);
  assert.equal(result.totalSeconds, 450);
});

check('no saved times means no pacing claim', () => {
  const result = computeDomainPacing({ questions: [{ id: 1, domainLabel: 'X' }], times: {} });
  assert.equal(result.totalSeconds, 0);
  assert.equal(result.domains.length, 0);
});

check('cadence counts the mocks that fit', () => {
  // Local noon, so the check is the same in every timezone: the exam date is
  // a local calendar date and comparing it with an absolute instant is not.
  const now = new Date(2026, 11, 7, 12, 0, 0).getTime();
  const c = computeExamCadence('2026-12-21', now);
  assert.equal(c.daysRemaining, 14);
  assert.equal(c.recommendedMocks, 2);
  assert.match(c.summary, /14 days/);
});

check('a passed exam date is not a countdown', () => {
  const c = computeExamCadence('2020-01-01', new Date(2026, 11, 7, 12, 0, 0).getTime());
  assert.equal(c.daysRemaining, 0);
  assert.match(c.summary, /arrived/);
});

console.log(`\n${pass} passed, ${fail} failed\n`);
process.exitCode = fail ? 1 : 0;
