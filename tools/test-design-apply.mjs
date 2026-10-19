// Log in as the admin and check every design: the page must carry the design
// attribute, load that design's stylesheet, and render in that design's tokens.
import { DatabaseSync } from 'node:sqlite';

const BASE = process.argv[2] || 'http://127.0.0.1:3000';
const db = new DatabaseSync('data/lms.db');
const admin = db.prepare("SELECT id, email FROM users WHERE role='admin' AND status='active' LIMIT 1").get();
const designs = JSON.parse((await import('node:fs')).readFileSync('seed/raw/DESIGN_PRESETS.json', 'utf8'));

const jar = new Map();
let csrf = '';
function cookieHeader() { return [...jar].map(([k, v]) => `${k}=${v}`).join('; '); }
function absorb(res) {
  for (const c of (res.headers.getSetCookie?.() || [])) {
    const [pair] = c.split(';');
    const i = pair.indexOf('=');
    jar.set(pair.slice(0, i).trim(), pair.slice(i + 1).trim());
  }
}
async function req(method, url, { form } = {}) {
  const headers = {};
  if (cookieHeader()) headers.cookie = cookieHeader();
  let body;
  if (form) {
    headers['content-type'] = 'application/x-www-form-urlencoded';
    body = new URLSearchParams({ ...form, ...(csrf ? { csrf_token: csrf } : {}) }).toString();
  }
  const res = await fetch(BASE + url, { method, headers, body, redirect: 'manual' });
  absorb(res);
  const text = await res.text();
  const m = /<meta name="csrf-token" content="([^"]*)"/.exec(text);
  if (m) csrf = m[1];
  return { status: res.status, text };
}

// A session for the admin, created directly so the test does not need a password.
// expires_at must be an ISO string, exactly as the login path writes it.
const sid = 'design-test-' + Date.now();
const expires = new Date(Date.now() + 3600_000).toISOString();
db.prepare('INSERT INTO sessions(id, user_id, created_at, expires_at, user_agent) VALUES(?, ?, ?, ?, ?)')
  .run(sid, admin.id, new Date().toISOString(), expires, 'design-test');
jar.set('lms_session', sid);

let pass = 0, fail = 0;
const check = (l, c, e = '') => { if (c) { pass++; console.log(`  PASS  ${l}`); } else { fail++; console.log(`  FAIL  ${l}${e ? ' :: ' + e : ''}`); } };

for (const d of designs) {
  db.prepare("UPDATE user_prefs SET design = ? WHERE user_id = ?").run(d.id, admin.id);
  const r = await req('GET', '/catalog');
  const attr = /data-design="([a-z]+)"/.exec(r.text)?.[1];
  check(`design "${d.id}" is on the page`, attr === d.id, String(attr));
  const sheet = d.id === 'studio' ? '' : `/assets/designs/${d.id}.css`;
  check(`design "${d.id}" loads its stylesheet`, d.id === 'studio' ? !r.text.includes('/assets/designs/') : r.text.includes(sheet));
  // the tokens that make it that design
  const bg = /--bg:\s*(#[0-9a-f]{3,8})/.exec(await (await fetch(BASE + '/assets/designs/' + d.id + '.css')).text())?.[1];
  check(`design "${d.id}" carries its own surface colour`, !!bg, String(bg));
}
db.prepare('DELETE FROM sessions WHERE id = ?').run(sid);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
