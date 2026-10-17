// ===========================================================================
//  Unattended content generation.
//
//  A chat window cannot continue itself: every lesson needs you to type
//  "continue", and a rate limit stops it dead until you come back. This script
//  is the part that removes you from the loop. It:
//
//    * loads the campaign prompt straight out of docs/KNOWLEDGE_BANK_PROMPT.md,
//      so the prompt has exactly one home and cannot drift from this file
//    * starts the model on one exam, then sends "continue" by itself
//    * merges every lesson it returns into seed/courses/<exam>.json
//    * runs the --strict validator after each merge and refuses bad content
//    * waits out rate limits with backoff instead of dying
//    * checkpoints after every batch, so a crash or a Ctrl-C resumes where it
//      stopped
//    * never asks you anything, and never needs you to be watching
//
//  Usage (Windows):
//      set GEMINI_API_KEY=...
//      node tools/generate-content.mjs --exams sc-300
//      node tools/generate-content.mjs --exams sc-300,sc-200 --max-batches 80
//      node tools/generate-content.mjs --exams sc-300 --resume
//
//  Prompt documents:
//      --prompt=<file>            default docs/KNOWLEDGE_BANK_PROMPT.md
//      --prompt-block=<name>      pick a named block when the file holds several
//      --print-prompt             show what would be sent, spend no API call
//      --out=<file>               with --print-prompt, write it to a file to copy from
//      --questions=<n>            fills {{QUESTIONS_PER_EXAM}}   (default 300)
//      --scope=<text>             fills {{SCOPE}}  (default "knowledge base + question bank")
//
//  A prompt document may carry {{EXAM_CODE}}, {{EXAM_NAME}}, {{VENDOR}},
//  {{QUESTIONS_PER_EXAM}} and {{SCOPE}}. They are filled in here from the exam code on
//  the command line. A template sent with those still in it wastes the whole turn,
//  because the model cannot know which exam to build and must not guess - so if any
//  {{...}} survives substitution, the run stops with an error naming it.
//
//  Providers:
//      --provider gemini   (default)  needs GEMINI_API_KEY
//      --provider openai               needs OPENAI_API_KEY and OPENAI_BASE_URL
//
//  Nothing is imported into the database unless you pass --import.
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const STATE_PATH = path.join(ROOT, 'data', 'generate-state.json');
const LOG_DIR = path.join(ROOT, 'logs');

// Default order: fundamentals first, then associate, then expert. Fixed on
// purpose - "popularity" cannot be verified and a model must not guess it.
const DEFAULT_ORDER = [
  'AZ-900', 'SC-900', 'SC-300', 'SC-200', 'SC-500', 'SC-401',
  'SC-100', 'MS-102', 'MD-102', 'MS-700', 'MS-721', 'MB-230',
];

// --- arguments -------------------------------------------------------------

function arg(name, fallback) {
  const flag = `--${name}`;
  for (let i = 0; i < process.argv.length; i += 1) {
    const a = process.argv[i];
    if (a === flag) {
      const next = process.argv[i + 1];
      // `--exams sc-300` and `--exams=sc-300` must both work. A bare flag
      // followed by another flag is a boolean.
      return next && !next.startsWith('--') ? next : true;
    }
    if (a.startsWith(`${flag}=`)) return a.slice(flag.length + 1);
  }
  return fallback;
}

const provider = String(arg('provider', process.env.GENERATE_PROVIDER || 'gemini')).toLowerCase();
const model = String(arg('model', process.env.GENERATE_MODEL || (provider === 'gemini' ? 'gemini-2.5-pro' : 'gpt-4o')));
const maxBatches = Number(arg('max-batches', 120));
const resume = Boolean(arg('resume', false));
const doImport = Boolean(arg('import', false));
const dryRun = Boolean(arg('dry-run', false));
const append = Boolean(arg('append', false));
const temperature = Number(arg('temperature', 0.6));
const maxOutputTokens = Number(arg('max-tokens', 32000));
const maxRetries = Number(arg('retries', 6));

const examsArg = String(arg('exams', '')).trim();
const exams = (examsArg ? examsArg.split(',').map((s) => s.trim()).filter(Boolean) : DEFAULT_ORDER).map((c) => c.toUpperCase());

// Where finished exam files are written. Defaults to the real course directory;
// --out-dir exists so a test run (or a dry experiment) cannot touch real content.
const COURSES = path.resolve(ROOT, String(arg('out-dir', path.join('seed', 'courses'))));
fs.mkdirSync(COURSES, { recursive: true });

// --- the prompt, loaded from its one home ----------------------------------

// --prompt=<file> points the runner at a different prompt document, so the same
// unattended loop can also drive the research pass in
// docs/RESEARCH_CRAWL_PROMPT.md. Whatever the file, the prompt must sit inside a
// "<!-- BEGIN ... --> ... <!-- END ... -->" pair wrapping one fenced code block;
// the marker names are read from the file rather than hard-coded, so renaming a
// block cannot silently break the runner.
function loadPrompt() {
  const docName = String(arg('prompt', path.join('docs', 'KNOWLEDGE_BANK_PROMPT.md')));
  const docPath = path.isAbsolute(docName) ? docName : path.join(ROOT, docName);
  if (!fs.existsSync(docPath)) throw new Error(`prompt file not found: ${docPath}`);
  const doc = fs.readFileSync(docPath, 'utf8');
  const rel = path.relative(ROOT, docPath);
  // BEGIN comments may carry a note after " - " for whoever reads the file (the
  // campaign block does). The note is not part of the name, so the END marker is
  // found by searching for the cleaned name rather than with a backreference.
  const found = [];
  for (const begin of doc.matchAll(/<!--\s*BEGIN\s+([^>]*?)\s*-->/g)) {
    const name = begin[1].split(' - ')[0].trim();
    const endAt = doc.indexOf(`<!-- END ${name} -->`, begin.index);
    if (endAt === -1) continue;
    const inner = doc.slice(begin.index + begin[0].length, endAt);
    const fence = /```[a-z]*\n([\s\S]*?)\n```/.exec(inner);
    if (fence) found.push({ name, text: fence[1].trim() });
  }
  if (!found.length) {
    throw new Error(`no "<!-- BEGIN ... -->...<!-- END ... -->" block wrapping a fenced code block in ${rel}`);
  }
  // A file may hold several blocks (a Gemini one and a model-agnostic one). Pick
  // by --prompt-block=<name> when asked, otherwise the first that mentions Gemini,
  // otherwise the first - this runner is the Gemini path.
  const wanted = arg('prompt-block');
  if (typeof wanted === 'string') {
    const hit = found.find((b) => b.name.toLowerCase() === wanted.toLowerCase());
    if (!hit) throw new Error(`no block named "${wanted}" in ${rel}. Found: ${found.map((b) => b.name).join(', ')}`);
    if (!/gemini/i.test(hit.name) && provider === 'gemini') {
      log(`note: block "${hit.name}" is not the Gemini variant, but --provider is gemini`);
    }
    return hit.text;
  }
  const gemini = found.find((b) => /gemini/i.test(b.name));
  return (gemini || found[0]).text;
}

// --- filling the template --------------------------------------------------

// Some prompt documents carry {{PLACEHOLDERS}} so one file works for every exam.
// They must be filled before the text is sent: a template that reaches a model with
// {{EXAM_CODE}} still in it cannot be acted on - the model cannot guess which exam and
// must not invent one - so the whole turn is wasted. That happened once already.
function readCatalogue() {
  const p = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
  if (!fs.existsSync(p)) return [];
  const raw = JSON.parse(fs.readFileSync(p, 'utf8'));
  return Array.isArray(raw) ? raw : Object.values(raw);
}

// The catalogue has no vendor column, so the vendor is read off the exam code. New
// prefixes must be added here or the prompt will say "other" and the model will be
// told the wrong vendor.
function vendorFor(code) {
  if (/^(SC|AZ|MS|MD|MB|AI|DP|PL|DA|AB)-/.test(code)) return 'Microsoft';
  if (/^GCP/.test(code)) return 'Google Cloud';
  if (/^(CCNA|CCNP|CCIE|CCST|CCDE)/.test(code)) return 'Cisco';
  if (/^(CLF|SAA|DVA|SOA|DEA|MLA|SAP|DOP|SCS|ANS|AIF)/.test(code)) return 'AWS';
  return 'other';
}

function fillPrompt(text, code) {
  const entry = readCatalogue().find((e) => String(e.code || '')
    .split('/').map((s) => s.trim()).includes(code)) || {};
  const values = {
    EXAM_CODE: code,
    EXAM_NAME: entry.name || code,
    VENDOR: vendorFor(code),
    QUESTIONS_PER_EXAM: String(arg('questions', 300)),
    SCOPE: String(arg('scope', 'knowledge base + question bank')),
    SOURCE_TAG: String(arg('source', provider === 'gemini' ? 'ai-gemini' : `ai-${provider}`)),
    REPO: ROOT,
  };
  let out = text;
  // The lowercase form is used to build the slug, so it must be replaced before the
  // plain form or "{{EXAM_CODE}}" would match inside it.
  out = out.replaceAll('{{EXAM_CODE lowercased}}', code.toLowerCase());
  for (const [k, v] of Object.entries(values)) out = out.replaceAll(`{{${k}}}`, v);
  const left = out.match(/\{\{[^}]+\}\}/g);
  if (left) {
    // Failing here is the point: a prompt document that grows a placeholder the
    // runner does not know about must stop the run, not quietly send the template.
    throw new Error(`unfilled placeholder(s) in the prompt: ${[...new Set(left)].join(', ')}. `
      + 'Add them to fillPrompt() in this file, or remove them from the prompt document.');
  }
  return out;
}

// --- logging ---------------------------------------------------------------

fs.mkdirSync(LOG_DIR, { recursive: true });
fs.mkdirSync(path.dirname(STATE_PATH), { recursive: true });
const LOG_PATH = path.join(LOG_DIR, `generate-${new Date().toISOString().replace(/[:.]/g, '-')}.log`);
const logStream = fs.createWriteStream(LOG_PATH, { flags: 'a' });

function log(message) {
  const line = `[${new Date().toISOString()}] ${message}`;
  console.log(line);
  logStream.write(line + '\n');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// --- providers -------------------------------------------------------------

async function callGemini(history) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('GEMINI_API_KEY is not set');
  const url = `${(process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com').replace(/\/$/, '')}/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
  const body = {
    contents: history.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
    generationConfig: { maxOutputTokens, temperature },
  };
  const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const text = await res.text();
  if (!res.ok) throw new HttpError(res.status, text.slice(0, 400));
  const data = JSON.parse(text);
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const out = parts.map((p) => p.text || '').join('');
  if (!out) throw new Error('empty response: ' + JSON.stringify(data).slice(0, 300));
  return out;
}

async function callOpenAI(history) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error('OPENAI_API_KEY is not set');
  const base = (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
  const body = { model, messages: history, temperature, max_tokens: maxOutputTokens };
  const res = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new HttpError(res.status, text.slice(0, 400));
  const data = JSON.parse(text);
  const out = data?.choices?.[0]?.message?.content || '';
  if (!out) throw new Error('empty response: ' + JSON.stringify(data).slice(0, 300));
  return out;
}

class HttpError extends Error {
  constructor(status, body) { super(`HTTP ${status}: ${body}`); this.status = status; }
}

const callModel = provider === 'gemini' ? callGemini : callOpenAI;

async function callWithBackoff(history, label) {
  let wait = 5000;
  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    try {
      return await callModel(history);
    } catch (err) {
      const rateLimited = err instanceof HttpError && (err.status === 429 || err.status >= 500);
      if (!rateLimited || attempt === maxRetries) throw err;
      const jitter = Math.floor(Math.random() * 2000);
      log(`  ${label}: ${err.message.slice(0, 90)} - waiting ${Math.round((wait + jitter) / 1000)}s (attempt ${attempt}/${maxRetries})`);
      await sleep(wait + jitter);
      wait = Math.min(wait * 2, 5 * 60 * 1000);
    }
  }
  throw new Error('unreachable');
}

// --- reading the model's reply ---------------------------------------------

// Pull the first complete JSON object out of a reply that also contains the
// PLAN line and the trailing BATCH line. Scans braces while respecting strings,
// so a brace inside a question stem cannot end the object early.
function extractJson(text) {
  const start = text.indexOf('{');
  if (start === -1) return null;
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let i = start; i < text.length; i += 1) {
    const ch = text[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        try { return JSON.parse(text.slice(start, i + 1)); } catch { return null; }
      }
    }
  }
  return null;
}

function planLine(text) {
  const m = /^PLAN .*$/m.exec(text);
  return m ? m[0].trim() : '';
}

function examFinished(text, code) {
  // "exam SC-300 done", "SC-300 is complete", or an explicit DONE marker.
  const patterns = [
    new RegExp(`\\b${code}\\b[^\\n]{0,40}\\b(done|complete|completed|finished)\\b`, 'i'),
    new RegExp(`done\\b[^\\n]{0,40}\\b${code}\\b`, 'i'),
    /^BATCH\s+\d+\s+of\s+\d+\s+complete[^\n]*all\s+exams/i,
  ];
  return patterns.some((p) => p.test(text));
}

// --- merging into the course file ------------------------------------------

function questionPrompts(course) {
  const set = new Set();
  for (const mod of course.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const q of lesson.questions || []) {
        const p = q.prompt ?? q.q;
        if (typeof p === 'string') set.add(p);
      }
    }
  }
  return set;
}

function mergeCourse(existing, incoming, code) {
  const base = existing || {
    exam: incoming.exam || code,
    slug: incoming.slug || code.toLowerCase(),
    source: incoming.source || 'authored',
    title: incoming.title || code,
    summary: incoming.summary || '',
    description: incoming.description || '',
    modules: [],
  };
  if (!Array.isArray(base.modules)) base.modules = [];

  const seenPrompts = questionPrompts(base);
  let addedLessons = 0;
  let droppedQuestions = 0;
  const droppedList = [];

  for (const mod of incoming.modules || []) {
    if (!mod || typeof mod.title !== 'string') continue;
    let target = base.modules.find((m) => m.title === mod.title);
    if (!target) {
      target = { title: mod.title, summary: mod.summary || '', lessons: [] };
      base.modules.push(target);
    } else if (!target.summary && mod.summary) {
      target.summary = mod.summary;
    }
    for (const lesson of mod.lessons || []) {
      if (!lesson || typeof lesson.title !== 'string') continue;
      if (target.lessons.some((l) => l.title === lesson.title)) continue;

      // The validator refuses a duplicate prompt anywhere in the bank, so drop
      // a repeat here and say which one, rather than writing content that will
      // not import.
      const kept = [];
      for (const q of lesson.questions || []) {
        const p = q.prompt ?? q.q;
        if (typeof p === 'string' && seenPrompts.has(p)) {
          droppedQuestions += 1;
          if (droppedList.length < 5) droppedList.push(String(p).slice(0, 60));
          continue;
        }
        if (typeof p === 'string') seenPrompts.add(p);
        kept.push(q);
      }
      if (!kept.length) continue;
      target.lessons.push({ ...lesson, questions: kept });
      addedLessons += 1;
    }
  }
  return { course: base, addedLessons, droppedQuestions, droppedList };
}

function writeCourse(file, course) {
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(course, null, 2) + '\n');
  fs.renameSync(tmp, file);
}

function validate(file) {
  const res = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'validate-content.mjs'), '--strict', file], {
    cwd: ROOT, encoding: 'utf8',
  });
  return { ok: res.status === 0, out: `${res.stdout || ''}${res.stderr || ''}` };
}

// --- state -----------------------------------------------------------------

function loadState() {
  if (!resume || !fs.existsSync(STATE_PATH)) return null;
  try { return JSON.parse(fs.readFileSync(STATE_PATH, 'utf8')); } catch { return null; }
}

function saveState(state) {
  const tmp = `${STATE_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2));
  fs.renameSync(tmp, STATE_PATH);
}

// --- the loop --------------------------------------------------------------

async function buildExam(code, state) {
  const file = path.join(COURSES, `${code.toLowerCase()}.json`);
  const history = state?.history?.length
    ? state.history
    : [{ role: 'user', content: `${fillPrompt(loadPrompt(), code)}\n\nEXAM TO BUILD NOW: ${code}\nBuild only this exam. Do not switch to another one until it is complete.\nBegin now.` }];

  let course = null;
  if (fs.existsSync(file)) {
    if (!append) {
      log(`  ${code}: ${path.relative(ROOT, file)} already exists - skipping (pass --append to extend it)`);
      return { skipped: true };
    }
    course = JSON.parse(fs.readFileSync(file, 'utf8'));
  }

  let batches = state?.batches || 0;
  let emptyReplies = 0;

  while (batches < maxBatches) {
    const label = `${code} batch ${batches + 1}`;
    log(`  ${label}: asking ${provider}/${model}`);

    let reply;
    try {
      reply = await callWithBackoff(history, label);
    } catch (err) {
      log(`  ${label}: giving up - ${err.message.slice(0, 200)}`);
      saveState({ code, history, batches });
      return { failed: true };
    }

    const plan = planLine(reply);
    if (plan) log(`  ${plan}`);

    const incoming = extractJson(reply);
    history.push({ role: 'assistant', content: reply });

    if (!incoming) {
      // The final reply is usually "exam <CODE> done" with no JSON in it, so the
      // completion check has to run on this path too - otherwise a finished exam
      // looks like a stalled one.
      if (examFinished(reply, code)) {
        log(`  ${code}: the model reports the exam is complete after ${batches} batch(es)`);
        return { done: true, batches };
      }
      emptyReplies += 1;
      log(`  ${label}: no JSON in the reply (${emptyReplies} in a row)`);
      if (emptyReplies >= 3) {
        log(`  ${label}: three replies without JSON and no completion marker - stopping this exam`);
        saveState({ code, history, batches });
        return { failed: true };
      }
      history.push({ role: 'user', content: 'That reply had no JSON. Do not ask anything - output the next lesson JSON object now.' });
      continue;
    }
    emptyReplies = 0;

    const merged = mergeCourse(course, incoming, code);
    course = merged.course;

    if (merged.droppedQuestions) {
      log(`  ${label}: dropped ${merged.droppedQuestions} duplicate question(s): ${merged.droppedList.join(' | ')}`);
    }
    if (!merged.addedLessons) {
      log(`  ${label}: nothing new to add (a lesson with that title is already stored)`);
    }

    if (!dryRun) {
      writeCourse(file, course);
      const check = validate(file);
      if (!check.ok) {
        log(`  ${label}: --strict REJECTED the file, reverting this batch`);
        log(check.out.split('\n').filter((l) => /FAIL|error|Result/.test(l)).slice(0, 12).join('\n'));
        return { failed: true, rejected: true };
      }
      log(`  ${label}: +${merged.addedLessons} lesson(s), file valid`);
    } else {
      log(`  ${label}: dry run, +${merged.addedLessons} lesson(s) not written`);
    }

    batches += 1;
    saveState({ code, history, batches });

    if (examFinished(reply, code)) {
      log(`  ${code}: the model reports the exam is complete after ${batches} batch(es)`);
      return { done: true, batches };
    }

    history.push({ role: 'user', content: 'continue' });
  }

  log(`  ${code}: hit the --max-batches limit (${maxBatches})`);
  return { done: false, batches };
}

async function main() {
  log(`generate-content: provider=${provider} model=${model} exams=${exams.join(',')} maxBatches=${maxBatches}${dryRun ? ' DRY RUN' : ''}`);

  // --print-prompt shows exactly what will be sent, then stops. It exists so the
  // prompt block can be checked without spending a single API call, and so the
  // runner can be pointed at a prompt document that is not the default one.
  if (process.argv.includes('--print-prompt')) {
    // Printed AFTER the placeholders are filled, so what you read is exactly what the
    // model would receive - including the exam code, name and vendor.
    const code = exams[0];
    const text = fillPrompt(loadPrompt(), code);
    const src = String(arg('prompt', path.join('docs', 'KNOWLEDGE_BANK_PROMPT.md')));
    log(`prompt loaded from ${src} and filled in for ${code} (${text.length} chars). `
      + `${examsArg ? '' : 'No --exams given, so it uses the first exam in the default order.'}`);
    // --out=<file> writes the filled prompt to a file instead of the console. This is the
    // path for pasting by hand: the file is UTF-8 with no BOM, so copying from it cannot
    // drag in the stray characters that a PowerShell redirection would add.
    const out = arg('out');
    if (out) {
      const outPath = path.isAbsolute(String(out)) ? String(out) : path.join(ROOT, String(out));
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, `${text}\n`, 'utf8');
      log(`written to ${outPath} - open it, copy all of it, paste it as one message.`);
      return;
    }
    process.stdout.write(`${text}\n`);
    return;
  }

  if (provider === 'gemini' && !process.env.GEMINI_API_KEY && !dryRun) {
    log('GEMINI_API_KEY is not set. Set it and run again:');
    log('  set GEMINI_API_KEY=your-key-here');
    process.exit(2);
  }
  if (provider !== 'gemini' && !process.env.OPENAI_API_KEY && !dryRun) {
    log('OPENAI_API_KEY is not set. Set it and run again.');
    process.exit(2);
  }

  const saved = loadState();
  let startAt = 0;
  if (saved?.code) {
    startAt = exams.indexOf(saved.code);
    if (startAt === -1) startAt = 0;
    const done = exams.slice(0, startAt).length;
    log(`resuming: ${done} exam(s) already passed, restarting at ${exams[startAt]}`);
  }

  for (let i = startAt; i < exams.length; i += 1) {
    const code = exams[i];
    log(`exam ${code} (${i + 1} of ${exams.length})`);
    const state = saved && saved.code === code ? saved : null;
    const result = await buildExam(code, state);
    if (result.failed) {
      log(`stopping: ${code} did not finish. Fix the cause, then re-run with --resume.`);
      log(`log file: ${LOG_PATH}`);
      process.exit(1);
    }
  }

  log('all requested exams finished.');
  if (doImport) {
    log('importing into the database (additive; learner progress untouched)');
    const seed = spawnSync(process.execPath, [path.join(ROOT, 'seed', 'build-seed.js')], { cwd: ROOT, encoding: 'utf8', stdio: 'inherit' });
    let failed = seed.status !== 0;
    log(seed.status === 0 ? 'new courses: imported.' : `new courses: build-seed exited with status ${seed.status}.`);

    // build-seed.js only inserts a course whose slug is NEW, so every exam that
    // was already in the database - which is all 12 in the default order - had
    // its freshly generated lessons merged into the seed file and then skipped
    // here. The append path is what actually puts them in the database.
    for (const code of exams) {
      const rel = path.join('seed', 'courses', `${code.toLowerCase()}.json`);
      if (!fs.existsSync(path.join(ROOT, rel))) continue;
      const res = spawnSync(process.execPath,
        [path.join(ROOT, 'tools', 'apply-course-file.mjs'), `--file=${rel}`, '--write', '--db'],
        { cwd: ROOT, encoding: 'utf8', stdio: 'inherit' });
      if (res.status !== 0) { failed = true; log(`${code}: apply-course-file exited with status ${res.status}`); }
    }
    log(failed ? 'import finished with errors.' : 'import finished.');
  } else {
    log('nothing was imported. To import: node seed/build-seed.js');
  }
  log(`log file: ${LOG_PATH}`);
}

main().catch((err) => {
  log(`fatal: ${err.stack || err.message}`);
  process.exit(1);
});
