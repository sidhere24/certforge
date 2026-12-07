import test from 'node:test';
import assert from 'node:assert/strict';

import { chosenFor, correctOptions, isAnswerRight, isMultiple, pickCount } from '../../src/scoring.js';

test('single-select reads correct_index', () => {
  assert.deepEqual(correctOptions({ correct_index: 2 }), [2]);
  assert.equal(isMultiple({ correct_index: 2 }), false);
  assert.equal(pickCount({ correct_index: 2 }), 1);
});

test('multiple-response is sorted and de-duplicated', () => {
  assert.deepEqual(correctOptions({ correct_indices: [3, 1, 3] }), [1, 3]);
  assert.equal(isMultiple({ correct_indices: [3, 1] }), true);
  assert.equal(pickCount({ correct_indices: [3, 1] }), 2);
});

test('indices stored as a JSON string work too', () => {
  assert.deepEqual(correctOptions({ correct_indices: '[2,0]' }), [0, 2]);
});

test('broken JSON is an empty answer, not a throw', () => {
  assert.deepEqual(correctOptions({ correct_indices: 'not json' }), []);
});

test('multiple-response is exact: a subset is wrong', () => {
  const q = { correct_indices: [1, 3] };
  assert.equal(isAnswerRight(q, [1, 3]), true);
  assert.equal(isAnswerRight(q, [3, 1]), true);
  assert.equal(isAnswerRight(q, [1]), false);
  assert.equal(isAnswerRight(q, [1, 2, 3]), false);
});

test('single-select is exact too', () => {
  assert.equal(isAnswerRight({ correct_index: 2 }, [2]), true);
  assert.equal(isAnswerRight({ correct_index: 2 }, 2), true);
  assert.equal(isAnswerRight({ correct_index: 2 }, [1]), false);
  assert.equal(isAnswerRight({ correct_index: 2 }, []), false);
});

test('a question with no answer key is never right', () => {
  assert.equal(isAnswerRight({}, [0]), false);
});

test('form values: a radio is one, checkboxes are many', () => {
  assert.deepEqual(chosenFor({ q7: '2' }, 7), [2]);
  assert.deepEqual(chosenFor({ q7: ['2', '0'] }, 7), [2, 0]);
  assert.deepEqual(chosenFor({ q7: 'junk' }, 7), []);
  assert.deepEqual(chosenFor({}, 7), []);
});
