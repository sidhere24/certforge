// Browser diagnostics: the CSP violation report.
//
// The policy is strict on purpose, but a violation was invisible - a blocked
// script or embed just did not work. Browsers can report them, and this is the
// endpoint that receives the report. It is a POST the browser makes on its
// own, so it cannot carry a CSRF token; it is exempted by exact path in
// server.js, and all it does is write one scrubbed event.
//
// Query strings are stripped before anything is stored: a document URL can
// carry a password-reset token, and a diagnostic table is not a place for one.
import { logEvent } from '../db.js';

const clean = (value, max = 200) => String(value ?? '').replace(/\s+/g, ' ').slice(0, max);
const stripQuery = (value) => clean(String(value ?? '').split('?')[0], 200);

export function registerDiagnosticRoutes(router) {
  router.post('/csp-report', (req, res, { body }) => {
    // Two shapes arrive: the legacy { "csp-report": {...} } object and the
    // Reporting API's array of { type, body }. Read both defensively.
    const entry = Array.isArray(body) ? body[0] : body;
    const report = entry?.['csp-report'] || entry?.body || entry || {};
    logEvent(null, 'csp_violation', {
      directive: clean(report['violated-directive'] || report['effective-directive'] || report.effectiveDirective, 80),
      blocked: stripQuery(report['blocked-uri'] || report.blockedURL),
      document: stripQuery(report['document-uri'] || report.documentURL),
    });
    res.writeHead(204, { 'cache-control': 'no-store' }).end();
  });
}
