// Grading a question, in one place.
//
// Most items have one right answer. The real exams also have "select TWO"
// items, where a learner has to pick every correct option and is marked
// wrong unless the set is exactly right. That is the rule the vendors use,
// and it is the rule the scoring has to use, or the mock is not a rehearsal.
//
// The data model keeps `correct_index` for the single-select case, and
// `correct_indices` for the multiple-response case. An empty list means
// single-select, so every existing question keeps its meaning.

// The correct options of a question, as a sorted list of indices.
export function correctOptions(question) {
  let multi = question?.correctIndices ?? question?.correct_indices;
  // The database stores it as a JSON string; the file stores it as an array.
  if (typeof multi === 'string') {
    try { multi = JSON.parse(multi); } catch { multi = []; }
  }
  if (Array.isArray(multi) && multi.length > 1) {
    return [...new Set(multi.map(Number).filter((n) => Number.isInteger(n)))].sort((a, b) => a - b);
  }
  const single = question?.correct ?? question?.correct_index;
  return Number.isInteger(single) ? [single] : [];
}

// Is this question a multiple-response item?
export function isMultiple(question) {
  return correctOptions(question).length > 1;
}

// How many options does the learner have to pick?
export function pickCount(question) {
  return correctOptions(question).length;
}

// Is the learner's answer right?
//
// A multiple-response item is right only when the selected set is exactly the
// set of correct options - the vendors do not give partial credit, and a
// learner who selects one of two correct options has not answered the
// question.
export function isAnswerRight(question, chosen) {
  const right = correctOptions(question);
  if (!right.length) return false;
  const picked = Array.isArray(chosen)
    ? [...new Set(chosen.map(Number).filter((n) => Number.isInteger(n)))].sort((a, b) => a - b)
    : [Number(chosen)].filter((n) => Number.isInteger(n));
  if (picked.length !== right.length) return false;
  return right.every((n, i) => n === picked[i]);
}

// The shape of a question as the app stores it, for the renderer.
export function questionShape(q) {
  const options = Array.isArray(q.options) ? q.options : [];
  let parsed = [];
  try { parsed = JSON.parse(q.option_reasons || '[]'); } catch { parsed = []; }
  const reasons = Array.isArray(parsed) && parsed.length === options.length ? parsed : [];
  return {
    id: q.id,
    prompt: q.prompt,
    options,
    optionReasons: reasons,
    explanation: q.explanation,
    correctIndices: correctOptions(q),
    multi: isMultiple(q),
  };
}

// The learner's picks for one question, out of the form body. A radio sends a
// single value; a set of checkboxes sends an array, because the form names
// them "q<id>[]" and the body parser collects the repeats.
export function chosenFor(body, id) {
  const raw = body?.[`q${id}`];
  if (Array.isArray(raw)) {
    return raw.map((v) => Number(v)).filter((n) => Number.isInteger(n));
  }
  if (raw === undefined || raw === null || raw === '') return [];
  const n = Number(raw);
  return Number.isInteger(n) ? [n] : [];
}
