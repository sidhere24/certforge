// Score each option against the first substantive sentence of the explanation.
//
// Explanations almost always state the answer in their first sentence and then
// explain the distractors. Scoring every sentence rewards a distractor that the
// explanation happens to discuss at length, which is how a naive overlap score
// put "Data Explorer" ahead of "Content Explorer" on a question whose answer
// sentence named Content Explorer.
//
// Words shared by several options carry little signal ("servers", "project"),
// so each word is weighted by the inverse of the number of options containing
// it.
import fs from 'node:fs';

const STOP = new Set(('the a an and or of to in on for with that this these those is are was were be been being it its as at by from not no but if then so such which who whom whose what when where why how all any both each few more most other some only own same very can may must should would could will shall do does did done have has had also into over under about after before between during through up within without per via using used uses use one two three four five').split(/\s+/));

const stem = (w) => w.replace(/(?:ing|ed|es|s)$/i, '');
const words = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9+#/._-]+/g, ' ').split(/\s+/).filter((w) => w.length >= 3 && !STOP.has(w));
const wordSet = (s) => new Set(words(s).map(stem));

const sentences = (text) => String(text || '').split(/(?<=[.!?])\s+|\n+/).map((s) => s.trim()).filter(Boolean);

const BOILERPLATE = /^(?:the correct (?:option|answer) is|this is correct because|the answer is|correct because|option [a-h] is correct because)\b/i;

// Choose the sentences that carry the answer: the first one that is not a
// boilerplate lead-in, plus the next sentence (many explanations open by
// restating the scenario and then resolve it, e.g. "Statement B reflects that
// duty; A overstates it.").
function answerSentences(explanation) {
  const list = sentences(explanation);
  let i = 0;
  while (i < list.length && (BOILERPLATE.test(list[i]) || !list[i].trim())) i += 1;
  if (i >= list.length) return [];
  return list.slice(i, i + 2);
}

const NEG_BEFORE = /(?:not|never|cannot|can't|doesn't|don't|isn't|aren't|wasn't|weren't|without|rather than|instead of|fails?|incorrect|wrong|false|omit|omits|ignores?|lacks?)\s*$/i;

function negatedAt(sentence, needle) {
  const lower = sentence.toLowerCase();
  const at = lower.indexOf(needle.toLowerCase());
  if (at < 0) return false;
  const before = lower.slice(Math.max(0, at - 32), at);
  return NEG_BEFORE.test(before) || /\b(?:not|never|without|rather than|instead of)\b[^.;]{0,18}$/i.test(before);
}

export function pickFromExplanation(explanation, options) {
  const opts = options.map(String);
  const df = new Map();
  const optWordLists = opts.map((o) => [...wordSet(o)]);
  for (const list of optWordLists) for (const w of new Set(list)) df.set(w, (df.get(w) || 0) + 1);
  const idf = (w) => 1 / Math.max(1, df.get(w) || 1);

  const chosen = answerSentences(explanation, opts);
  const weights = [1.5, 1.0];
  const scores = opts.map((option, oi) => {
    const list = optWordLists[oi];
    if (!list.length && option.trim().length > 0) {
      // Short option: whole-token match.
      const needle = option.trim().toLowerCase();
      let s = 0;
      chosen.forEach((sent, idx) => {
        const re = new RegExp(`(^|[^a-z0-9])${needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`, 'i');
        if (re.test(sent) && !negatedAt(sent, needle)) s += weights[idx];
      });
      return s;
    }
    let score = 0;
    chosen.forEach((sent, idx) => {
      const sentWords = wordSet(sent);
      let num = 0, den = 0;
      for (const w of new Set(list)) {
        const weight = idf(w);
        den += weight;
        if (sentWords.has(w)) {
          num += negatedAt(sent, w) ? -0.5 * weight : weight;
        }
      }
      if (den > 0) score += (num / den) * weights[idx];
    });
    return score;
  });

  const ranked = scores.map((s, i) => ({ i, s })).sort((a, b) => b.s - a.s);
  return {
    scores,
    best: ranked[0].i,
    bestScore: ranked[0].s,
    secondScore: ranked[1].s,
    margin: ranked[0].s - ranked[1].s,
    sentence: chosen[0] || '',
  };
}
