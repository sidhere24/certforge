// The in-progress state of a drawn quiz session, parsed in one place.
//
// Both the mock and the untimed practice set keep answers, flags and times on
// the session row while the learner works. The parsers started private to the
// mock route; the moment practice needed the same durability, a second copy
// would have been the start of two different ideas of "valid save". Only ids
// that belong to the session survive, and every value is clamped.

export function parseAnswersMap(text, allowedIds) {
  const out = {};
  try {
    const value = JSON.parse(text || '{}');
    if (value && typeof value === 'object') {
      for (const [key, raw] of Object.entries(value)) {
        const id = Number(key);
        if (!allowedIds.has(id)) continue;
        const choices = Array.isArray(raw) ? raw.map(Number).filter((n) => Number.isInteger(n) && n >= 0) : [];
        out[id] = [...new Set(choices)].slice(0, 10);
      }
    }
  } catch { /* a broken save degrades to a fresh start */ }
  return out;
}

export function parseFlaggedList(text, allowedIds) {
  const out = new Set();
  try {
    const value = JSON.parse(text || '[]');
    if (Array.isArray(value)) for (const n of value.map(Number)) if (allowedIds.has(n)) out.add(n);
  } catch { /* a broken save degrades to a fresh start */ }
  return out;
}

// Seconds per question. A time is kept only for a question in the session and
// capped: a tab left open overnight must not become a two-hour "time sink".
export function parseTimesMap(text, allowedIds) {
  const out = {};
  try {
    const value = JSON.parse(text || '{}');
    if (value && typeof value === 'object') {
      for (const [key, raw] of Object.entries(value)) {
        const id = Number(key);
        if (!allowedIds.has(id)) continue;
        const seconds = Math.round(Number(raw));
        if (Number.isFinite(seconds) && seconds > 0) out[id] = Math.min(7200, seconds);
      }
    }
  } catch { /* timing degrades to none; it must never break the quiz */ }
  return out;
}
