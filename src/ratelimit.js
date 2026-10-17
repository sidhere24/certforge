// Persistent fixed-window rate limiter.
//
// Backed by SQLite rather than process memory so that:
//   - restarting the server does not hand an attacker a fresh budget, and
//   - the limits are shared if you ever run more than one process.
//
// Write volume is low (only auth endpoints call this), and SQLite in WAL mode
// handles far more than that, so there is no cache layer to get out of sync.
//
// Every limiter is a no-op when LMS_RATE_LIMIT=off (useful for local testing).

import { get, run } from './db.js';

const DISABLED = String(process.env.LMS_RATE_LIMIT || '').toLowerCase() === 'off';

function num(name, fallback) {
  const raw = String(process.env[name] || '').trim();
  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

// Tunable so a public deployment can tighten or relax without a code change.
export const LIMITS = {
  loginIp: num('LMS_LOGIN_IP_LIMIT', 30),
  loginAccount: num('LMS_LOGIN_ACCT_LIMIT', 6),
  register: num('LMS_REGISTER_LIMIT', 10),
  passwordReset: num('LMS_RESET_LIMIT', 5),
  windowMs: num('LMS_RATE_WINDOW_MS', 15 * 60 * 1000),
  registerWindowMs: num('LMS_REGISTER_WINDOW_MS', 60 * 60 * 1000),
  resetWindowMs: num('LMS_RESET_WINDOW_MS', 60 * 60 * 1000),
};

export function clientIp(req) {
  if (process.env.LMS_TRUST_PROXY) {
    const cf = req.headers['cf-connecting-ip'];
    if (cf) return String(cf).trim();
    const xff = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (xff) return xff;
  }
  return req.socket?.remoteAddress || 'unknown';
}

/**
 * Count one hit against `key` and report whether it is still within budget.
 * Returns the same shape the routes already consume:
 *   { allowed, remaining, retryAfter }
 */
export function rateLimit(key, { limit, windowMs }) {
  const cap = Number(limit) || 10;
  const window = Number(windowMs) || LIMITS.windowMs;
  if (DISABLED) return { allowed: true, remaining: cap, retryAfter: 0 };

  const now = Date.now();
  const row = get('SELECT hits, reset_at FROM rate_counters WHERE key = ?', key);

  // No bucket, or the window has elapsed: start a fresh one.
  const fresh = !row || now >= row.reset_at;
  const hits = fresh ? 1 : row.hits + 1;
  const resetAt = fresh ? now + window : row.reset_at;

  run(
    `INSERT INTO rate_counters(key, hits, reset_at) VALUES(?, ?, ?)
     ON CONFLICT(key) DO UPDATE SET hits = excluded.hits, reset_at = excluded.reset_at`,
    key, hits, resetAt,
  );

  return {
    allowed: hits <= cap,
    remaining: Math.max(0, cap - hits),
    retryAfter: Math.max(1, Math.ceil((resetAt - now) / 1000)),
  };
}

// Clear a bucket after a successful action so legitimate users are not penalised.
export function resetLimit(key) {
  try { run('DELETE FROM rate_counters WHERE key = ?', key); } catch { /* best effort */ }
}

// Housekeeping: drop windows that have elapsed. Called on boot and hourly.
export function pruneCounters(now = Date.now()) {
  try { run('DELETE FROM rate_counters WHERE reset_at < ?', now); } catch { /* best effort */ }
}

// Diagnostic helper for the admin console: how much rate-limit state is live?
export function rateSummary() {
  if (DISABLED) return { buckets: 0, hits: 0, disabled: true };
  const row = get('SELECT COUNT(*) AS buckets, COALESCE(SUM(hits), 0) AS hits FROM rate_counters WHERE reset_at >= ?', Date.now());
  return { buckets: row?.buckets || 0, hits: row?.hits || 0, disabled: false };
}
