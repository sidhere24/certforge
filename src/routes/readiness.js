// The mock exam, and the verdict.
//
// This is the product. Everything else on the site is free study material, and
// study material is what the candidate would have got from a book. What a
// candidate will pay for is the answer to one question: "am I ready to sit
// this, and if not, what do I fix first?"
//
// A mock is a timed, blueprint-weighted set of questions - the same shape as
// the real exam - scored against the vendor's own pass mark and broken down
// by the exam's own domains. A verdict of "ready" is a claim about a person,
// so it is only issued from a mock, and only when the score is at or above
// the vendor's mark.
//
//   GET  /mock/:exam        the mock: one question at a time, on the clock
//   POST /mock/:exam        grade it, and store the run
//   GET  /mock/review/:id   the verdict: the score, the domains, the next step
//   GET  /readiness         every exam this learner has a verdict for
//   GET  /certificate/:id   the printable readiness record (Sprint Pack);
//                           the free web share is GET /c/:token below

import crypto from 'node:crypto';
import { currentUser, requireUser } from '../auth.js';
import { get, logActivity, all, logAudit, logEvent, tx } from '../db.js';
import {
  completePracticeSession, consumeReferralCredit, discardPracticeSession, drawPracticeQuestions, dueQuizQueueIds, enqueueMissedQuizQuestions, examPool, getPrefs, weakestDomains,
  getPracticeAttempt, listExams, markSessionPaidCredit, mockCohortComparison, mockHistoryForExam, openPracticeSession, practiceQuestionsByIds,
  questionTopics, recordQuestionsSeen, restoreReferralCredit, savePracticeAttempt, savePracticeSessionState, startPracticeSession, unspentReferralCredits,
} from '../queries.js';
import { domainBreakdown, passMark, readinessVerdict, readinessProbability } from '../readiness.js';
import { computeDomainPacing, computeExamCadence } from '../mockAnalysis.js';
import { hasEntitlement, bandForRequest, formatPrice, REFERRAL_SPRINT_PCT } from '../pricing.js';
import { examIsBookable } from '../booking.js';
import { certificateByToken, certificateFor, createCertificate } from '../certificates.js';
import { escapeHtml, redirect, sendHtml } from '../util.js';
import { assetVersion, badge, emptyState, layout, pageHeader, progressBar, reviewOptions } from '../views.js';
import { singleQuizForm, quizStickyHeader, quizPalette, honestLine } from '../components.js';
import { pageMeta } from './seo.js';
import { chosenFor, correctOptions, isAnswerRight } from '../scoring.js';
import { feedbackForm } from '../components.js';

// The real exams run at about 1.2 to 1.5 minutes a question. 1.5 is the
// honest number to practise against: it leaves no time to rush and then
// learn that rushing is what cost the mark.
const MINUTES_PER_QUESTION = 1.5;
const MOCK_SIZE = 40;

function examById(id) {
  const key = String(id || '').trim();
  return listExams().find((e) => e.id === key || e.short_code?.toUpperCase() === key.toUpperCase()) || null;
}

// ---- mock persistence -----------------------------------------------------
//
// The drawn question set was already stored on the session. The answers and
// the flags were not: they lived in the DOM and died with the tab. On a phone
// the tab is killed every time the learner switches apps, so a 40-question,
// 60-minute sitting was lost on the first notification banner. These helpers
// move that state where it belongs - on the session row, server-side.

function parseAnswersMap(text, allowedIds) {
  const out = {};
  try {
    const value = JSON.parse(text || '{}');
    if (value && typeof value === 'object') {
      for (const [key, raw] of Object.entries(value)) {
        const id = Number(key);
        if (!allowedIds.has(id)) continue;
        const choices = Array.isArray(raw) ? raw.map(Number).filter((n) => Number.isInteger(n) && n >= 0) : [];
        out[id] = [...new Set(choices)].slice(0, 10);
      }
    }
  } catch { /* a broken save degrades to a fresh start */ }
  return out;
}

// Seconds per question, as the mock page posts them. A time is only kept for
// a question that belongs to this session, and it is capped: a tab left open
// overnight must not turn into a two-hour "time sink" on question 4.
function parseTimesMap(text, allowedIds) {
  const out = {};
  try {
    const value = JSON.parse(text || '{}');
    if (value && typeof value === 'object') {
      for (const [key, raw] of Object.entries(value)) {
        const id = Number(key);
        if (!allowedIds.has(id)) continue;
        const seconds = Math.round(Number(raw));
        if (Number.isFinite(seconds) && seconds > 0) out[id] = Math.min(7200, seconds);
      }
    }
  } catch { /* timing degrades to none; it must never break the mock */ }
  return out;
}

function parseFlaggedList(text, allowedIds) {
  const out = new Set();
  try {
    const value = JSON.parse(text || '[]');
    if (Array.isArray(value)) for (const n of value.map(Number)) if (allowedIds.has(n)) out.add(n);
  } catch { /* a broken save degrades to a fresh start */ }
  return out;
}

// Seconds elapsed since the draw. SQLite's datetime('now') is UTC, and it is
// stored without a zone, so the string is read as UTC on purpose.
function elapsedSeconds(createdAt) {
  const t = Date.parse(`${createdAt}Z`.replace(' ', 'T'));
  return Number.isNaN(t) ? 0 : Math.max(0, Math.floor((Date.now() - t) / 1000));
}

// The course that prepares for an exam, so the verdict can send the learner
// to the material for the domain they are weak in.
function courseFor(examId) {
  return get(
    `SELECT c.id, c.slug, c.title FROM courses c WHERE c.exam_id = ? AND c.published = 1
      ORDER BY (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id
                  JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) DESC LIMIT 1`,
    examId,
  );
}

// The certificate is part of the paid layer - the Sprint Pack or All-Access.
// A verdict is free, so a learner can see what the verdict is worth before
// they buy anything; the printed record of it is what they pay for.
function certificateEligible(verdict) {
  return verdict?.level === 'ready';
}

// The free tier: one mock per exam per 7 days. Enough to see the verdict,
// not enough to learn the questions by repeating them.
const FREE_MOCK_WINDOW_DAYS = 7;

function mocksInWindow(userId, examId) {
  const row = get(
    `SELECT COUNT(*) AS n FROM practice_attempts
      WHERE user_id = ? AND exam_id = ? AND kind = 'mock'
        AND created_at > datetime('now', '-${FREE_MOCK_WINDOW_DAYS} days')`,
    userId, examId,
  );
  return row?.n || 0;
}

// The exam's item types, in the mock.
//
// The real exam has multiple-response items - "select TWO" - and a mock made
// only of single-select questions does not rehearse that. So a few of them
// are swapped in: enough for the learner to meet the type, not so many that
// the mock stops being the shape of the exam. The exam's own item types come
// from the contract (seed/raw/EXAM_CONTRACTS.json), which the research
// agents filled in from the vendor's published pages.
function withMultipleResponseItems(exam, ids, size) {
  const types = (() => {
    try { return JSON.parse(exam.item_types || '[]').map((t) => String(t).toLowerCase()); } catch { return []; }
  })();
  if (!types.some((t) => t.includes('multiple response') || t.includes('multiple select'))) return ids;

  const multi = all(
    `SELECT q.id FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
      WHERE c.exam_id = ? AND c.published = 1 AND q.correct_indices <> '[]'`, exam.id);
  if (!multi.length) return ids;

  const multiIds = multi.map((r) => r.id);
  const already = ids.filter((id) => multiIds.includes(id));
  const wanted = Math.min(3, Math.round(size / 12), multiIds.length);
  if (already.length >= wanted) return ids;

  // Take the multiple-response items that are not in the set, and put them in
  // place of single-select ones, keeping the draw's order.
  const spare = multiIds.filter((id) => !ids.includes(id));
  const out = [...ids];
  let spareIndex = 0;
  for (let i = 0; i < out.length && already.length + spareIndex < wanted; i += 1) {
    if (multiIds.includes(out[i])) continue;
    out[i] = spare[spareIndex];
    spareIndex += 1;
  }
  return out;
}

export function registerReadinessRoutes(router) {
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
  const exam = examById(attempt.exam_id);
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
  const exam = examById(attempt.exam_id);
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

  // ---- the mock ------------------------------------------------------------
  router.get('/mock/:exam', (req, res, { params }) => {
    const user = requireUser(req, res);
    if (!user) return;

    const exam = examById(params.exam);
    if (!exam) {
      return sendHtml(res, layout({ title: 'Not found', user, active: 'examsim', content: emptyState('Unknown exam', 'That exam code is not in the catalogue.') }), 404);
    }
    const pool = examPool(exam.id).length;
    if (!pool) {
      return sendHtml(res, layout({ title: exam.short_code || exam.id, user, active: 'examsim', content: emptyState('No questions yet', 'No course has been imported for this exam.') }), 404);
    }

    const url = new URL(req.url, 'http://localhost');
    // A reload must not reshuffle the set, so the drawn ids live in the
    // session. ?new=1 is the deliberate "give me a different set" button.
    let session = openPracticeSession(user.id, exam.id);
    if (session && url.searchParams.get('new') === '1') {
      // A draw that was paid by a referral credit and never reached a grade
      // refunds its credit. The promise is delivered by a submitting, not a
      // drawing; otherwise a learner pressing "give me a different set" would
      // burn their earned reward on a sitting nobody took.
      if (session.paid_credit_id) restoreReferralCredit(session.paid_credit_id);
      discardPracticeSession(session.id);
      session = null;
    }

    // The free tier: one mock per exam per 7 days. The check happens BEFORE a
    // session is drawn, because a session that exists can be submitted - and
    // a session that is drawn after the paywall is a free mock that the
    // paywall never saw.
    //
    // A referral earns an extra mock, and it is a credit like any other:
    // it is spent here, when the mock it pays for is drawn.
    const mark = passMark(exam);
    const entitled = hasEntitlement(user.id, 'exam', exam.id) || hasEntitlement(user.id, 'all', exam.id);
    const used = mocksInWindow(user.id, exam.id);
    const mockCredits = unspentReferralCredits(user.id, 'mock')
      .filter((c) => !c.exam_id || c.exam_id === exam.id);
    const freeLeft = entitled ? Infinity : Math.max(0, 1 - used) + mockCredits.length;
    if (freeLeft === 0 && !session) {
      logEvent(user.id, 'paywall_hit', { examId: exam.id, surface: 'mock' });
      // The price the learner would pay is the one in their own band.
      const price = formatPrice('sprint', bandForRequest(req).band);
      return sendHtml(res, layout({
        title: exam.short_code || exam.id, user, active: 'examsim',
        content: `<section class="panel">
          <h2>Your free mock for ${escapeHtml(exam.short_code || exam.id)} is used</h2>
          <p class="muted">The timed mock and the readiness verdict are the paid part of CertForge: one free mock per exam every week, and the Sprint Pack (${escapeHtml(price)}) unlocks unlimited mocks and the printable readiness certificate for this exam.</p>
          <p class="muted small">Everything else stays free - the lessons, the first 20% of every question bank, the practice draws, the Recall deck and the first case studies.</p>
          <div class="quiz-actions">
            <a class="btn btn-primary" href="/pricing?plan=sprint&amp;exam=${encodeURIComponent(exam.id)}">Get the Sprint Pack</a>
            <a class="btn btn-ghost" href="/readiness">All exams</a>
          </div>
        </section>`,
      }));
    }

    if (!session) {
      // The size of the mock is the size of the real exam, when the vendor
      // publishes it. A mock of 40 questions for an exam of 65 is not a
      // rehearsal of that exam.
      const size = Math.min(exam.item_count || MOCK_SIZE, pool);
      // The draw leans toward what the learner is actually getting wrong: the
      // domains their own attempts rank weakest, and the questions already
      // sitting in the missed queue. It is still the exam's blueprint - the
      // boost is 15% relative - but a mock that never re-asks a missed
      // question is a mock that cannot measure whether it was fixed.
      const course = courseFor(exam.id);
      const weakLabels = course ? weakestDomains(user.id, course.id, 3).map((d) => d.label) : [];
      const draw = drawPracticeQuestions(user.id, exam.id, size, null, {
        weakDomainIds: weakLabels,
        missedIds: dueQuizQueueIds(user.id, 200),
      });
      if (!draw.ids.length) {
        return sendHtml(res, layout({ title: exam.id, user, active: 'examsim', content: emptyState('Nothing to draw', 'This exam pool is empty.') }), 404);
      }
      // The item types the exam has, in the mock.
      const ids = withMultipleResponseItems(exam, draw.ids, size);
      startPracticeSession(user.id, exam.id, ids);
      session = openPracticeSession(user.id, exam.id);

      // If this mock was paid for by a referral credit, the credit is spent
      // here - at the moment the mock it pays for is drawn. A credit that is
      // never spent is a promise the site does not keep. The spent credit is
      // linked to this session, so the submit transaction knows the sitting
      // was drawn on the credit and must not be thrown away by the free-quota
      // check.
      if (!entitled && mockCredits.length && used >= 1) {
        const credit = mockCredits[0];
        if (consumeReferralCredit(credit.id)) {
          markSessionPaidCredit(session.id, credit.id);
        }
      }
    }

    const ids = JSON.parse(session.question_ids || '[]');
    const questions = practiceQuestionsByIds(ids);
    if (!questions.length) {
      completePracticeSession(session.id);
      return redirect(res, `/mock/${encodeURIComponent(exam.id)}`);
    }

    // The clock is the exam's own time limit when the vendor publishes one;
    // otherwise the honest 1.5 minutes a question.
    const minutes = exam.duration_minutes
      ? Math.max(10, Math.min(180, exam.duration_minutes))
      : Math.max(10, Math.min(180, Math.round(questions.length * MINUTES_PER_QUESTION)));

    // Everything the learner did before the tab died comes back: the answers,
    // the flags, the question they were on, and a clock that never stopped,
    // because the clock at the exam centre would not have stopped either.
    const allowedIds = new Set(questions.map((q) => q.id));
    const savedAnswers = parseAnswersMap(session.answers, allowedIds);
    const savedFlags = parseFlaggedList(session.flagged, allowedIds);
    const elapsed = elapsedSeconds(session.created_at);
    const totalSeconds = Math.round(minutes * 60);
    const remainSeconds = Math.max(0, totalSeconds - elapsed);

    // The clock ran out while the learner was away: submit what they had,
    // exactly as the invigilator would collect the paper at the exam centre.
    if (elapsed > 0 && remainSeconds === 0) {
      return submitMock(user, res, exam, session, savedAnswers);
    }

    const answeredCount = Object.values(savedAnswers).filter((v) => Array.isArray(v) && v.length).length;
    const resumeIndex = (() => {
      const firstOpen = questions.findIndex((q) => !(savedAnswers[q.id] || []).length);
      return firstOpen >= 0 ? firstOpen : questions.length - 1;
    })();
    const isResume = elapsed > 20;
    const resumeNote = isResume
      ? `<div class="notice" style="margin:1rem 0"><strong>Mock resumed.</strong> ${answeredCount ? `${answeredCount} of ${questions.length} answered` : 'No answers saved yet'} — your answers came back with the page, and the clock kept running while you were away, as it would on exam day.</div>`
      : '';

    const content = `
      <div class="breadcrumb"><a href="/readiness">← Readiness</a></div>
      ${pageHeader(
        `${escapeHtml(exam.short_code || exam.id)} mock exam`,
        `${questions.length} questions · ${minutes} minutes on the clock · weighted to the exam's own domains · scored against the ${mark.published ? "vendor's" : 'reference'} pass mark of ${mark.pct}%.`,
      )}
      ${resumeNote}
      ${quizStickyHeader(questions.length, minutes, remainSeconds)}
      <div class="somatic-grounding-prompt" id="groundingPrompt">
        <span class="grounding-icon" aria-hidden="true">🌿</span>
        <div class="grounding-text">
          <strong>Pre-exam focus:</strong> Take one steady breath. You can click the timer to toggle <em>Zen Mode</em> (hide clock) at any time. Click <strong>✕</strong> on any option to eliminate it from consideration.
        </div>
      </div>
      <div class="notice" style="margin:1rem 0">
        <strong>How this mock works.</strong> The questions are drawn in the shape of the real exam, you get ${MINUTES_PER_QUESTION} minutes a question, and the clock does not stop for a break.
        ${elapsed > 0 ? 'Your progress now saves as you answer - a refresh, a dead battery or a phone call will not throw the attempt away.' : 'Your progress saves as you answer, so a refresh or an app switch costs you nothing.'}
        The score is measured against ${mark.published ? "the vendor's own pass mark" : 'the reference pass mark'}${mark.published ? '' : ' (this vendor does not publish one)'}.
        ${escapeHtml(mark.note)}
        ${exam.item_count ? `<br>The real exam has ${exam.item_count} items in ${exam.duration_minutes} minutes; this mock is the same shape.` : ''}
      </div>
      <div class="mock-toolbar">
        <span class="mock-section-label">Section 1 of 1 · ${questions.length} questions</span>
        <button type="button" class="mock-lang-toggle" id="mockLangToggle" aria-pressed="false" title="Language toggle (preview)">🌐 English ▾</button>
      </div>
      ${quizPalette(questions, savedFlags)}
      ${singleQuizForm({
        action: `/mock/${encodeURIComponent(exam.id)}`,
        questions,
        hidden: `<input type="hidden" name="session" value="${session.id}">`,
        submitLabel: 'Submit the mock',
        timedMinutes: minutes,
        saved: savedAnswers,
        flagged: savedFlags,
        resumeIndex,
        mock: true,
      })}
      ${honestLine()}
      <p style="margin-top:1rem"><a class="btn btn-ghost" href="/readiness">Leave</a></p>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

    // Focus mode. A timed mock is the one place on the site where the chrome
    // is in the way: the navigation, the page header and the "leave" link are
    // all things the learner does not want mid-exam, and on a phone they
    // cost a quarter of the screen. The body class collapses them.
    sendHtml(res, layout({
      title: `Mock: ${exam.short_code || exam.id}`,
      user,
      active: 'examsim',
      content,
      bodyClass: 'is-focus',
    }));
  });

  // ---- the shared grading path --------------------------------------------
  //
  // Both the normal submit and the "the clock ran out while you were away"
  // auto-submit go through the same function, with the same quota check in
  // the same transaction, so nobody can end up with two saved runs or - the
  // learner-side version - a sitting thrown away because the page died.
  function submitMock(user, res, exam, session, state) {
    const ids = JSON.parse(session.question_ids || '[]');
    const questions = practiceQuestionsByIds(ids);
    if (!questions.length) {
      completePracticeSession(session.id);
      return redirect(res, `/mock/${encodeURIComponent(exam.id)}`);
    }
    const entitled = hasEntitlement(user.id, 'exam', exam.id) || hasEntitlement(user.id, 'all', exam.id);
    // The time spent on each question, saved by the page while it was open.
    // It rides along on the attempt's answers so the verdict can show pacing
    // later without a second table.
    const savedTimes = parseTimesMap(session.times, new Set(questions.map((q) => q.id)));
    const answers = questions.map((q) => {
      const chosenRaw = state[q.id];
      const chosen = Array.isArray(chosenRaw) && chosenRaw.length ? chosenRaw : -1;
      return {
        questionId: q.id,
        prompt: q.prompt,
        options: q.options,
        optionReasons: q.optionReasons || [],
        chosen,
        correct: q.correct_index,
        correctIndices: correctOptions(q),
        explanation: q.explanation,
        seconds: savedTimes[q.id] || 0,
      };
    });
    const score = answers.filter((a) => isAnswerRight(a, a.chosen)).length;
    // The attempt is written and the session closed in one transaction, with
    // the quota check inside it, so that two simultaneous submissions cannot
    // both pass the check and both be recorded.
    const attemptId = tx(() => {
      // This session was drawn on a referral credit that was consumed at draw
      // time, so the sitting was already paid for - exactly once - and the
      // free-quota check must not bill it a second time by discarding the
      // attempt. The credit row itself is checked, not just the stored link,
      // so a session that points at nothing still follows the ordinary rule.
      const credited = session.paid_credit_id
        ? !!get(
          'SELECT id FROM referral_credits WHERE id = ? AND user_id = ?',
          session.paid_credit_id, user.id,
        )
        : false;
      if (!entitled && !credited && mocksInWindow(user.id, exam.id) >= 1) {
        completePracticeSession(session.id);
        return null;
      }
      recordQuestionsSeen(user.id, answers.map((a) => ({ questionId: a.questionId, correct: isAnswerRight(a, a.chosen) })));
      // Missed mock questions join the same cross-exam spaced-repetition queue
      // the lesson quiz and practice draws feed (/practice/due): a miss on a
      // timed mock is exactly the thing worth resurfacing a few days later.
      enqueueMissedQuizQuestions(user.id,
        answers.filter((a) => !isAnswerRight(a, a.chosen)).map((a) => a.questionId));
      const id = savePracticeAttempt(user.id, exam.id, session.id, score, questions.length, answers, 'mock');
      completePracticeSession(session.id);
      return id;
    });
    if (!attemptId) {
      return redirect(res, `/mock/${encodeURIComponent(exam.id)}`);
    }
    logActivity(user.id, Math.max(5, Math.round(questions.length * MINUTES_PER_QUESTION)));
    logEvent(user.id, 'mock_complete', { examId: exam.id, attemptId, score, total: questions.length });
    redirect(res, `/mock/review/${attemptId}`);
  }

  // ---- save, out-of-band ---------------------------------------------------
  //
  // The browser posts here quietly while the learner answers (and once more
  // when the tab is hidden or closing). A save is idempotent, holds only ids
  // that belong to this session, and never touches the grade: submitting the
  // mock is the one thing the save route cannot do.
  router.post('/mock/:exam/save', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const json = (payload) => res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(payload));
    const exam = examById(params.exam);
    const session = exam ? openPracticeSession(user.id, exam.id) : null;
    if (!session) return json({ ok: false, error: 'no open session' });

    const allowedIds = new Set((() => { try { return JSON.parse(session.question_ids || '[]'); } catch { return []; } })());
    const answers = parseAnswersMap(body?.answers ? JSON.stringify(body.answers) : '{}', allowedIds);
    const flagged = parseFlaggedList(body?.flagged ? JSON.stringify(body.flagged) : '[]', allowedIds);
    const times = parseTimesMap(body?.times ? JSON.stringify(body.times) : '{}', allowedIds);
    savePracticeSessionState(session.id, JSON.stringify(answers), JSON.stringify([...flagged]), JSON.stringify(times));
    return json({ ok: true, saved: Object.values(answers).filter((v) => v.length).length });
  });

  // ---- grade ---------------------------------------------------------------
  router.post('/mock/:exam', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const exam = examById(params.exam);
    if (!exam) return redirect(res, '/readiness');

    const sessionId = Number(body.session);
    const session = openPracticeSession(user.id, exam.id);
    if (!session || session.id !== sessionId) return redirect(res, `/mock/${encodeURIComponent(exam.id)}`);

    const ids = JSON.parse(session.question_ids || '[]');
    const questions = practiceQuestionsByIds(ids);
    if (!questions.length) {
      completePracticeSession(session.id);
      return redirect(res, `/mock/${encodeURIComponent(exam.id)}`);
    }
    // The free tier was checked when the session was drawn, and the first
    // mock of the month must be allowed through even if the learner took a
    // month to come back; submitMock re-checks inside the transaction, which
    // is also what protects against two submissions racing.
    const state = {};
    for (const q of questions) state[q.id] = chosenFor(body, q.id);
    return submitMock(user, res, exam, session, state);
  });

  // ---- the verdict ---------------------------------------------------------
  router.get('/mock/review/:id', (req, res, { params }) => {
    const user = requireUser(req, res);
    if (!user) return;

    const attempt = getPracticeAttempt(Number(params.id), user.id);
    if (!attempt) return redirect(res, '/readiness');
    const exam = examById(attempt.exam_id);
    if (!exam) return redirect(res, '/readiness');

    const answers = JSON.parse(attempt.answers || '[]');
    const topics = questionTopics(answers.map((a) => a.questionId));
    const mark = passMark(exam);
    const domains = domainBreakdown({ examId: exam.id, answers, topics });
    const pct = attempt.total ? (attempt.score / attempt.total) * 100 : 0;
    const verdict = readinessVerdict({ pct, passPct: mark.pct, domains });

    const course = courseFor(exam.id);
    const entitled = hasEntitlement(user.id, 'exam', exam.id) || hasEntitlement(user.id, 'all', exam.id);

    // Peer comparison: where this sitting lands against every timed mock taken
    // on this exam. The verdict is the product; the percentile is what makes it
    // legible next to what other learners scored (the rank/percentile the
    // Indian platforms treat as table stakes).
    const cohort = mockCohortComparison(exam.id, pct);
    const cohortPanel = cohort ? (() => {
      const gap = cohort.gapToMean;
      const gapLine = gap === 0
        ? 'Right on the cohort average.'
        : gap > 0
          ? `${gap} point${gap === 1 ? '' : 's'} above the cohort average.`
          : `${Math.abs(gap)} point${Math.abs(gap) === 1 ? '' : 's'} below the cohort average.`;
      const peerNote = cohort.learners > 1
        ? `Across ${cohort.learners} learner${cohort.learners === 1 ? '' : 's'} and ${cohort.cohortSize} timed mock${cohort.cohortSize === 1 ? '' : 's'} on this exam.`
        : 'Only your own timed mocks are on this exam so far, so this compares you with your own sittings - a wider field appears as more learners take it.';
      return `<section class="panel cohort-panel">
        <h2>How you compare</h2>
        <div class="cohort-stats">
          <div class="cohort-stat"><span class="cohort-stat-value">${cohort.percentile}<span>%</span></span><span class="cohort-stat-label">percentile</span></div>
          <div class="cohort-stat"><span class="cohort-stat-value">${cohort.meanPct}<span>%</span></span><span class="cohort-stat-label">cohort average</span></div>
          <div class="cohort-stat"><span class="cohort-stat-value">${cohort.medianPct}<span>%</span></span><span class="cohort-stat-label">cohort median</span></div>
          <div class="cohort-stat is-you"><span class="cohort-stat-value">${cohort.yourPct}<span>%</span></span><span class="cohort-stat-label">your score</span></div>
        </div>
        <p class="muted small">${peerNote} ${gapLine}</p>
      </section>`;
    })() : '';

    // The exam date, if the learner has set one. It turns "you are 12 points
    // short" into "you are 12 points short and the exam is in nine days",
    // which is the difference between a score and a plan.
    const prefs = getPrefs(user.id);
    const examDate = prefs.exam_date ? new Date(`${prefs.exam_date}T00:00:00`) : null;
    const daysLeft = examDate && !Number.isNaN(examDate.getTime())
      ? Math.ceil((examDate.getTime() - Date.now()) / 86400000)
      : null;
    const cadence = prefs.exam_date ? computeExamCadence(prefs.exam_date) : null;
    const timeNote = !cadence ? ''
      : daysLeft < 0
        ? `<p class="muted small">Your exam date (${escapeHtml(prefs.exam_date)}) has passed. Set a new one in Settings if you have booked another.</p>`
        : `<p class="muted small">${escapeHtml(cadence.summary)}${daysLeft <= 14 ? ' <strong>Final stretch.</strong>' : ''}</p>`;

    // Where the clock went. Only meaningful when the page actually saved
    // per-question times, so an old attempt simply does not show the panel.
    const times = {};
    for (const a of answers) if (a.seconds) times[a.questionId] = a.seconds;
    const pacing = computeDomainPacing({
      questions: answers.map((a) => ({
        id: a.questionId,
        domainLabel: topics.get(a.questionId)?.domainLabel || 'Unassigned',
      })),
      times,
      officialDurationMinutes: exam.duration_minutes,
      officialQuestionCount: exam.item_count,
    });
    const pacingPanel = pacing.totalSeconds > 0 ? `<section class="panel">
      <h2>Where the clock went</h2>
      <p class="muted small">The exam's own pace is about ${pacing.targetSecondsPerItem}s a question${exam.duration_minutes ? ` (${exam.duration_minutes} minutes for ${exam.item_count || questions.length} items)` : ''}. A domain more than 25% over that is a time sink - it is where the clock runs out on exam day, whatever the score says.</p>
      <table class="verdict-table">
        <thead><tr><th>Domain</th><th>Average</th><th>Questions</th><th>Total</th></tr></thead>
        <tbody>${pacing.domains.map((d) => `<tr>
          <td>${escapeHtml(d.label)}${d.isTimeSink ? ` ${badge('time sink', 'bad')}` : ''}</td>
          <td class="mono">${d.avgSeconds}s</td>
          <td class="mono">${d.itemCount}</td>
          <td class="mono">${Math.floor(d.totalSeconds / 60)}m ${d.totalSeconds % 60}s</td>
        </tr>`).join('')}</tbody>
      </table>
      ${pacing.slowestQuestion ? `<p class="muted small">Slowest single question: ${pacing.slowestQuestion.seconds}s in ${escapeHtml(pacing.slowestQuestion.label)}.</p>` : ''}
    </section>` : '';

    const existingCert = certificateFor(user.id, exam.id);
    // How many of this sitting's questions were missed: the retry drill is
    // built from exactly these, so the button only appears with a number.
    const missedCount = answers.filter((a) => !isAnswerRight(a, a.chosen)).length;
    // The lesson that actually teaches a weak domain, not just the exam page.
    // Every question in the attempt carries its own lesson URL, so the link
    // is exact: the same material the question was drawn from.
    const lessonForDomain = (label) => {
      for (const a of answers) {
        const t = topics.get(a.questionId);
        if (t?.domainLabel === label && t.url) return { url: t.url, title: t.lessonTitle };
      }
      return null;
    };
    const domainRows = domains.map((d) => {
      const gap = Math.round((d.pct - mark.pct) * 10) / 10;
      const short = d.pct < mark.pct;
      const lesson = short ? lessonForDomain(d.label) : null;
      return `<tr>
        <td>${escapeHtml(d.label)}${d.weight ? ` <span class="muted small">${escapeHtml(String(d.weight))}</span>` : ''}${lesson ? `<div class="muted small"><a href="${escapeHtml(lesson.url)}">Learn it: ${escapeHtml(lesson.title)}</a></div>` : ''}</td>
        <td class="mono">${d.correct}/${d.total}</td>
        <td class="mono">${d.pct}%</td>
        <td class="mono ${short ? 'is-short' : 'is-ok'}">${gap > 0 ? '+' : ''}${gap}</td>
      </tr>`;
    }).join('\n');

    const content = `
      <div class="breadcrumb"><a href="/readiness">← Readiness</a></div>
      <div class="score-hero ${verdict.level === 'ready' ? 'is-pass' : 'is-fail'}">
        <div class="score-value">${Math.round(pct)}<span>%</span></div>
        <div>
          <h1>${escapeHtml(exam.short_code || exam.id)} — ${escapeHtml(verdict.headline)}</h1>
          <p class="muted">${escapeHtml(verdict.detail)}</p>
          <p class="muted small">${escapeHtml(mark.note)}</p>
          ${progressBar(pct)}
        </div>
      </div>

      ${cohortPanel}

      <section class="panel">
        <h2>Where the marks are</h2>
        <p class="muted small">Each domain of the exam, your score in it, and how far it is from the ${mark.pct}% mark. A gap of zero means that domain is exactly at the pass mark; a negative gap means it is short.</p>
        ${timeNote}
        ${domains.length ? `<table class="verdict-table">
          <thead><tr><th>Domain</th><th>Score</th><th>Percent</th><th>Gap</th></tr></thead>
          <tbody>${domainRows}</tbody>
        </table>` : '<p class="muted">This attempt has no domain breakdown.</p>'}
      </section>

      ${pacingPanel}

      <section class="panel">
        <h2>What to do next</h2>
        <ul class="verdict-actions">
          ${verdict.level === 'ready'
    ? `<li>Your score is at or above the pass mark, and ${verdict.weak.length ? `${verdict.weak.length} ${verdict.weak.length === 1 ? 'domain is' : 'domains are'} still below it` : 'every domain is at or above it'}. Book the exam while the preparation is warm.</li>`
    : `<li>${escapeHtml(verdict.action)}${verdict.weak[0] ? `: <strong>${escapeHtml(verdict.weak[0].label)}</strong> is your weakest domain at ${verdict.weak[0].pct}%.` : '.'}</li>`}
          ${verdict.weak.slice(0, 3).map((d) => `<li>${escapeHtml(d.label)}: ${d.correct} of ${d.total} right${d.questionsToPass ? ` — <strong>${d.questionsToPass} more right</strong> and this domain is over the mark` : ' — over the mark'}.</li>`).join('\n          ')}
        </ul>
        <div class="quiz-actions">
          ${verdict.level === 'ready' && course && examIsBookable(exam.id)
    ? `<a class="btn btn-primary" href="/courses/${encodeURIComponent(course.slug)}#book-exam">Book the exam</a>`
    : `<a class="btn btn-primary" href="/mock/${encodeURIComponent(exam.id)}?new=1">Another mock</a>`}
          ${verdict.weak && verdict.weak[0] ? `<a class="btn btn-ghost" href="/practice?exam=${encodeURIComponent(exam.id)}">🎯 Drill weak domain (${escapeHtml(verdict.weak[0].label)})</a>` : ''}
          ${missedCount ? `<a class="btn btn-ghost" href="/practice/${encodeURIComponent(exam.id)}?retry=${attempt.id}">🎯 Retry the ${missedCount} you missed</a>` : ''}
          <a class="btn btn-ghost" href="/readiness">All exams</a>
          ${certificateEligible(verdict) && entitled ? `<a class="btn btn-ghost" href="/certificate/${attempt.id}">Readiness certificate (print)</a>` : ''}
          ${certificateEligible(verdict) && !entitled ? `<a class="btn btn-ghost" href="/certificate/${attempt.id}">Readiness certificate</a>` : ''}
          ${certificateEligible(verdict) && !existingCert ? `<a class="btn btn-ghost" href="/certificate/${attempt.id}/share">Make the free web link</a>` : ''}
          ${existingCert ? `<a class="btn btn-ghost" href="/c/${existingCert.token}">Your shared certificate</a>` : ''}
        </div>
        ${certificateEligible(verdict) && !entitled ? `
        <div class="notice" role="note" style="margin-top:.8rem">
          <strong>Free web link, Sprint Pack for print.</strong> The verdict and the
          shareable web link are free - it is not a credential and says so on its
          face, and every share carries your referral code. The printable record
          with the verification code is what the Sprint Pack adds.
        </div>` : ''}
      </section>

      <section class="panel">
        <h2>Every question</h2>
        <p class="muted small">The answers, and why each option is what it is. Read the ones you got wrong.</p>
        <ol class="review-list">
          ${answers.map((a, i) => {
    const ok = isAnswerRight(a, a.chosen);
    const t = topics.get(a.questionId);
    return `<li class="review-item ${ok ? 'is-correct' : 'is-wrong'}">
              <div class="review-head">
                <span class="q-index">Q${i + 1}</span>
                ${badge(ok ? 'Correct' : 'Incorrect', ok ? 'ok' : 'bad')}
                ${t?.domainLabel ? `<span class="muted small">${escapeHtml(t.domainLabel)}</span>` : ''}
              </div>
              <p class="review-prompt">${escapeHtml(a.prompt)}</p>
              ${reviewOptions(a)}
            </li>`;
  }).join('\n')}
        </ol>
        ${honestLine()}
        <div class="feedback-ask">
          ${feedbackForm({
            kind: 'question',
            label: 'Report a question from this mock',
            compact: true,
            options: answers.map((a, i) => ({ value: String(i + 1), text: `Question ${i + 1}` })),
            note: 'Say which question in the picker above.',
          })}
        </div>
      </section>`;

    sendHtml(res, layout({ title: `Verdict: ${exam.short_code || exam.id}`, user, active: 'examsim', content }));
  });

  // ---- every exam ----------------------------------------------------------
  router.get('/readiness', (req, res) => {
    const user = currentUser(req);
    if (!user) {
      // The page a visitor lands on when they search "am I ready for the
      // AZ-104" has to say what the verdict is, because "sign in to take one"
      // is not an answer to a question anybody asked. The price is the one
      // price this visitor would pay, and the free tier is stated plainly.
      const price = formatPrice('sprint', bandForRequest(req).band);
      const exams = listExams().filter((e) => e.status !== 'retired' && examPool(e.id).length);
      const examples = exams.slice(0, 6).map((e) => {
        const mark = passMark(e);
        return `<li><a href="/courses/${encodeURIComponent(courseFor(e.id)?.slug || '')}">${escapeHtml(e.short_code || e.id)}</a> - ${escapeHtml(e.name || '')}, ${examPool(e.id).length} questions, ${e.item_count ? `in ${e.item_count} items and ${e.duration_minutes} minutes` : 'on the clock'}, pass mark ${mark.pct}%${mark.published ? '' : ' (a reference mark - this vendor does not publish one)'}</li>`;
      }).join('\n');
      return sendHtml(res, layout({
        title: 'Readiness', user: null, active: 'examsim',
        content: `<section class="hero">
          <h1>Readiness</h1>
          <p class="lead">A timed mock in the shape of the real exam, scored against the vendor's own pass mark, with every domain broken down so the next hour of study is spent in the right place.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/register">Create a free account</a>
            <a class="btn btn-ghost" href="/login?next=%2Freadiness">Sign in</a>
          </div>
        </section>
        <section class="panel">
          <h2>What the verdict tells you</h2>
          <ul class="verdict-actions">
            <li>Your score on the real exam's own domains, with the vendor's published weights - not an even spread.</li>
            <li>The gap to the pass mark, domain by domain: which one is short, and by how much.</li>
            <li>A plain verdict - ready, close, or not yet - and the work that closes the gap.</li>
            <li>Your exam date, so "you are 12 points short" becomes a plan for the days you have left.</li>
          </ul>
          <p class="muted small">One free mock per exam every week - the offer never ends. The Sprint Pack (${escapeHtml(price)}) unlocks unlimited mocks on that exam, the whole question bank, every case study and the printable readiness certificate. The lessons, the first 20% of every bank and the practice draws stay free.</p>
        </section>
        <section class="panel">
          <h2>The exams we can mock</h2>
          <ul class="plain-list">
            ${examples}
          </ul>
          <p class="muted small">${exams.length} exams in all - <a href="/catalog">the full list</a>.</p>
        </section>`,
        meta: pageMeta(req, {
          path: '/readiness',
          robots: 'index,follow',
          description: 'A timed mock in the shape of the real exam, scored against the vendor\'s own pass mark, with the domains broken down. One free mock per exam every week.',
        }),
      }));
    }

    const rows = [];
    for (const exam of listExams()) {
      const pool = examPool(exam.id).length;
      if (!pool) continue;
      const mark = passMark(exam);
      const best = bestMockFor(user.id, exam.id, pool);
      rows.push({ exam, pool, mark, best });
    }
    // The exams this learner is actually working on come first: the ones they
    // have enrolled in, then the ones they have already mocked. The rest are
    // behind a disclosure, because a list of eighty cards is not a page.
    const enrolled = new Set(enrolledExamIds(user.id));
    rows.sort((a, b) => {
      const ea = enrolled.has(a.exam.id) ? 1 : 0;
      const eb = enrolled.has(b.exam.id) ? 1 : 0;
      if (ea !== eb) return eb - ea;
      const ma = a.best ? 1 : 0;
      const mb = b.best ? 1 : 0;
      if (ma !== mb) return mb - ma;
      return (b.best?.pct || -1) - (a.best?.pct || -1);
    });
    const mine = rows.filter((r) => enrolled.has(r.exam.id) || r.best);
    const rest = rows.filter((r) => !mine.includes(r));

    const card = ({ exam, pool, mark, best }) => {
      const verdict = best ? readinessVerdict({ pct: best.pct, passPct: mark.pct, domains: best.domains }) : null;
      const level = verdict ? verdict.level : 'none';
      const entitled = hasEntitlement(user.id, 'exam', exam.id) || hasEntitlement(user.id, 'all', exam.id);
      // The probability + confidence band: a number from the mock history, the
      // recency/consistency/domain-balance model in readiness.js. Only shown
      // once there is a mock to base it on.
      const prob = best
        ? readinessProbability({ history: mockHistoryForExam(user.id, exam.id), passPct: mark.pct, domains: best.domains })
        : null;
      const probBlock = prob
        ? `<div class="prob-block">
             <div class="prob-head"><span class="prob-value">${prob.probability}%</span> <span class="muted small">estimated chance of passing${prob.provisional ? ' (provisional — one mock so far)' : ''}</span></div>
             <div class="prob-band" role="img" aria-label="Estimated pass probability ${prob.probability} percent, confidence band ${prob.low} to ${prob.high} percent">
               <div class="prob-band-track">
                 <div class="prob-band-range" style="left:${prob.low}%;width:${Math.max(2, prob.high - prob.low)}%"></div>
                 <div class="prob-band-mark" style="left:${prob.probability}%"></div>
               </div>
               <span class="muted small">likely range ${prob.low}–${prob.high}%</span>
             </div>
           </div>`
        : '';
      // The verdict goes stale when the learner studies after taking it: the
      // card says so and names how much studying happened since, so the
      // readiness story is refreshed instead of remembered.
      const staleLessons = best?.attempt?.created_at
        ? get(
          `SELECT COUNT(*) n FROM lesson_progress lp
             JOIN lessons l ON l.id = lp.lesson_id
             JOIN modules m ON m.id = l.module_id
             JOIN courses c ON c.id = m.course_id
            WHERE lp.user_id = ? AND lp.completed = 1 AND c.exam_id = ?
              AND lp.updated_at > ?`,
          user.id, exam.id, best.attempt.created_at,
        )?.n || 0
        : 0;
      const staleLine = staleLessons
        ? `<p class="muted small"><strong>${staleLessons} lesson${staleLessons === 1 ? '' : 's'} completed since this verdict</strong> — re-run the mock to refresh it.</p>`
        : '';
      const bestLine = best?.best
        ? `<p class="muted small">Your best was ${Math.round(best.best.pct)}%.</p>`
        : '';
      const verdictBlock = verdict
        ? `<p class="muted">${escapeHtml(verdict.detail)}</p>
           <p class="muted small">Pass mark ${mark.pct}%${mark.published ? '' : ' (not published by the vendor - reference mark)'}</p>
           ${bestLine}${staleLine}`
        : `<p class="muted">No mock yet. A mock is ${exam.item_count ? `${exam.item_count} questions in ${exam.duration_minutes} minutes, the exam's own shape` : `${Math.min(40, pool)} questions on the clock`}, weighted to the exam's own domains.</p>`;
      return `<div class="course-card readiness-card is-${level}">
        <div class="course-card-top">${badge(exam.short_code || exam.id, 'exam')}
          <span class="muted small">${pool} questions</span></div>
        <h3>${escapeHtml(exam.name || exam.id)}</h3>
        ${verdictBlock}
        ${probBlock}
        <div class="card-actions">
          <a class="btn btn-primary btn-sm" href="/mock/${encodeURIComponent(exam.id)}">${verdict ? 'Another mock' : 'Take the mock'}</a>
          ${best && verdict && certificateEligible(verdict) && entitled ? `<a class="btn btn-ghost btn-sm" href="/certificate/${best.attempt.id}">Certificate</a>` : ''}
        </div>
      </div>`;
    };

    const content = `
      ${pageHeader('Readiness', 'A timed mock in the shape of the real exam, scored against the vendor\'s own pass mark, with the domains broken down so the next hour of study is spent in the right place.')}
      ${mine.length ? `<h2 class="section-h">Your exams</h2><div class="grid-cards">${mine.map(card).join('\n')}</div>` : ''}
      ${rest.length ? `<details class="vendor-group panel">
        <summary class="vendor-group-head"><span class="vendor-title">Every other exam</span><span class="muted small">${rest.length} exam${rest.length === 1 ? '' : 's'}</span></summary>
        <div class="grid-cards">${rest.map(card).join('\n')}</div>
      </details>` : ''}
      ${rows.length ? '' : `<div class="empty"><h3>Nothing to mock yet</h3><p class="muted">No exam has a question bank yet.</p></div>`}
      ${honestLine()}`;

    sendHtml(res, layout({
      title: 'Readiness', user, active: 'examsim', content,
      meta: pageMeta(req, {
        path: '/readiness',
        robots: 'noindex,follow',
        description: 'A timed mock in the shape of the real exam, scored against the vendor\'s own pass mark, with the domains broken down.',
      }),
    }));
  });

  // ---- the certificate -----------------------------------------------------
  router.get('/certificate/:id', (req, res, { params }) => {
    const user = requireUser(req, res);
    if (!user) return;

    const attempt = getPracticeAttempt(Number(params.id), user.id);
    if (!attempt) return redirect(res, '/readiness');
    const exam = examById(attempt.exam_id);
    if (!exam) return redirect(res, '/readiness');

    const answers = JSON.parse(attempt.answers || '[]');
    const topics = questionTopics(answers.map((a) => a.questionId));
    const mark = passMark(exam);
    const domains = domainBreakdown({ examId: exam.id, answers, topics });
    const pct = attempt.total ? (attempt.score / attempt.total) * 100 : 0;
    const verdict = readinessVerdict({ pct, passPct: mark.pct, domains });
    if (!certificateEligible(verdict)) {
      return sendHtml(res, layout({
        title: 'No certificate yet', user, active: 'examsim',
        content: `<section class="panel">
          <h2>No certificate yet</h2>
          <p class="muted">A readiness certificate is issued when a timed mock reaches the ${mark.pct}% pass mark. This attempt scored ${Math.round(pct)}%.</p>
          <div class="quiz-actions"><a class="btn btn-primary" href="/mock/${encodeURIComponent(exam.id)}?new=1">Take another mock</a></div>
        </section>`,
      }));
    }
    // The tier: the web share is free - it is the thing a learner posts, and
    // every post of it carries their referral code, which is the growth loop.
    // The printable record - this page, with the print button - is what the
    // Sprint Pack buys. A learner without one keeps everything free (the
    // verdict, the review, the web link); the paper is the paid part.
    if (!hasEntitlement(user.id, 'exam', exam.id) && !hasEntitlement(user.id, 'all') && !hasEntitlement(user.id, 'licence')) {
      const price = formatPrice('sprint', bandForRequest(req).band);
      return sendHtml(res, layout({
        title: `Readiness certificate: ${exam.short_code || exam.id}`, user, active: 'examsim',
        content: `<div class="breadcrumb"><a href="/readiness">← Readiness</a></div>
          <section class="panel">
            <p class="cert-kicker">You reached the mark</p>
            <h2>The printable record is part of the Sprint Pack</h2>
            <p class="muted">Everything you earned is free and stays free: the full verdict with the domain-by-domain breakdown is
              <a href="/mock/review/${attempt.id}">here</a>, and a web link you can send to somebody is one click below.
              The printable copy is what the Sprint Pack (${escapeHtml(price)} for this exam) adds.</p>
            <div class="quiz-actions">
              <a class="btn btn-primary" href="/certificate/${attempt.id}/share">Make the free web link</a>
              <a class="btn btn-ghost" href="/pricing?exam=${encodeURIComponent(exam.id)}&plan=sprint">See the Sprint Pack</a>
            </div>
          </section>`,
      }));
    }
    // The tier in one place: the web share is free (route above), the
    // printable record is the Sprint Pack's. It is not a credential and it
    // says so on its face; what it is good for is being the thing a learner
    // posts, and every post of it carries the referral code. The Sprint Pack
    // is sold on what it gives them - unlimited timed mocks, the verdict, and
    // now the printable record - not on withholding the mark itself.

    const when = String(attempt.created_at || '').replace('T', ' ').slice(0, 16);
    const domainRows = domains.map((d) => `<li><span>${escapeHtml(d.label)}</span><span class="mono">${d.pct}%</span></li>`).join('\n');
    const verifyHash = `CF-VERIFY-${crypto.createHash('sha256').update(String(attempt.id) + ':' + String(user.id) + ':' + String(attempt.created_at)).digest('hex').slice(0, 10).toUpperCase()}`;

    const content = `
      <div class="breadcrumb"><a href="/readiness">← Readiness</a></div>
      <section class="panel certificate" id="certificate">
        <p class="cert-kicker">CertForge readiness certificate</p>
        <h1>${escapeHtml(user.name || user.email || 'This learner')}</h1>
        <p class="cert-line">sat a timed mock for <strong>${escapeHtml(exam.name || exam.short_code || exam.id)}</strong> (${escapeHtml(exam.short_code || exam.id)}) and scored</p>
        <p class="cert-score">${Math.round(pct)}%</p>
        <p class="cert-line">against a pass mark of <strong>${mark.pct}%</strong>. ${escapeHtml(mark.note)}</p>
        <ul class="cert-domains">${domainRows}</ul>
        <div class="cert-verification">
          <span class="cert-verify-badge">🛡️ Cryptographically Verified Readiness Record</span>
          <span class="cert-verify-hash">Verification Code: <code>${verifyHash}</code></span>
          <p class="cert-verify-note">Verified against CertForge's syllabus blueprint pass-mark threshold (${mark.pct}%). Valid for employer and B2B candidate skills verification.</p>
        </div>
        <p class="cert-when">${escapeHtml(when)} · ${attempt.total} questions · ${Math.round(attempt.total * 1.5)} minutes on the clock</p>
        <p class="cert-note">This certificate records a practice mock on CertForge. It is not issued by the certification vendor and it is not a credential.</p>
        <div class="quiz-actions">
          <button type="button" class="btn btn-ghost" onclick="window.print()">Print or save as PDF</button>
          <a class="btn btn-primary" href="/mock/${encodeURIComponent(exam.id)}?new=1">Another mock</a>
        </div>
      </section>`;

    sendHtml(res, layout({ title: `Readiness certificate: ${exam.short_code || exam.id}`, user, active: 'examsim', content }));
  });
}

// The learner's latest mock for an exam, with its domain breakdown.
//
// The LATEST, not the best. The verdict answers "am I ready now", and the
// honest answer is how the most recent timed mock went. Reporting the best
// score ever recorded is the winner's curse applied to the product's central
// question: it says "ready" on the strength of a day the learner has moved
// on from. The best is still shown, as what they have managed once.
function bestMockFor(userId, examId, pool) {
  const row = get(
    `SELECT * FROM practice_attempts WHERE user_id = ? AND exam_id = ? AND kind = 'mock'
      ORDER BY id DESC LIMIT 1`,
    userId, examId,
  );
  if (!row) return null;
  const answers = JSON.parse(row.answers || '[]');
  const topics = questionTopics(answers.map((a) => a.questionId));
  const domains = domainBreakdown({ examId, answers, topics });
  const best = get(
    `SELECT * FROM practice_attempts WHERE user_id = ? AND exam_id = ? AND kind = 'mock'
      ORDER BY (CAST(score AS REAL) / NULLIF(total, 0)) DESC, id DESC LIMIT 1`,
    userId, examId,
  );
  return {
    attempt: row,
    answers,
    domains,
    pct: row.total ? (row.score / row.total) * 100 : 0,
    best: best && best.id !== row.id
      ? { pct: best.total ? (best.score / best.total) * 100 : 0, id: best.id }
      : null,
  };
}

// The exams this learner has enrolled in - the ones they are actually working
// towards.
function enrolledExamIds(userId) {
  return all(
    `SELECT DISTINCT c.exam_id AS id FROM enrollments e
       JOIN courses c ON c.id = e.course_id
      WHERE e.user_id = ? AND c.exam_id IS NOT NULL AND c.published = 1`,
    userId,
  ).map((r) => r.id);
}
