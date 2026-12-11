// CertForge LMS — HTTP entry point.
// Zero npm dependencies: node:http + node:sqlite + node:crypto.

if (typeof process.loadEnvFile === 'function') {
  try { process.loadEnvFile(); } catch { /* .env is optional */ }
}

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { closeDb, getDb, isSeeded, pruneExpired } from './src/db.js';
import { Router } from './src/router.js';
import { expirePendingOrders } from './src/pricing.js';
import { escapeHtml, parseBody, readRawBody, safeNext, sendHtml, serveStatic } from './src/util.js';
import { emptyState, layout } from './src/views.js';
import { bootstrapAdminFromEnv, currentUser } from './src/auth.js';
import { ensureCsrf, verifyCsrf } from './src/csrf.js';
import { record as recordMetric, snapshot as snapshotMetrics } from './src/metrics.js';
import { pruneCounters } from './src/ratelimit.js';
import { mailIsDevOutbox, mailTransport } from './src/mail.js';
import { seedDatabase } from './seed/build-seed.js';

import { registerAuthRoutes } from './src/routes/auth.js';
import { registerCatalogRoutes } from './src/routes/catalog.js';
import { registerDashboardRoutes } from './src/routes/dashboard.js';
import { registerMoreRoutes } from './src/routes/more.js';
import { registerLearnRoutes } from './src/routes/learn.js';
import { registerQuizRoutes } from './src/routes/quiz.js';
import { registerFlashcardRoutes } from './src/routes/flashcards.js';
import { registerExamRoutes } from './src/routes/exam.js';
import { registerPracticeRoutes } from './src/routes/practice.js';
import { registerAdminRoutes } from './src/routes/admin.js';
import { registerStudyRoutes } from './src/routes/study.js';
import { registerSeoRoutes } from './src/routes/seo.js';
import { registerExamPageRoutes } from './src/routes/examPages.js';
import { registerBookingRoutes } from './src/routes/links.js';
import { registerExploreRoutes } from './src/routes/explore.js';
import { registerReadinessRoutes } from './src/routes/readiness.js';
import { registerCertificateRoutes } from './src/routes/certificates.js';
import { registerDiagnosticRoutes } from './src/routes/diagnostics.js';
import { registerPricingRoutes } from './src/routes/pricing.js';
import { registerBookRoutes } from './src/routes/book.js';
import { registerFeedbackRoutes } from './src/routes/feedback.js';
import { registerPeopleRoutes } from './src/routes/people.js';
import { registerInterviewRoutes } from './src/routes/interview.js';
import { registerReferralRoutes } from './src/routes/referral.js';
import { registerWebhookRoutes } from './src/routes/webhooks.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
// Bumped once per process. Reported by /healthz so a restart can be *proved*:
// stopping the scheduled task can orphan node, which keeps answering health checks
// with stale code, so "the port replies" is not evidence that new code is running.
const STARTED_AT = new Date().toISOString();

// The only POST paths that are not browser requests, and therefore the only
// paths exempt from CSRF. A provider webhook carries an HMAC signature over
// its raw body instead of a session token; the signature is verified in the
// handler before anything else happens. Matched EXACTLY - a prefix, a query
// string or a trailing slash does not match, so no other route can reach the
// bypass by crafting a URL.
const WEBHOOK_PATHS = new Set(['/webhooks/stripe', '/webhooks/razorpay', '/webhooks/paypal']);

// POSTs that cannot carry a CSRF token but are safe to accept anyway: the
// webhooks above (signed instead) and the browser's CSP report, which carries
// no session action - the handler stores a scrubbed diagnostic line and
// nothing else. Exact paths only.
const CSRF_EXEMPT_PATHS = new Set([...WEBHOOK_PATHS, '/csp-report']);

const router = new Router();
registerSeoRoutes(router);
registerExamPageRoutes(router);
registerAuthRoutes(router);
registerDashboardRoutes(router);
registerMoreRoutes(router);
registerCatalogRoutes(router);
registerLearnRoutes(router);
registerQuizRoutes(router);
registerFlashcardRoutes(router);
registerExamRoutes(router);
registerPracticeRoutes(router);
registerAdminRoutes(router);
registerStudyRoutes(router);
registerBookingRoutes(router);
registerExploreRoutes(router);
registerReferralRoutes(router);
registerReadinessRoutes(router);
registerCertificateRoutes(router);
registerDiagnosticRoutes(router);
registerPricingRoutes(router);
registerBookRoutes(router);
registerFeedbackRoutes(router);
registerPeopleRoutes(router);
registerInterviewRoutes(router);
registerWebhookRoutes(router);

getDb();
if (!isSeeded()) {
  console.log('[seed] empty database detected — importing study content…');
  const stats = seedDatabase();
  console.log(`[seed] ${stats.courses} course(s), ${stats.lessons} lessons, ${stats.questions} questions, ${stats.flashcards} flashcards.`);
}
bootstrapAdminFromEnv();

const server = http.createServer(async (req, res) => {
  try {
    // A request path of "//" is a protocol-relative URL, and new URL() throws
    // on it - which turned a junk request into a 500. A request should never
    // be able to break the server that way.
    const requestPath = String(req.url || '/');
    const base = `http://${req.headers.host || 'localhost'}`;
    let url;
    try {
      url = new URL(requestPath, base);
    } catch {
      url = new URL('/', base);
    }

    // Every request is timed and counted by route for /metrics. The listener
    // runs on 'finish', so a response that throws still lands in the table with
    // its 500 - which is exactly the one worth seeing.
    const startedHr = process.hrtime.bigint();
    res.on('finish', () => {
      recordMetric(req.method, url.pathname, res.statusCode, Number(process.hrtime.bigint() - startedHr) / 1e6);
    });

    // Issue (or refresh) the CSRF token cookie for every request; handlers embed it.
    res._csrfToken = ensureCsrf(req, res);

    // Remember a referral code that arrived in the link.
    //
    // Somebody who clicks a friend's link, reads the landing page and only
    // then signs up has to arrive at the checkout with the code still
    // attached. Without this the code had to be typed in by hand, which is
    // why the referral scheme had never run: there was no way to use it.
    const ref = String(url.searchParams.get('ref') || '').trim().toUpperCase();
    if (/^[A-Z0-9]{4,16}$/.test(ref)) {
      const existing = String(req.headers.cookie || '').match(/(?:^|;\s*)lms_ref=([A-Za-z0-9]+)/);
      if (!existing || existing[1].toUpperCase() !== ref) {
        res.setHeader('Set-Cookie', `lms_ref=${ref}; Path=/; Max-Age=7776000; HttpOnly; SameSite=Lax`);
      }
    }

    // Static assets
    if (url.pathname.startsWith('/assets/')) {
      const file = serveStatic(PUBLIC_DIR, url.pathname.slice('/assets'.length));
      if (!file) return notFound(req, res);
      // The asset URLs already carry a version stamp (?v=...), so the file
      // behind a given URL never changes. That makes it safe to cache it for
      // a year - and worth compressing: the stylesheet and the script are
      // 128KB raw, which is 29KB over the wire with gzip.
      const etag = file.etag;
      const accepts = String(req.headers['accept-encoding'] || '');
      const wantsGzip = !!file.gz && /\bgzip\b/.test(accepts);
      const body = wantsGzip ? file.gz : file.body;
      if (req.headers['if-none-match'] === etag) {
        res.writeHead(304, { etag, 'cache-control': 'public, max-age=31536000, immutable' });
        return res.end();
      }
      res.writeHead(200, {
        'content-type': file.type,
        'content-length': body.length,
        ...(wantsGzip ? { 'content-encoding': 'gzip' } : {}),
        vary: 'accept-encoding',
        'cache-control': 'public, max-age=31536000, immutable',
        etag,
        'x-content-type-options': 'nosniff',
        'x-frame-options': 'DENY',
        'cross-origin-resource-policy': 'same-origin',
      });
      return res.end(body);
    }

    if (url.pathname === '/manifest.json') {
      res.writeHead(301, { location: '/assets/manifest.json' }).end();
      return;
    }

    if (url.pathname === '/favicon.ico') {
      res.writeHead(204).end();
      return;
    }

    // The service worker must live at the origin root to control the whole
    // app. It is served no-cache, because a worker that is cached for a year
    // can pin an old shell long after the code has moved on.
    if (url.pathname === '/sw.js') {
      const file = serveStatic(PUBLIC_DIR, '/sw.js');
      if (!file) return notFound(req, res);
      if (req.headers['if-none-match'] === file.etag) {
        res.writeHead(304, { etag: file.etag, 'cache-control': 'no-cache' });
        return res.end();
      }
      res.writeHead(200, {
        'content-type': 'text/javascript; charset=utf-8',
        'content-length': file.body.length,
        'cache-control': 'no-cache',
        'service-worker-allowed': '/',
        'x-content-type-options': 'nosniff',
        etag: file.etag,
      });
      return res.end(file.body);
    }

    if (url.pathname === '/healthz') {
      // `started` and `pid` are additive: the watchdog and the Docker HEALTHCHECK
      // only look at the status code, and restart-lms.ps1 compares `started` to
      // confirm the code that is serving is the code that was just written.
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({
        ok: true,
        started: STARTED_AT,
        pid: process.pid,
      }));
      return;
    }

    const matched = router.match(req.method, url.pathname);
    if (!matched) return notFound(req, res);
    if (matched.methodNotAllowed) {
      res.writeHead(405, { 'content-type': 'text/plain; charset=utf-8', 'x-content-type-options': 'nosniff', allow: 'GET, POST' }).end('Method not allowed');
      return;
    }

    let body = {};
    if (req.method === 'POST') {
      if (WEBHOOK_PATHS.has(url.pathname)) {
        // A payment provider's webhook cannot carry a CSRF token: it is not
        // a browser, it has never seen our session cookie, and it never
        // will. What it does carry is an HMAC signature over the raw bytes,
        // which the handler verifies before it touches an order - and the
        // signature has to be computed over exactly what the provider sent,
        // so the body is read raw rather than parsed and re-serialised.
        //
        // The bypass is by EXACT path match. No prefix, no query string, no
        // trailing slash: there is no way for another route to reach it by
        // crafting a URL, and a form POST to /pricing/order still has to
        // carry a token.
        try {
          req._rawBody = await readRawBody(req);
        } catch (err) {
          res.writeHead(err.status || 400, { 'content-type': 'text/plain; charset=utf-8' }).end(err.message);
          return;
        }
      } else {
        try {
          body = await parseBody(req);
        } catch (err) {
          res.writeHead(err.status || 400, { 'content-type': 'text/plain; charset=utf-8' }).end(err.message);
          return;
        }
        // Every state-changing request must carry a valid CSRF token, except
        // the browser-generated reports named above.
        if (!CSRF_EXEMPT_PATHS.has(url.pathname) && !verifyCsrf(req, body)) {
          res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' })
            .end('Invalid or missing CSRF token. Reload the page and try again.');
          return;
        }
      }
    }

    await matched.handler(req, res, { params: matched.params, body });
  } catch (err) {
    console.error('[error]', req.method, req.url, err);
    if (res.headersSent) return res.end();
    const user = currentUser(req);
    sendHtml(res, layout({
      title: 'Server error',
      user,
      content: `<div class="empty"><h3>Something went wrong</h3><p class="muted">${escapeHtml(err.message)}</p></div>`,
    }), 500);
  }
});

// Slowloris / runaway-body protection.
server.requestTimeout = 30_000;
server.headersTimeout = 20_000;
server.keepAliveTimeout = 5_000;

function notFound(req, res) {
  const user = currentUser(req);
  sendHtml(res, layout({
    title: 'Not found',
    user,
    content: emptyState('Page not found', `Nothing lives at ${req.url}.`, '<a class="btn btn-primary" href="/">Go home</a>'),
  }), 404);
}

server.listen(PORT, HOST, () => {
  console.log(`\n  CertForge LMS running at http://${HOST}:${PORT}\n`);
  if (HOST === '127.0.0.1' || HOST === 'localhost') {
    console.log('  Bound to localhost. Set HOST=0.0.0.0 to accept external connections.');
  } else if (!process.env.LMS_TRUST_PROXY && !process.env.LMS_SECURE_COOKIES) {
    console.log('  Exposed beyond localhost — set LMS_TRUST_PROXY=1 (behind HTTPS) so cookies are Secure.');
  }
  if (!process.env.GOOGLE_CLIENT_ID) {
    console.log('  Google Sign-In: disabled (set GOOGLE_CLIENT_ID to enable)');
  }
  if (!process.env.PAYPAL_CLIENT_ID) {
    console.log('  PayPal: disabled (set PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET to enable)');
  } else {
    console.log(`  PayPal: enabled (${process.env.PAYPAL_MODE === 'live' ? 'live' : 'sandbox'} mode)`);
  }
  if (mailTransport === 'file') {
    console.log(`  Email: no provider configured - password-reset / confirmation links go to data/outbox/`
      + `${mailIsDevOutbox ? ' and are shown on screen' : ''}. Set LMS_MAIL_API_URL or LMS_SMTP_HOST to send real email.`);
  } else {
    console.log(`  Email: ${mailTransport} transport active.`);
  }
  console.log('');
});

// Housekeeping: expire sessions, spent reset tokens, elapsed rate-limit
// windows, stale pending orders (7 days), and the retention on the
// append-only tables. Keeps a long-lived deployment from growing without
// bound. The same hourly tick appends the metrics snapshot, so /metrics has a
// history on disk and an incident can be read after the process is gone.
setInterval(() => {
  pruneExpired();
  pruneCounters();
  expirePendingOrders();
  try {
    const logDir = path.join(__dirname, 'logs');
    fs.mkdirSync(logDir, { recursive: true });
    const day = new Date().toISOString().slice(0, 10);
    fs.appendFileSync(path.join(logDir, `metrics-${day}.jsonl`), `${JSON.stringify(snapshotMetrics())}\n`);
  } catch { /* metrics are not the product */ }
}, 60 * 60 * 1000).unref();

// Graceful shutdown: stop accepting connections, flush the WAL, close SQLite.
let shuttingDown = false;
function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`\n[shutdown] ${signal} received — closing server…`);
  server.close(() => {
    closeDb();
    console.log('[shutdown] done.');
    process.exit(0);
  });
  // Don't hang forever on lingering keep-alive sockets.
  setTimeout(() => { closeDb(); process.exit(0); }, 5_000).unref();
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
