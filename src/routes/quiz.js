// Quiz engine: take a lesson quiz, grade it server-side, review answers.

import { requireUser } from '../auth.js';
import { all, get, logActivity, logEvent, run } from '../db.js';
import {
  attemptSummary, drawQuestions, enqueueMissedQuizQuestions, examFreeIds, getFlaggedQuestions, getLesson, getPrefs, isEnrolled, lessonQuestions,
  lessonTasks, percentileForLesson, questionTopics, taskProgressMap, toggleQuestionFlag,
} from '../queries.js';
import { entitledForExam } from '../pricing.js';
import { escapeHtml, redirect, sendHtml } from '../util.js';
import { badge, emptyState, layout, progressBar, reviewOptions, assetVersion } from '../views.js';
import { flagButton, quizPalette, quizStickyHeader, honestLine } from '../components.js';
import { chosenFor, correctOptions, isAnswerRight } from '../scoring.js';

export function registerQuizRoutes(router) {
  router.get('/lessons/:id/quiz', (req, res, { params }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lesson = getLesson(Number(params.id));
    if (!lesson) return sendHtml(res, layout({ title: 'Not found', user, content: emptyState('Lesson not found', 'No such lesson.') }), 404);
    if (!isEnrolled(user.id, lesson.course_id)) return redirect(res, `/courses/${encodeURIComponent(lesson.course_slug)}`);

    let questions = lessonQuestions(lesson.id);
    if (!questions.length) {
      return sendHtml(res, layout({ title: lesson.title, user, active: 'library', content: emptyState('No quiz', 'This lesson has no questions yet.') }), 404);
    }

    // The meter for the knowledge check: a lesson on an exam whose Sprint Pack
    // the learner does not hold shows only the free share of the bank it sits
    // in. Same slice the practice draw is scoped to, by the same rule, so the
    // free tier is one number everywhere it appears.
    let lockedCount = 0;
    let freeSet = null;
    if (lesson.exam_id && !entitledForExam(user.id, lesson.exam_id)) {
      const free = examFreeIds(lesson.exam_id);
      // An exam with no published bank - the bundled "ALL" course, or a
      // course that is still a draft - has nothing to meter and nothing to
      // sell. Filtering against an empty slice would blank the page and send
      // the learner to a Sprint Pack that does not exist, so the meter only
      // applies when there is a free slice to apply.
      if (free.length) {
        freeSet = new Set(free);
        const open = questions.filter((q) => freeSet.has(q.id));
        lockedCount = questions.length - open.length;
        questions = open;
      }
    }

    // Belt and braces: a metered lesson can never render a zero-question
    // quiz. An empty paper is not a test, and a form with no fields posts an
    // empty attempt that reads as a fail.
    if (!questions.length) {
      return sendHtml(res, layout({
        title: `Quiz: ${lesson.title}`, user, active: 'library',
        content: `${emptyState(
          'This knowledge check is not open',
          'Every question in this lesson sits outside the free share of its exam.',
          `<a class="btn btn-primary" href="/pricing?exam=${encodeURIComponent(lesson.exam_id || '')}&plan=sprint">See the Sprint Pack</a>`,
        )}`,
      }), 403);
    }

    const url = new URL(req.url, 'http://localhost');
    const reviewId = url.searchParams.get('review');
    const attempt = attemptSummary(user.id, lesson.id);
    const flagged = getFlaggedQuestions(user.id, lesson.id);

    if (reviewId) return renderReview(res, { user, lesson, questions, attemptId: Number(reviewId) });

    // One question at a time, the way a CBT exam works. A 20-question quiz
    // on one page is 6,000px of scroll with a single submit at the bottom,
    // and a question missed at the top has to be found by scrolling. The
    // all-on-one-page layout is still there behind ?mode=all.
    const singleMode = url.searchParams.get('mode') !== 'all';

    // A retake is a fresh mix. The same questions in the same order let a
    // learner learn the wording instead of the objective, which is exactly
    // what a practice quiz should not do. So after the first attempt the
    // quiz draws a different subset, in a different order — through the
    // single question engine, so the shaping rule stays in one place.
    let quizQuestions = questions;
    let isRetake = false;
    if (attempt && attempt.attempts > 0 && singleMode) {
      const take = Math.max(10, Math.round(questions.length * 0.7));
      quizQuestions = drawQuestions(user.id, {
        lessonQuestions: questions,
        count: take,
        seed: `${lesson.id}:${attempt.attempts}:${user.id}`,
      });
      isRetake = true;
    }

    const form = `
      <div class="breadcrumb"><a href="/lessons/${lesson.id}">← ${escapeHtml(lesson.title)}</a></div>
      <h1>${escapeHtml(lesson.title)} — knowledge check</h1>
      <p class="muted">${questions.length} questions${attempt && attempt.attempts ? ` · ${attempt.attempts} previous attempt${attempt.attempts === 1 ? '' : 's'}, best ${attempt.best}/${attempt.total || questions.length}` : ''}${lockedCount ? ` · ${lockedCount} more of this lesson unlock with the <a href="/pricing?exam=${encodeURIComponent(lesson.exam_id)}&plan=sprint">Sprint Pack</a>` : ''}</p>
      ${isRetake ? `<p class="muted small">This is a fresh mix: ${quizQuestions.length} of the ${questions.length} questions, in a new order. A retake is meant to test what you know, not what you remember.</p>` : ''}
      ${quizStickyHeader(quizQuestions.length, Math.max(5, Math.round(quizQuestions.length * 1.5)))}
      ${quizPalette(quizQuestions, flagged)}
      <form method="post" action="/lessons/${lesson.id}/quiz" class="quiz-form" id="quizForm" data-mode="${singleMode ? 'single' : 'all'}">
        <input type="hidden" name="qids" value="${quizQuestions.map((q) => q.id).join(',')}">
        <div class="quiz-stage" id="qStage">
        ${quizQuestions.map((q, i) => {
          // A "select TWO" item: checkboxes, and the learner has to pick every
          // one of the right options. The real exams have them.
          const right = correctOptions(q);
          const multi = right.length > 1;
          // The lesson knowledge check is untimed, so it carries the per-option
          // "why" for inline feedback the moment an answer is committed.
          const reasons = Array.isArray(q.optionReasons) && q.optionReasons.length === q.options.length
            ? q.optionReasons
            : null;
          const feedbackAttr = reasons
            ? ` data-inline-feedback='${escapeHtml(JSON.stringify({ reasons, correct: right }))}'`
            : '';
          return `
          <fieldset class="question${multi ? ' is-multi' : ''}" data-question="${q.id}" data-question-index="${i}" id="q${i}" aria-labelledby="q-prompt-${i}"${feedbackAttr}>
            <div class="q-prompt" id="q-prompt-${i}"><span class="q-index">Q${i + 1}</span> <span class="prompt-text">${escapeHtml(q.prompt)} ${multi ? `<span class="pick-hint">Select ${right.length}</span>` : ''}</span> ${flagButton(q.id, flagged.has(q.id))}</div>
            <div class="options">
              ${q.options.map((opt, oi) => `
                <label class="option">
                  <input type="${multi ? 'checkbox' : 'radio'}" name="q${q.id}${multi ? '[]' : ''}" value="${oi}" ${multi ? '' : 'required'} aria-label="Option ${String.fromCharCode(65 + oi)}">
                  <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                  <span>${escapeHtml(opt)}</span>
                </label>`).join('\n')}
            </div>
          </fieldset>`;
        }).join('\n')}
        </div>
        ${singleMode ? `
        <div class="quiz-nav-row">
          <button type="button" class="btn btn-ghost" id="qPrev">← Previous</button>
          <span class="muted small quiz-position" id="qPosition">Question 1 of ${quizQuestions.length}</span>
          <button type="button" class="btn btn-primary" id="qNext">Next →</button>
          <button type="submit" class="btn btn-primary" id="qSubmit">Submit answers</button>
        </div>` : `
        <div class="quiz-actions">
          <button class="btn btn-primary" type="submit">Submit answers</button>
        </div>`}
      </form>
      ${honestLine()}
      ${singleMode ? `<div class="panel quiz-review" id="quizReview" hidden>
        <h2>Before you submit</h2>
        <p class="muted" id="quizReviewText"></p>
        <div class="quiz-palette" id="quizReviewPalette"></div>
      </div>` : ''}
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

    sendHtml(res, layout({ title: `Quiz: ${lesson.title}`, user, active: 'library', content: form }));
  });

  router.post('/lessons/:id/quiz', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lesson = getLesson(Number(params.id));
    if (!lesson) return redirect(res, '/catalog');
    const questions = lessonQuestions(lesson.id);

    // A retake is a subset, so only the questions that were actually on the
    // screen are graded. Grading the whole lesson would count the ones that
    // were never shown as wrong.
    const qids = String(body.qids || '').split(',').map((n) => Number(n)).filter((n) => Number.isInteger(n) && n > 0);
    // The free tier grades only what the free tier can see: the same slice
    // rule as the page itself, so a hand-built POST cannot grade past the wall.
    let inQuiz = qids.length ? questions.filter((q) => qids.includes(q.id)) : questions;
    if (lesson.exam_id && !entitledForExam(user.id, lesson.exam_id)) {
      const free = examFreeIds(lesson.exam_id);
      if (free.length) {
        const allowed = new Set(free);
        inQuiz = inQuiz.filter((q) => allowed.has(q.id));
      }
    }

    // Nothing to grade means nothing to record. Without this guard a hand-built
    // POST, or a lesson whose whole bank is behind the wall, stores a 0/0
    // attempt that the dashboard then reports as a failed quiz.
    if (!inQuiz.length) {
      return redirect(res, `/lessons/${lesson.id}/quiz`);
    }

    const answers = inQuiz.map((q) => {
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
    const info = run(
      'INSERT INTO quiz_attempts(user_id, lesson_id, score, total, answers) VALUES(?, ?, ?, ?, ?)',
      user.id, lesson.id, score, inQuiz.length, JSON.stringify(answers),
    );
    // Misses become review work: they re-enter the queue and resurface in
    // /practice/due, which is the whole point of the thing.
    enqueueMissedQuizQuestions(user.id,
      answers.filter((a) => !isAnswerRight(a, a.chosen)).map((a) => a.questionId));
    logActivity(user.id, Math.max(2, Math.round(inQuiz.length * 0.75)));
    logEvent(user.id, 'quiz_complete', { lessonId: lesson.id, attemptId: Number(info.lastInsertRowid), score, total: inQuiz.length });

    // Auto-complete (opt-in): every task done + 80% or better on the quiz.
    const pct = inQuiz.length ? (score / inQuiz.length) * 100 : 0;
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
  const percentile = percentileForLesson(lesson.id, pct);
  const percentileLine = percentile != null
    ? ` · you scored higher than ${percentile}% of all attempts on this lesson`
    : '';

  // Where each question is taught, so a wrong answer can point the learner at
  // the material. The topic is the exam domain when the lesson maps to one,
  // otherwise the lesson title.
  const topics = questionTopics(answers.map((a) => a.questionId));

  // FIX 1: Domain-level breakdown if exam_domains data exists
  const domains = all('SELECT * FROM exam_domains ORDER BY position, id');
  let domainBreakdown = '';
  if (domains.length) {
    const domainRows = domains.map((d) => {
      const sections = JSON.parse(d.sections || '[]');
      // sections are section keys; a question belongs to a domain through the
      // lesson that teaches it, not through its own id.
      const domainAnswers = answers.filter((a) => {
        const t = topics.get(a.questionId);
        return t && sections.includes(t.lessonKey);
      });
      if (!domainAnswers.length) return '';
      const correct = domainAnswers.filter((a) => isAnswerRight(a, a.chosen)).length;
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

  // The topics that were missed, each one a link into the course content.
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
  const reviewPanel = missedTopics.length ? `
    <section class="panel topic-review">
      <h2>Topics to review</h2>
      <p class="muted small">You missed ${answers.length - attempt.score} of ${attempt.total} question(s). These are the parts of the course to go back over.</p>
      <ul class="topic-review-list">
        ${missedTopics.map((t) => `<li>
          <a class="topic-review-link" href="${t.url}">${escapeHtml(t.topic)} <span aria-hidden="true">→</span></a>
          <span class="muted small">${escapeHtml(t.courseTitle)}</span>
        </li>`).join('')}
      </ul>
    </section>` : '';

  // The review is ordered so the mistakes come first. The learner should spend
  // their attention where the error is, not in attempt order.
  const ordered = answers
    .map((a, i) => ({ a, i }))
    .sort((x, y) => {
      const xOk = x.a.chosen === x.a.correct;
      const yOk = y.a.chosen === y.a.correct;
      if (xOk !== yOk) return xOk ? 1 : -1;
      return x.i - y.i;
    });

  const content = `
    <div class="breadcrumb"><a href="/lessons/${lesson.id}">← ${escapeHtml(lesson.title)}</a></div>
    <div class="score-hero ${passed ? 'is-pass' : 'is-fail'}">
      <div class="score-value">${attempt.score}<span>/${attempt.total}</span></div>
      <div>
        <h1>${passed ? 'Nice work' : 'Keep going'}</h1>
        <p class="muted">${Math.round(pct)}% correct${percentileLine}${passed ? '' : ' — review the explanations below and retake it.'}</p>
        ${progressBar(pct)}
      </div>
    </div>
    ${missedTopics.length ? `<div class="review-cta">
      <a class="btn btn-primary" href="${escapeHtml(missedTopics[0].url)}">Review the topic you missed</a>
      <a class="btn btn-ghost" href="/lessons/${lesson.id}">Back to the lesson content</a>
    </div>` : ''}
    ${reviewPanel}
    ${domainBreakdown}
    <ol class="review-list">
      ${ordered.map(({ a, i }) => {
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
      <a class="btn btn-primary" href="/lessons/${lesson.id}/quiz">Retake</a>
      <a class="btn btn-ghost" href="/lessons/${lesson.id}">Back to lesson</a>
    </div>`;

  sendHtml(res, layout({ title: 'Quiz review', user, active: 'library', content }));
}
