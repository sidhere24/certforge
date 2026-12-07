import test from 'node:test';
import assert from 'node:assert/strict';

import { passMark, readinessVerdict, weightShare } from '../../src/readiness.js';

test('a mark out of the paper is the paper percentage', () => {
  const mark = passMark({ passing_score: 36, passing_scale: 60, item_count: 60 });
  assert.equal(mark.pct, 60);
  assert.equal(mark.published, true);
});

test('a 1000 scale is proportional', () => {
  const mark = passMark({ passing_score: 700, passing_scale: 1000 });
  assert.equal(mark.pct, 70);
  assert.equal(mark.published, true);
});

test('a raw scaled score is reported honestly, never converted', () => {
  const mark = passMark({ passing_score: 750, passing_scale: 900 });
  assert.equal(mark.pct, 70);
  assert.equal(mark.published, true);
  assert.match(mark.note, /scaled score/);
});

test('no mark at all falls back to the reference mark and says so', () => {
  const mark = passMark({ vendor: 'Somewhere' });
  assert.equal(mark.pct, 70);
  assert.equal(mark.published, false);
});

test('vendor rules apply when the database has no scale', () => {
  assert.equal(passMark({ vendor: 'Microsoft', passing_score: 700 }).pct, 70);
  assert.equal(passMark({ vendor: 'CompTIA', passing_score: 75 }).pct, 75);
  assert.equal(passMark({ vendor: 'Google Cloud', passing_score: 0 }).published, false);
});

test('weights: a range becomes the midpoint', () => {
  assert.equal(weightShare('20-25%'), 0.225);
  assert.equal(weightShare('15'), 0.15);
  assert.equal(weightShare(null), null);
  assert.equal(weightShare('n/a'), null);
});

test('verdict: at or above the mark is ready', () => {
  assert.equal(readinessVerdict({ pct: 71, passPct: 70, domains: [] }).level, 'ready');
});

test('verdict: ten points under is close, more is not yet', () => {
  assert.equal(readinessVerdict({ pct: 62, passPct: 70, domains: [] }).level, 'close');
  assert.equal(readinessVerdict({ pct: 40, passPct: 70, domains: [] }).level, 'not-yet');
});

test('verdict: weakest domain first, and "N more right" is real arithmetic', () => {
  const v = readinessVerdict({
    pct: 50,
    passPct: 70,
    domains: [
      { label: 'Strong', pct: 90, correct: 9, total: 10 },
      { label: 'Weak', pct: 20, correct: 2, total: 10 },
    ],
  });
  assert.equal(v.weak[0].label, 'Weak');
  assert.equal(v.weak[0].questionsToPass, 5); // 70% of 10 = 7 needed, 2 right
});
