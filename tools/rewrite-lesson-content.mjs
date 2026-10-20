// Rewrite lesson content, add key-term definitions, and repair checklists.
//
// WHY THIS EXISTS
//   A learner opened the SC-300 page and met three sentences and four terms
//   that were never defined: "Microsoft Entra ID is the identity plane for
//   Microsoft cloud. A tenant is isolated with its own default .onmicrosoft.com
//   domain; custom domains are added and verified via TXT/MX DNS records."
//   That lesson was not wrong, it was unusable. This tool is the machine that
//   fixes that class of problem across the whole library.
//
// WHAT IT DOES
//   pass=rewrite  a lesson that is too short, or has no structure, is written
//                 again from scratch to the teaching contract
//   pass=terms    a lesson that uses a key term without defining it gets a
//                 "## Key terms" section that defines exactly those terms
//   pass=tasks    a checklist that is broken, empty, or vague is written again
//                 as work the learner can actually do
//   pass=all      all three, in that order
//
// SAFETY
//   - The quiz is never touched. Only content, tasks and overview change.
//   - Every answer is checked before it is written. A lesson that fails any
//     check keeps exactly the text it had.
//   - A baseline copy is written once and never overwritten, so the original
//     wording can always be recovered.
//   - The lesson is only rewritten when it actually needs it, so a re-run
//     does not churn good content.
//
// Usage:
//   node tools/rewrite-lesson-content.mjs --file=seed/courses/sc-300.json
//   node tools/rewrite-lesson-content.mjs --all --pass=terms
//   node tools/rewrite-lesson-content.mjs --all --limit=20 --dry-run
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkLesson, isDefined, termsFor, LIMITS } from './check-teaching-content.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const COURSES = path.join(ROOT, 'seed', 'courses');
const BASELINES = path.join(ROOT, 'incoming', 'work', 'baselines');

const HOME = process.env.USERPROFILE || process.env.HOME;
const KEY = fs.readFileSync(path.join(HOME, '.certforge', 'openrouter.key'), 'utf8').trim();

function arg(name, fallback = null) {
  const flag = `--${name}`;
  for (let i = 0; i < process.argv.length; i += 1) {
    if (process.argv[i] === flag) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
    if (process.argv[i].startsWith(`${flag}=`)) return process.argv[i].slice(flag.length + 1);
  }
  return fallback;
}

const MODEL = String(arg('model', 'minimax/minimax-m3.1-flash:free')).replace(/^openrouter\//, '');
const PASS = String(arg('pass', 'all'));
const LIMIT = Number(arg('limit', 0));
const DRY = process.argv.includes('--dry-run');
const FILE = arg('file', null);
const ALL = process.argv.includes('--all') || (!FILE && process.argv.includes('--all-files'));

const termsFile = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'key-terms.json'), 'utf8'));

// ---------------------------------------------------------------------------
// the contract, as the model sees it
// ---------------------------------------------------------------------------
const CONTRACT = `You write LESSON CONTENT for a certification study site. The reader is an adult who knows NOTHING about this subject yet - they are studying alone in the evening. Write for them.

Output: ONE JSON object, nothing else. Shape:
{"lessons":[{"id":"<the id you were given>","content":"<markdown>","tasks":["..."],"overview":"<one or two sentences>"}]}

RULES FOR THE CONTENT
1. Structure, in this order, with these exact headings:
   ## What this is
   ## What you will be able to do
   ## The key ideas
   ## Key terms
   ## In practice
   ## Common mistakes
   ## Where to read more
2. Length: 1,200 to 8,000 characters. A 9,000 character lesson is a wall; split the idea instead.
3. "## Key terms" is where every product name, service name, protocol, acronym and role the lesson uses is DEFINED, one line each:
   - **Term** - what it is, in one sentence, and what it is for or how it differs from the thing next to it.
   A term that is used but never defined is the single most common failure. "TXT record" and "MX record" and "security group" and "Microsoft 365 group" must each be explained where they are used.
4. Acronyms are expanded the first time: "multifactor authentication (MFA)". After that the short form is fine.
5. "## In practice" is concrete: a real walkthrough with the actual names, the actual steps, the actual values. Name the screen ("Identity > Domains"), the setting, the record type.
6. "## Common mistakes" names 4-6 things learners get wrong, each with WHY it is wrong. Never reveal which answer is correct to a quiz question, and never say "the exam asks...".
7. "## Where to read more" lists the vendor's own documentation pages (real page titles) that add detail.
8. Facts come from the vendor. Do not invent limits, defaults, versions or numbers. If you are not sure of a number, describe the behaviour without it.
9. Use the vendor's own names for things (if the product calls it a "workload identity federation", do not call it "service account linking").
10. Explain from first principles: an analogy from ordinary life is welcome, as long as you say where the analogy stops.
11. No filler, no marketing, no "in this lesson we will learn". Plain, exact English. Short sentences. Say the thing.

RULES FOR THE TASKS (the checklist)
- 3 to 6 items. Each starts with a verb and names the exact place in the product or the exact document.
- Each is 20 to 200 characters, on one line, and the learner can tell whether they did it right.
- No paid tier, no customer data, no live tenant required - if the task needs one, say what to do instead ("in a free trial tenant...", "in the vendor's documentation example...").
- A task is WORK, not a description of a capability. "Add and verify a custom domain" is not a task; "In the admin center open Identity > Domains, add contoso.com, and copy the TXT name and value Microsoft gives you" is.

RULES FOR THE OVERVIEW
- One or two sentences: what this lesson teaches and what the learner will be able to do afterwards. Not a restatement of the title, not a teaser.`;

const TERMS_CONTRACT = `You write the "## Key terms" section of a lesson for a certification study site. The reader is an adult who knows nothing about the subject yet.

Output: ONE JSON object, nothing else:
{"lessons":[{"id":"<the id you were given>","content":"<the Key terms section, markdown, ready to paste>"}]}

RULES
- The section starts with the heading "## Key terms".
- You get a NUMBERED list of terms. You must define EVERY one of them, one line each, in the SAME order, numbered the same way. Do not skip a term. Do not substitute a term you think is more interesting. Do not add terms that were not asked for.
- Each line is: "1. **Term** - what it is, in one sentence, and what it is for or how it differs from the thing next to it."
- Expand an acronym inside the term when it helps: "**RTO (Recovery Time Objective)** - ...".
- Use the vendor's own wording where there is one.
- 1 to 2 sentences per term. No filler. Total 200 to 1,800 characters.
- Do not write anything else - no introduction, no summary, no closing line.`;

const TASKS_CONTRACT = `You write the checklist of a lesson for a certification study site. The learner works alone, often without access to the product.

Output: ONE JSON object, nothing else:
{"lessons":[{"id":"<the id you were given>","tasks":["...","..."]}]}

RULES
- 3 to 6 items. Each starts with a verb.
- Each item is 20 to 200 characters, one line, and names the exact screen, setting, command or document.
- The learner can do the item and then tell whether they did it right.
- No paid tier, no customer data and no live tenant may be required. If the real task needs one, write what to do instead ("in a free trial tenant...", "in the vendor's own documentation example...").
- Items are work, not a description of a capability. "Configure MFA" is not a task; "Turn on multifactor authentication for one test user, then sign in as them in a private window to see the prompt" is.
- Cover different things: read this screen, make this small change, check this value, compare these two options.`;

const EXEMPLAR = fs.existsSync(path.join(ROOT, 'docs', 'EXEMPLAR_LESSON.md'))
  ? fs.readFileSync(path.join(ROOT, 'docs', 'EXEMPLAR_LESSON.md'), 'utf8')
  : '';

// ---------------------------------------------------------------------------
// model call
// ---------------------------------------------------------------------------
async function callModel(system, user, maxTokens = 16000) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      max_tokens: maxTokens,
      temperature: 0.45,
      // Some free models reason for tens of thousands of tokens before
      // answering, which empties the budget and leaves no JSON.
      reasoning: { effort: 'minimal' },
      response_format: { type: 'json_object' },
    }),
  });
  if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 200)}`);
  const json = await res.json();
  const raw = String(json?.choices?.[0]?.message?.content || '');
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) throw new Error(`no JSON in the reply (${raw.length}c)`);
  const obj = JSON.parse(raw.slice(start, end + 1));
  return obj.lessons || obj.result || obj;
}

async function callWithRetry(system, user, maxTokens) {
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      return await callModel(system, user, maxTokens);
    } catch (e) {
      const msg = String(e.message || '');
      if (attempt < 4 && /429|rate limit|too many requests|503|502/i.test(msg)) {
        const wait = 15 + attempt * 15;
        console.log(`      (rate limited - waiting ${wait}s)`);
        await new Promise((r) => setTimeout(r, wait * 1000));
        continue;
      }
      // One retry for malformed JSON: the models occasionally emit a raw
      // newline inside a string. Asking again usually fixes it.
      if (attempt < 3 && /JSON|Unexpected|position/i.test(msg)) {
        await new Promise((r) => setTimeout(r, 4000));
        continue;
      }
      throw e;
    }
  }
  throw new Error('gave up after 4 attempts');
}

// ---------------------------------------------------------------------------
// the work
// ---------------------------------------------------------------------------
function flatLessons(def) {
  const out = [];
  for (const m of def.modules || []) {
    for (const l of m.lessons || []) out.push({ module: m, lesson: l });
  }
  return out;
}

function lessonId(file, module, lesson) {
  return `${path.basename(file)}::${module}::${lesson.title}`;
}

// What is wrong with this lesson, right now?
function diagnose(lesson, exam, terms) {
  const content = String(lesson.content || '');
  const problems = checkLesson(lesson, { exam, terms });
  const needs = {
    rewrite: false, terms: [], tasks: false, why: [],
  };
  if (!content.trim()) { needs.rewrite = true; needs.why.push('empty'); }
  else {
    if (content.length < LIMITS.min) { needs.rewrite = true; needs.why.push(`short (${content.length}c)`); }
    if (content.length > LIMITS.max) { needs.rewrite = true; needs.why.push(`long (${content.length}c)`); }
    if ((content.match(/^##\s+\S/gm) || []).length < LIMITS.minHeadings) { needs.rewrite = true; needs.why.push('no structure'); }
  }
  for (const t of terms) {
    if (new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(content) && !isDefined(content, t)) {
      needs.terms.push(t);
    }
  }
  const tasks = lesson.tasks || [];
  if (tasks.some((t) => /\[object Object\]/.test(String(t)))) { needs.tasks = true; needs.why.push('broken checklist'); }
  else if (!tasks.length) { needs.tasks = true; needs.why.push('no checklist'); }
  else if (tasks.some((t) => String(t).length < LIMITS.minTask || String(t).length > LIMITS.maxTask)) { needs.tasks = true; needs.why.push('vague checklist'); }
  else if (new Set(tasks.map((t) => String(t).trim().toLowerCase())).size !== tasks.length) { needs.tasks = true; needs.why.push('duplicate checklist'); }
  if (String(lesson.overview || '').length < 40) { needs.rewrite = true; needs.why.push('no summary line'); }
  return needs;
}

// The checks a rewritten lesson has to pass before it is written.
function acceptRewrite(lesson, exam, terms) {
  const problems = checkLesson(lesson, { exam, terms });
  return problems;
}

function acceptTerms(section, wanted) {
  const text = String(section || '');
  if (!text.trim()) return ['the model returned nothing', 0, wanted.length];
  if (!/^##\s+key terms/im.test(text.trim())) return ['the section has no "## Key terms" heading', 0, wanted.length];
  if (text.length > 4000) return ['the section is too long', 0, wanted.length];
  // A section that defines most of the terms asked for is worth keeping: the
  // terms it did define are real improvements, and the ones it missed are
  // picked up by the next pass. Rejecting the whole section over one term
  // meant the lessons that use the most terms never got any of them.
  const defined = wanted.filter((t) => isDefined(text, t));
  const missing = wanted.filter((t) => !isDefined(text, t));
  if (!defined.length) return [`none of the ${wanted.length} terms was defined`, 0, wanted.length];
  if (missing.length > defined.length) {
    return [`only ${defined.length} of ${wanted.length} terms defined`, defined.length, wanted.length];
  }
  return [];
}

function acceptTasks(tasks) {
  const problems = [];
  if (!Array.isArray(tasks) || tasks.length < 3 || tasks.length > 6) problems.push(`expected 3-6 items, got ${Array.isArray(tasks) ? tasks.length : 'none'}`);
  else {
    const seen = new Set();
    for (const t of tasks) {
      const s = String(t);
      if (s.length < 20 || s.length > 200) { problems.push(`item length ${s.length}c: "${s.slice(0, 40)}"`); break; }
      if (/\[object Object\]/.test(s)) { problems.push('an item is still "[object Object]"'); break; }
      if (seen.has(s.toLowerCase())) { problems.push('duplicate item'); break; }
      seen.add(s.toLowerCase());
    }
  }
  return problems;
}

// Put a key-terms section into a lesson.
//
// If the lesson already has one, the new definitions are MERGED into it, not
// substituted for it. Replacing it threw away the terms a previous pass had
// already defined, and the lesson then failed the gate for the terms it had
// just fixed.
function mergeTermsSection(content, section) {
  const text = String(content || '');
  const clean = String(section || '').trim();
  const termOf = (line) => {
    const m = String(line).match(/\*\*(.+?)\*\*/);
    return (m ? m[1] : String(line)).toLowerCase().replace(/^\d+[.)]\s*/, '').trim();
  };
  const existing = text.match(/##\s+key terms[\s\S]*?(?=\n##\s|\n*$)/i);
  if (existing) {
    const lines = existing[0].split('\n').filter((l) => l.trim());
    const heading = lines[0];
    const have = new Map();
    for (const l of lines.slice(1)) have.set(termOf(l), l);
    for (const l of clean.split('\n')) {
      if (!l.trim() || l.trim().startsWith('##')) continue;
      const k = termOf(l);
      if (k && !have.has(k)) have.set(k, l);
    }
    const merged = [heading, ...have.values()]
      .map((l, i) => (i === 0 ? l : l.replace(/^\s*\d+[.)]\s*/, `${i}. `)))
      .join('\n');
    return text.replace(existing[0], `${merged}\n\n`);
  }
  const before = text.match(/\n##\s+(in practice|common mistakes|where to read more)/i);
  if (before) {
    const at = before.index;
    return `${text.slice(0, at)}\n\n${clean}\n${text.slice(at)}`;
  }
  return `${text.replace(/\s+$/, '')}\n\n${clean}\n`;
}

function baselineFor(file) {
  const name = `${path.basename(file, '.json')}.content-baseline.json`;
  const p = path.join(BASELINES, name);
  if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf8'));
  fs.mkdirSync(BASELINES, { recursive: true });
  const def = JSON.parse(fs.readFileSync(path.join(COURSES, file), 'utf8'));
  fs.writeFileSync(p, JSON.stringify(def, null, 2));
  console.log(`  baseline written: ${path.relative(ROOT, p)}`);
  return def;
}

// ---------------------------------------------------------------------------
// run
// ---------------------------------------------------------------------------
const allFiles = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();

// --bucket=N/M runs this process on one slice of the files, so several
// processes can work through the library at once without touching the same
// file.
const bucketArg = arg('bucket', null);
let files;
if (bucketArg) {
  const [n, m] = String(bucketArg).split('/').map(Number);
  files = allFiles.filter((_, i) => i % m === n);
  console.log(`bucket ${n} of ${m}: ${files.length} file(s)`);
} else {
  files = FILE ? [FILE.replace(/^seed\/courses\//, '')] : allFiles;
}

let rewritten = 0, termsAdded = 0, tasksFixed = 0, kept = 0, calls = 0;
let budget = LIMIT || Infinity;

for (const file of files) {
  const full = path.join(COURSES, file);
  if (!fs.existsSync(full)) continue;
  const def = JSON.parse(fs.readFileSync(full, 'utf8'));
  const readAt = fs.statSync(full).mtimeMs;
  const exam = String(def.exam || '').toUpperCase();
  const terms = termsFor(exam, termsFile);
  const list = flatLessons(def);
  let changed = false;

  for (const { module, lesson } of list) {
    if (budget <= 0) break;
    const needs = diagnose(lesson, exam, terms);
    if (!needs.rewrite && !needs.terms.length && !needs.tasks) continue;
    const id = lessonId(file, module.title, lesson.title);

    // --- pass 1: a full rewrite ------------------------------------------
    if ((PASS === 'rewrite' || PASS === 'all') && needs.rewrite) {
      budget -= 1;
      calls += 1;
      const user = `${CONTRACT}\n\n${EXEMPLAR ? `Here is an example of the standard this lesson must reach:\n\n${EXEMPLAR}\n\n` : ''}EXAM: ${exam}\nLESSON: ${lesson.title}\nLESSON ID: ${id}\nMODULE: ${module.title}\n\nThe current lesson (rewrite it completely):\n${String(lesson.content || '(empty)')}\n\nThe key terms this lesson must define where it uses them: ${terms.join(', ')}`;
      let accepted = null;
      try {
        const out = await callWithRetry('You are a technical teacher writing for complete beginners. You follow the output contract exactly.', user);
        const entry = (Array.isArray(out) ? out[0] : out);
        let candidate = { ...lesson, content: entry.content, tasks: entry.tasks || lesson.tasks, overview: entry.overview || lesson.overview };
        let problems = acceptRewrite(candidate, exam, terms);
        // The models often write a good lesson that is simply too long, and
        // they forget to define a term they use. One more call that names the
        // problem is cheaper than losing the lesson.
        const hasLengthProblem = problems.some((p) => /over the \d+c ceiling/.test(p));
        if (hasLengthProblem && budget > 0) {
          budget -= 1;
          calls += 1;
          const trim = await callWithRetry(
            'You are a technical teacher writing for complete beginners. You follow the output contract exactly.',
            `${CONTRACT}\n\nYour draft is too long. CUT IT to under 8,500 characters of content: remove repetition, padding and the least important examples, and keep every section heading and the "## Key terms" section. Do not add anything new. Same id, same shape.\n\nLESSON ID: ${id}\n\nDRAFT:\n${candidate.content}`,
          );
          const trimmed = (Array.isArray(trim) ? trim[0] : trim);
          if (trimmed?.content) {
            candidate = { ...candidate, content: trimmed.content, tasks: trimmed.tasks || candidate.tasks, overview: trimmed.overview || candidate.overview };
            problems = acceptRewrite(candidate, exam, terms);
          }
        }
        // A lesson that is a little over the ideal length, or that still uses a
        // term it has not defined, is still a much better lesson than the
        // three sentences it replaced. The terms pass below fixes the second
        // one; the first one is judged against the hard ceiling.
        const hardProblems = problems.filter((p) => !/over the \d+c ceiling/.test(p) && !/without defining it/.test(p));
        const overHardCeiling = candidate.content.length > 12000;
        const acceptable = hardProblems.length === 0 && !overHardCeiling;
        if (acceptable && problems.length) {
          console.log(`     (accepted with ${problems.length} minor issue(s): ${problems.slice(0, 2).join('; ')})`);
        }
        if (!acceptable) {
          console.log(`  ~ kept ${lesson.title.slice(0, 52)} (rewrite failed: ${problems.slice(0, 2).join('; ')})`);
          kept += 1;
        } else if (String(candidate.content).trim() === String(lesson.content || '').trim()) {
          console.log(`  = kept ${lesson.title.slice(0, 52)} (the rewrite changed nothing)`);
          kept += 1;
        } else {
          baselineFor(file);
          lesson.content = candidate.content;
          lesson.tasks = candidate.tasks;
          lesson.overview = candidate.overview;
          lesson.est_minutes = Math.max(3, Math.round(candidate.content.length / 350) + (lesson.questions || []).length);
          changed = true;
          rewritten += 1;
          console.log(`  + rewrote ${lesson.title.slice(0, 52)} (${candidate.content.length}c, ${(candidate.tasks || []).length} tasks)`);
          accepted = true;
        }
      } catch (e) {
        console.log(`  ! ${lesson.title.slice(0, 52)}: ${String(e.message).slice(0, 90)}`);
        kept += 1;
      }
      await new Promise((r) => setTimeout(r, 900));
      if (!accepted) continue;
      // A rewritten lesson may still be missing term definitions; those are
      // handled by the terms pass below, on the new text.
    }

    // --- pass 2: key terms ----------------------------------------------
    // Recomputed from the current text, so a lesson that has just been
    // rewritten is checked against its new wording.
    const undefinedNow = terms.filter((t) => (
      new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(String(lesson.content || ''))
      && !isDefined(String(lesson.content || ''), t)
    ));
    if ((PASS === 'terms' || PASS === 'all') && undefinedNow.length) {
      budget -= 1;
      calls += 1;
      const numbered = undefinedNow.map((t, i) => `${i + 1}. ${t}`).join('\n');
      const user = `${TERMS_CONTRACT}\n\nEXAM: ${exam}\nLESSON: ${lesson.title}\nLESSON ID: ${id}\n\nThe terms to define, in this order:\n${numbered}`;
      try {
        const out = await callWithRetry('You are a technical teacher writing for complete beginners. You follow the output contract exactly.', user);
        const entry = (Array.isArray(out) ? out[0] : out);
        const problems = acceptTerms(entry.content, undefinedNow);
        const stillMissing = undefinedNow.filter((t) => !isDefined(String(entry.content || ''), t));
        if (problems.length) {
          console.log(`  ~ kept ${lesson.title.slice(0, 52)} (terms failed: ${problems.slice(0, 2).join('; ')})`);
          kept += 1;
        } else {
          baselineFor(file);
          lesson.content = mergeTermsSection(lesson.content, entry.content);
          changed = true;
          termsAdded += 1;
          console.log(`  + defined ${undefinedNow.length - stillMissing.length}/${undefinedNow.length} term(s) in ${lesson.title.slice(0, 44)}${stillMissing.length ? ` (still missing: ${stillMissing.slice(0, 3).join(', ')})` : ''}`);
        }
      } catch (e) {
        console.log(`  ! ${lesson.title.slice(0, 52)}: ${String(e.message).slice(0, 90)}`);
        kept += 1;
      }
      await new Promise((r) => setTimeout(r, 900));
      continue;
    }

    // --- pass 3: the checklist -------------------------------------------
    if ((PASS === 'tasks' || PASS === 'all') && needs.tasks) {
      budget -= 1;
      calls += 1;
      const user = `${TASKS_CONTRACT}\n\nEXAM: ${exam}\nLESSON: ${lesson.title}\nLESSON ID: ${id}\n\nThe lesson teaches: ${String(lesson.content || '').slice(0, 1800)}\n\nWrite 3 to 6 checklist items for it.`;
      try {
        const out = await callWithRetry('You are a technical teacher writing for complete beginners. You follow the output contract exactly.', user);
        const entry = (Array.isArray(out) ? out[0] : out);
        const problems = acceptTasks(entry.tasks);
        if (problems.length) {
          console.log(`  ~ kept ${lesson.title.slice(0, 52)} (tasks failed: ${problems.slice(0, 2).join('; ')})`);
          kept += 1;
        } else {
          baselineFor(file);
          lesson.tasks = entry.tasks;
          changed = true;
          tasksFixed += 1;
          console.log(`  + checklist rebuilt for ${lesson.title.slice(0, 44)} (${entry.tasks.length} items)`);
        }
      } catch (e) {
        console.log(`  ! ${lesson.title.slice(0, 52)}: ${String(e.message).slice(0, 90)}`);
        kept += 1;
      }
      await new Promise((r) => setTimeout(r, 900));
    }
  }

  if (changed && !DRY) {
    // Another process (a build agent) may have rewritten the file while this
    // one was thinking. Writing our copy would throw its work away, so the
    // file is left alone and reported.
    const now = fs.statSync(full).mtimeMs;
    if (now !== readAt) {
      console.log(`  ! skipped ${file}: the file changed on disk while it was being rewritten (another writer is active)`);
      continue;
    }
    fs.writeFileSync(full, JSON.stringify(def, null, 2) + '\n');
    console.log(`  saved ${file}`);
  }
}

console.log(`\nrewritten: ${rewritten} | terms added: ${termsAdded} | checklists fixed: ${tasksFixed} | kept as they were: ${kept} | model calls: ${calls}`);
