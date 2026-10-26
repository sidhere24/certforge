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
//      --provider openrouter           needs OPENROUTER_API_KEY; any OpenRouter chat
//                                      model, open-weight by default (deepseek-v4-pro)
//
//  Nothing is imported into the database unless you pass --import.
// ===========================================================================

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { vendorFor, vendorCode, primaryCode } from './exam-codes.mjs';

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
// Free-tier default: a :free model costs nothing (this key allows 50 free requests a
// day). Pass --model deepseek/deepseek-v4-pro once the account has credits for higher
// quality; nothing else changes.
const DEFAULT_MODELS = { gemini: 'gemini-2.5-pro', openrouter: 'nvidia/nemotron-3-ultra-550b-a55b:free', openai: 'gpt-4o' };
const model = String(arg('model', process.env.GENERATE_MODEL || DEFAULT_MODELS[provider] || 'gpt-4o'));
const maxBatches = Number(arg('max-batches', 120));
const resume = Boolean(arg('resume', false));
const doImport = Boolean(arg('import', false));
const dryRun = Boolean(arg('dry-run', false));
// Whether an existing course file is extended rather than skipped. In the endless
// queue this is decided per exam (see runQueue), because an exam that was half-built
// yesterday must be extended today.
let append = Boolean(arg('append', false));
const temperature = Number(arg('temperature', 0.6));
const maxOutputTokens = Number(arg('max-tokens', 32000));
const maxRetries = Number(arg('retries', 6));

// --- the endless queue ------------------------------------------------------
//
// "Build every exam, one after another, and do not stop when the tokens run out."
// --until-done turns the run into that: it works through data/content-queue.json,
// waits out rate limits for as long as they last, moves past an exam that keeps
// failing instead of dying on it, and sleeps between rounds until everything is built.
const untilDone = Boolean(arg('until-done', false)) || Boolean(arg('all', false));
const queueArg = String(arg('queue', path.join('data', 'content-queue.json')));
const queuePath = path.isAbsolute(queueArg) ? queueArg : path.join(ROOT, queueArg);
// Separate from the queue file so two runs with different queues (or a test run) do not
// tread on each other's progress.
const queueStateArg = String(arg('state', path.join('data', 'content-queue-state.json')));
const QUEUE_STATE_PATH = path.isAbsolute(queueStateArg) ? queueStateArg : path.join(ROOT, queueStateArg);
const doneAt = Number(arg('done-at', 150));
const maxWaitSec = Number(arg('max-wait', 900));
const maxWaitDailySec = Number(arg('max-wait-daily', 90000));
const paceSec = Number(arg('pace', 0));
const roundWaitMin = Number(arg('round-wait', 20));
const attemptsPerExam = Number(arg('attempts-per-exam', 5));
const maxRounds = Number(arg('rounds', 0));
const rebuildSet = new Set(String(arg('rebuild', '')).toUpperCase().split(',').map((s) => s.trim()).filter(Boolean));
// Off by default: grounded Gemini requests are billed separately from the ordinary free
// allowance, so it is a cost decision the user should make explicitly.
const grounding = Boolean(arg('grounding', false));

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
    if (!/gemini|all models/i.test(hit.name) && provider === 'gemini') {
      // "all models" blocks name no provider on purpose - they branch inside the prompt
      // on whether the model can browse - so they are not a mismatch worth warning about.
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

// The catalogue has no vendor column, so the vendor is read off the exam code, and the
// codes our own seed files use (AWS-CCP) are translated to the vendor's (CLF-C02).
// Both live in tools/exam-codes.mjs so this file and the queue builder cannot disagree.
// The running order handed to the "exam after exam" prompt, as {{QUEUE}}. It is read from
// data/content-queue.json each time the prompt is filled, so a prompt you paste next week
// still names the exams that are actually left instead of a list typed into the document
// once and then going stale.
//
// The slug is part of each line on purpose. The prompt tells the model to copy it exactly,
// and that is what stops a made-up slug from writing a SECOND course into the database
// instead of updating the real one.
let queueOrderCache = null;
function queueOrder() {
  if (queueOrderCache !== null) return queueOrderCache;
  const file = path.join(ROOT, 'data', 'content-queue.json');
  const noQueue = 'There is no queue file yet, so there is no running order to show. '
    + 'Make one with: node tools/init-content-queue.mjs\n'
    + 'Until then, build the exam named in the header, and ask for the next one when it is done.';
  if (!fs.existsSync(file)) { queueOrderCache = noQueue; return queueOrderCache; }
  let spec;
  try { spec = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) {
    queueOrderCache = `The queue file could not be read (${e.message}).\n${noQueue}`;
    return queueOrderCache;
  }
  const doneAt = Number(spec.doneAt) || 150;
  const rows = [];
  for (const e of (Array.isArray(spec) ? spec : spec.queue || [])) {
    const code = String(e.code || '').toUpperCase();
    if (!code) continue;
    const fileSlug = String(e.slug || code.toLowerCase());
    const courseSlug = String(e.courseSlug || e.slug || code.toLowerCase());
    // Count the file rather than trust the queue: the two disagree whenever the other
    // content agent has been working, and the file is the thing that ships.
    let now = 0;
    const f = path.join(COURSES, `${fileSlug}.json`);
    if (fs.existsSync(f)) {
      try {
        const def = JSON.parse(fs.readFileSync(f, 'utf8'));
        now = (def.modules || []).flatMap((m) => m.lessons || [])
          .reduce((n, l) => n + (l.questions || []).length, 0);
      } catch { now = 0; }
    }
    if (now >= doneAt) continue;
    rows.push(`  ${String(rows.length + 1).padStart(2)}. ${code} | ${e.vendor || 'other'} | `
      + `${e.level || 'level not stated'} | ${now} questions in the file now | slug: ${courseSlug} | ${e.name || code}`);
  }
  queueOrderCache = rows.length
    ? `${rows.length} exams are still to build, in this order. The ones already finished are not\n`
      + 'listed. Work down the list one exam at a time. Do not re-order it, and do not re-number it:\n\n'
      + rows.join('\n')
    : 'Every exam in the queue is already built, so there is nothing left in the running order.';
  return queueOrderCache;
}

function fillPrompt(text, code) {
  // No exam named — which is how the "exam after exam" prompt is filled — starts at the head
  // of the running order, so the header always names the first exam that still needs writing.
  const order = queueOrder();
  const head = /^\s*\d+\.\s+([A-Za-z0-9][A-Za-z0-9-]*)\s*\|/m.exec(order);
  const startCode = String(code || '').trim() || (head ? head[1] : DEFAULT_ORDER[0]);
  const wanted = vendorCode(startCode);
  const entry = readCatalogue().find((e) => String(e.code || '')
    .split('/').map((s) => primaryCode(s)).includes(wanted)) || {};
  const values = {
    EXAM_CODE: wanted,
    EXAM_NAME: entry.name || startCode,
    VENDOR: vendorFor(wanted),
    QUESTIONS_PER_EXAM: String(arg('questions', 300)),
    SCOPE: String(arg('scope', 'knowledge base + question bank')),
    SOURCE_TAG: String(arg('source', provider === 'gemini' ? 'ai-gemini' : `ai-${provider}`)),
    REPO: ROOT,
    QUEUE: order,
    // CHAT when the text is going to be pasted by hand, RUNNER when this file is driving the
    // API. The prompt's ending differs: in RUNNER mode the model must stop after the DONE line,
    // because a script decides which exam is next, and a lesson written for the next exam here
    // would be filed under the current one.
    MODE: process.argv.includes('--print-prompt') ? 'CHAT' : 'RUNNER',
  };
  let out = text;
  // The lowercase form is used to build the slug, so it must be replaced before the
  // plain form or "{{EXAM_CODE}}" would match inside it.
  out = out.replaceAll('{{EXAM_CODE lowercased}}', wanted.toLowerCase());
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
  // Trimmed because the key is often pasted or read from a file, and a stray trailing
  // space is a 400 from the API that looks like a bad key.
  const key = String(process.env.GEMINI_API_KEY || '').trim();
  if (!key) throw new Error('GEMINI_API_KEY is not set');
  const url = `${(process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com').replace(/\/$/, '')}/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
  const body = {
    contents: history.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
    generationConfig: { maxOutputTokens, temperature },
  };
  // --grounding lets the model search the web while it writes, so it can check a
  // product name or a limit instead of recalling it. It is off by default: Google bills
  // grounded requests separately from the ordinary free allowance, so switching it on
  // is a cost decision, not a quality one.
  if (grounding) body.tools = [{ google_search: {} }];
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

// The key normally comes from the environment. An unattended or scheduled run may
// not inherit the user environment, so fall back to a small file kept OUTSIDE the
// repository (never committed) at ~/.certforge/openrouter.key.
function openRouterKey() {
  const fromEnv = String(process.env.OPENROUTER_API_KEY || '').trim();
  if (fromEnv) return fromEnv;
  try {
    return String(fs.readFileSync(path.join(os.homedir(), '.certforge', 'openrouter.key'), 'utf8')).trim();
  } catch {
    return '';
  }
}

async function callOpenRouter(history) {
  const key = openRouterKey();
  if (!key) throw new Error('OPENROUTER_API_KEY is not set (environment or ~/.certforge/openrouter.key)');
  const base = (process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1').replace(/\/$/, '');
  // OpenRouter speaks the same chat-completions shape as OpenAI. The HTTP-Referer
  // and X-Title headers are optional attribution, not required for the call.
  const body = { model, messages: history, temperature, max_tokens: maxOutputTokens };
  const res = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${key}`,
      'HTTP-Referer': process.env.OPENROUTER_SITE_URL || 'https://github.com/sidhere24/certforge',
      'X-Title': process.env.OPENROUTER_SITE_NAME || 'CertForge knowledge bank',
    },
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

const callModel = provider === 'gemini' ? callGemini
  : provider === 'openrouter' ? callOpenRouter
  : callOpenAI;

// --- waiting for tokens to come back ---------------------------------------

// Google says how long to wait, in the error body:
//   {"error":{"status":"RESOURCE_EXHAUSTED","details":[
//      {"@type":"type.googleapis.com/google.rpc.RetryInfo","retryDelay":"31s"}]}}
// Using its number is the difference between knocking again when the window has
// actually reopened and being refused over and over while it has not.
function retryDelayMs(body) {
  const m = /"retryDelay"\s*:\s*"?(\d+(?:\.\d+)?)s"?/.exec(body);
  return m ? Math.round(Number(m[1]) * 1000) : 0;
}

// A per-day quota does not reopen in a minute, and no amount of backoff will find it.
// Google's daily quotas reset at midnight Pacific Time, so that is when to come back.
function isDailyQuota(body) {
  return /quota/i.test(body) && /(per ?day|perday|daily|resource_exhausted)/i.test(body);
}

function msUntilPacificMidnight(now = Date.now()) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  });
  const p = Object.fromEntries(fmt.formatToParts(new Date(now)).map((x) => [x.type, x.value]));
  const secsIntoDay = Number(p.hour) * 3600 + Number(p.minute) * 60 + Number(p.second);
  // Five minutes past the reset, so the new day's quota is definitely open when we
  // knock. The floor also stops a clock quirk producing a zero-length wait.
  return Math.max(86400 - secsIntoDay, 300) * 1000;
}

function humanWait(ms) {
  const s = Math.round(ms / 1000);
  if (s < 90) return `${s}s`;
  const m = Math.round(s / 60);
  if (m < 90) return `${m} min`;
  return `${Math.floor(m / 60)}h ${m % 60}m`;
}

let lastCallAt = 0;

async function callWithBackoff(history, label) {
  let wait = 5000;
  // In the endless queue a rate limit is not a failure, it is a delay, so there is no
  // attempt ceiling. Everywhere else the old bounded behaviour is kept, so a single
  // manual run cannot hang forever on a bad key.
  const attempts = untilDone ? Infinity : maxRetries;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    // --pace spreads calls out so a small free quota lasts all day instead of being
    // spent in the first ten minutes.
    if (paceSec > 0 && lastCallAt) {
      const gap = paceSec * 1000 - (Date.now() - lastCallAt);
      if (gap > 0) await sleep(gap);
    }
    lastCallAt = Date.now();
    try {
      return await callModel(history);
    } catch (err) {
      const status = err instanceof HttpError ? err.status : 0;
      const body = err instanceof HttpError ? err.message : String(err.message);
      // A bad key, a bad request or a content filter is not something waiting fixes.
      // A refused connection or a dropped socket is, so status 0 is retryable.
      const retryable = status === 429 || status >= 500 || status === 0;
      if (!retryable || attempt === attempts) throw err;

      const daily = isDailyQuota(body);
      let next = Math.max(retryDelayMs(body), wait);
      if (daily) next = Math.max(next, msUntilPacificMidnight());
      next = Math.min(next, (daily ? maxWaitDailySec : maxWaitSec) * 1000);
      const jitter = Math.floor(Math.random() * 5000);
      const until = new Date(Date.now() + next + jitter);
      log(`  ${label}: ${String(err.message).slice(0, 80)}`);
      log(`  ${label}: waiting ${humanWait(next + jitter)} - next try at ${until.toLocaleString()}`
        + `${daily ? ' (daily quota; resets at midnight Pacific)' : ''}`
        + ` [attempt ${attempt}${untilDone ? ', will keep trying' : `/${attempts}`}]`);
      await sleep(next + jitter);
      wait = Math.min(wait * 2, maxWaitSec * 1000);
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

// Official facts for the exam being built, straight from the catalogue row. Free
// models working from their own training data have invented whole wrong exams for
// rare codes (GH-300 came out as a Teams Voice course, NCA-GENL as Microsoft 365
// security operations). The official name, description, domains and the study-guide
// URL anchor them; the vendor's live page still wins wherever it disagrees.
function governingFacts(code) {
  const wanted = String(code || '').toUpperCase();
  const row = readCatalogue().find((c) => [c.id, c.code, c.shortCode].some((v) => String(v || '').toUpperCase() === wanted));
  if (!row) return `Exam code: ${wanted}`;
  const domains = (row.domains || [])
    .map((d) => `- ${d.name}${d.weight == null ? '' : ` (${d.weight})`}`)
    .join('\n');
  return [
    `GOVERNING FACTS FOR THIS EXAM - taken from the exam catalogue; the official page wins wherever it and this disagree:`,
    `Official name: ${row.name}`,
    `Vendor: ${row.vendor || 'unknown'}`,
    row.studyGuideUrl ? `Official outline source (use its "Skills measured"/objectives, or say "recall" if you cannot browse): ${row.studyGuideUrl}` : '',
    row.description ? `Scope: ${row.description}` : '',
    domains ? `Published domains and weights:\n${domains}` : '',
  ].filter(Boolean).join('\n');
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

async function buildExam(code, state, opts = {}) {
  const slug = opts.slug || code.toLowerCase();
  const file = path.join(COURSES, `${slug}.json`);
  const checkpoint = opts.checkpoint || ((data) => saveState(data));
  const history = state?.history?.length
    ? state.history
    : [{ role: 'user', content: `${fillPrompt(loadPrompt(), code)}\n\nEXAM TO BUILD NOW: ${code}\n${governingFacts(code)}\nBuild only this exam. Do not switch to another one until it is complete.\nBegin now.` }];

  let course = null;
  // opts.replace means the file on disk is placeholder content that must go. It is
  // only ever set for a first batch (opts.append is false), so a half-built exam is
  // never thrown away. The old file is copied to seed/superseded/ before this run
  // overwrites it, so nothing is destroyed without a copy.
  if (fs.existsSync(file) && !opts.replace) {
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
      checkpoint({ code, history, batches, lastError: String(err.message).slice(0, 300) });
      return { failed: true, reason: String(err.message).slice(0, 200) };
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
        const soFar = questionsIn(slug).questions;
        if (soFar < doneAt) {
          // A model that gives up early still announces "done". The count guard
          // keeps a premature marker from marking an under-built exam as built
          // (2026-10-26: flint-v1 declared DP-600 done at 56 of 150).
          log(`  ${code}: done-marker ignored - only ${soFar} of ${doneAt} question(s) so far`);
          history.push({ role: 'user', content: `Exam ${code} is NOT complete: it holds ${soFar} question(s) and needs ${doneAt}+. Do not declare it done. Output the next lesson JSON object now.` });
          continue;
        }
        log(`  ${code}: the model reports the exam is complete after ${batches} batch(es)`);
        return { done: true, batches };
      }
      emptyReplies += 1;
      log(`  ${label}: no JSON in the reply (${emptyReplies} in a row)`);
      if (emptyReplies >= 3) {
        log(`  ${label}: three replies without JSON and no completion marker - stopping this exam`);
        checkpoint({ code, history, batches, lastError: 'three replies with no JSON' });
        return { failed: true, reason: 'three replies with no JSON' };
      }
      history.push({ role: 'user', content: 'That reply had no JSON. Do not ask anything - output the next lesson JSON object now.' });
      continue;
    }
    emptyReplies = 0;

    // mergeCourse mutates the course it is given, so the only way to honour the
    // "reverting this batch" promise below is to keep a copy of the file as it was.
    const snapshot = course ? JSON.parse(JSON.stringify(course)) : null;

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
        // Put the file back exactly as it was. Before this, the invalid content stayed
        // on disk while the log said it had been reverted.
        if (snapshot) {
          writeCourse(file, snapshot);
          course = snapshot;
          log(`  ${label}: rejected content removed; the file is unchanged`);
        } else {
          fs.rmSync(file, { force: true });
          course = null;
          log(`  ${label}: rejected content removed; the file had not existed before`);
        }
        checkpoint({ code, history, batches, lastError: 'a batch failed the strict validator' });
        return { failed: true, rejected: true, reason: 'a batch failed the strict validator' };
      }
      log(`  ${label}: +${merged.addedLessons} lesson(s), file valid`);
    } else {
      log(`  ${label}: dry run, +${merged.addedLessons} lesson(s) not written`);
    }

    batches += 1;
    checkpoint({ code, history, batches });

    if (examFinished(reply, code)) {
      const soFar = questionsIn(slug).questions;
      if (soFar < doneAt) {
        // Same guard as the no-JSON path: a premature done-marker must not end
        // an under-built exam.
        log(`  ${code}: done-marker ignored - only ${soFar} of ${doneAt} question(s) so far`);
        history.push({ role: 'user', content: `Exam ${code} is NOT complete: it holds ${soFar} question(s) and needs ${doneAt}+. Do not declare it done. Output the next lesson JSON object now.` });
        continue;
      }
      log(`  ${code}: the model reports the exam is complete after ${batches} batch(es)`);
      return { done: true, batches };
    }

    history.push({ role: 'user', content: 'continue' });
  }

  log(`  ${code}: hit the --max-batches limit (${maxBatches})`);
  return { done: false, batches };
}

// --- the endless queue -----------------------------------------------------

function loadQueueSpec() {
  if (!fs.existsSync(queuePath)) return null;
  const raw = JSON.parse(fs.readFileSync(queuePath, 'utf8'));
  const list = Array.isArray(raw) ? raw : raw.queue;
  if (!Array.isArray(list) || !list.length) return null;
  return list.map((e) => (typeof e === 'string'
    ? { code: e.toUpperCase() }
    : { ...e, code: String(e.code).toUpperCase() }));
}

function loadQueueState() {
  if (fs.existsSync(QUEUE_STATE_PATH)) {
    try { return JSON.parse(fs.readFileSync(QUEUE_STATE_PATH, 'utf8')); } catch { /* rebuild below */ }
  }
  return { version: 1, startedAt: new Date().toISOString(), exams: {} };
}

function saveQueueState(st) {
  st.updatedAt = new Date().toISOString();
  fs.mkdirSync(path.dirname(QUEUE_STATE_PATH), { recursive: true });
  const tmp = `${QUEUE_STATE_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(st, null, 2));
  fs.renameSync(tmp, QUEUE_STATE_PATH);
}

// How much real content the exam's file holds. Used only to decide whether an exam has
// already been built, never to judge quality.
function questionsIn(slug) {
  const f = path.join(COURSES, `${slug}.json`);
  if (!fs.existsSync(f)) return { questions: 0, lessons: 0 };
  try {
    const def = JSON.parse(fs.readFileSync(f, 'utf8'));
    const lessons = (def.modules || []).flatMap((m) => m.lessons || []);
    return { questions: lessons.reduce((n, l) => n + (l.questions || []).length, 0), lessons: lessons.length };
  } catch (err) {
    log(`  ${slug}: the file is not readable JSON (${err.message.slice(0, 80)})`);
    return { questions: 0, lessons: 0 };
  }
}

// Keep a copy of the placeholder file an exam is about to replace, under a name that
// says what it was, so the old content can always be found again.
function archiveSuperseded(slug) {
  const f = path.join(COURSES, `${slug}.json`);
  if (!fs.existsSync(f)) return '';
  const dir = path.join(ROOT, 'seed', 'superseded');
  fs.mkdirSync(dir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const dest = path.join(dir, `${slug}-${stamp}.json`);
  fs.copyFileSync(f, dest);
  return path.relative(ROOT, dest);
}

// Import one finished exam into the database straight away, so content appears in the
// app as the night goes on instead of all at the end.
function importExam(slug) {
  const rel = path.join('seed', 'courses', `${slug}.json`);
  if (!fs.existsSync(path.join(ROOT, rel))) return;
  const res = spawnSync(process.execPath,
    [path.join(ROOT, 'tools', 'apply-course-file.mjs'), `--file=${rel}`, '--write', '--db'],
    { cwd: ROOT, encoding: 'utf8', stdio: 'inherit' });
  if (res.status !== 0) log(`  ${slug}: apply-course-file exited with status ${res.status}`);
}

async function runQueue() {
  const entries = loadQueueSpec();
  if (!entries) {
    log(`no queue found at ${path.relative(ROOT, queuePath)}.`);
    log('build one first: node tools/init-content-queue.mjs');
    process.exit(2);
  }
  const st = loadQueueState();
  if (!st.exams) st.exams = {};

  // First sighting of an exam: mark it built if its file already holds a real bank.
  // The rule is deliberately blunt - questions >= --done-at - because anything cleverer
  // would be guessing. --rebuild=CODE overrides it for an exam that should be redone.
  for (const e of entries) {
    const slug = e.slug || e.code.toLowerCase();
    if (!st.exams[e.code]) {
      const { questions, lessons } = questionsIn(slug);
      const alreadyBuilt = questions >= doneAt && !rebuildSet.has(e.code);
      st.exams[e.code] = {
        status: alreadyBuilt ? 'done' : 'pending',
        attempts: 0,
        batches: 0,
        slug,
        questionsAtStart: questions,
        lessonsAtStart: lessons,
      };
      if (alreadyBuilt) log(`  ${e.code}: already holds ${questions} question(s) - treating it as built`);
    }
  }
  saveQueueState(st);

  log(`queue: ${entries.length} exam(s) from ${path.relative(ROOT, queuePath)}`);
  log(`state: ${path.relative(ROOT, QUEUE_STATE_PATH)}`);
  log(`rules: an exam counts as built at ${doneAt}+ questions; rate limits are waited out; `
    + `an exam that fails ${attemptsPerExam} times is parked for the next round`);

  let round = 0;
  for (;;) {
    round += 1;
    const todo = entries.filter((e) => st.exams[e.code].status !== 'done');
    if (!todo.length) {
      log(`all ${entries.length} exam(s) are built. Nothing left to do.`);
      log(`log file: ${LOG_PATH}`);
      saveQueueState(st);
      return;
    }
    log(`=== round ${round}: ${todo.length} of ${entries.length} exam(s) still to build ===`);
    const doneBefore = entries.length - todo.length;

    for (const e of todo) {
      const cur = st.exams[e.code];
      const slug = cur.slug || e.slug || e.code.toLowerCase();
      const which = `${entries.indexOf(e) + 1} of ${entries.length}`;
      const skippedForNow = cur.attempts >= attemptsPerExam;
      log(`exam ${e.code} (${which}) - attempt ${cur.attempts + 1}, ${cur.questionsAtStart} question(s) when the queue started`);
      if (skippedForNow) {
        // Not parked forever: the next round tries again. This is what stops one broken
        // exam from spending the whole night's quota.
        log(`  ${e.code}: parked (${cur.attempts} failed attempt(s)). Last reason: ${cur.lastError || 'unknown'}`);
        log(`  ${e.code}: skipping it this round and moving to the next exam`);
        continue;
      }

      // A placeholder file must go before real content is added, otherwise the
      // placeholder lesson titles stay and the exam ends up with both.
      const replaceMode = Boolean(e.replace) && cur.batches === 0;
      if (replaceMode && !cur.archived) {
        const kept = archiveSuperseded(slug);
        if (kept) log(`  ${e.code}: the file being replaced was copied to ${kept}`);
        cur.archived = true;
      }
      append = cur.batches > 0;
      if (replaceMode) log(`  ${e.code}: starting from an empty file (this one held placeholder content)`);

      const result = await buildExam(e.code, cur.history?.length ? { history: cur.history, batches: cur.batches } : null, {
        slug,
        replace: replaceMode,
        checkpoint: (data) => {
          st.exams[e.code] = { ...st.exams[e.code], ...data, status: 'in-progress', updatedAt: new Date().toISOString() };
          saveQueueState(st);
        },
      });

      const now = questionsIn(slug);
      if (result.done) {
        st.exams[e.code] = { ...st.exams[e.code], status: 'done', batches: result.batches, questions: now.questions, lessons: now.lessons, history: undefined, lastError: undefined };
        delete st.exams[e.code].history;
        log(`  ${e.code}: DONE - ${now.questions} question(s) in ${now.lessons} lesson(s)`);
        if (doImport) importExam(slug);
      } else if (result.skipped) {
        // File present, append off: nothing to do. Count it built if it holds a bank.
        if (now.questions >= doneAt) {
          st.exams[e.code] = { ...st.exams[e.code], status: 'done', questions: now.questions, lessons: now.lessons };
          log(`  ${e.code}: already built (${now.questions} question(s)) - skipping`);
        } else {
          st.exams[e.code].attempts += 1;
          st.exams[e.code].lastError = 'file exists but holds too little content to count as built';
          st.exams[e.code].status = 'pending';
          log(`  ${e.code}: file exists with only ${now.questions} question(s); it was not extended`);
        }
      } else {
        st.exams[e.code].attempts += 1;
        st.exams[e.code].lastError = result.reason || 'did not finish';
        st.exams[e.code].batches = result.batches ?? st.exams[e.code].batches ?? 0;
        st.exams[e.code].questions = now.questions;
        st.exams[e.code].status = 'pending';
        log(`  ${e.code}: not finished (${st.exams[e.code].lastError}) - ${now.questions} question(s) kept`);
      }
      saveQueueState(st);
    }

    const left = entries.filter((e) => st.exams[e.code].status !== 'done');
    if (!left.length) continue;                       // the loop's own check will finish
    const parked = left.filter((e) => st.exams[e.code].attempts >= attemptsPerExam).length;
    const gained = (entries.length - left.length) - doneBefore;
    log(`=== round ${round} over: ${entries.length - left.length}/${entries.length} built`
      + `${gained > 0 ? ` (+${gained} this round)` : ' (no progress this round)'}`
      + `, ${left.length} left${parked ? ` (${parked} parked)` : ''} ===`);
    if (maxRounds && round >= maxRounds) {
      log(`stopping after ${round} round(s) because --rounds=${maxRounds} was given.`);
      log(`log file: ${LOG_PATH}`);
      return;
    }
    // A round that built nothing usually means something is wrong with the account
    // rather than with the exams - a wrong key, a model name that does not exist, a
    // project with no quota at all. Backing off four times as far keeps the runner
    // running (so it recovers by itself once the key is fixed) without hammering an
    // API that is refusing everything.
    const waitMin = gained > 0 ? roundWaitMin : roundWaitMin * 4;
    if (gained <= 0) log(`nothing was built this round - sleeping ${waitMin} min instead of ${roundWaitMin}`);
    log(`sleeping ${waitMin} min before the next round, so a spent quota has time to come back`);
    await sleep(waitMin * 60 * 1000);
  }
}


async function main() {
  log(`generate-content: provider=${provider} model=${model} exams=${exams.join(',')} maxBatches=${maxBatches}${dryRun ? ' DRY RUN' : ''}`);

  // --print-prompt shows exactly what will be sent, then stops. It exists so the
  // prompt block can be checked without spending a single API call, and so the
  // runner can be pointed at a prompt document that is not the default one.
  if (process.argv.includes('--print-prompt')) {
    // Printed AFTER the placeholders are filled, so what you read is exactly what the
    // model would receive - including the exam code, name and vendor.
    // With no --exams, no exam is passed through on purpose: fillPrompt() then names the
    // first exam in the running order in the header, rather than the first code in the
    // built-in default order, which may already be built.
    const code = examsArg ? exams[0] : '';
    const text = fillPrompt(loadPrompt(), code);
    const src = String(arg('prompt', path.join('docs', 'KNOWLEDGE_BANK_PROMPT.md')));
    // Which exam the header ended up naming. Derived from the filled text rather than assumed,
    // because a prompt with no --exams is filled with the head of the running order, not with
    // exams[0] (which is just the default order's first code).
    const filledFor = /^\s*Exam:\s*(\S+)/m.exec(text)?.[1] || (examsArg ? code : 'no exam header');
    log(`prompt loaded from ${src} and filled in for ${filledFor} (${text.length} chars). `
      + `${examsArg || filledFor === 'no exam header' ? '' : 'No --exams given, so it starts at the first exam in the queue.'}`);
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
  if (provider === 'openai' && !process.env.OPENAI_API_KEY && !dryRun) {
    log('OPENAI_API_KEY is not set. Set it and run again.');
    process.exit(2);
  }
  if (provider === 'openrouter' && !process.env.OPENROUTER_API_KEY
    && !fs.existsSync(path.join(os.homedir(), '.certforge', 'openrouter.key')) && !dryRun) {
    log('OPENROUTER_API_KEY is not set (and there is no key file at ~/.certforge/openrouter.key). Set it and run again.');
    process.exit(2);
  }

  // The endless queue takes over from here: it has its own list, its own state file and
  // its own idea of when to stop (never, until every exam is built).
  if (untilDone) {
    await runQueue();
    return;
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
