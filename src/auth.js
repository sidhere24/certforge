// Authentication: password hashing (scrypt), DB-backed sessions in HttpOnly
// cookies, account status (approval queue), plus optional Google Sign-In.

import crypto from 'node:crypto';

import { all, get, logEvent, run } from './db.js';
import { cookieSecure, parseCookies, sendHtml } from './util.js';

export const SESSION_COOKIE = 'lms_session';
const SESSION_DAYS = 14;
// The sliding idle timeout, in minutes of no request from the session. The
// cookie still lives two weeks, but a tab that sat untouched for three hours
// stops being a key: inactivity is what makes a shared or stolen browser
// signin dangerous. Three hours is generous enough to span a working
// evening without re-signing-in; the session row itself is deleted, so the
// account page shows only sessions that are still alive.
const SESSION_IDLE_MINUTES = 180;
const SCRYPT_KEYLEN = 64;
const MAX_PASSWORD_LENGTH = 200;

// A precomputed hash used to keep login timing constant when the email is unknown,
// so an attacker cannot enumerate accounts by response time.
const DUMMY_HASH = (() => {
  const salt = crypto.randomBytes(16).toString('hex');
  return `scrypt$${salt}$${crypto.scryptSync('not-a-real-password', salt, SCRYPT_KEYLEN).toString('hex')}`;
})();

// A SQLite datetime string ('YYYY-MM-DD HH:MM:SS', stored UTC) as a
// JavaScript ms timestamp; 0 when absent or unparsable.
function sqlTs(value) {
  if (!value) return 0;
  const ms = Date.parse(`${String(value).replace(' ', 'T')}Z`);
  return Number.isFinite(ms) ? ms : 0;
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(normalizePassword(password), salt, SCRYPT_KEYLEN).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password, stored) {
  if (!stored) return false;
  const [scheme, salt, hash] = String(stored).split('$');
  if (scheme !== 'scrypt' || !salt || !hash) return false;
  const expected = Buffer.from(hash, 'hex');
  const actual = crypto.scryptSync(normalizePassword(password), salt, expected.length);
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

// Burn equivalent time when the account does not exist.
export function dummyVerify(password) {
  try { verifyPassword(password, DUMMY_HASH); } catch { /* ignore */ }
}

function normalizePassword(password) {
  // Cap length so a huge payload cannot make scrypt expensive.
  return String(password ?? '').slice(0, MAX_PASSWORD_LENGTH);
}

import { isValidEmailFormat } from './emailValidation.js';

export function isValidEmail(email) {
  return isValidEmailFormat(email);
}

// ---- sessions ------------------------------------------------------------------

export function createSession(req, res, userId, userAgent = '') {
  const id = crypto.randomBytes(32).toString('base64url');
  const expires = new Date(Date.now() + SESSION_DAYS * 86400_000);
  run(
    'INSERT INTO sessions(id, user_id, expires_at, user_agent) VALUES(?, ?, ?, ?)',
    id, userId, expires.toISOString(), String(userAgent).slice(0, 300),
  );
  setCookie(res, `${SESSION_COOKIE}=${id}`, { req, expires, httpOnly: true });
  return id;
}

export function destroySession(req, res) {
  const cookies = parseCookies(req.headers.cookie);
  const id = cookies[SESSION_COOKIE];
  if (id) run('DELETE FROM sessions WHERE id = ?', id);
  setCookie(res, `${SESSION_COOKIE}=`, { req, maxAge: 0, httpOnly: true });
}

function setCookie(res, cookie, { req, expires, maxAge, httpOnly = true } = {}) {
  const parts = [cookie, 'Path=/', 'SameSite=Lax'];
  if (httpOnly) parts.push('HttpOnly');
  if (cookieSecure(req)) parts.push('Secure');
  if (expires) parts.push(`Expires=${expires.toUTCString()}`);
  if (maxAge !== undefined) parts.push(`Max-Age=${maxAge}`);
  const value = parts.join('; ');
  const existing = res.getHeader('set-cookie');
  if (!existing) res.setHeader('set-cookie', [value]);
  else res.setHeader('set-cookie', ([]).concat(existing, value));
}

export function currentUser(req) {
  if (req._user !== undefined) return req._user;
  const cookies = parseCookies(req.headers.cookie);
  const id = cookies[SESSION_COOKIE];
  if (!id) return (req._user = null);
  const row = get(
    `SELECT u.id, u.email, u.name, u.role, u.status, u.avatar_url, u.email_verified_at,
            u.locked_until, u.failed_logins, u.last_seen_at AS u_last_seen_at,
            s.expires_at, s.created_at AS s_created_at, s.last_seen_at AS s_last_seen_at,
            COALESCE(p.theme, 'studio-light')   AS theme,
            COALESCE(p.accent, 'default')       AS accent,
            COALESCE(p.avatar_id, 'initials')   AS avatar_id,
            COALESCE(p.design, 'studio')        AS design,
            COALESCE(p.time_accommodation, 'none') AS time_accommodation,
            COALESCE(p.density, 'comfortable') AS density,
            COALESCE(p.font, 'sans')               AS font
       FROM sessions s JOIN users u ON u.id = s.user_id
       LEFT JOIN user_prefs p ON p.user_id = u.id
      WHERE s.id = ?`,
    id,
  );
  if (!row) return (req._user = null);
  if (row.status !== 'active' || new Date(row.expires_at).getTime() < Date.now()) {
    run('DELETE FROM sessions WHERE id = ?', id);
    return (req._user = null);
  }
  // The sliding idle timeout: a session untouched for SESSION_IDLE_MINUTES
  // is dead and its row is deleted. The reference moment falls back to
  // created_at, so sessions that predate the column are grandfathered on
  // their first read instead of being logged out by the migration.
  const idleRef = sqlTs(row.s_last_seen_at) || sqlTs(row.s_created_at);
  if (idleRef && Date.now() - idleRef > SESSION_IDLE_MINUTES * 60000) {
    run('DELETE FROM sessions WHERE id = ?', id);
    return (req._user = null);
  }
  // Touch the session's own last_seen at most every five minutes; touching
  // it on every request would turn pageviews into writes on the busiest
  // table in the database.
  if (Date.now() - (sqlTs(row.s_last_seen_at) || 0) > 5 * 60000) {
    run("UPDATE sessions SET last_seen_at = datetime('now') WHERE id = ?", id);
  }
  // Every page view used to write to the database, which turned each request
  // into a write lock on a file the content tools are also writing. Once a
  // minute is plenty for "last seen".
  if (Date.now() - (sqlTs(row.u_last_seen_at) || 0) > 60000) {
    run("UPDATE users SET last_seen_at = datetime('now') WHERE id = ?", row.id);
  }
  return (req._user = {
    id: row.id, email: row.email, name: row.name, role: row.role, status: row.status,
    avatar_url: row.avatar_url, theme: row.theme, accent: row.accent, avatar_id: row.avatar_id,
    design: row.design, density: row.density, font: row.font,
    email_verified_at: row.email_verified_at, locked_until: row.locked_until,
  });
}

// ---- accounts ------------------------------------------------------------------

export function registerUser({ email, name, password, role = 'learner', status = 'active' }) {
  const cleanEmail = String(email).trim();
  const existing = get('SELECT id FROM users WHERE email = ?', cleanEmail);
  if (existing) throw Object.assign(new Error('An account with that email already exists.'), { status: 400 });
  const info = run(
    `INSERT INTO users(email, name, password_hash, role, status, approved_at)
     VALUES(?, ?, ?, ?, ?, ?)`,
    cleanEmail, String(name || cleanEmail.split('@')[0]).trim().slice(0, 120) || cleanEmail.split('@')[0],
    hashPassword(password), role, status, status === 'active' ? new Date().toISOString() : null,
  );
  const newId = Number(info.lastInsertRowid);
  logEvent(newId, 'signup', { role, status });
  return newId;
}

export function findUserByEmail(email) {
  return get('SELECT * FROM users WHERE email = ?', String(email).trim());
}

export function findUserById(id) {
  return get('SELECT * FROM users WHERE id = ?', Number(id));
}

export function countUsers() {
  return get('SELECT COUNT(*) AS n FROM users').n;
}

export function countAdmins() {
  return get('SELECT COUNT(*) AS n FROM users WHERE role = \'admin\'').n;
}

// Whether the first account on an empty database becomes an administrator.
//
// Off unless the operator asks for it. On a public deployment an empty
// database is a fresh install waiting to be claimed, and whoever claims it -
// by registering, or by signing in with Google - should not walk away with
// the console. The administrator is created from LMS_ADMIN_EMAIL and
// LMS_ADMIN_PASSWORD; this is the shortcut for a laptop, and it is opt-in.
export function firstUserMayBeAdmin() {
  return ['1', 'true', 'yes']
    .includes(String(process.env.LMS_FIRST_USER_IS_ADMIN || '').toLowerCase());
}

export function countPendingUsers() {
  return get('SELECT COUNT(*) AS n FROM users WHERE status = \'pending\'').n;
}

export function approveUser(userId, adminId) {
  run(
    "UPDATE users SET status = 'active', approved_at = datetime('now'), approved_by = ? WHERE id = ?",
    adminId ?? null, userId,
  );
}

export function setUserStatus(userId, status) {
  if (!['active', 'suspended', 'pending'].includes(status)) throw new Error('Unknown status.');
  run('UPDATE users SET status = ? WHERE id = ?', status, userId);
}

// Create the administrator named by LMS_ADMIN_EMAIL (if any) — lets a public deploy start
// with registration fully closed and still have an account to sign in with.
export function bootstrapAdminFromEnv() {
  const email = String(process.env.LMS_ADMIN_EMAIL || '').trim();
  const password = String(process.env.LMS_ADMIN_PASSWORD || '');
  if (!email) return null;
  if (!isValidEmail(email)) {
    console.warn('[admin] LMS_ADMIN_EMAIL is not a valid email address — ignoring.');
    return null;
  }
  const existing = findUserByEmail(email);
  if (existing) {
    // The account exists. It is NOT promoted here: the operator set a
    // password for this address, and re-promoting it on every boot undoes any
    // revocation an administrator made. The account is only activated, and
    // only if it was never active.
    if (existing.status !== 'active') {
      run("UPDATE users SET status = 'active' WHERE id = ?", existing.id);
      console.log(`[admin] activated the existing account ${email}.`);
    }
    return existing.id;
  }
  if (password.length < 8) {
    console.warn('[admin] LMS_ADMIN_PASSWORD must be at least 8 characters — skipping admin creation.');
    return null;
  }
  const id = registerUser({
    email, name: String(process.env.LMS_ADMIN_NAME || 'Administrator'), password, role: 'admin', status: 'active',
  });
  console.log(`[admin] created administrator account ${email}.`);
  return id;
}

export function activeSessions(userId) {
  return all('SELECT id, created_at, expires_at, user_agent FROM sessions WHERE user_id = ? ORDER BY created_at DESC', userId);
}

// ---- account lockout --------------------------------------------------------------
// Consecutive failed sign-ins on the account itself, independent of the per-IP
// limiter. This is what actually stops a distributed password spray.

export const LOCKOUT_THRESHOLD = Number(process.env.LMS_LOCKOUT_THRESHOLD) || 10;
export const LOCKOUT_MINUTES = Number(process.env.LMS_LOCKOUT_MINUTES) || 15;

export function lockoutMinutesRemaining(user) {
  if (!user || !user.locked_until) return 0;
  const until = new Date(user.locked_until).getTime();
  if (!Number.isFinite(until)) return 0;
  return Math.max(0, Math.ceil((until - Date.now()) / 60000));
}

export function isLocked(user) {
  return lockoutMinutesRemaining(user) > 0;
}

export function recordLoginFailure(userId) {
  run(
    `UPDATE users SET
       failed_logins = failed_logins + 1,
       locked_until = CASE WHEN failed_logins + 1 >= ? THEN datetime('now', '+' || ? || ' minutes') ELSE locked_until END
     WHERE id = ?`,
    LOCKOUT_THRESHOLD, LOCKOUT_MINUTES, userId,
  );
}

export function clearLoginFailures(userId) {
  run("UPDATE users SET failed_logins = 0, locked_until = NULL WHERE id = ?", userId);
}

// ---- one-time tokens (password reset + email verification) ------------------------
// The raw token goes in the email; only its SHA-256 lands in the database, so a
// database leak cannot be turned back into working reset links.

const RESET_TTL_MS = Number(process.env.LMS_RESET_TTL_MS) || 60 * 60 * 1000;   // 1 hour
const VERIFY_TTL_MS = Number(process.env.LMS_VERIFY_TTL_MS) || 7 * 24 * 60 * 60 * 1000; // 7 days

const hashToken = (raw) => crypto.createHash('sha256').update(String(raw)).digest('hex');

export function issueToken(userId, kind, ttlMs = kind === 'reset' ? RESET_TTL_MS : VERIFY_TTL_MS) {
  // Only one live token of each kind per user; issuing a new one retires the old.
  run("UPDATE auth_tokens SET used_at = datetime('now') WHERE user_id = ? AND kind = ? AND used_at IS NULL", userId, kind);
  const raw = crypto.randomBytes(32).toString('base64url');
  run(
    'INSERT INTO auth_tokens(user_id, kind, token_hash, expires_at) VALUES(?, ?, ?, ?)',
    userId, kind, hashToken(raw), new Date(Date.now() + ttlMs).toISOString(),
  );
  return raw;
}

// Returns the user id when the token is valid and unused, otherwise null.
// A valid token is consumed on use (single use), even by the caller that wins the race.
export function consumeToken(rawToken, kind) {
  const raw = String(rawToken || '').trim();
  if (!raw || raw.length > 200) return null;
  const row = get(
    `SELECT id, user_id FROM auth_tokens
      WHERE token_hash = ? AND kind = ? AND used_at IS NULL AND expires_at > datetime('now')`,
    hashToken(raw), kind,
  );
  if (!row) return null;
  const info = run("UPDATE auth_tokens SET used_at = datetime('now') WHERE id = ? AND used_at IS NULL", row.id);
  return info.changes === 1 ? row.user_id : null;
}

// Check a token without consuming it, so reloading the reset form still works.
export function peekToken(rawToken, kind) {
  const raw = String(rawToken || '').trim();
  if (!raw || raw.length > 200) return null;
  const row = get(
    `SELECT user_id FROM auth_tokens
      WHERE token_hash = ? AND kind = ? AND used_at IS NULL AND expires_at > datetime('now')`,
    hashToken(raw), kind,
  );
  return row ? row.user_id : null;
}

export function pendingVerification(userId) {
  const row = get('SELECT email_verified_at FROM users WHERE id = ?', userId);
  return !row || !row.email_verified_at;
}

export function markEmailVerified(userId) {
  run("UPDATE users SET email_verified_at = datetime('now') WHERE id = ?", userId);
}

// Change a password and invalidate every existing session, so a stolen cookie
// dies the moment the real owner resets their password.
export function setPassword(userId, password) {
  run(
    "UPDATE users SET password_hash = ?, password_changed_at = datetime('now') WHERE id = ?",
    hashPassword(password), userId,
  );
  run('DELETE FROM sessions WHERE user_id = ?', userId);
  run("UPDATE auth_tokens SET used_at = datetime('now') WHERE user_id = ? AND kind = 'reset'", userId);
}

// ---- guards --------------------------------------------------------------------

export function requireUser(req, res) {
  const user = currentUser(req);
  if (!user) {
    res.writeHead(303, { location: '/login?next=' + encodeURIComponent(req.url) });
    res.end();
    return null;
  }
  return user;
}

export function requireAdmin(req, res) {
  const user = requireUser(req, res);
  if (!user) return null;
  if (user.role !== 'admin') {
    sendHtml(res, '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Forbidden</title></head>'
      + '<body style="font-family:system-ui;padding:3rem"><h1>403 — Administrators only</h1>'
      + '<p><a href="/">Back to dashboard</a></p></body></html>', 403);
    return null;
  }
  return user;
}

// ---- Google Sign-In ------------------------------------------------------------
// Configure with GOOGLE_CLIENT_ID (and optionally GOOGLE_CLIENT_SECRET). Without a
// client ID the feature hides itself, so the app never presents a dead button.

export const googleClientId = process.env.GOOGLE_CLIENT_ID || '';
export const googleEnabled = Boolean(googleClientId);

export async function verifyGoogleCredential(credential) {
  if (!googleEnabled) throw new Error('Google Sign-In is not configured.');
  const res = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
  if (!res.ok) throw new Error('Google rejected that sign-in token.');
  const payload = await res.json();
  if (payload.aud !== googleClientId) throw new Error('Google token audience mismatch.');
  if (payload.email_verified !== 'true' && payload.email_verified !== true) throw new Error('Google account email is not verified.');
  return payload;
}

export function upsertGoogleUser(payload, newUserStatus = 'pending') {
  const email = String(payload.email).trim();
  let user = get('SELECT * FROM users WHERE google_sub = ?', payload.sub);
  if (!user) user = get('SELECT * FROM users WHERE email = ?', email);
  if (user) {
    run(
      'UPDATE users SET google_sub = ?, name = COALESCE(NULLIF(name, \'\'), ?), avatar_url = ? WHERE id = ?',
      payload.sub, payload.name || email.split('@')[0], payload.picture || null, user.id,
    );
    return get('SELECT * FROM users WHERE id = ?', user.id);
  }
  // The same rule as the password path: the first ACCOUNT on an empty
  // database may be the administrator, and only when the operator has asked
  // for it. "No admins yet" is not the same thing - a database with learners
  // and no admin is a database somebody has to fix, not one to hand over.
  const firstRun = countUsers() === 0 && firstUserMayBeAdmin();
  const status = firstRun ? 'active' : newUserStatus;
  const info = run(
    `INSERT INTO users(email, name, google_sub, avatar_url, role, status, approved_at)
     VALUES(?, ?, ?, ?, ?, ?, ?)`,
    email, payload.name || email.split('@')[0], payload.sub, payload.picture || null,
    firstRun ? 'admin' : 'learner', status, status === 'active' ? new Date().toISOString() : null,
  );
  return get('SELECT * FROM users WHERE id = ?', Number(info.lastInsertRowid));
}
