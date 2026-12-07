// Small helpers shared across the server: HTML escaping, cookies, body parsing,
// responses, static file serving and formatting.

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// A URL that is safe to drop into href/src. Absolute https(s), or a same-origin
// asset path this app serves itself. Everything else - javascript:, data:,
// protocol-relative //evil, plain text - is refused. Callers fall back to plain text.
export function safeUrl(href) {
  const url = String(href ?? '').trim();
  if (/^https?:\/\//i.test(url)) return url;
  if (/^\/assets\/[A-Za-z0-9._~\-/]+$/.test(url)) return url;
  return null;
}

// Markdown-lite inline: escape everything first, then allow a safe subset.
// The URL group tolerates one level of nested parentheses, so a refused URL such
// as javascript:alert(1) is consumed whole instead of leaving a stray ")".
const MD_URL = String.raw`\(([^()\s]*(?:\([^()]*\)[^()\s]*)*)\)`;

export function renderInlineMarkdown(text) {
  let s = escapeHtml(text);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  // Images must be matched BEFORE links - they share the [..](..) shape, and the
  // link rule would otherwise eat the inside and leave a stray "!".
  s = s.replace(new RegExp(String.raw`!\[([^\]]*)\]${MD_URL}`, 'g'), (m, alt, src) => {
    const url = safeUrl(src);
    if (!url) return alt;
    return `<img src="${url}" alt="${alt}" loading="lazy" decoding="async" class="prose-img">`;
  });
  s = s.replace(new RegExp(String.raw`\[([^\]]+)\]${MD_URL}`, 'g'), (m, label, href) => {
    // A link inside the site: "/courses/ccnp-col". It is the same site, so it
    // opens in the same tab - and it is how a lesson points at another
    // lesson, a course or a section of one.
    const target = String(href || '').trim();
    if (/^\/[A-Za-z0-9/_#?=&%.-]*$/.test(target)) {
      return `<a href="${escapeHtml(target)}">${label}</a>`;
    }
    const url = safeUrl(href);
    if (!url || !/^https?:\/\//i.test(url)) return label;
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });
  return s;
}

// A paragraph that is nothing but an image becomes a captioned figure, using the
// alt text as the caption. That is how lesson screenshots are presented.
function renderFigure(alt, src) {
  const url = safeUrl(src);
  if (!url) return `<p>${renderInlineMarkdown(alt)}</p>`;
  const caption = alt && alt.trim()
    ? `<figcaption>${renderInlineMarkdown(alt)}</figcaption>`
    : '';
  return `<figure class="prose-figure"><img src="${url}" alt="${escapeHtml(alt)}" width="960" height="540"`
    + ` loading="lazy">${caption}</figure>`;
}

// Block-level text renderer for lesson content, case-study tabs and drills.
// Supports: fenced ``` code, #..###### headings, -/*/+ bullet lists, 1. numbered
// lists, > quotes, --- rules, ![alt](url) images and blank-line-separated
// paragraphs. Everything is escaped before the allowed subset is re-introduced,
// so no author text can inject markup.
export function renderText(text) {
  if (!text) return '';
  const lines = String(text).replace(/\r\n?/g, '\n').split('\n');
  const html = [];
  let i = 0;

  const blank = (l) => !l.trim();
  const isFence = (l) => /^\s*```/.test(l);
  const isHeading = (l) => /^#{1,6}\s+/.test(l);
  const isQuote = (l) => /^\s*>/.test(l);
  const isBullet = (l) => /^\s*[-*+]\s+/.test(l);
  const isNumbered = (l) => /^\s*\d+[.)]\s+/.test(l);
  const isRule = (l) => /^\s*([-*_])(\s*\1){2,}\s*$/.test(l);
  const isBlockStart = (l) => isFence(l) || isHeading(l) || isQuote(l)
    || isBullet(l) || isNumbered(l) || isRule(l);

  const running = (test, strip) => {
    const items = [];
    while (i < lines.length && test(lines[i])) {
      items.push(lines[i].replace(strip, ''));
      i += 1;
    }
    return items;
  };

  while (i < lines.length) {
    const line = lines[i];

    if (blank(line)) { i += 1; continue; }

    if (isFence(line)) {
      i += 1;
      const code = [];
      while (i < lines.length && !isFence(lines[i])) { code.push(lines[i]); i += 1; }
      if (i < lines.length) i += 1;
      html.push(`<pre class="code"><code>${escapeHtml(code.join('\n'))}</code></pre>`);
      continue;
    }

    if (isHeading(line)) {
      const marks = line.match(/^(#{1,6})\s+(.*)$/);
      const level = Math.min(marks[1].length + 1, 6); // lesson title is the h1
      html.push(`<h${level}>${renderInlineMarkdown(marks[2].trim())}</h${level}>`);
      i += 1;
      continue;
    }

    if (isRule(line)) { html.push('<hr>'); i += 1; continue; }

    if (isQuote(line)) {
      const body = running(isQuote, /^\s*>\s?/);
      html.push(`<blockquote>${body.map((b) => renderInlineMarkdown(b)).join('<br>')}</blockquote>`);
      continue;
    }

    if (isBullet(line)) {
      const items = running(isBullet, /^\s*[-*+]\s+/);
      html.push(`<ul>${items.map((t) => `<li>${renderInlineMarkdown(t)}</li>`).join('')}</ul>`);
      continue;
    }

    if (isNumbered(line)) {
      const items = running(isNumbered, /^\s*\d+[.)]\s+/);
      html.push(`<ol>${items.map((t) => `<li>${renderInlineMarkdown(t)}</li>`).join('')}</ol>`);
      continue;
    }

    // Paragraph: runs until a blank line or the start of another block.
    const buf = [];
    while (i < lines.length && !blank(lines[i]) && !isBlockStart(lines[i])) {
      buf.push(lines[i]);
      i += 1;
    }
    if (!buf.length) { i += 1; continue; }
    const lone = buf.length === 1 ? buf[0].trim() : '';
    const figure = lone.match(new RegExp(String.raw`^!\[([^\]]*)\]${MD_URL}$`));
    if (figure) {
      html.push(renderFigure(figure[1], figure[2]));
    } else {
      html.push(`<p>${renderInlineMarkdown(buf.join('\n')).replace(/\n/g, '<br>')}</p>`);
    }
  }
  return html.join('\n');
}

export function parseCookies(header = '') {
  const out = Object.create(null);
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (!key) continue;
    try {
      out[key] = decodeURIComponent(part.slice(idx + 1).trim());
    } catch {
      out[key] = part.slice(idx + 1).trim();
    }
  }
  return out;
}

// The raw request body, as bytes, for callers that must verify a signature
// over exactly what the provider sent (a Stripe or Razorpay webhook). The
// body cannot be parsed and re-serialised first: the signature covers the
// original bytes, and re-encoding them invalidates it. Stored on
// `req._rawBody` as well as returned, so a handler reached through the
// webhook bypass in server.js can find it either way.
export function readRawBody(req, limitBytes = 1_000_000) {
  return new Promise((resolve, reject) => {
    if (req._rawBody !== undefined) { resolve(req._rawBody); return; }
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limitBytes) {
        reject(Object.assign(new Error('Request body too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const buf = Buffer.concat(chunks);
      req._rawBody = buf;
      resolve(buf);
    });
    req.on('error', (err) => reject(Object.assign(new Error('Could not read request body'), { status: 400, cause: err })));
  });
}

export function parseBody(req, limitBytes = 1_000_000) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limitBytes) {
        reject(Object.assign(new Error('Request body too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      const type = String(req.headers['content-type'] || '');
      // CSP reports are JSON under their own media types (the legacy
      // application/csp-report and the Reporting API's application/reports+json).
      if (type.includes('application/json') || type.includes('csp-report') || type.includes('reports+json')) {
        try {
          resolve(raw ? JSON.parse(raw) : {});
        } catch {
          reject(Object.assign(new Error('Invalid JSON body'), { status: 400 }));
        }
        return;
      }
      const params = new URLSearchParams(raw);
      const obj = Object.create(null);
      for (const [k, v] of params.entries()) {
        if (k.endsWith('[]')) {
          const key = k.slice(0, -2);
          // A body that carries both "q123" and "q123[]" must not be able to
          // crash the request: the array form wins, and the scalar is
          // replaced rather than pushed onto.
          if (!Array.isArray(obj[key])) obj[key] = [];
          obj[key].push(v);
        } else {
          obj[k] = v;
        }
      }
      resolve(obj);
    });
    req.on('error', reject);
  });
}

// ---- transport security -------------------------------------------------------

// Should cookies carry the Secure flag? Forced with LMS_SECURE_COOKIES=1/0, otherwise
// guessed from the request: behind a reverse proxy (LMS_TRUST_PROXY) an https
// X-Forwarded-Proto makes cookies Secure automatically.
export function cookieSecure(req) {
  const mode = String(process.env.LMS_SECURE_COOKIES || 'auto').toLowerCase();
  if (mode === '1' || mode === 'true' || mode === 'always') return true;
  if (mode === '0' || mode === 'false' || mode === 'never') return false;
  if (process.env.LMS_TRUST_PROXY) {
    const proto = String(req?.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
    if (proto === 'https') return true;
  }
  return Boolean(req?.socket?.encrypted);
}

function contentSecurityPolicy(nonce) {
  return [
    "default-src 'self'",
    "base-uri 'none'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "img-src 'self' data: https://*.googleusercontent.com https://i.ytimg.com https://www.paypalobjects.com https://upload.wikimedia.org https://thumb.wikimedia.org",
    "style-src 'self' 'unsafe-inline'",
    `script-src 'self' 'nonce-${nonce}' https://accounts.google.com https://www.paypal.com https://www.paypalobjects.com`,
    'frame-src https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com https://www.paypal.com https://www.sandbox.paypal.com',
    "connect-src 'self' https://accounts.google.com https://www.paypal.com https://www.sandbox.paypal.com https://www.cloudflare.com",
    "worker-src 'self'",
    "manifest-src 'self'",
    // A violation is otherwise invisible: a broken third-party embed just
    // looks like a blank box. The report is scrubbed of query strings before
    // it is stored (a document URL can carry a reset token).
    'report-uri /csp-report',
  ].join('; ');
}

// Add the CSRF hidden field to every POST form, and swap in the per-request CSP nonce.
function prepareHtml(html, token) {
  let out = String(html);
  if (token) {
    const hidden = `<input type="hidden" name="csrf_token" value="${escapeHtml(token)}">`;
    out = out.replace(/<form\b[^>]*\bmethod="post"[^>]*>/gi, (tag) => tag + hidden);
    out = out.replaceAll('{{csrf}}', escapeHtml(token));
  }
  return out;
}

export function sendHtml(res, html, status = 200) {
  const nonce = crypto.randomBytes(18).toString('base64');
  let body = prepareHtml(html, res._csrfToken).replaceAll('{{nonce}}', nonce);
  // HSTS is only meaningful once the site is served over HTTPS: sending it
  // on a plain-HTTP localhost dev run would pin the browser and break the
  // dev instance. res.req is the node http request.
  const secure = cookieSecure(res.req);
  const hsts = secure ? { 'strict-transport-security': 'max-age=31536000; includeSubDomains' } : {};
  body = Buffer.from(body, 'utf8');
  // Compress the page itself. The Insights page is 170KB of HTML; over a
  // phone's connection that is the difference between a page that appears
  // and a page that waits.
  const accepts = String(res.req?.headers?.['accept-encoding'] || '');
  const wantsGzip = /\bgzip\b/.test(accepts) && body.length > 2048;
  const payload = wantsGzip ? gzipSync(body) : body;
  res.writeHead(status, {
    'content-type': 'text/html; charset=utf-8',
    'content-length': payload.length,
    ...(wantsGzip ? { 'content-encoding': 'gzip' } : {}),
    ...hsts,
    vary: 'accept-encoding',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'x-frame-options': 'DENY',
    'referrer-policy': 'strict-origin-when-cross-origin',
    'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()',
    'cross-origin-opener-policy': 'same-origin-allow-popups',
    'content-security-policy': contentSecurityPolicy(nonce),
  });
  res.end(payload);
}

export function sendJson(res, data, status = 200) {
  const body = Buffer.from(JSON.stringify(data), 'utf8');
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': body.length,
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'x-frame-options': 'DENY',
  });
  res.end(body);
}

export function redirect(res, location, status = 303) {
  res.writeHead(status, { location });
  res.end();
}

const MIME = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

// Static-file cache: the repo is tiny (public/ is well under a megabyte), so
// read files once at first request and hold {body, etag, mtime, gz} in memory.
// Keyed on resolved path; validated against stat on every hit so a replaced
// file is picked up without a restart. A bounded map keeps it honest.
const assetCache = new Map();
const ASSET_CACHE_MAX = 256;

export function serveStatic(publicDir, urlPath) {
  // Resolve inside publicDir and refuse anything that escapes it.
  const rel = decodeURIComponent(urlPath).replace(/^\/+/, '');
  const full = path.resolve(publicDir, rel);
  const base = path.resolve(publicDir);
  if (full !== base && !full.startsWith(base + path.sep)) return null;
  let stat;
  try {
    stat = fs.statSync(full);
  } catch {
    return null;
  }
  if (!stat.isFile()) return null;
  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
  const hit = assetCache.get(full);
  if (hit && hit.size === stat.size && hit.mtimeMs === stat.mtimeMs) return hit;

  const body = fs.readFileSync(full);
  const ext = path.extname(full).toLowerCase();
  const type = MIME[ext] || 'application/octet-stream';
  const compressible = /^(text\/|application\/(javascript|json)|image\/svg)/.test(type);
  const entry = {
    body,
    type,
    mtime: stat.mtime,
    mtimeMs: stat.mtimeMs,
    size: stat.size,
    etag,
    gz: compressible && body.length > 1024 ? gzipSync(body) : null,
  };
  if (assetCache.size >= ASSET_CACHE_MAX) assetCache.delete(assetCache.keys().next().value);
  assetCache.set(full, entry);
  return entry;
}

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

// Parse a JSON array column without letting a malformed value throw: one bad
// row should degrade one item, not fail the whole page.
export function jsonArray(text) {
  try {
    const value = JSON.parse(text || '[]');
    return Array.isArray(value) ? value.map((v) => String(v)) : [];
  } catch {
    return [];
  }
}

export function relativeTime(iso) {
  if (!iso) return '';
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '';
  const secs = Math.round((Date.now() - then) / 1000);
  if (secs < 60) return 'just now';
  const mins = Math.round(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(iso);
}

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70) || 'item';
}

export function truncate(text, n = 160) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
}

// Only allow same-site relative redirect targets.
export function safeNext(next, fallback = '/') {
  if (typeof next !== 'string') return fallback;
  const trimmed = next.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\') || /[\r\n\0]/.test(trimmed)) {
    return fallback;
  }
  return trimmed;
}

// Turn a YouTube watch/embed/shorts URL into an embed URL, or null if not YouTube.
export function youtubeEmbed(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    let id = null;
    if (u.hostname === 'youtu.be') id = u.pathname.slice(1);
    else if (u.pathname.startsWith('/embed/')) id = u.pathname.split('/')[2];
    else if (u.pathname.startsWith('/shorts/')) id = u.pathname.split('/')[2];
    else id = u.searchParams.get('v');
    if (!id || !/^[A-Za-z0-9_-]{6,20}$/.test(id)) return null;
    return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;
  } catch {
    return null;
  }
}
