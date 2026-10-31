// Audit every question in the seed banks for internal consistency and
// factual-risk signals.
//
// This is the wide net, not a spell-checker. It compares what the prompt asks
// for ("Select two"), what the answer key says, what the per-option reasons
// say, and what the explanation says. Those four things disagree in the
// ITIL question a learner screenshotted on 27 October 2026: the prompt asks
// for two, the key names one, and the explanation names two different ones.
//
// Usage:
//   node tools/audit-question-bank.mjs                 # report only
//   node tools/audit-question-bank.mjs --json=out.json # machine-readable report
//   node tools/audit-question-bank.mjs --fix            # repair unambiguous defects
//   node tools/audit-question-bank.mjs --only=itil4-fdn # one file
//
// The tool never invents a fact. Where it cannot prove the right answer it
// writes the question to the review queue instead of changing the key.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const FIX_TEXT = process.argv.includes('--fix-text') || process.argv.includes('--fix');
const FIX = process.argv.includes('--fix');
const ONLY = (process.argv.find((a) => a.startsWith('--only=')) || '').split('=')[1] || '';
const JSON_OUT = (process.argv.find((a) => a.startsWith('--json=')) || '').split('=')[1] || '';
const LIMIT = Number((process.argv.find((a) => a.startsWith('--limit=')) || '').split('=')[1] || 0);

const WORD_NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 };

// Items where the explanation-overlap warning was raised, read by hand, and
// cleared because the bank's own rationale and explanation both support the
// key. The scorer reads a dismissed alternative as support for it; these are
// the cases where that reading is wrong. A clearance is keyed to the exact
// prompt, key and suggestion, so editing any of the three brings the warning
// back instead of silencing it.
const CLEARED_PATH = path.join(ROOT, 'data', 'question-review', 'explanation-overlap-cleared.json');
const CLEARED = new Map();
try {
  for (const e of JSON.parse(fs.readFileSync(CLEARED_PATH, 'utf8'))) {
    const k = `${e.file}|${String(e.prompt || '').replace(/\s+/g, ' ').trim().toLowerCase()}`;
    if (!CLEARED.has(k)) CLEARED.set(k, new Set());
    CLEARED.get(k).add(`${[...(e.key || [])].sort((a, b) => a - b).join(',')}|${e.suggested}`);
  }
} catch { /* no ledger yet */ }
let clearedHits = 0;

// How many options does the prompt tell the learner to pick? null means the
// prompt does not say (so the key is the only signal).
function requestedPicks(prompt) {
  const p = String(prompt || '').toLowerCase();
  const patterns = [
    /\b(?:select|choose|pick)\s+(?:the\s+)?(?:exactly\s+)?(one|two|three|four|five|\d+)\b/g,
    /\b(?:select|choose|pick)\s+all\s+(?:that\s+apply|of\s+the\s+following)\b/g,
    // "Which two ..." asks for two picks whatever noun follows.
    /\bwhich\s+(one|two|three|four|five|\d+)\b/gi,
    // "Two statements ... are correct" instructs a pair; "Two statements ...
    // are in front of you" only sets the scene, so the correctness wording is
    // required.
    /\b(two|three|four|five)\s+(?:statements?|answers?|options?|items?)\b(?=[^.?]{0,90}\b(?:are|is)\s+(?:correct|true|right)\b)/gi,
    /\b(?:select|choose)\s+(?:the\s+)?(?:two|three|four|five)\s+(?:that\s+apply|answers?|options?|statements?|responses?|items?|choices?)\b/g,
    /\(\s*(?:choose|select)\s+(one|two|three|four|five|\d+)\s*\)/g,
  ];
  const found = [];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(p)) !== null) {
      if (/all\s+(?:that|of)/.test(m[0])) found.push('all');
      else found.push(WORD_NUM[m[1]] || Number(m[1]));
    }
  }
  if (!found.length) return null;
  // "Select two" wins over a stray "which one" in quoted material; if the
  // prompt says "all that apply", it must have at least two keys.
  if (found.includes('all')) return 'all';
  const nums = found.filter((n) => Number.isInteger(n) && n >= 1);
  return nums.length ? Math.max(...nums.slice(0, 3)) : null;
}

// A single-choice item can still ask "which two": the chosen option itself
// names the two things ("Inform the participant ... and document their
// willingness ..."). Count the items a phrase enumerates so the audit can tell
// that format from a multi-select instruction that the key does not satisfy.
function enumeratedItems(text) {
  const parts = String(text || '')
    .split(/\s*(?:,|;|\band\b|\bplus\b)\s*/i)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);
  return Math.max(1, parts.length);
}

function keyOf(q) {
  let multi = q.correctIndices ?? q.correct_indices;
  if (typeof multi === 'string') { try { multi = JSON.parse(multi); } catch { multi = []; } }
  const arr = Array.isArray(multi) ? multi : [];
  const cleaned = [...new Set(arr.map(Number).filter((n) => Number.isInteger(n)))];
  if (cleaned.length) return cleaned.sort((a, b) => a - b);
  return Number.isInteger(q.correct) ? [q.correct] : [];
}

const NORMAL = (s) => String(s || '').replace(/\s+/g, ' ').trim();
const LOWER = (s) => NORMAL(s).toLowerCase();

function splitSentences(text) {
  return String(text || '')
    .split(/(?<=[.!?])\s+/)
    .map((s) => NORMAL(s))
    .filter(Boolean);
}

function duplicateSentences(text) {
  const sentences = splitSentences(text);
  const seen = new Set();
  const repeats = [];
  for (const s of sentences) {
    const k = LOWER(s);
    if (k.length < 12) continue;
    if (seen.has(k)) repeats.push(s);
    else seen.add(k);
  }
  return repeats;
}

function reasonsOf(q) {
  const r = Array.isArray(q.optionReasons) ? q.optionReasons : (Array.isArray(q.r) ? q.r : null);
  return r;
}

function reasonLabels(q) {
  const reasons = reasonsOf(q);
  if (!Array.isArray(reasons) || !reasons.length) return null;
  return reasons.map((r, i) => {
    const text = NORMAL(r);
    if (/^correct\b/i.test(text)) return { i, label: 'correct', text };
    if (/^wrong\b/i.test(text) || /^incorrect\b/i.test(text)) return { i, label: 'wrong', text };
    return { i, label: 'unknown', text };
  });
}

// Which option does the explanation most look like? Used only as a warning:
// paraphrase is normal, so this never edits a key on its own.
const STOP = new Set(('a an the to of and or in on for with is are was were that this it as be by at from which when you your not no so if can will each other most also than then there these those been being does do use used using into out one two new same only more less such both all any how what why where while after before because about over under between during through per via yet still even much many some every must should would could may might shall need needs make makes made get gets set sets run runs running call calls provide provides provided allows allow helps help means mean based given who first second third last next previous current good bad best better worst large small high low fast slow easy hard simple complex different similar various several few another own etc eg ie vs non pre post mid anti multi semi auto micro meta sub sup trans inter intra ex en de re co un im il ir id ic ig ia iv ix iz').split(/\s+/));
const tokens = (s) => new Set(String(s || '').toLowerCase().replace(/[^a-z0-9+#-]+/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w) && w.length > 2));
// "deleted" and "delete", "services" and "service": exact token equality missed
// those, so an explanation that restated the keyed option in the past tense
// scored as if it had not mentioned it at all.
const sameWord = (a, b) => a === b
  || (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a)));

// Contrast and negation cues. An explanation that names a distractor almost
// always names it to dismiss it ("rather than treating all data equally",
// "is not limited to ..."), and a bag-of-words score cannot see the dismissal.
const NEGATION = /\b(rather than|instead of|not|never|cannot|can't|does not|do not|doesn't|don't|isn't|aren't|wasn't|weren't|except|unlike|without|fails?|failed|confuses?|increases?|decreases?|reduces?|limited to|other than|no need|avoid|ignores?|skips?|nor)\b/;

function negationDiscount(explanation, option) {
  const e = explanation.toLowerCase();
  const words = [...tokens(option)];
  if (!words.length) return false;
  let idx = -1;
  for (const w of words) {
    const i = e.indexOf(w);
    if (i >= 0 && (idx === -1 || i < idx)) idx = i;
  }
  if (idx < 0) return false;
  return NEGATION.test(e.slice(Math.max(0, idx - 90), idx + 60));
}

function bestExplanationOptions(q, key) {
  const expl = String(q.explanation || '');
  if (!expl || !Array.isArray(q.options) || q.options.length < 2) return null;
  const e = tokens(expl);
  if (e.size < 5) return null;
  const eTokens = [...e];
  // Score only the words that belong to one option. Words every option shares
  // ("the service", "a policy") say nothing about which one the prose is
  // pointing at, and counting them is what made the old check fire on items
  // whose explanation was correct.
  const perOption = q.options.map((opt) => tokens(opt));
  const scores = q.options.map((opt, i) => {
    const others = new Set();
    perOption.forEach((t, j) => { if (j !== i) for (const x of t) others.add(x); });
    let use = [...perOption[i]].filter((x) => !others.has(x));
    if (!use.length) use = [...perOption[i]];
    if (!use.length) return { i, score: 0, raw: 0, negated: false };
    const raw = use.filter((x) => eTokens.some((y) => sameWord(x, y))).length / use.length;
    const negated = negationDiscount(expl, opt);
    return { i, score: negated ? raw * 0.25 : raw, raw, negated };
  });
  const sorted = [...scores].sort((a, b) => b.score - a.score);
  const top = sorted[0];
  const second = sorted[1];

  // The verdict sentence. An explanation almost always opens by stating the
  // answer, and every distractor that it names later is named to be dismissed.
  // Only a first sentence that points at a different option is evidence that
  // the key is wrong; overlap anywhere else in the prose is not.
  const firstSentence = splitSentences(expl)[0] || '';
  const fe = tokens(firstSentence);
  const feTokens = [...fe];
  const firstScores = q.options.map((opt, i) => {
    const others = new Set();
    perOption.forEach((t, j) => { if (j !== i) for (const x of t) others.add(x); });
    let use = [...perOption[i]].filter((x) => !others.has(x));
    if (!use.length) use = [...perOption[i]];
    if (!use.length) return { i, score: 0 };
    const raw = use.filter((x) => feTokens.some((y) => sameWord(x, y))).length / use.length;
    // The same dismissal rule applies to the verdict sentence: "while capacity
    // administration, an app, or a deployment stage either over-grants" names a
    // distractor in order to reject it.
    return { i, score: negationDiscount(firstSentence, opt) ? raw * 0.25 : raw };
  });
  const firstSorted = [...firstScores].sort((a, b) => b.score - a.score);
  const firstTop = firstSorted[0];
  // A multi-answer item names several keyed options in its explanation, so the
  // comparison is against the best keyed option, not against key[0].
  const firstKey = Math.max(...key.map((k) => firstScores[k]?.score || 0));

  // How much of the keyed option's own rationale the explanation restates.
  const keyReason = String((q.optionReasons || [])[key[0]] || '');
  const kr = tokens(keyReason);
  const keyEcho = kr.size ? [...kr].filter((x) => eTokens.some((y) => sameWord(x, y))).length / kr.size : 0;

  // A comparative explanation walks through the alternatives ("Git LFS keeps
  // large objects outside history; deeper history, more forks, or a larger tag
  // does not reduce repository size"). Every option scores well against it, so
  // overlap says nothing about the key. Only an explanation that names ONE
  // option can be read as a verdict.
  const comparative = firstScores.filter((s) => !key.includes(s.i) && s.score >= 0.5).length;

  return {
    key,
    top: top.i,
    topScore: top.score,
    second: second.i,
    secondScore: second.score,
    firstTop: firstTop.i,
    firstTopScore: firstTop.score,
    keyEcho,
    comparative,
    // A warning, not a verdict: the sentence that states the answer points at a
    // different option, and the explanation does not restate the keyed
    // option's own rationale.
    suspect: comparative < 2
      && !key.includes(firstTop.i)
      && firstTop.score >= 0.5
      && firstTop.score - firstKey >= 0.3
      && keyEcho < 0.5,
    scores,
  };
}

// A letter named in the explanation ("Correct answer: B", "Answer is C").
function explanationLetter(q) {
  // The keyword is case-insensitive, but the letter has to look like a
  // reference: uppercase, or wrapped in parentheses. Without that rule the
  // prose "does not answer a question about June" reads as option A, which
  // produced a false blocking error on a correct data-sufficiency item.
  const re = /\b(?:correct\s+answer|answer|option|choice)\s*(?:is|:)?\s*\(?([A-Ha-h])\)?\b/g;
  for (const m of String(q.explanation || '').matchAll(re)) {
    const letter = m[1];
    const inParens = /\(\s*[A-Ha-h]\s*\)/.test(m[0]);
    if (inParens || /[A-H]/.test(letter)) return letter.toUpperCase().charCodeAt(0) - 65;
  }
  return null;
}

const files = fs.readdirSync(COURSES)
  .filter((f) => f.endsWith('.json') && !f.includes('.baseline.'))
  .filter((f) => !ONLY || f.includes(ONLY))
  .sort();

const report = { generatedAt: new Date().toISOString(), files: 0, questions: 0, issues: [], byCode: {}, bySeverity: {}, fixed: 0 };
const code = (c, severity, loc, message, extra = {}) => {
  report.issues.push({ code: c, severity, ...loc, message, ...extra });
  report.byCode[c] = (report.byCode[c] || 0) + 1;
  report.bySeverity[severity] = (report.bySeverity[severity] || 0) + 1;
};

let questionCount = 0;
for (const file of files) {
  const filePath = path.join(COURSES, file);
  let bank;
  try { bank = JSON.parse(fs.readFileSync(filePath, 'utf8')); }
  catch (e) { code('parse_failure', 'blocking', { file }, e.message.slice(0, 120)); continue; }
  report.files += 1;
  const slotCounts = [0, 0, 0, 0, 0, 0];
  let bankQuestions = 0;
  let bankChanged = false;
  const promptsSeen = new Map();
  const SHORT_OK = /^(yes|no|true|false|none|all|off|on|tcp|udp|icmp|ssh|dns|dhcp|http|https|ftp|smtp|imap|pop3|snmp|ntp|ldap|rdp|sip|ipv4|ipv6|tls|ssl|aes|rsa|sha|md5|ec2|s3|iam|vpc|ecs|eks|rds|cdn|waf|nat|vpn|arp|mac|ip|os|vm|db|ai|ml|api|url|uri|json|xml|csv|sql|pki|ids|ips|xss|csrf|ssrf|dos|ddos|mfa|sso|vector|string|retrieve|path|resv|choice|deny|clean|heavy|heavily|sum|count|git|etl|krb5|802\.11a|cpu|--cpus)$/i;

  for (const [mi, m] of (bank.modules || []).entries()) {
    for (const [li, l] of (m.lessons || []).entries()) {
      for (const [qi, q] of (l.questions || []).entries()) {
        if (LIMIT && questionCount >= LIMIT) break;
        questionCount += 1;
        bankQuestions += 1;
        const loc = {
          file,
          module: m.title || `module ${mi + 1}`,
          lesson: l.title || `lesson ${li + 1}`,
          moduleIndex: mi,
          lessonIndex: li,
          index: qi,
          globalIndex: questionCount - 1,
          prompt: String(q.prompt || '').slice(0, 180),
        };
        const options = Array.isArray(q.options) ? q.options : [];
        const key = keyOf(q);
        const req = requestedPicks(q.prompt);

        // ---- shape ----
        if (options.length < 2) code('too_few_options', 'blocking', loc, `only ${options.length} option(s)`);
        if (!key.length) code('key_missing', 'blocking', loc, 'no answer key');
        for (const k of key) {
          if (!Number.isInteger(k) || k < 0 || k >= options.length) {
            code('key_out_of_range', 'blocking', loc, `key ${k} is outside 0..${options.length - 1}`, { key });
          }
        }
        if (Number.isInteger(q.correct) && key.length && q.correct !== key[0]) {
          code('correct_field_mismatch', 'warning', loc, `correct=${q.correct} but key[0]=${key[0]}`, { key });
        }

        // ---- prompt asks for N, key has K ----
        if (req && req !== 'all' && req !== key.length) {
          const keyedText = key.map((i) => String(options[i] || '')).join(' ');
          if (key.length === 1 && enumeratedItems(keyedText) >= req) {
            code('pick_mismatch_presentational', 'warning', loc, `prompt asks for ${req}; the keyed option names ${enumeratedItems(keyedText)} items`, { key, requested: req });
          } else {
            code('pick_mismatch', 'blocking', loc, `prompt asks for ${req}, key has ${key.length}`, { key, requested: req });
          }
        }
        if (req === 'all' && key.length < 2) {
          code('all_that_apply_single_key', 'blocking', loc, `prompt says all that apply, key has ${key.length}`, { key });
        }
        if (!req && key.length > 1) {
          code('multi_without_prompt_hint', 'warning', loc, `key has ${key.length} options but the prompt does not say to pick more than one`, { key });
        }
        if (key.length > 1 && key.length > options.length) {
          code('key_larger_than_options', 'blocking', loc, `key has ${key.length}, options ${options.length}`, { key });
        }

        // ---- per-option reasons ----
        const labels = reasonLabels(q);
        if (labels) {
          if (labels.length !== options.length) {
            code('reasons_length_mismatch', 'warning', loc, `${labels.length} reasons for ${options.length} options`);
          }
          const marked = labels.filter((x) => x.label === 'correct').map((x) => x.i).sort((a, b) => a - b);
          if (marked.length && marked.join(',') !== key.join(',')) {
            code('reasons_key_mismatch', 'blocking', loc, `reasons mark ${marked.join(',')} correct; key is ${key.join(',')}`, { key, marked });
          }
          if (labels.some((x) => x.label !== 'unknown') && !marked.length) {
            code('no_correct_reason', 'warning', loc, 'the reasons use Correct/Wrong labels but none is Correct');
          }
        }

        // ---- explanation ----
        if (!NORMAL(q.explanation)) code('explanation_missing', 'warning', loc, 'no explanation');
        const letter = explanationLetter(q);
        if (letter !== null && key.length === 1 && letter !== key[0]) {
          code('explanation_letter_mismatch', 'blocking', loc, `explanation names ${String.fromCharCode(65 + letter)}, key is ${String.fromCharCode(65 + key[0])}`, { key, letter });
        }
        // A bank whose rationales say "Correct:" on the keyed option and "Wrong:"
        // on the rest has already stated, in its own words, which option is
        // right. reasons_key_mismatch is the check for that, and it is blocking.
        // Word overlap between the explanation and a distractor is not evidence
        // against a key the bank itself confirms.
        const labelled = labels && labels.length === options.length
          && labels.filter((x) => x.label === 'correct').map((x) => x.i).sort((a, b) => a - b).join(',') === key.join(',');
        const best = labelled ? null : bestExplanationOptions(q, key);
        if (process.env.AUDIT_DEBUG && String(q.prompt).startsWith(process.env.AUDIT_DEBUG)) console.error('DEBUG', JSON.stringify({scores: best && best.scores.map(s=>[s.i,+s.score.toFixed(2),s.negated]), first: best && [best.firstTop, +best.firstTopScore.toFixed(2)], key, comparative: best && best.comparative, keyEcho: best && +best.keyEcho.toFixed(2)}));
        if (best?.suspect) {
          const fp = `${String(q.prompt || '').replace(/\s+/g, ' ').trim().toLowerCase()}`;
          const cleared = CLEARED.get(`${loc.file}|${fp}`);
          const fpKey = `${key.join(',')}|${best.firstTop}`;
          if (cleared?.has(fpKey)) {
            clearedHits += 1;
          } else {
            code('explanation_points_elsewhere', 'warning', loc,
              `the sentence that states the answer matches ${String.fromCharCode(65 + best.firstTop)} (${best.firstTopScore.toFixed(2)}) more than keyed ${String.fromCharCode(65 + key[0])}`,
              { key, suggested: best.firstTop });
          }
        }

        // ---- text hygiene ----
        const repeats = duplicateSentences(q.prompt);
        if (repeats.length) {
          code('duplicate_sentence', 'warning', loc, `repeated sentence: ${repeats[0].slice(0, 80)}`, { repeats });
        }
        const seenOpt = new Set();
        for (const [oi, opt] of options.entries()) {
          const norm = LOWER(opt);
          if (!norm) code('empty_option', 'blocking', loc, `option ${String.fromCharCode(65 + oi)} is empty`);
          if (norm && seenOpt.has(norm)) code('duplicate_option', 'blocking', loc, `option ${String.fromCharCode(65 + oi)} repeats an earlier option`);
          seenOpt.add(norm);
          if (/^(all|none) of the above\.?$/i.test(NORMAL(opt))) {
            code('all_none_of_above', 'warning', loc, `option ${String.fromCharCode(65 + oi)} is "${NORMAL(opt)}"`);
          }
          // A truncated option is a learner-facing defect: "Priv" next to
          // "Publ" and "Hybr" is a word cut to four characters. Only a
          // mid-word cut counts: "Phase II" next to "Phase III", "Data Box"
          // next to "Data Box Disk" and "gpt-4o" next to "gpt-4o-mini" are
          // distinct option names, not truncations.
          for (const [oj, other] of options.entries()) {
            if (oj === oi) continue;
            const on = LOWER(other);
            const cut = on.slice(norm.length, norm.length + 1);
            if (on.length > norm.length && norm.length >= 3 && norm.length <= 8 && !/\s/.test(norm) && on.startsWith(norm) && /[a-z]/.test(cut) && !SHORT_OK.test(norm)) {
              code('truncated_option', 'warning', loc, `option ${String.fromCharCode(65 + oi)} "${NORMAL(opt)}" looks cut off mid-word next to ${String.fromCharCode(65 + oj)} "${String(other).slice(0, 40)}"`);
              break;
            }
          }
          if (norm.length >= 2 && norm.length <= 8) {
            const escaped = norm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const expansion = new RegExp(`\\b${escaped}\\s*\\(([A-Za-z][A-Za-z -]{3,})\\)`, 'i').exec(String(q.explanation || ''));
            if (expansion && LOWER(expansion[1]).startsWith(norm) && expansion[1].trim().length > norm.length + 1) {
              code('truncated_option', 'warning', loc, `option ${String.fromCharCode(65 + oi)} "${NORMAL(opt)}" is expanded as "${expansion[1].trim()}" in the explanation`);
            }
          }
        }
        const promptKey = LOWER(q.prompt);
        if (promptKey) {
          if (promptsSeen.has(promptKey)) {
            code('duplicate_prompt_in_bank', 'warning', loc, `same prompt as ${promptsSeen.get(promptKey)} in this file`);
          } else {
            promptsSeen.set(promptKey, `${loc.lesson} q${qi + 1}`);
          }
        }
        const raw = String(q.prompt || '');
        if (/\b(undefined|NaN|TODO|TBD|lorem ipsum|\[insert)\b/i.test(raw)) {
          code('placeholder_text', 'blocking', loc, 'prompt contains a placeholder');
        }
        if (/scenario booklet/i.test(raw)) {
          code('scenario_booklet_reference', 'warning', loc, 'prompt refers to a scenario booklet the quiz does not provide');
        }
        if (/\s{2,}/.test(raw)) code('double_space', 'info', loc, 'prompt has repeated spaces');
        if (raw !== raw.trim()) code('outer_whitespace', 'info', loc, 'prompt has leading/trailing whitespace');

        // ---- answer slot spread (per bank) ----
        if (key.length === 1 && key[0] >= 0 && key[0] < slotCounts.length) slotCounts[key[0]] += 1;

        // ---- conservative fixes ----
        if (FIX_TEXT) {
          let changed = false;
          // 1. Drop a sentence that refers to a scenario booklet the practice
          //    quiz does not show, then collapse a repeated sentence.
          if (/scenario booklet/i.test(q.prompt) || repeats.length) {
            const seen = new Set();
            const kept = [];
            for (const s of splitSentences(q.prompt)) {
              if (/scenario booklet/i.test(s)) continue;
              const k = LOWER(s);
              if (k.length >= 12 && seen.has(k)) continue;
              seen.add(k);
              kept.push(s);
            }
            const rebuilt = kept.join(' ');
            if (rebuilt && rebuilt !== q.prompt) { q.prompt = rebuilt; changed = true; }
          }
          // 2. Trim / collapse spaces.
          const tidy = NORMAL(q.prompt);
          if (tidy !== q.prompt) { q.prompt = tidy; changed = true; }
          // 3. A key that contradicts its own reasons, where the reasons are
          //    unanimous and the count matches what the prompt asks for.
          if (FIX && labels && labels.length === options.length) {
            const marked = labels.filter((x) => x.label === 'correct').map((x) => x.i).sort((a, b) => a - b);
            const wanted = req === 'all' ? Math.max(2, marked.length) : req;
            if (marked.length && marked.join(',') !== key.join(',') && marked.length !== key.length
              && (wanted === null || marked.length === wanted)) {
              if (marked.length === 1) { q.correct = marked[0]; delete q.correctIndices; delete q.correct_indices; }
              else { q.correctIndices = marked; q.correct = marked[0]; delete q.correct_indices; }
              changed = true;
              report.fixed += 1;
            }
          }
          // 4. correct and correctIndices disagree: correct is the first key.
          if (Array.isArray(q.correctIndices) && q.correctIndices.length && q.correct !== q.correctIndices[0]) {
            q.correct = q.correctIndices[0]; changed = true;
          }
          if (changed) bankChanged = true;
        }
      }
    }
  }

  if (FIX_TEXT && bankChanged) {
    fs.writeFileSync(filePath, JSON.stringify(bank, null, 2) + '\n', 'utf8');
  }

  // A bank with a very lopsided key is a bank a learner can beat by always
  // picking A. Flag it; do not move answers here (rebalance-answers.mjs does
  // that with the full distribution in view).
  if (bankQuestions >= 40) {
    const totalSlots = slotCounts.reduce((a, b) => a + b, 0);
    const max = Math.max(...slotCounts);
    if (totalSlots >= 40 && max / totalSlots > 0.45) {
      code('answer_slot_skew', 'warning', { file }, `${(max / totalSlots * 100).toFixed(0)}% of single answers are in slot ${String.fromCharCode(65 + slotCounts.indexOf(max))}`, { slotCounts, totalSlots });
    }
  }
}

report.questions = questionCount;

const summary = Object.entries(report.byCode).sort((a, b) => b[1] - a[1]);
console.log(`\naudited ${report.questions} questions in ${report.files} files`);
console.log(`issues: ${report.issues.length} (${report.bySeverity.blocking || 0} blocking, ${report.bySeverity.warning || 0} warning, ${report.bySeverity.info || 0} info)`);
for (const [c, n] of summary) console.log(`  ${String(n).padStart(5)}  ${c}`);
if (clearedHits) console.log(`\n${clearedHits} explanation-overlap warning(s) cleared by review (data/question-review/explanation-overlap-cleared.json)`);
if (report.fixed) console.log(`\nfixed ${report.fixed} question(s) in place`);

const blocking = report.issues.filter((x) => x.severity === 'blocking');
if (blocking.length) {
  console.log('\nblocking, first 40:');
  for (const x of blocking.slice(0, 40)) {
    console.log(`  ${x.file} > ${x.lesson} > q${x.index + 1}`);
    console.log(`     ${x.message}`);
  }
}

if (JSON_OUT) {
  const out = path.resolve(ROOT, JSON_OUT);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(report, null, 2) + '\n', 'utf8');
  console.log(`\nreport written to ${out}`);
}

process.exit(blocking.length ? 1 : 0);
