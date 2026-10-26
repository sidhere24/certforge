// Security checks: CSRF enforcement, login rate limiting, security headers, and the
// approval-queue gate. Requires a running server.
// Usage: node tools/security.mjs [baseUrl]

import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';

// The app's own rule for sign-up mode, so this script cannot drift from it.
import { getRegistrationMode } from '../src/settings.js';

const BASE = process.argv[2] || 'http://127.0.0.1:3000';
const DB_PATH = path.resolve('data/lms.db');
let pass = 0, fail = 0;
const check = (l, c, extra = '') => { if (c) { pass++; console.log(`  PASS  ${l}`); } else { fail++; console.log(`  FAIL  ${l}${extra ? ' :: ' + extra : ''}`); } };

function makeClient() {
  const jar = new Map();
  let csrf = '';
  const cookieHeader = () => [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
  return {
    get csrf() { return csrf; },
    get cookies() { return jar; },
    async req(method, url, { form, json, omitCsrf = false } = {}) {
      const headers = {};
      if (cookieHeader()) headers.cookie = cookieHeader();
      let body;
      if (json) {
        headers['content-type'] = 'application/json';
        if (csrf && !omitCsrf) headers['x-csrf-token'] = csrf;
        body = JSON.stringify(json);
      } else if (form) {
        headers['content-type'] = 'application/x-www-form-urlencoded';
        const payload = { ...form };
        if (csrf && !omitCsrf) payload.csrf_token = csrf;
        body = new URLSearchParams(payload).toString();
      }
      const res = await fetch(BASE + url, { method, headers, body, redirect: 'manual' });
      for (const c of (res.headers.getSetCookie?.() || [])) {
        const [pair] = c.split(';'); const i = pair.indexOf('=');
        const k = pair.slice(0, i).trim(); const v = pair.slice(i + 1).trim();
        if (v) jar.set(k, v); else jar.delete(k);
      }
      const text = await res.text();
      const m = /<meta name="csrf-token" content="([^"]*)"/.exec(text);
      if (m) csrf = m[1];
      return { status: res.status, location: res.headers.get('location'), text, headers: res.headers, setCookies: res.headers.getSetCookie?.() || [] };
    },
  };
}

// The mode comes from the app's own read model, not a second copy of the rule:
// src/settings.js defaults to "open" (a stranger should not land on a waiting
// page), and a test that restated the old "approval" default would exercise the
// wrong branch and then fail on its own assumption.
function registrationMode() {
  return getRegistrationMode();
}

// The raw stored row, so the approval checks can flip the setting and put it
// back exactly as they found it - including "no row at all".
function storedMode() {
  const db = new DatabaseSync(DB_PATH);
  try { return db.prepare("SELECT value FROM meta WHERE key = 'registration_mode'").get()?.value ?? null; } finally { db.close(); }
}
function storeMode(value) {
  const db = new DatabaseSync(DB_PATH);
  try {
    if (value === null) db.prepare("DELETE FROM meta WHERE key = 'registration_mode'").run();
    else db.prepare("INSERT INTO meta(key, value) VALUES('registration_mode', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(value);
  } finally { db.close(); }
}

// Throwaway accounts this run creates, removed on exit so repeated runs never
// leave test logins behind. Registered on 'exit' so it runs even if a check throws.
const testUsers = [];
process.on('exit', () => {
  if (!testUsers.length) return;
  try {
    const d = new DatabaseSync(DB_PATH);
    for (const e of testUsers) d.prepare('DELETE FROM users WHERE email = ?').run(e);
    d.close();
  } catch { /* best effort */ }
});

// Rate-limit windows are persisted on purpose (so a restart does not reset them),
// which means a previous run would otherwise poison this one. Start clean.
try {
  const clearFile = new DatabaseSync(DB_PATH);
  clearFile.exec('DELETE FROM rate_counters');
  clearFile.close();
} catch { /* table may not exist yet */ }

console.log(`\nCertForge LMS security checks → ${BASE}\n`);

// --- security headers ---
const anon = makeClient();
let r = await anon.req('GET', '/');
check('HTML responses send a Content-Security-Policy', Boolean(r.headers.get('content-security-policy')));
check('CSP forbids inline scripts without the nonce', /script-src[^;]*'nonce-/.test(String(r.headers.get('content-security-policy'))));
check('X-Frame-Options: DENY is set', r.headers.get('x-frame-options') === 'DENY');
check('Referrer-Policy is set', Boolean(r.headers.get('referrer-policy')));

// --- CSRF ---
r = await anon.req('POST', '/login', { form: { email: 'nobody@example.com', password: 'whatever12' }, omitCsrf: true });
check('POST without a CSRF token is rejected (403)', r.status === 403);

const session = makeClient();
await session.req('GET', '/login'); // obtains the CSRF cookie + token
check('a CSRF token is issued on a page load', session.csrf.length > 0);

r = await session.req('POST', '/login', { form: { email: 'nobody@example.com', password: 'wrongpassword1' } });
check('POST with a valid CSRF token reaches the handler (401 for bad credentials)', r.status === 401);

// --- authenticated requests still need CSRF ---
const authed = makeClient();
await authed.req('GET', '/register');
const secEmail = `sec-${Date.now()}@example.com`;
testUsers.push(secEmail);
r = await authed.req('POST', '/register', { form: { email: secEmail, name: 'Sec User', password: 'securitypass1' } });
if (r.status === 200) {
  const dbFile = new DatabaseSync(DB_PATH);
  dbFile.prepare("UPDATE users SET status='active' WHERE email=?").run(secEmail);
  dbFile.close();
}
r = await authed.req('POST', '/login', { form: { email: secEmail, password: 'securitypass1' } });
check('test account signs in', r.status === 303);

r = await authed.req('POST', '/lessons/1/notes', { form: { notes: 'x' }, omitCsrf: true });
check('authenticated POST without CSRF is rejected (403)', r.status === 403);

r = await authed.req('POST', '/lessons/1/notes', { form: { notes: 'x' } });
check('authenticated POST with CSRF is accepted (303)', r.status === 303);

// --- login rate limiting ---
const rl = makeClient();
await rl.req('GET', '/login');
const target = `ratelimited+${Date.now()}@example.com`;
let sawRateLimit = false;
for (let i = 0; i < 8; i++) {
  const attempt = await rl.req('POST', '/login', { form: { email: target, password: 'definitelywrong1' } });
  if (attempt.status === 429) { sawRateLimit = true; break; }
}
check('repeated failed logins are rate limited (429)', sawRateLimit);

// --- approval queue ---
// The gate is exercised whatever the configured mode is: a queue nothing ever
// tests is a queue that can quietly stop working. The setting is flipped to
// "approval" for these checks and restored afterwards.
const originalMode = storedMode();
console.log(`  (registration mode was "${registrationMode()}"; checking the approval queue)`);
storeMode('approval');
try {
  const applicant = makeClient();
  await applicant.req('GET', '/register');
  const email = `applicant+${Date.now()}@example.com`;
  testUsers.push(email);
  r = await applicant.req('POST', '/register', { form: { email, name: 'Applicant', password: 'applicantpass1' } });
  check('approval mode shows an "awaiting approval" page', r.status === 200 && /approv/i.test(r.text));

  r = await applicant.req('POST', '/login', { form: { email, password: 'applicantpass1' } });
  check('a pending account cannot sign in', r.status === 200 && /approv/i.test(r.text));

  const dbFile = new DatabaseSync(DB_PATH);
  dbFile.prepare("UPDATE users SET status='active' WHERE email=?").run(email);
  dbFile.close();

  r = await applicant.req('POST', '/login', { form: { email, password: 'applicantpass1' } });
  check('the account can sign in once approved', r.status === 303);
} finally {
  storeMode(originalMode);
}
check('the registration mode is restored after the approval checks', storedMode() === originalMode);

console.log(`\n${pass} passed, ${fail} failed\n`);
process.exit(fail ? 1 : 0);
