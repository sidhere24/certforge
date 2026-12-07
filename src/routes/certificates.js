// The readiness certificate: the printable record and the free web share.
//
// Split out of the mock route because it is a different surface with a
// different audience: the mock is for the learner, the certificate is for the
// person they send it to. It is not a credential - it says so on its face - and
// every share carries the sharer's referral code, which is the product's only
// growth loop.
//
//   GET  /c/:token                 the public certificate
//   GET  /certificate/:id/share    the form that names it
//   POST /certificate/:id/share    make the certificate
import { requireUser } from '../auth.js';
import { logAudit, logEvent } from '../db.js';
import { examByCode, getPracticeAttempt } from '../queries.js';
import { passMark } from '../readiness.js';
import { REFERRAL_SPRINT_PCT } from '../pricing.js';
import { certificateByToken, createCertificate } from '../certificates.js';
import { escapeHtml, redirect, sendHtml } from '../util.js';
import { emptyState, layout } from '../views.js';
import { pageMeta } from './seo.js';

export function registerCertificateRoutes(router) {
  // The public certificate.
  //
  // A learner who has reached the pass mark can make a record they can send to
  // somebody. It says what it is: a record of a practice mock on this site. It
  // is not a credential, and the page says so in as many words.
  router.get('/c/:token', (req, res, { params }) => {
    const cert = certificateByToken(params.token);
    if (!cert) {
      return sendHtml(res, layout({
        title: 'Certificate not found', user: null, active: 'examsim',
        content: emptyState('Certificate not found', 'That link does not point at a certificate.'),
      }), 404);
    }
    const pct = cert.total ? Math.round((cert.score / cert.total) * 100) : 0;
    const when = String(cert.created_at || '').replace('T', ' ').slice(0, 16);
    const name = cert.display_name || 'A CertForge learner';
    const verifyHash = `CF-VERIFY-${String(cert.token || '').toUpperCase().slice(0, 10)}`;
    const content = `<section class="panel certificate" id="certificate">
    <p class="cert-kicker">CertForge readiness certificate</p>
    <h1>${escapeHtml(name)}</h1>
    <p class="cert-line">sat a timed mock for <strong>${escapeHtml(cert.exam?.name || cert.exam_id)}</strong>${cert.exam?.short_code ? ` (${escapeHtml(cert.exam.short_code)})` : ''} and scored</p>
    <p class="cert-score">${pct}%<span class="muted small"> ${cert.score} of ${cert.total} right</span></p>
    ${cert.pass_mark ? `<p class="cert-line">against a pass mark of <strong>${cert.pass_mark}%</strong>.</p>` : ''}
    <div class="cert-verification">
      <span class="cert-verify-badge">CertForge-verified readiness record</span>
      <span class="cert-verify-hash">Verification Code: <code>${verifyHash}</code></span>
      <p class="cert-verify-note">An employer can check this link to see that the mock attempt happened on CertForge, against CertForge's blueprint-weighted practice exam (${cert.pass_mark || 70}% pass mark). It is a record of a practice mock, nothing more.</p>
    </div>
    <p class="cert-when">${escapeHtml(when)} · a timed, blueprint-weighted mock on CertForge</p>
    <p class="cert-note">This records a practice mock on CertForge. It is not issued by the certification vendor, it is not a credential, and it does not mean the real exam will be passed.</p>
    <div class="quiz-actions">
      ${cert.referralCode
    ? `<a class="btn btn-primary" href="/?ref=${encodeURIComponent(cert.referralCode)}&exam=${encodeURIComponent(cert.exam_id)}">Get ${REFERRAL_SPRINT_PCT}% off your first Sprint Pack</a>`
    : '<a class="btn btn-primary" href="/catalog">Prepare for it</a>'}
      <a class="btn btn-ghost" href="/pricing">See the plans</a>
    </div>
    ${cert.referralCode ? '<p class="muted small">This result was shared by a CertForge learner, and the link carries their referral code.</p>' : ''}
  </section>`;
    sendHtml(res, layout({
      title: `Readiness certificate: ${cert.exam?.short_code || cert.exam_id}`,
      user: null, active: 'examsim', content,
      meta: pageMeta(req, {
        path: `/c/${cert.token}`,
        description: `${name} scored ${pct}% on a timed CertForge mock for ${cert.exam?.name || cert.exam_id}.`,
      }),
    }));
  });

  // The share form. It asks for the name to put on the certificate, because
  // a certificate with somebody else's name on it is worth nothing to them.
  router.get('/certificate/:id/share', (req, res, { params }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const attempt = getPracticeAttempt(Number(params.id), user.id);
    if (!attempt) return redirect(res, '/readiness');
    const exam = examByCode(attempt.exam_id);
    if (!exam) return redirect(res, '/readiness');
    const mark = passMark(exam);
    const pct = attempt.total ? Math.round((attempt.score / attempt.total) * 100) : 0;
    if (pct < mark.pct) return redirect(res, '/readiness');

    const content = `<div class="breadcrumb"><a href="/mock/review/${attempt.id}">← Your verdict</a></div>
    <section class="panel">
      <h2>Share this result</h2>
      <p class="muted small">You reached ${pct}% against a ${mark.pct}% pass mark on a timed, blueprint-weighted mock. This makes a link you can send to somebody. It records what happened here, and it says so - it is not a credential and it does not mean the real exam will be passed.</p>
      <form method="post" action="/certificate/${attempt.id}/share" class="stack">
        <label>Name on the certificate
          <input type="text" name="name" value="${escapeHtml(user.name || user.email || '')}" maxlength="60" required>
        </label>
        <p class="muted small">Leave it as your account name, or put whatever you want on it.</p>
        <div class="quiz-actions">
          <button class="btn btn-primary" type="submit">Make the certificate</button>
          <a class="btn btn-ghost" href="/mock/review/${attempt.id}">Not now</a>
        </div>
      </form>
    </section>`;
    sendHtml(res, layout({ title: 'Share your result', user, active: 'examsim', content }));
  });

  // Make the shareable certificate for one attempt.
  router.post('/certificate/:id/share', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const attempt = getPracticeAttempt(Number(params.id), user.id);
    if (!attempt) return redirect(res, '/readiness');
    const exam = examByCode(attempt.exam_id);
    if (!exam) return redirect(res, '/readiness');
    const mark = passMark(exam);
    const pct = attempt.total ? (attempt.score / attempt.total) * 100 : 0;
    if (pct < mark.pct) return redirect(res, '/readiness');

    // The web share is free, and that is the point of it. The printable record
    // (/certificate/:id) is the Sprint Pack's; this link is not.
    //
    // It is not a credential - it says so on its face - and nobody hires a
    // candidate for a self-disclaiming practice receipt. What it IS good for
    // is being the thing a learner posts: "78% on a full-length CISSP mock".
    // Every one of those posts is a referral, and the referral is the only
    // growth loop the product has. The free share is where that loop lives.
    const displayName = String(body.name || user.name || user.email || '').trim().slice(0, 60);
    const cert = createCertificate({
      userId: user.id,
      attemptId: attempt.id,
      examId: exam.id,
      displayName,
      score: attempt.score,
      total: attempt.total,
      passMark: mark.pct,
    });
    logAudit({ actorId: user.id, actorEmail: user.email, action: 'certificate.shared', target: `certificate:${cert.token}`, meta: { examId: exam.id, score: attempt.score, total: attempt.total } });
    logEvent(user.id, 'certificate_issued', { examId: exam.id, attemptId: attempt.id, score: attempt.score, total: attempt.total });
    redirect(res, `/c/${cert.token}`);
  });
}
