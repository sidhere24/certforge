// The in-progress state of a drawn quiz session, parsed in one place.
//
// Both the mock and the untimed practice set keep answers, flags and times on
// the session row while the learner works. The parsers started private to the
// mock route; the moment practice needed the same durability, a second copy
// would have been the start of two different ideas of "valid save". Only ids
// that belong to the session survive, and every value goes through the shared
// runtime checks in validate.js.
import { clampInt, intList, jsonValue } from './validate.js';

export function parseAnswersMap(text, allowedIds) {
  const out = {};
  const value = jsonValue(text, {});
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  for (const [key, raw] of Object.entries(value)) {
    const id = Number(key);
    if (!allowedIds.has(id)) continue;
    out[id] = intList(raw, { maxItems: 10 });
  }
  return out;
}

export function parseFlaggedList(text, allowedIds) {
  const value = jsonValue(text, []);
  if (!Array.isArray(value)) return new Set();
  return new Set(intList(value, { maxItems: 10000 }).filter((id) => allowedIds.has(id)));
}

// Seconds per question. A time is kept only for a question in the session and
// capped: a tab left open overnight must not become a two-hour "time sink".
export function parseTimesMap(text, allowedIds) {
  const out = {};
  const value = jsonValue(text, {});
  if (!value || typeof value !== 'object' || Array.isArray(value)) return out;
  for (const [key, raw] of Object.entries(value)) {
    const id = Number(key);
    if (!allowedIds.has(id)) continue;
    const seconds = clampInt(raw, { fallback: null });
    if (seconds != null && seconds > 0) out[id] = Math.min(7200, seconds);
  }
  return out;
}
