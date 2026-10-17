// CSRF protection: a signed, double-submit token.
//
// A random value is signed with an HMAC and stored in an HttpOnly cookie. Every
// state-changing form embeds the same token in a hidden field, and fetch() calls send it
// in an X-CSRF-Token header. A request is accepted only when the cookie token is valid AND
// matches the submitted token, so a cross-origin page cannot forge a request (it cannot
// read the cookie, and it cannot forge the HMAC without the server secret).

import crypto from 'node:crypto';

import { appSecret } from './settings.js';
import { cookieSecure, parseCookies } from './util.js';

export const CSRF_COOKIE = 'lms_csrf';
export const CSRF_FIELD = 'csrf_token';
export const CSRF_HEADER = 'x-csrf-token';

function sign(value) {
  return crypto.createHmac('sha256', appSecret()).update(value).digest('base64url');
}

export function issueToken() {
  const raw = crypto.randomBytes(18).toString('base64url');
  return `${raw}.${sign(raw)}`;
}

export function tokenIsValid(token) {
  if (typeof token !== 'string' || token.length > 200) return false;
  const idx = token.lastIndexOf('.');
  if (idx <= 0) return false;
  const raw = token.slice(0, idx);
  const provided = Buffer.from(token.slice(idx + 1));
  const expected = Buffer.from(sign(raw));
  return provided.length === expected.length && crypto.timingSafeEqual(provided, expected);
}

// Ensure the request has a valid token cookie; returns the token to embed in forms.
export function ensureCsrf(req, res) {
  const cookies = parseCookies(req.headers.cookie);
  let token = cookies[CSRF_COOKIE];
  if (!tokenIsValid(token)) {
    token = issueToken();
    const attrs = [`${CSRF_COOKIE}=${token}`, 'Path=/', 'HttpOnly', 'SameSite=Lax'];
    if (cookieSecure(req)) attrs.push('Secure');
    const existing = res.getHeader('set-cookie');
    res.setHeader('set-cookie', existing ? ([]).concat(existing, attrs.join('; ')) : [attrs.join('; ')]);
  }
  return token;
}

export function verifyCsrf(req, body) {
  const cookies = parseCookies(req.headers.cookie);
  const cookieToken = cookies[CSRF_COOKIE];
  const supplied = req.headers[CSRF_HEADER] || (body && body[CSRF_FIELD]);
  if (!tokenIsValid(cookieToken) || !tokenIsValid(supplied)) return false;
  const a = Buffer.from(cookieToken);
  const b = Buffer.from(String(supplied));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
