// Lesson player: content, task checklist, lab playbook, notes and completion.

import { currentUser, requireUser } from '../auth.js';
import { logActivity, run } from '../db.js';
import {
  activitySeries, attemptSummary, getLesson, getLessonProgress, isEnrolled, lessonLab, lessonQuestions,
  lessonTasks, relatedQuestions, siblingLessons, taskProgressMap,
} from '../queries.js';
import { escapeHtml, redirect, renderText, sendHtml, youtubeEmbed } from '../util.js';
import { badge, emptyState, flashBlock, layout, progressBar, assetVersion } from '../views.js';
import { focusTimer, nextLessonCard, relatedQuestions as relatedQuestionsHtml } from '../components.js';

export function registerLearnRoutes(router) {
  router.get('/lessons/:id', (req, res, { params }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lesson = getLesson(Number(params.id));
    if (!lesson) {
      return sendHtml(res, layout({ title: 'Not found', user, content: emptyState('Lesson not found', 'That lesson does not exist.') }), 404);
    }
    if (!isEnrolled(user.id, lesson.course_id)) {
      return sendHtml(res, layout({
        title: lesson.title, user, active: 'library',
        content: emptyState('Not enrolled', `Enroll in "${lesson.course_title}" to open this lesson.`,
          `<a class="btn btn-primary" href="/courses/${encodeURIComponent(lesson.course_slug)}">Go to course</a>`),
      }), 403);
    }

    const tasks = lessonTasks(lesson.id);
    const taskState = taskProgressMap(user.id, lesson.id);
    const lab = lessonLab(lesson.id);
    const questions = lessonQuestions(lesson.id);
    const progress = getLessonProgress(user.id, lesson.id) || { completed: 0, watched_pct: 0, notes: '' };
    const nav = siblingLessons(lesson.id);
    const attempt = questions.length ? attemptSummary(user.id, lesson.id) : null;
    const url = new URL(req.url, 'http://localhost');

    const taskList = tasks.length ? `
      <section class="panel">
        <h2>Checklist</h2>
        <ul class="task-list">
          ${tasks.map((t) => {
            const done = taskState.get(t.id);
            return `<li class="task${done ? ' is-done' : ''}">
              <label><input type="checkbox" class="task-check" data-task-id="${t.id}" ${done ? 'checked' : ''}> <span>${escapeHtml(t.text)}</span></label>
            </li>`;
          }).join('\n')}
        </ul>
        <p class="muted small" id="taskSummary"></p>
      </section>` : '';

    const library = lesson.doc_url ? `
      <section class="panel">
        <h2>Reference</h2>
        <p><a href="${escapeHtml(lesson.doc_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lesson.doc_label || lesson.doc_url)}</a></p>
      </section>` : '';

    const embed = youtubeEmbed(lesson.video_url);
    const video = lesson.video_url ? `
      <section class="panel">
        <h2>Walkthrough</h2>
        ${embed
          ? `<div class="video-frame"><iframe src="${embed}" title="Lesson video" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`
          : `<p><a href="${escapeHtml(lesson.video_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lesson.video_url)}</a></p>`}
      </section>` : '';

    const labHtml = lab ? `
      <section class="panel">
        <h2>Lab playbook</h2>
        ${lab.title ? `<p class="muted">${escapeHtml(lab.title)}</p>` : ''}
        ${lab.arch_flow ? `<div class="chip-row">${JSON.parse(lab.arch_flow || '[]').map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join('<span class="chip-arrow">→</span>')}</div>` : ''}
        ${lab.code ? `<pre class="code"><code>${escapeHtml(lab.code)}</code></pre>` : ''}
        ${lab.output ? `<details class="output"><summary>Expected output</summary><pre class="code"><code>${escapeHtml(lab.output)}</code></pre></details>` : ''}
      </section>` : '';

    // Interview prep: the same subdomain, asked the way an interviewer asks it.
    // Stored as JSON on the lesson; a parse failure shows nothing rather than a
    // broken panel.
    const interviewItems = (() => {
      try {
        const parsed = JSON.parse(lesson.interview || '[]');
        return Array.isArray(parsed) ? parsed.filter((x) => x && (x.q || x.a)) : [];
      } catch { return []; }
    })();
    const interviewPanel = interviewItems.length ? `
      <section class="panel">
        <h2>Interview prep</h2>
        <p class="muted small">${interviewItems.length} question${interviewItems.length === 1 ? '' : 's'} an interviewer asks on this topic. Answer out loud before you open each one.</p>
        <ol class="interview-list">
          ${interviewItems.map((item) => `<li class="interview-item">
            <div class="interview-q prose">${renderText(item.q || '')}</div>
            <details class="interview-a">
              <summary>Show a strong answer</summary>
              <div class="prose">${renderText(item.a || '')}</div>
              ${item.why ? `<p class="muted small">What they are testing: ${escapeHtml(item.why)}</p>` : ''}
            </details>
          </li>`).join('\n')}
        </ol>
      </section>` : '';

    const quizPanel = questions.length ? `
      <section class="panel">
        <h2>Knowledge check</h2>
        <p class="muted">${questions.length} question${questions.length === 1 ? '' : 's'}${attempt && attempt.attempts ? ` · best ${attempt.best}/${attempt.total || questions.length} over ${attempt.attempts} attempt${attempt.attempts === 1 ? '' : 's'}` : ' · not attempted yet'}</p>
        <a class="btn btn-primary" href="/lessons/${lesson.id}/quiz">${attempt && attempt.attempts ? 'Retake quiz' : 'Start quiz'}</a>
      </section>` : '';

    // FIX 7: Related questions from the same course
    const related = relatedQuestions(lesson.course_id, lesson.id, 3);
    const relatedHtml = related.length ? relatedQuestionsHtml(related) : '';

    // FIX 7: Next lesson preview
    const nextPreview = nav.next ? nextLessonCard({ ...nav.next, module_title: lesson.module_title }) : '';

    const content = `
      <div class="breadcrumb">
        <a href="/courses/${encodeURIComponent(lesson.course_slug)}">${escapeHtml(lesson.course_title)}</a>
        <span>/</span><span>${escapeHtml(lesson.module_title)}</span>
      </div>
      <div class="lesson-layout">
        <article class="lesson-main">
          <div class="lesson-title-row">
            <h1>${escapeHtml(lesson.title)}</h1>
            ${progress.completed ? badge('Completed', 'ok') : badge('In progress', 'neutral')}
          </div>
          <p class="muted small">Lesson ${nav.index} of ${nav.total}${lesson.est_minutes ? ` · ~${lesson.est_minutes} min` : ''}</p>
          ${flashBlock(url.searchParams.get('ok'), url.searchParams.get('err'))}
          ${lesson.overview ? `<section class="prose" id="overview">${renderText(lesson.overview)}</section>` : ''}
          ${lesson.content ? `<section class="prose" id="content">${renderText(lesson.content)}</section>` : ''}
          ${taskList}
          ${video}
          ${labHtml}
          ${interviewPanel}
          ${quizPanel}
          ${library}
          ${relatedHtml}
          <div class="lesson-nav">
            ${nav.prev ? `<a class="btn btn-ghost" href="/lessons/${nav.prev.id}">← ${escapeHtml(nav.prev.title)}</a>` : '<span></span>'}
            ${nav.next ? `<a class="btn btn-ghost" href="/lessons/${nav.next.id}">${escapeHtml(nav.next.title)} →</a>` : '<span></span>'}
          </div>
          ${nextPreview}
        </article>
        <aside class="lesson-side">
          <div class="panel">
            <h2>Focus block</h2>
            ${focusTimer(activitySeries(user.id, 1)[0]?.minutes || 0)}
          </div>
          <div class="panel">
            <h2>Progress</h2>
            <form method="post" action="/lessons/${lesson.id}/complete">
              <input type="hidden" name="next" value="/lessons/${lesson.id}">
              <button class="btn ${progress.completed ? 'btn-ghost' : 'btn-primary'} btn-block" type="submit">
                ${progress.completed ? 'Mark as not done' : 'Mark complete'}
              </button>
            </form>
            ${lesson.video_url ? `<div class="watch">
              <label for="watch">Video watched: <span id="watchValue">${progress.watched_pct || 0}</span>%</label>
              <input id="watch" type="range" min="0" max="100" step="5" value="${progress.watched_pct || 0}"
                     data-url="/lessons/${lesson.id}/watch">
            </div>` : ''}
          </div>
          <div class="panel lesson-notes">
            <h2>My notes</h2>
            <form method="post" action="/lessons/${lesson.id}/notes" class="stack" id="notesForm">
              <input type="hidden" name="next" value="/lessons/${lesson.id}">
              <textarea name="notes" id="lessonNotes" rows="8" placeholder="Cmdlets, KQL, SKU constraints, gotchas…" aria-label="Lesson notes">${escapeHtml(progress.notes || '')}</textarea>
              <button class="btn btn-ghost" type="submit">Save notes</button>
              <span class="muted small" id="notesStatus" role="status" aria-live="polite"></span>
            </form>
          </div>
        </aside>
      </div>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

    sendHtml(res, layout({ title: lesson.title, user, active: 'library', content }));
  });

  router.post('/tasks/:id/toggle', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const taskId = Number(params.id);
    const done = body.done === true || body.done === 'true' || body.done === '1' ? 1 : 0;
    run(
      `INSERT INTO task_progress(user_id, task_id, done) VALUES(?, ?, ?)
       ON CONFLICT(user_id, task_id) DO UPDATE SET done = excluded.done`,
      user.id, taskId, done,
    );
    if (done) logActivity(user.id, 3);
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, done: !!done }));
  });

  router.post('/lessons/:id/complete', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lessonId = Number(params.id);
    const current = getLessonProgress(user.id, lessonId);
    const next = current && current.completed ? 0 : 1;
    run(
      `INSERT INTO lesson_progress(user_id, lesson_id, completed, updated_at) VALUES(?, ?, ?, datetime('now'))
       ON CONFLICT(user_id, lesson_id) DO UPDATE SET completed = excluded.completed, updated_at = datetime('now')`,
      user.id, lessonId, next,
    );
    if (next) logActivity(user.id, 10);
    redirect(res, safeLessonNext(body.next, lessonId));
  });

  router.post('/lessons/:id/notes', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lessonId = Number(params.id);
    run(
      `INSERT INTO lesson_progress(user_id, lesson_id, notes, updated_at) VALUES(?, ?, ?, datetime('now'))
       ON CONFLICT(user_id, lesson_id) DO UPDATE SET notes = excluded.notes, updated_at = datetime('now')`,
      user.id, lessonId, String(body.notes || '').slice(0, 20000),
    );
    logActivity(user.id, 2);
    redirect(res, safeLessonNext(body.next, lessonId) + '?ok=' + encodeURIComponent('Notes saved.'));
  });

  router.post('/lessons/:id/watch', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const pct = Math.max(0, Math.min(100, Number(body.pct) || 0));
    run(
      `INSERT INTO lesson_progress(user_id, lesson_id, watched_pct, updated_at) VALUES(?, ?, ?, datetime('now'))
       ON CONFLICT(user_id, lesson_id) DO UPDATE SET watched_pct = excluded.watched_pct, updated_at = datetime('now')`,
      user.id, Number(params.id), pct,
    );
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, pct }));
  });
}

function safeLessonNext(next, lessonId) {
  if (typeof next === 'string' && /^\/lessons\/\d+$/.test(next)) return next;
  return `/lessons/${lessonId}`;
}
