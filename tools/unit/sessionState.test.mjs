import test from 'node:test';
import assert from 'node:assert/strict';

import { boundedString, clampInt, intList, jsonValue, oneOf } from '../../src/validate.js';
import { parseAnswersMap, parseFlaggedList, parseTimesMap } from '../../src/sessionState.js';

test('clampInt rounds, coerces and clamps, and refuses junk', () => {
  assert.equal(clampInt('4'), 4);
  assert.equal(clampInt(4.6), 5);
  assert.equal(clampInt(-3, { min: 0 }), 0);
  assert.equal(clampInt(99, { max: 10 }), 10);
  assert.equal(clampInt('junk', { fallback: 7 }), 7);
});

test('intList de-duplicates, filters and caps', () => {
  assert.deepEqual(intList([1, '1', 2, 2, -1, 'x']), [1, 2]);
  assert.deepEqual(intList([5, 6, 7], { maxItems: 2 }), [5, 6]);
  assert.deepEqual(intList('not an array'), []);
});

test('jsonValue parses, passes objects through, and never throws', () => {
  assert.deepEqual(jsonValue('{"a":1}'), { a: 1 });
  assert.deepEqual(jsonValue({ b: 2 }), { b: 2 });
  assert.equal(jsonValue('not json', 'fallback'), 'fallback');
  assert.equal(jsonValue(null, 'fallback'), 'fallback');
});

test('boundedString collapses whitespace and caps length', () => {
  assert.equal(boundedString('  a\n\n b  '), 'a b');
  assert.equal(boundedString('abcdef', 3), 'abc');
  assert.equal(boundedString(null), '');
});

test('oneOf keeps an allowed value and falls back otherwise', () => {
  assert.equal(oneOf('b', ['a', 'b'], 'z'), 'b');
  assert.equal(oneOf('c', ['a', 'b'], 'z'), 'z');
});

test('answers: only session ids, whole non-negative options, no duplicates', () => {
  const parsed = parseAnswersMap(
    '{"7":[1,"1",2,-4],"8":[0],"99":[0]}',
    new Set([7, 8]),
  );
  assert.deepEqual(parsed, { 7: [1, 2], 8: [0] });
});

test('answers: malformed JSON degrades to nothing, not a throw', () => {
  assert.deepEqual(parseAnswersMap('{oops', new Set([1])), {});
  assert.deepEqual(parseAnswersMap('[1,2]', new Set([1])), {});
});

test('flags: an array filtered to the session', () => {
  const flags = parseFlaggedList('[1,2,"x",2,99]', new Set([1, 2]));
  assert.deepEqual([...flags], [1, 2]);
  assert.deepEqual([...parseFlaggedList('nope', new Set([1]))], []);
});

test('times: positive seconds only, capped at two hours', () => {
  const times = parseTimesMap(
    '{"7":65,"8":0,"9":-5,"10":999999,"99":30}',
    new Set([7, 8, 9, 10]),
  );
  assert.deepEqual(times, { 7: 65, 10: 7200 });
});
