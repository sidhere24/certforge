import test from 'node:test';
import assert from 'node:assert/strict';

import { studyPlan } from '../../src/examPlan.js';

// userId null and exam_id null keep this a pure unit test: no query runs, and
// no database is opened.
const course = { id: 1, exam_id: null, slug: 'demo', title: 'Demo exam' };
const domains = [
  { label: 'Domain A', readiness: 40, lessons: 5, done: 1 },
  { label: 'Domain B', readiness: 90, lessons: 3, done: 3 },
];

test('no exam date: asks for one and still shows the week', () => {
  const out = studyPlan({ userId: null, course, domains, prefs: { exam_date: null } });
  assert.equal(out.examDate, null);
  assert.match(out.panel, /When is your exam\?/);
  assert.match(out.panel, /The week ahead/);
  assert.match(out.panel, /Today/);
});

test('with a date: counts the days and keeps the week', () => {
  const date = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
  const out = studyPlan({ userId: null, course, domains, prefs: { exam_date: date } });
  assert.match(out.panel, /Your exam is in \d+ days/);
  assert.match(out.panel, /The week ahead/);
});

test('a past date says so instead of counting negative days', () => {
  const out = studyPlan({ userId: null, course, domains, prefs: { exam_date: '2020-01-01' } });
  assert.match(out.panel, /That date has passed/);
});

test('no course: no panel', () => {
  assert.deepEqual(studyPlan({ userId: null, course: null }), { examDate: null, days: null, panel: '' });
});
