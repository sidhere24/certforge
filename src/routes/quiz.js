// Quiz engine: take a lesson quiz, grade it server-side, review answers.

import { requireUser } from '../auth.js';
import { all, get, logActivity, run } from '../db.js';
import {
  attemptSummary, getFlaggedQuestions, getLesson, getPrefs, isEnrolled, lessonQuestions,
  lessonTasks, taskProgressMap, toggleQuestionFlag,
} from '../queries.js';
import { escapeHtml, redirect, sendHtml } from '../util.js';
import { badge, emptyState, layout, progressBar, reviewOptions } from '../views.js';
import { flagButton, quizPalette, quizStickyHeader } from '../components.js';

export function registerQuizRoutes(router) {
  router.get('/lessons/:id/quiz', (req, res, { params }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lesson = getLesson(Number(params.id));
    if (!lesson) return sendHtml(res, layout({ title: 'Not found', user, content: emptyState('Lesson not found', 'No such lesson.') }), 404);
    if (!isEnrolled(user.id, lesson.course_id)) return redirect(res, `/courses/${encodeURIComponent(lesson.course_slug)}`);

    const questions = lessonQuestions(lesson.id);
    if (!questions.length) {
      return sendHtml(res, layout({ title: lesson.title, user, active: 'library', content: emptyState('No quiz', 'This lesson has no questions yet.') }), 404);
    }

    const url = new URL(req.url, 'http://localhost');
    const reviewId = url.searchParams.get('review');
    const attempt = attemptSummary(user.id, lesson.id);
    const flagged = getFlaggedQuestions(user.id, lesson.id);

    if (reviewId) return renderReview(res, { user, lesson, questions, attemptId: Number(reviewId) });

    const form = `
      <div class="breadcrumb"><a href="/lessons/${lesson.id}">← ${escapeHtml(lesson.title)}</a></div>
      <h1>${escapeHtml(lesson.title)} — knowledge check</h1>
      <p class="muted">${questions.length} questions${attempt && attempt.attempts ? ` · ${attempt.attempts} previous attempt${attempt.attempts === 1 ? '' : 's'}, best ${attempt.best}/${attempt.total || questions.length}` : ''}</p>
      ${quizStickyHeader(questions.length)}
      ${quizPalette(questions, flagged)}
      <form method="post" action="/lessons/${lesson.id}/quiz" class="quiz-form" id="quizForm">
        ${questions.map((q, i) => `
          <fieldset class="question" data-question="${q.id}" data-question-index="${i}" id="q${i}">
            <legend><span class="q-index">Q${i + 1}</span> ${escapeHtml(q.prompt)} ${flagButton(q.id, flagged.has(q.id))}</legend>
            <div class="options">
              ${q.options.map((opt, oi) => `
                <label class="option">
                  <input type="radio" name="q${q.id}" value="${oi}" required aria-label="Option ${String.fromCharCode(65 + oi)}">
                  <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                  <span>${escapeHtml(opt)}</span>
                </label>`).join('\n')}
            </div>
          </fieldset>`).join('\n')}
        <div class="quiz-actions">
          <button class="btn btn-primary" type="submit">Submit answers</button>
        </div>
      </form>
      <script src="/assets/app.js" defer></script>`;

    sendHtml(res, layout({ title: `Quiz: ${lesson.title}`, user, active: 'library', content: form }));
  });

  router.post('/lessons/:id/quiz', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lesson = getLesson(Number(params.id));
    if (!lesson) return redirect(res, '/catalog');
    const questions = lessonQuestions(lesson.id);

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
    const info = run(
      'INSERT INTO quiz_attempts(user_id, lesson_id, score, total, answers) VALUES(?, ?, ?, ?, ?)',
      user.id, lesson.id, score, questions.length, JSON.stringify(answers),
    );
    logActivity(user.id, Math.max(2, Math.round(questions.length * 0.75)));

    // Auto-complete (opt-in): every task done + 80% or better on the quiz.
    const pct = questions.length ? (score / questions.length) * 100 : 0;
    if (getPrefs(user.id).auto_complete && pct >= 80) {
      const tasks = lessonTasks(lesson.id);
      const state = taskProgressMap(user.id, lesson.id);
      if (tasks.every((t) => state.get(t.id))) {
        run(
          `INSERT INTO lesson_progress(user_id, lesson_id, completed, updated_at) VALUES(?, ?, 1, datetime('now'))
           ON CONFLICT(user_id, lesson_id) DO UPDATE SET completed = 1, updated_at = datetime('now')`,
          user.id, lesson.id,
        );
      }
    }
    redirect(res, `/lessons/${lesson.id}/quiz?review=${Number(info.lastInsertRowid)}`);
  });

  // FIX 1: Flag toggle endpoint
  router.post('/lessons/:id/quiz/flag', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lessonId = Number(params.id);
    const questionId = Number(body.question_id);
    if (!questionId) {
      res.writeHead(400, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: 'question_id required' }));
      return;
    }
    const flagged = toggleQuestionFlag(user.id, lessonId, questionId);
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, flagged }));
  });
}

function renderReview(res, { user, lesson, questions, attemptId }) {
  const attempt = get('SELECT * FROM quiz_attempts WHERE id = ? AND user_id = ?', attemptId, user.id);
  if (!attempt) return redirect(res, `/lessons/${lesson.id}/quiz`);
  const answers = JSON.parse(attempt.answers || '[]');
  const pct = attempt.total ? (attempt.score / attempt.total) * 100 : 0;
  const passed = pct >= 70;

  // FIX 1: Domain-level breakdown if exam_domains data exists
  const domains = all('SELECT * FROM exam_domains ORDER BY position, id');
  let domainBreakdown = '';
  if (domains.length) {
    const domainRows = domains.map((d) => {
      const sections = JSON.parse(d.sections || '[]');
      const domainAnswers = answers.filter((a) => sections.includes(a.questionId));
      if (!domainAnswers.length) return '';
      const correct = domainAnswers.filter((a) => a.chosen === a.correct).length;
      const pctVal = Math.round((correct / domainAnswers.length) * 100);
      return `<div class="domain-bar">
        <div class="domain-bar-top">
          <span class="name">${escapeHtml(d.label)}</span>
          <span class="pct">${pctVal}% · ${correct}/${domainAnswers.length}</span>
        </div>
        <div class="domain-track"><div class="domain-fill ${pctVal >= 75 ? 'is-high' : pctVal >= 40 ? 'is-mid' : 'is-low'}" style="width:${Math.max(2, pctVal)}%"></div></div>
      </div>`;
    }).filter(Boolean).join('');
    if (domainRows) {
      domainBreakdown = `<section class="panel"><h2>Domain breakdown</h2>${domainRows}</section>`;
    }
  }

  const content = `
    <div class="breadcrumb"><a href="/lessons/${lesson.id}">← ${escapeHtml(lesson.title)}</a></div>
    <div class="score-hero ${passed ? 'is-pass' : 'is-fail'}">
      <div class="score-value">${attempt.score}<span>/${attempt.total}</span></div>
      <div>
        <h1>${passed ? 'Nice work' : 'Keep going'}</h1>
        <p class="muted">${Math.round(pct)}% correct${passed ? '' : ' — review the explanations below and retake it.'}</p>
        ${progressBar(pct)}
      </div>
    </div>
    ${domainBreakdown}
    <ol class="review-list">
      ${answers.map((a, i) => {
        const ok = a.chosen === a.correct;
        return `<li class="review-item ${ok ? 'is-correct' : 'is-wrong'}">
          <div class="review-head">
            <span class="q-index">Q${i + 1}</span>
            ${badge(ok ? 'Correct' : 'Incorrect', ok ? 'ok' : 'bad')}
          </div>
          <p class="review-prompt">${escapeHtml(a.prompt)}</p>
          ${reviewOptions(a)}
        </li>`;
      }).join('\n')}
    </ol>
    <div class="quiz-actions">
      <a class="btn btn-primary" href="/lessons/${lesson.id}/quiz">Retake</a>
      <a class="btn btn-ghost" href="/lessons/${lesson.id}">Back to lesson</a>
    </div>`;

  sendHtml(res, layout({ title: 'Quiz review', user, active: 'library', content }));
}
