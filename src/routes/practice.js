// Practice: a difficulty-balanced draw from the whole exam pool, different for
// each learner because questions already seen are pushed to the back.
//
// This is deliberately not the lesson quiz (same questions every time) and not
// the timed case-study simulator (fixed authored scenarios). It is the "how ready
// am I across the whole exam" drill.

import { currentUser, requireUser } from '../auth.js';
import { logActivity } from '../db.js';
import {
  completePracticeSession, discardPracticeSession, drawPracticeQuestions, dueQuizQueueIds, dueQuizQueueCount, enqueueMissedQuizQuestions, examFreeIds,
  getPracticeAttempt, openPracticeSession, practiceOverview, practiceQuestionsByIds,
  practiceRecord, percentileForExam, questionTopics, recentPracticeAttempts, rescheduleDueQuestion, recordQuestionsSeen, savePracticeAttempt,
  savePracticeSessionState, startPracticeSession,
} from '../queries.js';
import { parseAnswersMap, parseFlaggedList, parseTimesMap } from '../sessionState.js';
import { escapeHtml, redirect, sendHtml } from '../util.js';
import { hasEntitlement, entitledForExam, formatPrice, bandForRequest } from '../pricing.js';
import { pageMeta } from './seo.js';
import { badge, emptyState, layout, pageHeader, progressBar, reviewOptions, assetVersion } from '../views.js';
import { singleQuizForm, quizStickyHeader, honestLine } from '../components.js';
import { chosenFor, correctOptions, isAnswerRight } from '../scoring.js';

const SIZES = [10, 20, 40];
const DEFAULT_SIZE = 20;

function sizeFrom(value) {
  const n = Number(value);
  return SIZES.includes(n) ? n : DEFAULT_SIZE;
}

function examFrom(list, raw) {
  const code = String(raw || '').toUpperCase();
  return list.find((e) => e.id.toUpperCase() === code) || null;
}

export function registerPracticeRoutes(router) {
  // ---- picker --------------------------------------------------------------
  router.get('/practice', (req, res) => {
    const user = currentUser(req);
    if (!user) {
      return sendHtml(res, layout({
        title: 'Practice',
        user: null,
        active: 'examsim',
        content: `<section class="hero">
          <h1>Practice by exam</h1>
          <p class="lead">Questions drawn from a whole exam, balanced across difficulty and never the same set twice. Sign in to start.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/login?next=%2Fpractice">Sign in</a>
            <a class="btn btn-ghost" href="/register">Create account</a>
          </div>
          ${honestLine()}
        </section>`,
      }));
    }

    const exams = practiceOverview(user.id);
    const withPool = exams.filter((e) => e.pool > 0);

    // The same long-list pattern as the catalogue: one screenful, the rest
    // behind a disclosure, and a search that reaches into the disclosure.
    // 116 "Start practice" buttons down one column is 24,000 pixels, and the
    // button a learner wants is the one for their exam.
    const CAP = 12;
    const card = (e) => {
      const ready = e.pool > 0;
      const seen = e.pool - e.unseen;
      const href = `/practice/${encodeURIComponent(e.id)}`;
      const key = `${e.short_code || ''} ${e.name || e.id}`.toLowerCase().replace(/[^a-z0-9]+/g, '');
      return `<div class="course-card${ready ? '' : ' is-muted'}" data-search="${key}">
        <div class="course-card-top">${badge(e.short_code || e.id, 'exam')}
          <span class="muted small">${ready ? `${e.pool} questions` : 'no questions yet'}</span></div>
        <h2>${escapeHtml(e.name || e.id)}</h2>
        ${ready
          ? `<p class="muted">${e.unseen} not seen yet${seen ? ` · ${seen} already seen` : ''}${
            e.bestPct == null ? '' : ` · best ${e.bestPct}%`}</p>
            <div class="card-actions">
              <a class="btn btn-primary btn-sm" href="${href}">${e.attempts ? 'Practise again' : 'Start practice'}</a>
            </div>`
          : '<p class="muted">No course has been imported for this exam yet.</p>'}
      </div>`;
    };
    const cards = withPool.slice(0, CAP).map(card).join('\n');
    const rest = withPool.slice(CAP).map(card).join('\n');

    const content = `
      ${pageHeader('Practice', 'A balanced draw from each exam\'s pool. The first 20% of every bank is free; the Sprint Pack draws from the whole bank.')}
      ${(() => { const due = dueQuizQueueCount(user.id); return due ? `<p style="margin:-.4rem 0 .8rem"><a class="chip is-active" href="/practice/due">⏰ ${due} question${due === 1 ? '' : 's'} due for review</a></p>` : ''; })()}
      ${withPool.length ? '' : `<div class="empty"><h3>Nothing to practise yet</h3>
        <p class="muted">Import a course for an exam and its questions become available here.</p></div>`}
      <div class="list-shell">
        <div class="list-sticky-header">
          <input type="search" id="practiceSearch" placeholder="Search exams…" aria-label="Search exams" autocomplete="off">
        </div>
        <div class="grid-cards list-cap" id="practiceGrid">${cards}</div>
        ${rest ? `<details class="list-more" id="practiceMore">
          <summary>Show all ${withPool.length} exams <span class="list-count">${withPool.length - CAP} more</span></summary>
          <div class="grid-cards list-remainder" id="practiceRemainder">${rest}</div>
        </details>` : ''}
      </div>
      ${honestLine()}
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>
      ${exams.length > withPool.length ? `<p class="muted small">${exams.length - withPool.length} exam${exams.length - withPool.length === 1 ? '' : 's'} in the library ${exams.length - withPool.length === 1 ? 'has' : 'have'} no bank yet.</p>` : ''}`;

    sendHtml(res, layout({
      title: 'Practice', user, active: 'examsim', content,
      meta: pageMeta(req, {
        path: '/practice',
        robots: 'noindex,follow',
        description: "Practice questions drawn from a whole exam, balanced across difficulty and weighted to the exam's own domains.",
      }),
    }));
  });

  // NOTE: /practice/due is registered BEFORE the /practice/:exam pattern on
  // purpose — a parameter route registered first would swallow it as
  // exam='DUE' and 404 (it does exactly that in Express-style matchers).
  // ---- missed-question review (cross-exam) ------------------------------
  // Every quiz or practice miss lands in sr_quiz_queue; due questions are
  // drawn here, graded here, and rescheduled by result. The session
  // machinery is reused with the sentinel exam_id 'DUE', so a reload pins the
  // set and the review screen can show per-option reasoning like any other
  // practice run.
  router.get('/practice/due', (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    const url = new URL(req.url, 'http://localhost');
    const dueIds = dueQuizQueueIds(user.id, 20);

    if (!dueIds.length) {
      return sendHtml(res, layout({
        title: 'Review due', user, active: 'examsim',
        content: `${pageHeader('Review due', 'Missed questions resurface here on their own schedule.')}
        <div class="panel"><h2>Nothing due</h2><p class="muted">Miss a question in any quiz or practice run and it lands here ten minutes later.</p>
          <p><a class="btn btn-primary" href="/practice">Back to practice</a></p></div>
        <script src="/assets/app.js?v=${assetVersion()}" defer></script>`,
      }));
    }

    let session = openPracticeSession(user.id, 'DUE');
    if (session && url.searchParams.get('new') === '1') {
      discardPracticeSession(session.id);
      session = null;
    }
    // A pinned set whose members slid off their due date is stale: drop it
    // and redraw rather than serving questions that are not due yet.
    if (session) {
      const pinned = JSON.parse(session.question_ids || '[]');
      if (pinned.some((id) => !dueIds.includes(id))) { discardPracticeSession(session.id); session = null; }
    }
    if (!session) {
      const id = startPracticeSession(user.id, 'DUE', dueIds);
      session = openPracticeSession(user.id, 'DUE');
      if (!session) session = { id, exam_id: 'DUE', question_ids: JSON.stringify(dueIds) };
    }

    const ids = JSON.parse(session.question_ids || '[]');
    const questions = practiceQuestionsByIds(ids);
    const content = `
      <div class="breadcrumb"><a href="/practice">← Practice</a></div>
      ${pageHeader('Review due', `${questions.length} question${questions.length === 1 ? '' : 's'} you missed, resurfacing on their own schedule. Answer them honestly — the schedule depends on it.`)}
      ${singleQuizForm({
        action: '/practice/due',
        questions,
        hidden: `<input type="hidden" name="session" value="${session.id}">`,
        submitLabel: 'Submit answers',
      })}
      <p style="margin-top:1rem"><a class="btn btn-ghost" href="/practice">Leave</a></p>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

    sendHtml(res, layout({ title: 'Review due', user, active: 'examsim', content }));
  });

  // ---- grade the due set ------------------------------------------------
  router.post('/practice/due', (req, res, { body }) => {
    const user = requireUser(req, res);
    if (!user) return;

    const sessionId = Number(body.session);
    const session = openPracticeSession(user.id, 'DUE');
    if (!session || session.id !== sessionId) return redirect(res, '/practice/due');

    const ids = JSON.parse(session.question_ids || '[]');
    const questions = practiceQuestionsByIds(ids);
    if (!questions.length) { completePracticeSession(session.id); return redirect(res, '/practice/due'); }

    const answers = questions.map((q) => {
      const chosen = chosenFor(body, q.id);
      return {
        questionId: q.id,
        prompt: q.prompt,
        options: q.options,
        optionReasons: q.optionReasons || [],
        chosen: chosen.length ? chosen : -1,
        correct: q.correct_index,
        correctIndices: correctOptions(q),
        explanation: q.explanation,
      };
    });

    const score = answers.filter((a) => isAnswerRight(a, a.chosen)).length;
    recordQuestionsSeen(user.id, answers.map((a) => ({ questionId: a.questionId, correct: isAnswerRight(a, a.chosen) })));
    for (const a of answers) {
      rescheduleDueQuestion(user.id, a.questionId, isAnswerRight(a, a.chosen));
    }
    const attemptId = savePracticeAttempt(user.id, 'DUE', session.id, score, questions.length, answers, 'due');
    completePracticeSession(session.id);
    logActivity(user.id, Math.max(2, Math.round(questions.length * 0.5)));

    redirect(res, `/practice/review/${attemptId}`);
  });

  // ---- one practice run ----------------------------------------------------
  router.get('/practice/:exam', (req, res, { params }) => {
    const user = requireUser(req, res);
    if (!user) return;

    const list = practiceOverview(user.id);
    const exam = examFrom(list, params.exam);
    if (!exam) {
      return sendHtml(res, layout({ title: 'Not found', user, active: 'examsim', content: emptyState('Unknown exam', 'That exam code is not in the catalogue.') }), 404);
    }
    if (!exam.pool) {
      return sendHtml(res, layout({ title: exam.id, user, active: 'examsim', content: emptyState('No questions yet', 'No course has been imported for this exam.') }), 404);
    }

    const url = new URL(req.url, 'http://localhost');
    // A missed-question retry: "the N you got wrong, again". The draw engine
    // already scopes to an id list; this is the only entry point that passes
    // one. The questions were already shown to this learner, so no new quota
    // is consumed — a drill is not a mock.
    const retryId = Number(url.searchParams.get('retry'));
    let retryIds = null;
    if (Number.isInteger(retryId) && retryId > 0) {
      const prior = getPracticeAttempt(retryId, user.id);
      if (prior && prior.exam_id === exam.id) {
        const priorAnswers = JSON.parse(prior.answers || '[]');
        retryIds = priorAnswers.filter((a) => !isAnswerRight(a, a.chosen)).map((a) => a.questionId).filter((n) => Number.isInteger(n));
      }
    }
    // A mock exam is handled by the readiness engine (/mock/:exam), which enforces
    // blueprint weighting, pass marks, and readiness verdicts. Redirect there cleanly.
    if (url.searchParams.get('mock') === '1') {
      return redirect(res, `/mock/${encodeURIComponent(exam.id)}`);
    }

    const size = sizeFrom(url.searchParams.get('size'));
    const entitled = entitledForExam(user.id, exam.id);
    const freeIds = entitled ? null : new Set(examFreeIds(exam.id));

    let session = openPracticeSession(user.id, exam.id);

    // A page reload must not reshuffle the set, so the drawn ids live in the
    // session. `?new=1` is the deliberate "give me a different set" button.
    if (session && url.searchParams.get('new') === '1') {
      discardPracticeSession(session.id);
      session = null;
    }
    if (!session) {
      const draw = drawPracticeQuestions(user.id, exam.id, retryIds ? retryIds.length : size, retryIds ? new Set(retryIds) : freeIds);
      if (!draw.ids.length) {
        return sendHtml(res, layout({ title: exam.id, user, active: 'examsim', content: emptyState('Nothing to draw', 'This exam pool is empty.') }), 404);
      }
      const id = startPracticeSession(user.id, exam.id, draw.ids);
      session = openPracticeSession(user.id, exam.id);
      if (!session) session = { id, exam_id: exam.id, question_ids: JSON.stringify(draw.ids) };
    }

    const ids = JSON.parse(session.question_ids || '[]');
    const questions = practiceQuestionsByIds(ids);
    if (!questions.length) {
      completePracticeSession(session.id);
      return redirect(res, `/practice/${encodeURIComponent(exam.id)}`);
    }

    const record = practiceRecord(user.id, exam.id);
    const recent = recentPracticeAttempts(user.id, exam.id, 3);

    // A practice set is twenty questions of work, so it gets the same
    // in-progress durability the mock has: the answers and flags come back
    // after a refresh instead of dying with the tab.
    const allowedIds = new Set(questions.map((q) => q.id));
    const savedAnswers = parseAnswersMap(session.answers, allowedIds);
    const savedFlags = parseFlaggedList(session.flagged, allowedIds);

    // The size chips can only offer what the draw may reach: the free tier
    // tops out inside its own slice of the bank.
    const reachCap = entitled ? exam.pool : Math.max(1, freeIds.size);
    const sizeLinks = SIZES.filter((s) => s <= reachCap).map((s) => (
      s === questions.length
        ? `<span class="chip is-active">${s}</span>`
        : `<a class="chip" href="/practice/${encodeURIComponent(exam.id)}?size=${s}&new=1">${s}</a>`
    )).join(' ');

    const content = `
      <div class="breadcrumb"><a href="/practice">← Practice</a></div>
      ${pageHeader(
        `${escapeHtml(exam.short_code || exam.id)} practice`,
        entitled
          ? `${questions.length} questions drawn from ${exam.pool} · balanced easy / medium / hard and weighted to the exam's own domains · questions already seen are held back.`
          : `${questions.length} questions from the free ${escapeHtml(String(freeIds.size))} of this exam's ${exam.pool} · The Sprint Pack reaches the whole bank and unlimited timed mocks.`,
      )}
      <div class="panel-row" style="margin-bottom:1rem">
        <div class="chip-row">
          <span class="muted small">Questions:</span> ${sizeLinks}
          <a class="chip" href="/practice/${encodeURIComponent(exam.id)}?size=${questions.length}&new=1">Draw a different set</a>
          <span class="chip is-active">Untimed practice</span>
          <a class="chip" href="/mock/${encodeURIComponent(exam.id)}">Timed mock exam →</a>
        </div>
        <div class="muted small">
          ${record.attempts ? `${record.attempts} run${record.attempts === 1 ? '' : 's'}${record.bestPct == null ? '' : ` · best ${record.bestPct}%`}` : 'first run'}
          · ${exam.unseen} of ${exam.pool} not seen yet
        </div>
      </div>
      ${recent.length ? `<p class="muted small">Recent: ${recent.map((a) => `${a.score}/${a.total}`).join(' · ')}</p>` : ''}
      ${singleQuizForm({
        action: `/practice/${encodeURIComponent(exam.id)}`,
        questions,
        hidden: `<input type="hidden" name="session" value="${session.id}">`,
        submitLabel: 'Submit answers',
        saved: savedAnswers,
        flagged: savedFlags,
        autosave: true,
      })}
      ${honestLine()}
      <p style="margin-top:1rem"><a class="btn btn-ghost" href="/practice">Leave</a></p>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

    sendHtml(res, layout({ title: `Practice: ${exam.id}`, user, active: 'examsim', content }));
  });

  // ---- save, out-of-band ---------------------------------------------------
  //
  // The browser posts here quietly while the learner answers, exactly as the
  // mock does. A save is idempotent, keeps only ids from this session, and
  // never grades: submitting is the only thing that can close the set.
  router.post('/practice/:exam/save', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const json = (payload) => res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(payload));
    const exam = examFrom(practiceOverview(user.id), params.exam);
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
  router.post('/practice/:exam', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;

    const list = practiceOverview(user.id);
    const exam = examFrom(list, params.exam);
    if (!exam) return redirect(res, '/practice');

    const sessionId = Number(body.session);
    const session = openPracticeSession(user.id, exam.id);
    if (!session || session.id !== sessionId) return redirect(res, `/practice/${encodeURIComponent(exam.id)}`);

    const ids = JSON.parse(session.question_ids || '[]');
    const questions = practiceQuestionsByIds(ids);

    const answers = questions.map((q) => {
      const chosen = chosenFor(body, q.id);
      return {
        questionId: q.id,
        prompt: q.prompt,
        options: q.options,
        optionReasons: q.optionReasons || [],
        chosen: chosen.length ? chosen : -1,
        correct: q.correct_index,
        correctIndices: correctOptions(q),
        explanation: q.explanation,
      };
    });

    const score = answers.filter((a) => isAnswerRight(a, a.chosen)).length;

    // Mark them seen (this is what makes the next draw different), store the run,
    // and close the session so the next visit draws a fresh set.
    recordQuestionsSeen(user.id, answers.map((a) => ({ questionId: a.questionId, correct: isAnswerRight(a, a.chosen) })));
    // Misses feed the spaced-repetition queue (/practice/due).
    enqueueMissedQuizQuestions(user.id,
      answers.filter((a) => !isAnswerRight(a, a.chosen)).map((a) => a.questionId));
    const attemptId = savePracticeAttempt(user.id, exam.id, session.id, score, questions.length, answers);
    completePracticeSession(session.id);
    logActivity(user.id, Math.max(3, Math.round(questions.length * 0.6)));

    redirect(res, `/practice/review/${attemptId}`);
  });

  // ---- review --------------------------------------------------------------
  router.get('/practice/review/:id', (req, res, { params }) => {
    const user = requireUser(req, res);
    if (!user) return;

    const attempt = getPracticeAttempt(Number(params.id), user.id);
    if (!attempt) return redirect(res, '/practice');

    // A missed-question review set is its own thing: the 'DUE' sentinel is
    // not an exam in the catalogue, so it gets its own heading and no
    // per-exam percentile or retry link (a retry against 'DUE' is a 404).
    const dueRun = attempt.exam_id === 'DUE';

    const answers = JSON.parse(attempt.answers || '[]');
    const pct = attempt.total ? (attempt.score / attempt.total) * 100 : 0;
    const passed = pct >= 70;
    const exam = dueRun ? null : practiceOverview(user.id).find((e) => e.id === attempt.exam_id);
    const percentile = exam ? percentileForExam(attempt.exam_id, pct) : null;
    const percentileLine = percentile != null
      ? ` · you scored higher than ${percentile}% of all attempts on this exam`
      : '';
    // Where each question is taught, so a wrong answer points at the material.
    const topics = questionTopics(answers.map((a) => a.questionId));

    const missedTopics = [];
    const seenTopic = new Set();
    for (const a of answers) {
      if (isAnswerRight(a, a.chosen)) continue;
      const t = topics.get(a.questionId);
      if (!t) continue;
      const key = `${t.lessonId}|${t.topic}`;
      if (seenTopic.has(key)) continue;
      seenTopic.add(key);
      missedTopics.push(t);
    }
    const missedCount = answers.filter((a) => !isAnswerRight(a, a.chosen)).length;
    const reviewPanel = missedTopics.length ? `
      <section class="panel topic-review">
        <h2>Topics to review</h2>
        <p class="muted small">These are the parts of the course worth going back over before you try again.</p>
        <ul class="topic-review-list">
          ${missedTopics.map((t) => `<li>
            <a class="topic-review-link" href="${t.url}">${escapeHtml(t.topic)} <span aria-hidden="true">→</span></a>
            <span class="muted small">${escapeHtml(t.courseTitle)}</span>
          </li>`).join('')}
        </ul>
        ${missedCount && !dueRun ? `<div class="quiz-actions">
          <a class="btn btn-primary" href="/practice/${encodeURIComponent(attempt.exam_id)}?retry=${attempt.id}">🎯 Retry the ${missedCount} you missed</a>
          <a class="btn btn-ghost" href="/practice/${encodeURIComponent(attempt.exam_id)}">Another draw</a>
        </div>` : ''}
      </section>` : '';

    const content = `
      <div class="breadcrumb"><a href="/practice">← Practice</a></div>
      <div class="score-hero ${passed ? 'is-pass' : 'is-fail'}">
        <div class="score-value">${attempt.score}<span>/${attempt.total}</span></div>
        <div>
          <h1>${dueRun ? 'Review due' : escapeHtml(exam?.short_code || attempt.exam_id)} — practice</h1>
          <p class="muted">${Math.round(pct)}% correct${exam ? ` · ${exam.unseen} of ${exam.pool} questions still unseen` : ''}${percentileLine}</p>
          <p class="muted small">This was untimed practice, so it says what you got right, not whether you are
            ready. The readiness verdict comes from a timed mock in the shape of the real exam, and it is the
            timed mock that the Sprint Pack unlocks.</p>
          ${progressBar(pct)}
        </div>
      </div>
      <ol class="review-list">
        ${answers.map((a, i) => {
          const ok = isAnswerRight(a, a.chosen);
          const t = topics.get(a.questionId);
          return `<li class="review-item ${ok ? 'is-correct' : 'is-wrong'}">
            <div class="review-head">
              <span class="q-index">Q${i + 1}</span>
              ${badge(ok ? 'Correct' : 'Incorrect', ok ? 'ok' : 'bad')}
            </div>
            <p class="review-prompt">${escapeHtml(a.prompt)}</p>
            ${reviewOptions(a)}
            ${!ok && t ? `<div class="review-topic">
              <span class="review-topic-label">Review this topic</span>
              <a class="review-topic-link" href="${t.url}">${escapeHtml(t.topic)} <span aria-hidden="true">→</span></a>
              <span class="muted small">${escapeHtml(t.courseTitle)}</span>
            </div>` : ''}
          </li>`;
        }).join('\n')}
      </ol>
      ${honestLine()}
      <div class="quiz-actions">
        ${dueRun
          ? `<a class="btn btn-primary" href="/practice/due">Review what&rsquo;s still due</a>`
          : `<a class="btn btn-primary" href="/practice/${encodeURIComponent(attempt.exam_id)}">Practise again</a>`}
        <a class="btn btn-ghost" href="/practice">All exams</a>
      </div>`;

    sendHtml(res, layout({ title: 'Practice review', user, active: 'examsim', content }));
  });


}
