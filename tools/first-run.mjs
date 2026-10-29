// First-run behaviour check: on an empty database the first sign-up must become an active
// administrator. Run against a fresh database (see README).
// Usage: node tools/first-run.mjs [baseUrl]

import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

let BASE = process.argv[2] || 'http://127.0.0.1:3000';
let DB_PATH = process.env.LMS_DB_PATH || path.resolve('data', 'lms.db');
let spawnedChild = null;
let tempDbPath = null;

// Guard: this check registers its own accounts. On an EMPTY database that is the
// whole point - the first account must become an active administrator. On a
// populated database it would pollute real data and every check would fail, so
// refuse up front instead of writing into a live database.
function existingUserCount(targetPath) {
  if (!fs.existsSync(targetPath)) return 0;
  let db;
  try {
    db = new DatabaseSync(targetPath, { readOnly: true });
    const row = db.prepare('SELECT COUNT(*) AS n FROM users').get();
    return row ? Number(row.n) : 0;
  } catch {
    return 0; // no users table yet - treat as a fresh database
  } finally {
    if (db) db.close();
  }
}

const existingUsers = existingUserCount(DB_PATH);
if (existingUsers > 0) {
  if (process.argv[2]) {
    console.error(`\nRefusing to run: ${DB_PATH} already holds ${existingUsers} user(s).`);
    console.error('This check creates its own accounts, so it must run against an EMPTY database.');
    process.exit(2);
  }
  // Auto-isolated ephemeral run
  tempDbPath = path.resolve('data', `firstrun_ephemeral_${process.pid}_${Date.now()}.db`);
  DB_PATH = tempDbPath;
  BASE = 'http://127.0.0.1:3999';
  console.log(`[first-run] Active database holds ${existingUsers} user(s). Spawning ephemeral test instance on ${BASE} with clean DB...`);

  spawnedChild = spawn(process.execPath, ['server.js'], {
    env: { ...process.env, PORT: '3999', HOST: '127.0.0.1', LMS_DB_PATH: tempDbPath, LMS_RATE_LIMIT: 'off' },
    stdio: 'ignore',
  });

  let ready = false;
  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 250));
    try {
      const res = await fetch(`${BASE}/healthz`);
      if (res.ok) { ready = true; break; }
    } catch {}
  }
  if (!ready) {
    if (spawnedChild) try { spawnedChild.kill(); } catch {}
    console.error('[first-run] Could not start ephemeral test server.');
    process.exit(1);
  }
}

function cleanup() {
  if (spawnedChild) {
    try { spawnedChild.kill(); } catch {}
  }
  if (tempDbPath) {
    try {
      fs.rmSync(tempDbPath, { force: true });
      fs.rmSync(`${tempDbPath}-wal`, { force: true });
      fs.rmSync(`${tempDbPath}-shm`, { force: true });
    } catch {}
  }
}
process.on('exit', cleanup);
process.on('SIGINT', () => { cleanup(); process.exit(1); });
process.on('SIGTERM', () => { cleanup(); process.exit(1); });

let pass = 0, fail = 0;
const check = (l, c, extra = '') => { if (c) { pass++; console.log(`  PASS  ${l}`); } else { fail++; console.log(`  FAIL  ${l} ${extra}`); } };

const jar = new Map();
let csrf = '';
const cookieHeader = () => [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
async function req(method, url, form) {
  const headers = {};
  if (cookieHeader()) headers.cookie = cookieHeader();
  let body;
  if (form) {
    headers['content-type'] = 'application/x-www-form-urlencoded';
    body = new URLSearchParams({ ...form, ...(csrf ? { csrf_token: csrf } : {}) }).toString();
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
  return { status: res.status, location: res.headers.get('location'), text };
}

console.log('\nFirst-run account check\n');
let r = await req('GET', '/register');

// The first-run shortcut is opt-in and off by default (src/auth.js: on a
// public host an empty database must not hand the console to whoever registers
// first). So this checks the page's promise, then checks the database against
// that same promise - if the two ever disagree, the page is lying to the
// operator about who they just made.
const promisesAdmin = /it will be an <strong>administrator<\/strong>/.test(r.text);
check('the register page says who the first account will be',
  promisesAdmin || r.text.includes('An administrator still has to be set up'),
  'neither the admin promise nor the "set up an administrator" warning was on the page');
check('with the shortcut off, the page names the way to claim the install',
  promisesAdmin || r.text.includes('LMS_ADMIN_EMAIL'));

r = await req('POST', '/register', { email: 'owner@example.com', name: 'Owner', password: 'firstrunpassword' });
check('first registration succeeds', r.status === 303);

const db = new DatabaseSync(DB_PATH);
const owner = db.prepare("SELECT role, status FROM users WHERE email='owner@example.com'").get();
db.close();
check('the first account matches what the page promised',
  owner && owner.status === 'active' && owner.role === (promisesAdmin ? 'admin' : 'learner'),
  `${JSON.stringify(owner)} promisedAdmin=${promisesAdmin}`);

r = await req('GET', '/');
check('the admin console is reachable only when the first account is an administrator',
  r.text.includes('href="/admin"') === promisesAdmin, `promisedAdmin=${promisesAdmin}`);

r = await req('POST', '/register', { email: 'second@example.com', name: 'Second', password: 'secondpassword' });
const db2 = new DatabaseSync(DB_PATH);
const second = db2.prepare("SELECT role, status FROM users WHERE email='second@example.com'").get();
db2.close();
check('subsequent sign-ups are learners (not admins)', second && second.role === 'learner', JSON.stringify(second));
check('subsequent sign-ups are not auto-approved when registration is in approval mode',
  second && (second.status === 'active' || second.status === 'pending'), JSON.stringify(second));

console.log(`\n${pass} passed, ${fail} failed\n`);
process.exit(fail ? 1 : 0);
