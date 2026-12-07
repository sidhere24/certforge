// Admin: the content editor.
//
// Split out of admin.js: one resource per module so a change to orders cannot
// touch the code that edits lessons.

import { approveUser, requireAdmin, setPassword, setUserStatus } from '../auth.js';
import { all, get, getDb, logAudit, recentAudit, run, tx } from '../db.js';
import { fulfillOrder, PLANS, refundOrder } from '../pricing.js';
import { clientIp, rateSummary } from '../ratelimit.js';
import { getCourse, getLesson, lessonQuestions, lessonTasks, listCourses, listExams } from '../queries.js';
import { REGISTRATION_LABELS, REGISTRATION_MODES, getRegistrationMode, setRegistrationMode } from '../settings.js';
import { escapeHtml, redirect, sendHtml, slugify } from '../util.js';
import { badge, emptyState, flashBlock, layout, pageHeader, statusBadge, assetVersion } from '../views.js';
import { snapshot } from '../metrics.js';
import { adminShell } from './adminShared.js';

export function registerAdminContentRoutes(router) {
  // ---- courses ---------------------------------------------------------------
  router.get('/admin/courses/new', (req, res) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const exams = listExams().map((e) => `<option value="${escapeHtml(e.id)}">${escapeHtml(e.short_code)} — ${escapeHtml(e.name)}</option>`).join('');
    const content = `
      ${pageHeader('New course', 'Create a track to hold modules and lessons.')}
      <form method="post" action="/admin/courses" class="stack panel">
        <label>Title<input name="title" required></label>
        <label>Summary<input name="summary" placeholder="One-line description"></label>
        <label>Description<textarea name="description" rows="4"></textarea></label>
        <label>Exam<select name="exam_id"><option value="">— none —</option>${exams}</select></label>
        <label class="checkbox"><input type="checkbox" name="published" value="1" checked> Published</label>
        <button class="btn btn-primary" type="submit">Create course</button>
      </form>`;
    adminShell(res, req, user, 'New course', content);
  });

  router.post('/admin/courses', (req, res, { body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const title = String(body.title || '').trim();
    if (!title) return redirect(res, '/admin/courses/new');
    let slug = slugify(title);
    if (get('SELECT 1 AS x FROM courses WHERE slug = ?', slug)) slug += '-' + Date.now().toString(36).slice(-4);
    const info = run(
      `INSERT INTO courses(slug, exam_id, title, summary, description, published, created_by, position)
       VALUES(?, ?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM courses))`,
      slug, body.exam_id || null, title, String(body.summary || ''), String(body.description || ''),
      body.published ? 1 : 0, user.id,
    );
    redirect(res, `/admin/courses/${Number(info.lastInsertRowid)}`);
  });

  router.get('/admin/courses/:id', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const course = getCourse(Number(params.id));
    if (!course) return adminShell(res, req, user, 'Not found', emptyState('Course not found', 'It may have been deleted.'), 'admin');
    const modules = all('SELECT * FROM modules WHERE course_id = ? ORDER BY position, id', course.id);
    const moduleBlocks = modules.map((m) => {
      const lessons = all('SELECT l.id, l.title, (SELECT COUNT(*) FROM questions q WHERE q.lesson_id = l.id) AS qn FROM lessons l WHERE l.module_id = ? ORDER BY l.position, l.id', m.id);
      return `<div class="admin-block">
        <form method="post" action="/admin/modules/${m.id}" class="inline-form grow">
          <input name="title" value="${escapeHtml(m.title)}" required>
          <button class="btn btn-ghost btn-sm" type="submit">Save</button>
        </form>
        <form method="post" action="/admin/modules/${m.id}/delete" class="inline" data-confirm="Delete module and its lessons?"><button class="btn btn-danger btn-sm" type="submit">Delete</button></form>
        <ul class="admin-list">
          ${lessons.map((l) => `<li>
            <a href="/admin/lessons/${l.id}">${escapeHtml(l.title)}</a>
            <span class="muted small">${l.qn} question${l.qn === 1 ? '' : 's'}</span>
            <span class="admin-list-actions">
              <form method="post" action="/admin/lessons/${l.id}/delete" class="inline" data-confirm="Delete this lesson?"><button class="btn btn-danger btn-sm" type="submit">Delete</button></form>
            </span>
          </li>`).join('\n') || '<li class="muted">No lessons yet.</li>'}
        </ul>
        <form method="post" action="/admin/modules/${m.id}/lessons" class="inline-form">
          <input name="title" placeholder="New lesson title" required>
          <button class="btn btn-ghost btn-sm" type="submit">Add lesson</button>
        </form>
      </div>`;
    }).join('\n');

    const exams = listExams().map((e) => `<option value="${escapeHtml(e.id)}" ${course.exam_id === e.id ? 'selected' : ''}>${escapeHtml(e.short_code)} — ${escapeHtml(e.name)}</option>`).join('');

    const content = `
      ${pageHeader(course.title, 'Edit course, modules and lessons.', `<a class="btn btn-ghost" href="/courses/${encodeURIComponent(course.slug)}">View public page</a>`)}
      <section class="panel">
        <h2>Course details</h2>
        <form method="post" action="/admin/courses/${course.id}" class="stack">
          <label>Title<input name="title" value="${escapeHtml(course.title)}" required></label>
          <label>Summary<input name="summary" value="${escapeHtml(course.summary)}"></label>
          <label>Description<textarea name="description" rows="3">${escapeHtml(course.description)}</textarea></label>
          <label>Exam<select name="exam_id"><option value="">— none —</option>${exams}</select></label>
          <label class="checkbox"><input type="checkbox" name="published" value="1" ${course.published ? 'checked' : ''}> Published</label>
          <button class="btn btn-primary" type="submit">Save course</button>
        </form>
        <form method="post" action="/admin/courses/${course.id}/delete" class="inline" data-confirm="Delete this course and everything in it?">
          <button class="btn btn-danger" type="submit">Delete course</button>
        </form>
      </section>
      <section class="panel">
        <h2>Modules &amp; lessons</h2>
        ${moduleBlocks || '<p class="muted">No modules yet.</p>'}
        <form method="post" action="/admin/courses/${course.id}/modules" class="inline-form">
          <input name="title" placeholder="New module title" required>
          <button class="btn btn-primary btn-sm" type="submit">Add module</button>
        </form>
      </section>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;
    adminShell(res, req, user, 'Edit course', content);
  });

  router.post('/admin/courses/:id', (req, res, { params, body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    run(
      'UPDATE courses SET title = ?, summary = ?, description = ?, exam_id = ?, published = ? WHERE id = ?',
      String(body.title || '').trim(), String(body.summary || ''), String(body.description || ''),
      body.exam_id || null, body.published ? 1 : 0, Number(params.id),
    );
    redirect(res, `/admin/courses/${Number(params.id)}`);
  });

  router.post('/admin/courses/:id/delete', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    run('DELETE FROM courses WHERE id = ?', Number(params.id));
    redirect(res, '/admin');
  });

  router.post('/admin/courses/:id/modules', (req, res, { params, body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    run(
      `INSERT INTO modules(course_id, title, position) VALUES(?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM modules WHERE course_id = ?))`,
      Number(params.id), String(body.title || '').trim(), Number(params.id),
    );
    redirect(res, `/admin/courses/${Number(params.id)}`);
  });

  // ---- modules ---------------------------------------------------------------
  router.post('/admin/modules/:id', (req, res, { params, body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const mod = get('SELECT * FROM modules WHERE id = ?', Number(params.id));
    if (!mod) return redirect(res, '/admin');
    run('UPDATE modules SET title = ?, summary = ? WHERE id = ?', String(body.title || '').trim(), String(body.summary || ''), mod.id);
    redirect(res, `/admin/courses/${mod.course_id}`);
  });

  router.post('/admin/modules/:id/delete', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const mod = get('SELECT * FROM modules WHERE id = ?', Number(params.id));
    if (!mod) return redirect(res, '/admin');
    run('DELETE FROM modules WHERE id = ?', mod.id);
    redirect(res, `/admin/courses/${mod.course_id}`);
  });

  router.post('/admin/modules/:id/lessons', (req, res, { params, body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const mod = get('SELECT * FROM modules WHERE id = ?', Number(params.id));
    if (!mod) return redirect(res, '/admin');
    const info = run(
      `INSERT INTO lessons(module_id, title, position) VALUES(?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM lessons WHERE module_id = ?))`,
      mod.id, String(body.title || '').trim(), mod.id,
    );
    redirect(res, `/admin/lessons/${Number(info.lastInsertRowid)}`);
  });

  // ---- lessons ---------------------------------------------------------------
  router.get('/admin/lessons/:id', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const lesson = getLesson(Number(params.id));
    if (!lesson) return adminShell(res, req, user, 'Not found', emptyState('Lesson not found', 'It may have been deleted.'));
    const tasks = lessonTasks(lesson.id);
    const questions = lessonQuestions(lesson.id);

    const taskRows = tasks.map((t) => `<li><span>${escapeHtml(t.text)}</span>
      <form method="post" action="/admin/tasks/${t.id}/delete" class="inline"><button class="btn btn-danger btn-sm" type="submit">✕</button></form></li>`).join('\n') || '<li class="muted">No tasks.</li>';

    const questionRows = questions.map((q) => `<li class="q-admin">
      <div>${escapeHtml(q.prompt)}</div>
      <div class="muted small">Correct: ${escapeHtml(q.options[q.correct_index] ?? '—')}</div>
      <form method="post" action="/admin/questions/${q.id}/delete" class="inline" data-confirm="Delete this question?"><button class="btn btn-danger btn-sm" type="submit">Delete</button></form>
    </li>`).join('\n') || '<li class="muted">No questions.</li>';

    const content = `
      <div class="breadcrumb"><a href="/admin/courses/${lesson.course_id}">← ${escapeHtml(lesson.course_title)}</a></div>
      ${pageHeader(lesson.title, `${lesson.course_title} · ${lesson.module_title}`)}
      <section class="panel">
        <h2>Lesson content</h2>
        <form method="post" action="/admin/lessons/${lesson.id}" class="stack">
          <label>Title<input name="title" value="${escapeHtml(lesson.title)}" required></label>
          <label>Overview<textarea name="overview" rows="6">${escapeHtml(lesson.overview)}</textarea></label>
          <label>Extra content<textarea name="content" rows="4">${escapeHtml(lesson.content)}</textarea></label>
          <label>Video URL<input name="video_url" value="${escapeHtml(lesson.video_url || '')}" placeholder="https://www.youtube.com/watch?v=…"></label>
          <div class="row">
            <label>Reference URL<input name="doc_url" value="${escapeHtml(lesson.doc_url || '')}"></label>
            <label>Reference label<input name="doc_label" value="${escapeHtml(lesson.doc_label || '')}"></label>
            <label>Est. minutes<input name="est_minutes" type="number" min="0" value="${lesson.est_minutes ?? ''}"></label>
          </div>
          <button class="btn btn-primary" type="submit">Save lesson</button>
        </form>
      </section>
      <section class="panel">
        <h2>Checklist tasks</h2>
        <ul class="admin-list">${taskRows}</ul>
        <form method="post" action="/admin/lessons/${lesson.id}/tasks" class="inline-form">
          <input name="text" placeholder="New task" required>
          <button class="btn btn-ghost btn-sm" type="submit">Add task</button>
        </form>
      </section>
      <section class="panel">
        <h2>Questions</h2>
        <ul class="admin-list">${questionRows}</ul>
        <details>
          <summary>Add a question</summary>
          <form method="post" action="/admin/lessons/${lesson.id}/questions" class="stack">
            <label>Prompt<textarea name="prompt" rows="2" required></textarea></label>
            <div class="row">
              <label>Option A<input name="option_a" required></label>
              <label>Option B<input name="option_b" required></label>
            </div>
            <div class="row">
              <label>Option C<input name="option_c"></label>
              <label>Option D<input name="option_d"></label>
            </div>
            <label>Correct option
              <select name="correct"><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select>
            </label>
            <div class="row">
              <label>Why A is right/wrong<input name="reason_a" required></label>
              <label>Why B is right/wrong<input name="reason_b" required></label>
            </div>
            <div class="row">
              <label>Why C (if used)<input name="reason_c"></label>
              <label>Why D (if used)<input name="reason_d"></label>
            </div>
            <p class="muted small">One note per option is required: the inline feedback a learner sees after answering is the whole point of the question. A note for A and B is mandatory; C and D are needed only when you fill those options in.</p>
            <label>Explanation<textarea name="explanation" rows="2"></textarea></label>
            <button class="btn btn-primary" type="submit">Add question</button>
          </form>
        </details>
      </section>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;
    adminShell(res, req, user, 'Edit lesson', content);
  });

  router.post('/admin/lessons/:id', (req, res, { params, body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    run(
      `UPDATE lessons SET title = ?, overview = ?, content = ?, video_url = ?, doc_url = ?, doc_label = ?, est_minutes = ? WHERE id = ?`,
      String(body.title || '').trim(), String(body.overview || ''), String(body.content || ''),
      String(body.video_url || '') || null, String(body.doc_url || '') || null, String(body.doc_label || '') || null,
      body.est_minutes ? Number(body.est_minutes) : null, Number(params.id),
    );
    redirect(res, `/admin/lessons/${Number(params.id)}`);
  });

  router.post('/admin/lessons/:id/delete', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const lesson = getLesson(Number(params.id));
    run('DELETE FROM lessons WHERE id = ?', Number(params.id));
    redirect(res, lesson ? `/admin/courses/${lesson.course_id}` : '/admin');
  });

  router.post('/admin/lessons/:id/tasks', (req, res, { params, body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    run(
      `INSERT INTO lesson_tasks(lesson_id, text, position) VALUES(?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM lesson_tasks WHERE lesson_id = ?))`,
      Number(params.id), String(body.text || '').trim(), Number(params.id),
    );
    redirect(res, `/admin/lessons/${Number(params.id)}`);
  });

  router.post('/admin/tasks/:id/delete', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const task = get('SELECT * FROM lesson_tasks WHERE id = ?', Number(params.id));
    run('DELETE FROM lesson_tasks WHERE id = ?', Number(params.id));
    redirect(res, task ? `/admin/lessons/${task.lesson_id}` : '/admin');
  });

  router.post('/admin/lessons/:id/questions', (req, res, { params, body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    // Options and their per-option reasons are collected together so the stored
    // reason list stays position-aligned with the option list - the inline
    // feedback is only correct when "why B" still sits under option B.
    const keys = ['option_a', 'option_b', 'option_c', 'option_d'];
    const reasonKeys = ['reason_a', 'reason_b', 'reason_c', 'reason_d'];
    const options = [];
    const reasons = [];
    for (let i = 0; i < keys.length; i += 1) {
      const opt = String(body[keys[i]] || '').trim();
      if (!opt) continue;
      options.push(opt);
      reasons.push(String(body[reasonKeys[i]] || '').trim());
    }
    if (!options.length || !String(body.prompt || '').trim()) return redirect(res, `/admin/lessons/${Number(params.id)}`);
    // Every provided option needs its note: this is the field that makes the
    // question teach, and the inline feedback renders nothing without it. A
    // missing note is an authoring error, not a silent gap.
    if (reasons.some((r) => !r)) {
      return redirect(res, `/admin/lessons/${Number(params.id)}?err=${encodeURIComponent('Every option needs a “why” note before the question can be added.')}`);
    }
    const correct = Math.min(Math.max(0, Number(body.correct) || 0), options.length - 1);
    run(
      `INSERT INTO questions(lesson_id, prompt, options, correct_index, explanation, option_reasons, position, source)
       VALUES(?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM questions WHERE lesson_id = ?), 'admin')`,
      Number(params.id), String(body.prompt).trim(), JSON.stringify(options), correct,
      String(body.explanation || ''), JSON.stringify(reasons), Number(params.id),
    );
    redirect(res, `/admin/lessons/${Number(params.id)}`);
  });

  router.post('/admin/questions/:id/delete', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const q = get('SELECT * FROM questions WHERE id = ?', Number(params.id));
    run('DELETE FROM questions WHERE id = ?', Number(params.id));
    redirect(res, q ? `/admin/lessons/${q.lesson_id}` : '/admin');
  });
}
