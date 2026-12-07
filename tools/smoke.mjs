// End-to-end smoke test against a running CertForge LMS.
// Usage: node tools/smoke.mjs [baseUrl]

import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

// Imported so the checks can ask the app's own read model what should be on the page,
// rather than restating the rule here and drifting from it. Importing src/db.js only
// defines where the database is; it does not open one until a query runs.
import { domainReadiness, enrollmentsFor, listCourses } from '../src/queries.js';
import { renderText } from '../src/util.js';

const BASE = process.argv[2] || 'http://127.0.0.1:3000';
const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
// Point this at a disposable copy with LMS_DB when testing against a sandbox
// server; otherwise the checks read the long-running instance's own database.
const DB_PATH = process.env.LMS_DB ? path.resolve(process.env.LMS_DB) : path.resolve('data/lms.db');
const jar = new Map();
let csrf = '';
let pass = 0;
let fail = 0;

function cookieHeader() {
  return [...jar.entries()].map(([k, v]) => `${k}=${v}`).join('; ');
}
function absorb(res) {
  const set = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
  for (const c of set) {
    const [pair] = c.split(';');
    const idx = pair.indexOf('=');
    const k = pair.slice(0, idx).trim();
    const v = pair.slice(idx + 1).trim();
    if (v) jar.set(k, v); else jar.delete(k);
  }
}
function grabCsrf(html) {
  const m = /<meta name="csrf-token" content="([^"]*)"/.exec(html);
  if (m) csrf = m[1];
}
async function req(method, url, { form, json } = {}) {
  const headers = {};
  if (cookieHeader()) headers.cookie = cookieHeader();
  let body;
  if (json) {
    headers['content-type'] = 'application/json';
    if (csrf) headers['x-csrf-token'] = csrf;
    body = JSON.stringify(json);
  } else if (form) {
    headers['content-type'] = 'application/x-www-form-urlencoded';
    // Array values mean "repeat this field", which is how a multiple-response
    // question sends several checkboxes under one name (q<id>[]). Object spread
    // would collapse them into a comma-joined string instead.
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...form, ...(csrf ? { csrf_token: csrf } : {}) })) {
      if (Array.isArray(v)) for (const item of v) params.append(k, item);
      else params.append(k, v);
    }
    body = params.toString();
  }
  const res = await fetch(BASE + url, { method, headers, body, redirect: 'manual' });
  absorb(res);
  const text = await res.text();
  if (String(res.headers.get('content-type')).includes('text/html')) grabCsrf(text);
  return { status: res.status, location: res.headers.get('location'), text, type: res.headers.get('content-type') };
}
function check(label, cond, extra = '') {
  if (cond) { pass++; console.log(`  PASS  ${label}`); }
  else { fail++; console.log(`  FAIL  ${label}${extra ? ' :: ' + extra : ''}`); }
}
// A long-running server can predate a new route. Reporting that as a product
// failure is misleading; say so plainly and run the rest of the suite.
function skip(label, why) { console.log(`  SKIP  ${label} :: ${why}`); }

// --- accessibility guards ---------------------------------------------------
// Lighthouse is not part of this suite, so the cheapest regressions are caught
// on the HTML the server actually sent: duplicate ids, images without alt,
// form controls with no accessible name, and links/buttons with no name at all.
// Deliberately conservative - a false positive here would train people to
// ignore the check.
function a11yIssues(html) {
  const issues = [];
  const ids = {};
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) ids[m[1]] = (ids[m[1]] || 0) + 1;
  for (const [id, n] of Object.entries(ids)) if (n > 1) issues.push(`duplicate id "${id}" x${n}`);

  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt=/.test(m[0])) issues.push(`img without alt: ${m[0].slice(0, 70)}`);
  }

  // An input wrapped in a <label> has an accessible name from that label even
  // though the tag itself carries none, so collect those first.
  const wrappedInputs = new Set();
  for (const m of html.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/g)) {
    for (const i of m[1].matchAll(/<input\b[^>]*>/g)) wrappedInputs.add(i[0]);
  }
  for (const m of html.matchAll(/<input\b[^>]*>/g)) {
    const tag = m[0];
    if (/type="(hidden|submit|button|reset|checkbox|radio|file)"/i.test(tag)) continue;
    if (wrappedInputs.has(tag)) continue;
    if (/\b(aria-label|aria-labelledby|id|placeholder)=/.test(tag)) continue;
    issues.push(`input without a name: ${tag.slice(0, 80)}`);
  }

  for (const m of html.matchAll(/<(a|button)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
    const attrs = m[2];
    const text = m[3].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    if (!text && !/aria-label=|aria-labelledby=|title=/.test(attrs)) {
      issues.push(`empty name on <${m[1]}>: ${attrs.slice(0, 70)}`);
    }
  }
  return issues;
}
function checkA11y(label, html) {
  const issues = a11yIssues(html);
  check(`${label} has no accessibility regressions`, issues.length === 0, issues.slice(0, 3).join(' | '));
}
// A question marked as multiple-response is graded on the full set, so a test
// that sends only correct_index gets it wrong. Build the fields the way the
// form does: repeated q<id>[] checkboxes for multi, one q<id> radio otherwise.
function correctAnswerFields(rows) {
  const fields = {};
  for (const q of rows) {
    let multi = [];
    try { multi = JSON.parse(q.correct_indices || '[]'); } catch { /* single-select */ }
    if (Array.isArray(multi) && multi.length > 1) fields[`q${q.id}[]`] = multi.map(String);
    else fields[`q${q.id}`] = String(q.correct_index);
  }
  return fields;
}
function db() { return new DatabaseSync(DB_PATH); }

// --- scripts that Windows will not run if written with the wrong line endings ---
// A .bat with bare LF line endings fails with ". was unexpected at this time." on a line
// that looks perfectly fine, and a parenthesised block containing an unescaped "(" fails
// the same way. Both happened to Build-All-Content.bat, so both are checked here.
{
  const files = [];
  for (const dir of [ROOT, path.join(ROOT, 'tools')]) {
    for (const f of fs.readdirSync(dir)) if (/\.(bat|cmd|ps1)$/i.test(f)) files.push(path.join(dir, f));
  }
  const lfOnly = [];
  const badParen = [];
  for (const f of files) {
    const name = path.basename(f);
    const text = fs.readFileSync(f, 'utf8');
    const bareLf = text.split('\n').length - 1 - (text.match(/\r\n/g) || []).length;
    if (bareLf > 0) lfOnly.push(`${name} (${bareLf})`);

    // Depth of parenthesised blocks, counting only brackets outside quotes and ignoring
    // comments - a REM line full of prose would otherwise wreck the count.
    let depth = 0;
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.replace(/\^\(/g, '').replace(/\^\)/g, '');
      const trimmed = line.trim();
      const comment = /^rem\b/i.test(trimmed);
      if (depth > 0 && !comment && /^echo\b/i.test(trimmed)
        && /\(/.test(trimmed.replace(/^echo\b/i, ''))) {
        badParen.push(`${name}: ${trimmed.slice(0, 55)}`);
      }
      if (comment) continue;
      let quoted = false;
      for (const ch of line) {
        if (ch === '"') quoted = !quoted;
        else if (!quoted && ch === '(') depth += 1;
        else if (!quoted && ch === ')') depth = Math.max(0, depth - 1);
      }
    }
  }
  check(`script files all have CRLF line endings (${files.length} checked)`, lfOnly.length === 0, lfOnly.join(', '));
  check('no unescaped "(" in echoed text inside a parenthesised block', badParen.length === 0, badParen.join(' | '));
}

// Every throwaway account and course this run creates, removed on exit so that
// repeated runs never leave test logins behind - one of which is promoted to
// admin. Registered on 'exit' so cleanup also runs when a check throws.
const testUsers = [];
const testCourses = [];
process.on('exit', () => {
  if (!testUsers.length && !testCourses.length) return;
  try {
    const d = db();
    for (const e of testUsers) {
      // This connection has foreign keys off (unlike the app's), so cascade will
      // not fire. Discover every table that has a user_id column from the schema
      // and clear the user's rows from all of them, so no run leaves orphans.
      const userTables = d.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all()
        .map((t) => t.name)
        .filter((n) => {
          try {
            return d.prepare('SELECT COUNT(*) AS c FROM pragma_table_info(?) WHERE name = ?').get(n, 'user_id').c > 0;
          } catch { return false; }
        });
      const row = d.prepare('SELECT id FROM users WHERE email = ?').all(e)[0];
      if (row) {
        for (const t of userTables) {
          try { d.prepare(`DELETE FROM ${t} WHERE user_id = ?`).run(row.id); } catch { /* not a user table */ }
        }
      }
      d.prepare('DELETE FROM users WHERE email = ?').run(e);
    }
    for (const c of testCourses) d.prepare('DELETE FROM courses WHERE id = ?').run(Number(c));
    d.close();
  } catch { /* best effort */ }
});

// Rate limits persist across runs by design, so clear them or a second run
// would start already-throttled and fail with 429s.
try { const d = db(); d.exec('DELETE FROM rate_counters'); d.close(); } catch { /* ignore */ }

const email = `tester+${Date.now()}@example.com`;
testUsers.push(email);

console.log(`\nCertForge LMS smoke test → ${BASE}\n`);

// --- public pages ---
let r = await req('GET', '/');
check('GET / landing renders', r.status === 200 && r.text.includes('Free to learn'));
checkA11y('the landing page', r.text);
check('landing advertises a CSRF token', csrf.length > 0);

r = await req('GET', '/catalog');
check('GET /catalog lists the exams', r.status === 200 && /courses/.test(r.text) && /questions/.test(r.text));
// Feature-detect the running server once: a long-running instance may still be
// serving the previous build, and the new checks should say so, not fail.
const serverHasNewUi = r.text.includes('id="catalogSort"');
if (serverHasNewUi) check('catalog offers factual sorting', r.text.includes('Largest question bank'));
else skip('catalog sorting check', 'running server predates the sort control');

r = await req('GET', '/assets/styles.css');
  check('GET /assets/styles.css served', r.status === 200 && String(r.type).includes('text/css') && String(r.text).includes('--'));
  // The client is split by feature; every file must be served, and the boot
  // file must be the one that calls them.
  const scripts = ['core', 'lesson', 'quiz', 'study', 'ui', 'boot'];
  const served = [];
  for (const name of scripts) {
    r = await req('GET', `/assets/${name}.js`);
    served.push(`${name}:${r.status}`);
  }
  check('every client script is served', served.every((s) => s.endsWith(':200')), served.join(' '));
  r = await req('GET', '/assets/boot.js');
  check('boot.js is the guarded entry point', r.status === 200 && String(r.text).includes('runFeature') && String(r.text).includes("runFeature('setupConceptDiagrams'"));
  r = await req('GET', '/assets/lesson.js');
  check('lesson.js holds the lesson behaviour', r.status === 200 && String(r.text).includes('setupConceptDiagrams'));

r = await req('GET', '/register');
// Regression guard: this page once showed garbled text where an em dash belonged
// (a UTF-8 file read as CP1252). See the encoding fix of 2026-10-17.
check('register page renders with no encoding damage', r.status === 200 && !/\u00e2\u20ac/.test(r.text));
checkA11y('the register page', r.text);

r = await req('GET', '/definitely-missing');
check('unknown route → 404', r.status === 404);

r = await req('GET', '/lessons/1');
check('unauthenticated lesson → redirect to login', r.status === 303 && String(r.location).startsWith('/login'));

// --- register (approval queue or open, depending on settings) ---
r = await req('POST', '/register', { form: { email, name: 'Smoke Tester', password: 'supersecret123' } });
check('POST /register accepts the account', r.status === 303 || (r.status === 200 && /approv/i.test(r.text)));

// Make the account active + admin directly so the rest of the run is deterministic.
{
  const d = db();
  d.prepare("UPDATE users SET status = 'active', role = 'admin', approved_at = datetime('now') WHERE email = ?").run(email);
  d.close();
}

r = await req('POST', '/login', { form: { email, password: 'supersecret123' } });
check('POST /login signs in', r.status === 303);
check('login sets a session cookie', jar.has('lms_session'));

r = await req('GET', '/');
check('GET / dashboard after login', r.status === 200 && r.text.includes('Welcome'));
checkA11y('the dashboard', r.text);
if (serverHasNewUi) {
  check('first-run board points to the guided setup', r.text.includes('/onboarding') && r.text.includes('2-minute setup'));

  r = await req('GET', '/onboarding');
  check('wizard step 1 points back to the full library', r.status === 200 && r.text.includes('Browse the full library'));
} else {
  skip('entry-path checks', 'running server predates the linked entry paths');
}

// --- catalog → course → enroll ---
r = await req('GET', '/courses/security-enterprise-admin-suite');
check('course page shows curriculum', r.status === 200 && r.text.includes('Day 1') && r.text.includes('Enroll'));
checkA11y('the course page', r.text);

r = await req('POST', '/courses/1/enroll', { form: { next: '/courses/security-enterprise-admin-suite' } });
check('POST enroll redirects to course', r.status === 303 && String(r.location).includes('security-enterprise-admin-suite'));

// --- first-party discovery events ---------------------------------------------
// The probe doubles as a compatibility check: an instance started before the
// event route was added answers 404, and the rest of the suite still runs.
let eventsAvailable = false;
r = await req('POST', '/api/events', { json: { type: 'catalog_search', q: 'SC-300<script>', n: 7 } });
eventsAvailable = r.status === 204;
if (!eventsAvailable) {
  skip('discovery event checks', 'running server has no /api/events — restart it to load the new route');
} else {
  check('POST /api/events accepts a known event', true);
  {
    const d = db();
    try {
      check('first-run view is recorded', d.prepare("SELECT COUNT(*) n FROM events WHERE type = 'first_run_view'").get().n >= 1);
      check('enroll is recorded as a funnel step', d.prepare("SELECT COUNT(*) n FROM events WHERE type = 'enroll'").get().n >= 1);
    } finally { d.close(); }
  }
  r = await req('POST', '/api/events', { json: { type: 'delete_everything', q: 'x' } });
  check('POST /api/events rejects an unknown type', r.status === 400);
  {
    const d = db();
    try {
      const row = d.prepare("SELECT meta FROM events WHERE type = 'catalog_search' ORDER BY id DESC LIMIT 1").get();
      check('event metadata is scrubbed', Boolean(row) && row.meta.includes('"q":"sc') && !/[<>]/.test(row.meta), row?.meta || 'no row');
    } finally { d.close(); }
  }
}

// --- lesson ---
r = await req('GET', '/lessons/1');
check('lesson page renders content', r.status === 200 && r.text.includes('Microsoft Entra'));
check('lesson page shows checklist', r.text.includes('Checklist'));

r = await req('POST', '/tasks/1/toggle', { json: { done: true } });
check('POST task toggle', r.status === 200 && r.text.includes('"ok":true'));

r = await req('POST', '/lessons/1/notes', { form: { notes: 'Remember the RBAC actions/notActions split.', next: '/lessons/1' } });
check('POST lesson notes saves', r.status === 303);

r = await req('GET', '/lessons/1');
check('saved note is rendered back', r.text.includes('actions/notActions'));

r = await req('POST', '/lessons/1/complete', { form: { next: '/lessons/1' } });
check('POST mark complete', r.status === 303);
r = await req('GET', '/lessons/1');
check('lesson shows Completed badge', r.text.includes('Completed'));

// --- interview prep panel: the same lesson shape, asked the way an interviewer asks it ---
{
  const dI = db();
  const t = dI.prepare(`SELECT l.id AS lesson_id, c.id AS course_id
                          FROM lessons l JOIN modules m ON m.id = l.module_id
                          JOIN courses c ON c.id = m.course_id
                         WHERE l.interview IS NOT NULL AND l.interview <> '[]' LIMIT 1`).get();
  dI.close();
  if (t) {
    await req('POST', `/courses/${t.course_id}/enroll`, { form: { next: `/lessons/${t.lesson_id}` } });
    r = await req('GET', `/lessons/${t.lesson_id}`);
    check('interview prep panel renders', r.status === 200 && r.text.includes('Interview prep'));
    // The rule under test is "a markdown list renders as a list, not as literal
    // dashes". Most lessons answer in prose, so asserting the page always
    // contains <ul><li> depends on data that may not exist. Check the rule on
    // the renderer itself, then assert the page leaks no raw markdown.
    check('markdown bullets render as a list, not literal dashes', /<ul><li>/.test(renderText('intro\n- first\n- second')));
    check('the lesson page shows no literal markdown dashes', !/^\s*-\s/m.test(r.text));
    check('interview answer is collapsible', r.text.includes('<summary>Show a strong answer</summary>'));
    check('interview panel leaks no raw JSON', !r.text.includes('"why"'));
  } else {
    check('interview content exists somewhere to render', false, 'no lesson carries an interview array');
  }
}

// --- quiz: grade a published, metered lesson --------------------------------
// Lesson 1 belongs to the draft "ALL" bundle, which carries no exam bank and so
// is not metered. Grading it would prove nothing about the free tier. This
// grades a published lesson instead: the learner sees the free share, and the
// review has to match the paper they were actually given.
const d2 = db();
const quizLesson = d2.prepare(`
  SELECT l.id, m.course_id, COUNT(q.id) AS n
    FROM lessons l JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
    JOIN questions q ON q.lesson_id = l.id
   WHERE c.exam_id = 'SC-900' AND c.published = 1
   GROUP BY l.id ORDER BY l.id LIMIT 1`).get();
const lessonQs = d2.prepare('SELECT id, correct_index, correct_indices, options FROM questions WHERE lesson_id = ? ORDER BY position, id').all(quizLesson.id);
d2.close();

await req('POST', `/courses/${quizLesson.course_id}/enroll`, { form: { next: '/' } });
r = await req('GET', `/lessons/${quizLesson.id}/quiz`);
const quizIds = [...new Set([...r.text.matchAll(/data-question="(\d+)"/g)].map((m) => Number(m[1])))];
check('a lesson quiz opens at the free share', r.status === 200 && quizIds.length > 0 && quizIds.length < lessonQs.length,
  `status=${r.status} open=${quizIds.length} of ${lessonQs.length}`);
check('the paid share is counted, not hidden silently', r.text.includes(`${lessonQs.length - quizIds.length} more of this lesson unlock`));

const form = correctAnswerFields(lessonQs.filter((q) => quizIds.includes(q.id)));
form.qids = quizIds.join(',');
r = await req('POST', `/lessons/${quizLesson.id}/quiz`, { form });
check('POST quiz grades and redirects to review', r.status === 303 && String(r.location).includes('review='));
const reviewUrl = String(r.location);

r = await req('GET', reviewUrl);
check('review page shows a perfect score', r.status === 200 && r.text.includes(`${quizIds.length}<span>/${quizIds.length}</span>`));
check('review page shows explanations', r.text.includes('Why:'));
check('review page shows per-option reasoning', r.text.includes('option-why'));
check('review page tags the correct answer', r.text.includes('correct answer'));
check('review page leaks no CORRECT:/WRONG: prefixes', !/CORRECT:|WRONG:/.test(r.text));

// A hand-built POST naming a question outside the free share must not be
// graded: the whole point of the meter is that the paper cannot be widened by
// the client.
const lockedQuestion = lessonQs.find((q) => !quizIds.includes(q.id));
const attemptCount = () => {
  const d = db();
  try { return d.prepare('SELECT COUNT(*) AS n FROM quiz_attempts WHERE lesson_id = ?').get(quizLesson.id).n; } finally { d.close(); }
};
const attemptsBefore = attemptCount();
r = await req('POST', `/lessons/${quizLesson.id}/quiz`, {
  form: { qids: String(lockedQuestion.id), [`q${lockedQuestion.id}`]: String(lockedQuestion.correct_index) },
});
check('a paid-only question is not graded on the free tier', r.status === 303 && attemptCount() === attemptsBefore,
  `status=${r.status} attempts ${attemptsBefore} -> ${attemptCount()}`);

// --- flashcards ---
r = await req('GET', '/flashcards');
check('flashcards page renders cards', r.status === 200 && r.text.includes('flashcard'));
check('recall offers spaced-repetition grading', r.text.includes('Again') && r.text.includes('Good') && r.text.includes('Easy'));
// Card ids are not guaranteed to start at 1: the deck is built from imports and
// earlier rows may have been replaced. Ask the database for a real card rather
// than pinning an id that only happened to exist on the machine this was written.
const reviewCardId = (() => {
  const d = db();
  try { return d.prepare('SELECT id FROM flashcards ORDER BY id LIMIT 1').get()?.id ?? null; } finally { d.close(); }
})();
r = await req('POST', `/flashcards/${reviewCardId}/review`, { json: { known: true } });
check('POST flashcard review', Boolean(reviewCardId) && r.status === 200 && r.text.includes('"ok":true'));

// --- insights + study core ---
r = await req('GET', '/progress');
check('insights page renders', r.status === 200 && r.text.includes('Insights'));
// The domain-readiness panel is rendered only when the learner's primary course has a
// domain whose section keys match that course's lessons. Only 5 of the 53 exams have
// exam_domains rows at all, so asserting the heading on its own failed roughly one run
// in three. Ask the app's own functions what the page should do, so the test cannot
// drift from the rule it is checking.
{
  const user = (() => { const d = db(); try { return d.prepare('SELECT id FROM users WHERE email = ?').get(email); } finally { d.close(); } })();
  const enrolled = user ? enrollmentsFor(user.id) : [];
  const primary = enrolled[0] || listCourses()[0] || null;
  const expected = user && primary ? domainReadiness(user.id, primary.id).length : 0;
  check(`insights ${expected ? 'shows' : 'correctly omits'} domain readiness (${primary ? primary.title.slice(0, 34) : 'no course'}, ${expected} mapped domain(s))`,
    expected > 0 ? r.text.includes('Domain readiness') : !r.text.includes('Domain readiness'));
}
check('insights shows the habit matrix', r.text.includes('Daily habits'));

r = await req('GET', '/');
check('home shows the readiness ring', r.text.includes('Readiness') && r.text.includes('ring'));
check('home shows daily habits', r.text.includes('Daily habits'));
// The focus timer moved off the dashboard (it lives on the lesson page) to keep
// Today to a single primary action, so assert the calmer home page instead.
check('home leads with one primary action', r.text.includes('Start now') && r.text.includes('Start lesson'));

r = await req('GET', '/settings');
check('settings page renders', r.status === 200 && r.text.includes('Theme') && r.text.includes('Study plan'));
checkA11y('the settings page', r.text);

r = await req('POST', '/settings', { form: { name: 'Smoke Tester', theme: 'firefox-light', accent: 'emerald', avatar_id: 'entra_indigo', target_days: '10' } });
check('settings save redirects', r.status === 303);

r = await req('GET', '/');
check('saved theme is applied to <html>', r.text.includes('data-theme="firefox-light"') && r.text.includes('data-accent="emerald"'));

r = await req('POST', '/activity', { json: { minutes: 5 } });
check('POST activity logs focus minutes', r.status === 200 && r.text.includes('"ok":true'));

r = await req('POST', '/habits/h1/toggle', { json: { done: true } });
check('POST habit check-in', r.status === 200 && r.text.includes('"ok":true'));

// --- weakness-driven next session (quiz attempt above feeds it) ---
r = await req('GET', '/');
check('home shows weakness-driven next steps', r.status === 200 && r.text.includes('Start now') && r.text.includes('Start lesson'));

// --- exam simulator ---
r = await req('GET', '/exam');
check('exam hub lists case studies', r.status === 200 && r.text.includes('Non-reversible series') && r.text.includes('/exam/case/'));
check('exam nav link is present', r.text.includes('href="/exam"'));

r = await req('GET', '/exam/case/1');
check('case exam page renders scenario + timer', r.status === 200 && r.text.includes('exam-clock') && r.text.includes('Scenario'));

r = await req('GET', '/exam/case/9999');
check('unknown case study → 404', r.status === 404);

r = await req('POST', '/exam/case/1', {
  form: { q0: '0', q1: '0', q2: '0', q3: '0', started_at: String(Date.now()), budget: '20' },
});
check('case exam submits to a scored review', r.status === 200 && r.text.includes('review-item'));
check('case review renders the answer list', r.text.includes('review-options'));

// --- shared scenario booklet ------------------------------------------------
{
  const bdb = db();
  const row = bdb.prepare("SELECT id, title, questions FROM case_studies WHERE kind = 'booklet' ORDER BY id LIMIT 1").get();
  bdb.close();
  check('a scenario booklet is seeded', Boolean(row), row ? row.title : 'none');
  if (row) {
    const bookletQuestions = JSON.parse(row.questions || '[]');
    r = await req('GET', '/exam/booklet');
    check('booklet hub lists the pack', r.status === 200 && r.text.includes('Tern: Northbay Ferries'));
    check('booklet hub says it is an original mock', r.text.includes('original, unofficial mock'));

    r = await req('GET', `/exam/booklet/${row.id}`);
    check('booklet page renders the pack and timer', r.status === 200 && r.text.includes('The project pack') && r.text.includes('exam-clock'));
    check('booklet multi item renders checkboxes', r.text.includes('type="checkbox"') && r.text.includes('Select 2'));

    const fields = { started_at: String(Date.now()), budget: '45' };
    bookletQuestions.forEach((q, i) => {
      const key = Array.isArray(q.correctIndices) && q.correctIndices.length > 1 ? q.correctIndices : [q.correct];
      if (key.length > 1) fields[`q${i}[]`] = key.map(String);
      else fields[`q${i}`] = String(key[0]);
    });
    r = await req('POST', `/exam/booklet/${row.id}?minutes=45`, { form: fields });
    check('a perfect booklet paper scores full marks', r.status === 200 && r.text.includes(`${bookletQuestions.length}<span>/${bookletQuestions.length}</span>`), `${bookletQuestions.length} questions`);
    check('booklet passes at its own 60% mark', r.text.includes('Pass') && r.text.includes('pass mark 60%'));

    r = await req('GET', '/exam/booklet/9999');
    check('unknown booklet is a 404', r.status === 404);
  }
}

r = await req('GET', '/exam/drill');
check('non-reversible drill renders step 1', r.status === 200 && r.text.includes('Step 1 of') && r.text.includes('Lock in answer'));

r = await req('POST', '/exam/drill', { form: { i: '0', choice: '1' } });
check('drill locks step 1 and offers continue', r.status === 200 && r.text.includes('Continue to step 2'));

// --- practice: exam-level pool, fixed draw, seen history -------------------
r = await req('GET', '/practice');
check('practice picker renders', r.status === 200 && r.text.includes('id="practiceSearch"') && r.text.includes('first 20% of every bank is free'));
checkA11y('the practice picker', r.text);
check('picker lists SC-900 as available', r.text.includes('SC-900'));

// SC-900 is a 48-question pool whose difficulty only spans 1-3, which is the
// case relative tiers exist for: fixed bands would give it no "hard" questions.
r = await req('GET', '/practice/SC-900');
check('practice draws a question set', r.status === 200 && r.text.includes('class="question"'));
const drawnSmall = [...r.text.matchAll(/data-question="(\d+)"/g)].map((m) => Number(m[1]));
check('practice drew the default 20 questions', drawnSmall.length === 20, `drew ${drawnSmall.length}`);
check('practice pins the set to a session', Boolean(/name="session" value="(\d+)"/.exec(r.text)));

r = await req('GET', '/practice/SC-900');
const reloaded = [...r.text.matchAll(/data-question="(\d+)"/g)].map((m) => Number(m[1]));
check('a reload shows the same set, not a reshuffle', JSON.stringify(drawnSmall) === JSON.stringify(reloaded));

// The practice set saves like the mock: a refresh brings the answers back
// instead of throwing twenty questions of work away.
const practiceSaveSession = /name="session" value="(\d+)"/.exec(r.text)?.[1];
r = await req('POST', '/practice/SC-900/save', { json: { session: Number(practiceSaveSession), answers: { [drawnSmall[0]]: [0] }, flagged: [drawnSmall[1]] } });
check('practice autosave accepts answers', r.status === 200 && JSON.parse(r.text).ok === true, r.text);
r = await req('GET', '/practice/SC-900');
check('practice restores the saved answer',
  new RegExp(`name="q${drawnSmall[0]}(?:\\[\\])?"[^>]*value="0"[^>]*checked`).test(r.text));

r = await req('GET', '/practice/NOPE-999');
check('unknown exam code → 404', r.status === 404);

// A published course carries the per-option notes, so grade a run from it to
// prove the notes travel through the practice route as well as the lesson
// quiz. (The multi-track sampler is unpublished, so it is not a place a
// learner can practise from.)
r = await req('GET', '/practice/SC-900');
check('practice draws a set of questions', r.status === 200 && r.text.includes('class="question"'));
const drawn = [...r.text.matchAll(/data-question="(\d+)"/g)].map((m) => Number(m[1]));
const practiceSession = /name="session" value="(\d+)"/.exec(r.text);

const pd = db();
const marks = drawn.map(() => '?').join(',');
const drawnRows = pd.prepare(`SELECT id, correct_index, correct_indices FROM questions WHERE id IN (${marks})`).all(...drawn);
pd.close();
const pform = { session: practiceSession[1], ...correctAnswerFields(drawnRows) };

r = await req('POST', '/practice/SC-900', { form: pform });
check('POST practice grades and redirects to review', r.status === 303 && String(r.location).includes('/practice/review/'));
const practiceReview = String(r.location);

r = await req('GET', practiceReview);
const practiceScore = /class="score-value">(\d+)<span>\/(\d+)<\/span>/.exec(r.text);
check('practice review shows a perfect score', r.status === 200 && r.text.includes(`${drawn.length}<span>/${drawn.length}</span>`),
  `status ${r.status} score ${practiceScore ? practiceScore[1] + '/' + practiceScore[2] : 'not found'} drawn ${drawn.length} loc ${practiceReview}`);
check('practice review renders per-option notes', r.text.includes('option-why'));
check('practice review tags the correct answer', r.text.includes('correct answer'));

const sd = db();
const seenRows = sd.prepare('SELECT COUNT(*) AS n FROM question_seen s JOIN users u ON u.id = s.user_id WHERE u.email = ?').all(email)[0].n;
sd.close();
check('practice recorded every drawn question as seen', seenRows >= drawn.length, `seen ${seenRows}`);

r = await req('GET', '/practice/ALL?new=1');
const nextDraw = [...r.text.matchAll(/data-question="(\d+)"/g)].map((m) => Number(m[1]));
const reused = nextDraw.filter((id) => drawn.includes(id)).length;
check('the next draw holds back what was already seen', reused < 10, `reused ${reused}/${drawn.length}`);

// --- timed mock: the saved per-question times come back as pacing ---
r = await req('GET', '/mock/SC-900');
check('mock page renders', r.status === 200 && /mock exam/i.test(r.text));
const mockSession = /name="session" value="(\d+)"/.exec(r.text)?.[1];
const mockQids = [...r.text.matchAll(/<fieldset class="question[^"]*" data-question="(\d+)"/g)].map((m) => Number(m[1]));
check('mock draws a session and its questions', Boolean(mockSession) && mockQids.length > 0, `session ${mockSession}, ${mockQids.length} questions`);
if (mockSession && mockQids.length) {
  // Three questions with deliberately different times: the review has to be
  // able to say which domain the clock went to, not just how long it all took.
  const times = Object.fromEntries(mockQids.slice(0, 3).map((id, i) => [id, 60 + i * 90]));
  r = await req('POST', '/mock/SC-900/save', { json: { session: Number(mockSession), answers: {}, flagged: [], times } });
  check('mock autosave accepts per-question times', r.status === 200 && JSON.parse(r.text).ok === true, r.text);
  {
    const d = db();
    try {
      const saved = JSON.parse(d.prepare('SELECT times FROM practice_sessions WHERE id = ?').get(Number(mockSession))?.times || '{}');
      check('the session kept the times', Object.keys(saved).length === Object.keys(times).length, JSON.stringify(saved));
    } finally { d.close(); }
  }
  r = await req('POST', '/mock/SC-900', { form: { session: mockSession } });
  check('mock submits to a verdict', r.status === 303 && String(r.location).startsWith('/mock/review/'), `${r.status} ${r.location}`);
  if (String(r.location || '').startsWith('/mock/review/')) {
    {
      const d = db();
      try {
        const row = d.prepare("SELECT answers FROM practice_attempts WHERE kind = 'mock' ORDER BY id DESC LIMIT 1").get();
        const kept = row ? JSON.parse(row.answers).filter((a) => a.seconds > 0).length : -1;
        check('the attempt kept the per-question times', kept > 0, `kept ${kept}`);
      } finally { d.close(); }
    }
    const verdictPage = await req('GET', r.location);
    check('verdict says where the clock went', verdictPage.status === 200 && verdictPage.text.includes('Where the clock went'),
      `status ${verdictPage.status} loc ${verdictPage.location || ''} marks ${verdictPage.text.includes('Where the marks are')}`);
    check('verdict flags the exam pace', /s a question/.test(verdictPage.text));
  }
}

// --- second authored course + SC-900 domain coverage ---
r = await req('GET', '/courses/sc-200-security-operations-analyst');
check('SC-200 course page renders', r.status === 200 && r.text.includes('Sentinel'));

const sc900Id = (() => {
  const d = db();
  try { return d.prepare('SELECT id FROM courses WHERE slug = ?').get('sc-900-security-compliance-identity-fundamentals')?.id ?? null; } finally { d.close(); }
})();

// Enrol in SC-900 so it is the learner's most recent course, then check that the readiness
// panel really does appear. SC-900 is one of only three courses whose lessons map onto
// exam_domains, so this is the positive half of the check made earlier on /progress; without
// it that earlier check would pass even if the panel never rendered for anyone.
r = await req('POST', `/courses/${sc900Id}/enroll`, { form: { next: '/progress' } });
check('enrolling in the SC-900 course succeeds', r.status === 303);

// The week plan is built from the enrolled course's domains, remaining
// lessons, due reviews and the exam date. It must render on the dashboard,
// not just be computable.
r = await req('GET', '/');
check('dashboard shows the week plan', r.text.includes('The week ahead') && r.text.includes('Today'));

r = await req('GET', '/progress');
{
  const d = db();
  const n900 = d.prepare("SELECT COUNT(*) AS n FROM exam_domains WHERE exam_id = 'SC-900'").get().n;
  const n200 = d.prepare("SELECT COUNT(*) AS n FROM exam_domains WHERE exam_id = 'SC-200'").get().n;
  const lessons = d.prepare("SELECT COUNT(*) AS n FROM lessons l JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id WHERE c.slug = 'sc-900-security-compliance-identity-fundamentals'").get().n;
  const k900 = d.prepare("SELECT COUNT(*) AS n FROM lessons l JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id WHERE c.slug = 'sc-900-security-compliance-identity-fundamentals' AND l.source_key IS NOT NULL").get().n;
  const user = d.prepare('SELECT id FROM users WHERE email = ?').get(email);
  d.close();
  // The official blueprints are SC-900: four domains, SC-200: three (Microsoft
  // 365 Defender, Defender for Cloud, Sentinel). The old assertion said four
  // for both, which contradicted the vendor's own skills outline.
  check('SC-900 + SC-200 domains are seeded', n900 === 4 && n200 === 3, `SC-900:${n900} SC-200:${n200}`);
  // What matters is coverage, not a magic number: every authored SC-900 lesson
  // must cite a source, however many lessons the course grows to.
  check('authored lessons carry source keys', lessons > 0 && k900 === lessons, `keyed ${k900}/${lessons}`);
  const mapped = user ? domainReadiness(user.id, sc900Id).length : 0;
  check(`insights shows domain readiness for SC-900 (${mapped} mapped domain(s))`,
    mapped > 0 && r.text.includes('Domain readiness'), `mapped=${mapped}`);
}

// --- admin ---
r = await req('GET', '/admin');
check('admin console renders', r.status === 200 && r.text.includes('Admin'));

// The operator's machine-readable view: per-route percentiles and the product
// counts /healthz cannot carry. It is admin-only on purpose. (Its own variable:
// the admin page checks below still read `r`.)
const metricsRes = await req('GET', '/metrics');
check('metrics endpoint returns JSON for the admin',
  metricsRes.status === 200 && String(metricsRes.type).includes('application/json') && metricsRes.text.includes('"routes"') && metricsRes.text.includes('"product"'));
check('admin console lists users', r.text.includes('Smoke Tester'));
check('admin console shows the registration setting', r.text.includes('Registration'));

if (eventsAvailable) {
  r = await req('GET', '/admin/funnel');
  check('admin funnel renders the discovery events panel', r.status === 200 && r.text.includes('Discovery') && r.text.includes('In-page searches') && r.text.includes('Wizard completions'));
} else {
  skip('admin discovery panel', 'running server predates the event panel');
}

// --- account recovery, export, security log ---
const recEmail = `recover+${Date.now()}@example.com`;
testUsers.push(recEmail);
await req('POST', '/register', { form: { email: recEmail, name: 'Recover Tester', password: 'recoverpass123' } });
{
  const d = db();
  d.prepare("UPDATE users SET status='active' WHERE email=?").run(recEmail);
  d.close();
}

r = await req('GET', '/forgot-password');
check('GET /forgot-password renders', r.status === 200 && r.text.includes('Reset your password'));

r = await req('POST', '/forgot-password', { form: { email: recEmail } });
check('POST /forgot-password confirms neutrally', r.status === 200 && r.text.includes('Check your email'));

// An unknown address must get the same page and status — no account enumeration.
const unknown = await req('POST', '/forgot-password', { form: { email: `ghost-${Date.now()}@example.com` } });
check('recovery does not reveal whether an account exists',
  unknown.status === 200 && unknown.text.includes('Check your email'));

// With no mail provider configured the message goes to the outbox file, and
// the link is NOT rendered on screen: on a public deployment an
// unauthenticated POST would otherwise hand anybody the reset link for the
// administrator's own account. The token is read from the outbox instead.
const resetToken = /reset-password\?token=([A-Za-z0-9_-]+)/.exec(r.text)?.[1];
check('the reset link is not rendered in the response', !resetToken);
let outboxToken = null;
try {
  const outbox = path.join(ROOT, 'data', 'outbox');
  const files = fs.existsSync(outbox) ? fs.readdirSync(outbox).filter((f) => f.endsWith('.txt') || f.endsWith('.eml')).sort() : [];
  // The newest message first: the file names are timestamps, and an older
  // token has already been used or has expired.
  for (const f of files.slice(-10).reverse()) {
    const text = fs.readFileSync(path.join(outbox, f), 'utf8');
    const m = /reset-password\?token=([A-Za-z0-9_-]+)/.exec(text);
    if (m) { outboxToken = m[1]; break; }
  }
} catch { /* no outbox on this box */ }
check('a reset link was written to the outbox', Boolean(outboxToken));

if (outboxToken) {
  const form = await req('GET', `/reset-password?token=${outboxToken}`);
  check('GET /reset-password accepts a valid token', form.status === 200 && form.text.includes('Choose a new password'));

  const weak = await req('POST', '/reset-password', { form: { token: outboxToken, password: 'short', confirm: 'short' } });
  check('reset rejects a too-short password', weak.status === 400);

  const mismatch = await req('POST', '/reset-password', { form: { token: outboxToken, password: 'newpassword123', confirm: 'different123' } });
  check('reset rejects a mismatched confirmation', mismatch.status === 400);

  const done = await req('POST', '/reset-password', { form: { token: outboxToken, password: 'newpassword123', confirm: 'newpassword123' } });
  check('POST /reset-password sets the password and signs in', done.status === 303);

  const replay = await req('GET', `/reset-password?token=${outboxToken}`);
  check('a reset link cannot be reused', replay.status === 200 && replay.text.includes('no longer valid'));

  // The old password must be dead and the new one must work.
  const anon = await req('POST', '/login', { form: { email: recEmail, password: 'recoverpass123' } });
  check('the pre-reset password no longer works', anon.status === 401);
  const fresh = await req('POST', '/login', { form: { email: recEmail, password: 'newpassword123' } });
  check('the new password works', fresh.status === 303);

  // Re-establish the smoke session that the reset invalidated.
  await req('POST', '/login', { form: { email, password: 'supersecret123' } });
}

// Data export: everything about the user, and no secrets.
r = await req('GET', '/account/export');
let exportOk = false;
try {
  const data = JSON.parse(r.text);
  const body = JSON.stringify(data);
  exportOk = r.status === 200
    && data.account?.email === email
    && Array.isArray(data.quiz_attempts)
    && !/password_hash|"sessions"/.test(body);
} catch { /* parse failed */ }
check('GET /account/export returns data with no secrets', exportOk);

// Account lockout: 10 consecutive failures should end in a 429.
{
  const victim = `lockout+${Date.now()}@example.com`;
  testUsers.push(victim);
  await req('POST', '/register', { form: { email: victim, name: 'Lockout', password: 'lockoutpass123' } });
  const d = db();
  d.prepare("UPDATE users SET status='active' WHERE email=?").run(victim);
  d.close();
  let locked = false;
  for (let i = 0; i < 14; i++) {
    const attempt = await req('POST', '/login', { form: { email: victim, password: `wrong-password-${i}` } });
    if (attempt.status === 429) { locked = true; break; }
  }
  check('repeated failures lock the account (429)', locked);
}

// Registering the lockout victim signed that new account in, replacing our
// admin session - open registration is meant to do that. Re-establish the
// admin session before the admin-only checks that follow.
await req('POST', '/login', { form: { email, password: 'supersecret123' } });
r = await req('GET', '/admin');
check('admin session restored after registering another account', r.status === 200);

r = await req('GET', '/admin/security');
check('admin security log renders', r.status === 200 && r.text.includes('Security log'));
check('security log records the sign-in', /login\.success/.test(r.text));

r = await req('GET', '/settings');
check('settings offers a password change form', r.text.includes('/account/password'));
check('settings offers a data export', r.text.includes('/account/export'));

r = await req('GET', '/admin/courses/1');
check('admin course editor renders', r.status === 200 && r.text.includes('Modules'));

r = await req('POST', '/admin/courses', { form: { title: 'Smoke Test Course', summary: 'temp', description: '', published: '1' } });
check('admin creates a course', r.status === 303 && String(r.location).startsWith('/admin/courses/'));
const newCourseId = String(r.location).split('/').pop();

r = await req('POST', `/admin/courses/${newCourseId}/modules`, { form: { title: 'Module One' } });
check('admin adds a module', r.status === 303);

r = await req('GET', `/admin/courses/${newCourseId}`);
check('module appears in editor', r.text.includes('Module One'));

// The throwaway course and every test account are removed on exit (see above).
testCourses.push(newCourseId);

// --- onboarding wizard (register -> /onboarding), previously untested --------
r = await req('GET', '/onboarding');
check('onboarding wizard renders step 1', r.status === 200 && r.text.includes('Step 1') && r.text.includes('name="exam_id"'));
check('onboarding page has no encoding damage', !/\u00e2\u20ac/.test(r.text));

const onbExam = /name="exam_id" value="([^"]+)"/.exec(r.text)?.[1];
if (onbExam) {
  r = await req('POST', '/onboarding/exam', { form: { exam_id: onbExam } });
  check('onboarding step 2 (diagnostic) renders', r.status === 200 && r.text.includes('Step 2'));
  const onbIds = (/name="diagnostic_ids" value="([^"]*)"/.exec(r.text)?.[1] || '').split(',').filter(Boolean);
  const onbQids = [...new Set([...r.text.matchAll(/name="q(\d+)(?:\[\])?"/g)].map((m) => m[1]))];
  check('diagnostic renders questions', onbQids.length > 0 && onbQids.length <= 10, `rendered ${onbQids.length}`);
  // Grading re-derives the paper from this hidden field, so a POST without it
  // goes back a step instead of being scored against a fresh random draw.
  check('diagnostic carries the drawn ids for grading',
    onbIds.length === onbQids.length && onbQids.every((id) => onbIds.includes(id)),
    `ids ${onbIds.join(',')} questions ${onbQids.join(',')}`);

  const onbForm = { exam_id: onbExam, diagnostic_ids: onbIds.join(',') };
  for (const id of onbQids) onbForm[`q${id}`] = '0';
  r = await req('POST', '/onboarding/diagnostic', { form: onbForm });
  check('onboarding step 3 (schedule) renders', r.status === 200 && r.text.includes('Step 3'));

  const future = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
  r = await req('POST', '/onboarding/schedule', { form: { exam_id: onbExam, exam_date: future, daily_minutes: '60' } });
  check('onboarding step 4 (plan) renders', r.status === 200 && r.text.includes('Step 4'));

  r = await req('POST', '/onboarding/complete', { form: { exam_id: onbExam } });
  check('onboarding completes with a redirect', r.status === 303 && String(r.location).startsWith('/'));
} else {
  check('onboarding list offers an exam to pick', false, 'no exam_id radio found');
}

// --- CSP violation reports ---------------------------------------------------
// The browser posts these itself, so there is no CSRF token to send. The
// endpoint must accept the report and must not store the query string (a
// document URL can carry a reset token).
{
  const csp = await fetch(`${BASE}/csp-report`, {
    method: 'POST',
    headers: { 'content-type': 'application/csp-report' },
    body: JSON.stringify({
      'csp-report': {
        'document-uri': 'http://127.0.0.1:3000/reset-password?token=SECRET',
        'blocked-uri': 'inline',
        'violated-directive': 'script-src',
      },
    }),
  });
  const d = db();
  let row = null;
  try {
    row = d.prepare("SELECT meta FROM events WHERE type = 'csp_violation' ORDER BY id DESC LIMIT 1").get();
    d.prepare("DELETE FROM events WHERE type = 'csp_violation'").run();
  } finally { d.close(); }
  check('CSP reports are accepted without CSRF and stored scrubbed',
    csp.status === 204 && row && !String(row.meta).includes('SECRET') && String(row.meta).includes('script-src'),
    `status ${csp.status} meta ${row?.meta}`);
}

console.log(`\n${pass} passed, ${fail} failed\n`);
process.exit(fail ? 1 : 0);
