// Practice: a difficulty-balanced draw from the whole exam pool, different for
// each learner because questions already seen are pushed to the back.
//
// This is deliberately not the lesson quiz (same questions every time) and not
// the timed case-study simulator (fixed authored scenarios). It is the "how ready
// am I across the whole exam" drill.

import { currentUser, requireUser } from '../auth.js';
import { logActivity } from '../db.js';
import {
  completePracticeSession, discardPracticeSession, drawPracticeQuestions, examPool,
  getPracticeAttempt, openPracticeSession, practiceOverview, practiceQuestionsByIds,
  practiceRecord, questionTopics, recentPracticeAttempts, recordQuestionsSeen, savePracticeAttempt,
  startPracticeSession,
} from '../queries.js';
import { escapeHtml, redirect, sendHtml } from '../util.js';
import { badge, emptyState, layout, pageHeader, progressBar, reviewOptions } from '../views.js';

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
        </section>`,
      }));
    }

    const exams = practiceOverview(user.id);
    const withPool = exams.filter((e) => e.pool > 0);

    const cards = exams.map((e) => {
      const ready = e.pool > 0;
      const seen = e.pool - e.unseen;
      const href = `/practice/${encodeURIComponent(e.id)}`;
      return `<div class="course-card${ready ? '' : ' is-muted'}">
        <div class="course-card-top">${badge(e.short_code || e.id, 'exam')}
          <span class="muted small">${ready ? `${e.pool} questions` : 'no questions yet'}</span></div>
        <h3>${escapeHtml(e.name || e.id)}</h3>
        ${ready
          ? `<p class="muted">${e.unseen} not seen yet${seen ? ` · ${seen} already seen` : ''}${
            e.bestPct == null ? '' : ` · best ${e.bestPct}%`}</p>
            <div class="card-actions">
              <a class="btn btn-primary btn-sm" href="${href}">${e.attempts ? 'Practise again' : 'Start practice'}</a>
            </div>`
          : '<p class="muted">No course has been imported for this exam yet.</p>'}
      </div>`;
    }).join('\n');

    const content = `
      ${pageHeader('Practice', 'A balanced draw from the whole exam pool. No enrollment needed.')}
      ${withPool.length ? '' : `<div class="empty"><h3>Nothing to practise yet</h3>
        <p class="muted">Import a course for an exam and its questions become available here.</p></div>`}
      <div class="grid-cards">${cards}</div>`;

    sendHtml(res, layout({ title: 'Practice', user, active: 'examsim', content }));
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
    const size = sizeFrom(url.searchParams.get('size'));

    let session = openPracticeSession(user.id, exam.id);

    // A page reload must not reshuffle the set, so the drawn ids live in the
    // session. `?new=1` is the deliberate "give me a different set" button.
    if (session && url.searchParams.get('new') === '1') {
      discardPracticeSession(session.id);
      session = null;
    }
    if (!session) {
      const draw = drawPracticeQuestions(user.id, exam.id, size);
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

    const sizeLinks = SIZES.filter((s) => s <= exam.pool).map((s) => (
      s === questions.length
        ? `<span class="chip is-active">${s}</span>`
        : `<a class="chip" href="/practice/${encodeURIComponent(exam.id)}?size=${s}&new=1">${s}</a>`
    )).join(' ');

    const content = `
      <div class="breadcrumb"><a href="/practice">← Practice</a></div>
      ${pageHeader(`${escapeHtml(exam.short_code || exam.id)} practice`, `${questions.length} questions drawn from ${exam.pool} · balanced easy / medium / hard · questions already seen are held back.`)}
      <div class="panel-row" style="margin-bottom:1rem">
        <div class="chip-row">
          <span class="muted small">Questions:</span> ${sizeLinks}
          <a class="chip" href="/practice/${encodeURIComponent(exam.id)}?size=${questions.length}&new=1">Draw a different set</a>
        </div>
        <div class="muted small">
          ${record.attempts ? `${record.attempts} run${record.attempts === 1 ? '' : 's'}${record.bestPct == null ? '' : ` · best ${record.bestPct}%`}` : 'first run'}
          · ${exam.unseen} of ${exam.pool} not seen yet
        </div>
      </div>
      ${recent.length ? `<p class="muted small">Recent: ${recent.map((a) => `${a.score}/${a.total}`).join(' · ')}</p>` : ''}
      <form method="post" action="/practice/${encodeURIComponent(exam.id)}" class="quiz-form">
        <input type="hidden" name="session" value="${session.id}">
        ${questions.map((q, i) => `
          <fieldset class="question" data-question="${q.id}">
            <legend><span class="q-index">Q${i + 1}</span> ${escapeHtml(q.prompt)}</legend>
            <div class="options">
              ${q.options.map((opt, oi) => `
                <label class="option">
                  <input type="radio" name="q${q.id}" value="${oi}" required>
                  <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                  <span>${escapeHtml(opt)}</span>
                </label>`).join('\n')}
            </div>
          </fieldset>`).join('\n')}
        <div class="quiz-actions">
          <button class="btn btn-primary" type="submit">Submit answers</button>
          <a class="btn btn-ghost" href="/practice">Leave</a>
        </div>
      </form>`;

    sendHtml(res, layout({ title: `Practice: ${exam.id}`, user, active: 'examsim', content }));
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
      const chosen = Number(body[`q${q.id}`]);
      return {
        questionId: q.id,
        prompt: q.prompt,
        options: q.options,
        optionReasons: q.optionReasons || [],
        chosen: Number.isInteger(chosen) ? chosen : -1,
        correct: q.correct_index,
        explanation: q.explanation,
      };
    });

    const score = answers.filter((a) => a.chosen === a.correct).length;

    // Mark them seen (this is what makes the next draw different), store the run,
    // and close the session so the next visit draws a fresh set.
    recordQuestionsSeen(user.id, answers.map((a) => ({ questionId: a.questionId, correct: a.chosen === a.correct })));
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

    const answers = JSON.parse(attempt.answers || '[]');
    const pct = attempt.total ? (attempt.score / attempt.total) * 100 : 0;
    const passed = pct >= 70;
    const exam = practiceOverview(user.id).find((e) => e.id === attempt.exam_id);
    // Where each question is taught, so a wrong answer points at the material.
    const topics = questionTopics(answers.map((a) => a.questionId));

    const missedTopics = [];
    const seenTopic = new Set();
    for (const a of answers) {
      if (a.chosen === a.correct) continue;
      const t = topics.get(a.questionId);
      if (!t) continue;
      const key = `${t.lessonId}|${t.topic}`;
      if (seenTopic.has(key)) continue;
      seenTopic.add(key);
      missedTopics.push(t);
    }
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
      </section>` : '';

    const content = `
      <div class="breadcrumb"><a href="/practice">← Practice</a></div>
      <div class="score-hero ${passed ? 'is-pass' : 'is-fail'}">
        <div class="score-value">${attempt.score}<span>/${attempt.total}</span></div>
        <div>
          <h1>${escapeHtml(exam?.short_code || attempt.exam_id)} — ${passed ? 'Ready-ish' : 'Not yet'}</h1>
          <p class="muted">${Math.round(pct)}% correct${passed ? '' : ' · 70% is the practice pass mark'}${exam ? ` · ${exam.unseen} of ${exam.pool} questions still unseen` : ''}</p>
          ${progressBar(pct)}
        </div>
      </div>
      <ol class="review-list">
        ${answers.map((a, i) => {
          const ok = a.chosen === a.correct;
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
      <div class="quiz-actions">
        <a class="btn btn-primary" href="/practice/${encodeURIComponent(attempt.exam_id)}">Practise again</a>
        <a class="btn btn-ghost" href="/practice">All exams</a>
      </div>`;

    sendHtml(res, layout({ title: 'Practice review', user, active: 'examsim', content }));
  });
}
