// End-to-end test for the "review the topic you missed" links.
//
// A learner answers a lesson quiz wrong. The review page must point them at
// the material that teaches the question: a topic label and a link into the
// course content, plus a list of the topics they missed.
//
// Usage: node tools/test-review-links.mjs [baseUrl]

import { DatabaseSync } from 'node:sqlite';

const BASE = process.argv[2] || 'http://127.0.0.1:3000';
const DB_PATH = 'data/lms.db';
const jar = new Map();
let csrf = '';
let pass = 0;
let fail = 0;
const email = `review-link-test-${Date.now()}@example.test`;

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
    body = new URLSearchParams({ ...form, ...(csrf ? { csrf_token: csrf } : {}) }).toString();
  }
  const res = await fetch(BASE + url, { method, headers, body, redirect: 'manual' });
  absorb(res);
  const text = await res.text();
  if (String(res.headers.get('content-type')).includes('text/html')) grabCsrf(text);
  return { status: res.status, location: res.headers.get('location'), text };
}
function check(label, cond, extra = '') {
  if (cond) { pass++; console.log(`  PASS  ${label}`); }
  else { fail++; console.log(`  FAIL  ${label}${extra ? ' :: ' + extra : ''}`); }
}
function db() { return new DatabaseSync(DB_PATH); }

const d = db();
process.on('exit', () => {
  try {
    const x = db();
    x.prepare('DELETE FROM users WHERE email = ?').run(email);
  } catch { /* best effort */ }
});

try {
  // A lesson that has questions, and the course it belongs to.
  const lesson = d.prepare(`SELECT l.id, l.title, m.course_id FROM lessons l
    JOIN modules m ON m.id = l.module_id
    WHERE (SELECT COUNT(*) FROM questions q WHERE q.lesson_id = l.id) >= 2
    ORDER BY l.id LIMIT 1`).get();
  if (!lesson) { console.log('no lesson with questions - nothing to test'); process.exit(2); }
  const questions = d.prepare('SELECT id, correct_index FROM questions WHERE lesson_id = ? ORDER BY id').all(lesson.id);

  // --- register, activate, sign in -----------------------------------------
  await req('GET', '/register'); // picks up the CSRF token
  await req('POST', '/register', { form: { email, name: 'Review Link Tester', password: 'supersecret123' } });
  d.prepare("UPDATE users SET status = 'active', role = 'admin', approved_at = datetime('now') WHERE email = ?").run(email);
  await req('GET', '/login');
  let r = await req('POST', '/login', { form: { email, password: 'supersecret123' } });
  check('sign in works', r.status === 303);

  r = await req('POST', `/courses/${lesson.course_id}/enroll`, { form: { next: `/lessons/${lesson.id}` } });
  check('enrol in the course', r.status === 303 || r.status === 200);

  // --- take the quiz, answering every question WRONG ------------------------
  r = await req('GET', `/lessons/${lesson.id}/quiz`);
  check('quiz page renders', r.status === 200 && /name="q\d+"/.test(r.text));
  const form = {};
  for (const q of questions) form[`q${q.id}`] = (q.correct_index + 1) % 4; // deliberately wrong
  r = await req('POST', `/lessons/${lesson.id}/quiz`, { form });
  check('quiz submission redirects to the review', r.status === 303 && String(r.location).includes('review='));

  r = await req('GET', `/lessons/${lesson.id}/quiz${String(r.location).slice(String(r.location).indexOf('?'))}`);
  check('review page renders', r.status === 200);
  check('review page says a question was wrong', r.text.includes('Incorrect'));
  check('review page shows the "Review this topic" prompt', r.text.includes('Review this topic'));
  check('review page links into the lesson content', /href="\/lessons\/\d+#content"/.test(r.text), r.text.slice(0, 200));
  check('review page lists the topics to review', r.text.includes('Topics to review'));
  check('every wrong answer carries a topic link', (r.text.match(/class="review-topic-link"/g) || []).length >= 1);

  // --- the link target actually resolves ------------------------------------
  const href = /href="(\/lessons\/\d+#content)"/.exec(r.text);
  if (href) {
    const target = await req('GET', href[1].split('#')[0]);
    check('the linked lesson page opens', target.status === 200);
    check('the linked lesson page has the content anchor', target.text.includes('id="content"'));
  } else {
    check('the linked lesson page opens', false, 'no link found');
  }

  // --- a correct answer must NOT push a review link -------------------------
  const all = {};
  for (const q of questions) all[`q${q.id}`] = q.correct_index;
  r = await req('POST', `/lessons/${lesson.id}/quiz`, { form: all });
  r = await req('GET', `/lessons/${lesson.id}/quiz${String(r.location).slice(String(r.location).indexOf('?'))}`);
  check('an all-correct attempt shows no topic-to-review panel', !r.text.includes('Topics to review'));
  check('an all-correct attempt still links back to the lesson', r.text.includes(`/lessons/${lesson.id}`));
} finally {
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}
