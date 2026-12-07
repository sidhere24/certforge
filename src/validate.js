// Small runtime checks for data crossing a boundary.
//
// A type annotation is a promise the caller makes. These are what the receiver
// can actually enforce when the caller is a browser form, a JSON column written
// months ago, or a saved session from an older version of the app. They return
// a safe value and never throw: one bad field should degrade one item, not turn
// the page into a 500.

// A whole number inside a range, or `fallback` when the input is not a number.
export function clampInt(value, { min = -Infinity, max = Infinity, fallback = null } = {}) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

// A de-duplicated list of whole numbers, in input order, capped. The range is
// a validity check, not a clamp: an option index of -1 is not option 0, it is
// not an option, so it is dropped.
export function intList(value, { maxItems = 10, min = 0, max = Infinity } = {}) {
  const arr = Array.isArray(value) ? value : [];
  const out = [];
  for (const raw of arr) {
    const n = clampInt(raw, { fallback: null });
    if (n == null || n < min || n > max || out.includes(n)) continue;
    out.push(n);
    if (out.length >= maxItems) break;
  }
  return out;
}

// JSON from a database column or request body, with a fallback for garbage.
export function jsonValue(text, fallback = null) {
  if (text && typeof text === 'object') return text;
  try {
    const value = JSON.parse(text || '');
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

// A single-line, length-capped string: free text that ends up in a log or an
// event row must not carry newlines or an unbounded payload.
export function boundedString(value, maxLength = 200) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

// The allowed value, or the default when it is not one of them.
export function oneOf(value, allowed, fallback = null) {
  return allowed.includes(value) ? value : fallback;
}
