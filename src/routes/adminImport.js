// Admin: importing a course file.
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

export function registerAdminImportRoutes(router) {
  // ---- bulk course import ------------------------------------------------------
  // JSON-only import: the admin pastes course JSON into a textarea, the server
  // validates it, shows a preview, and imports on confirm. No multipart
  // parsing needed - the app has no multipart body handler.
  router.get('/admin/import', (req, res) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const exams = listExams().map((e) => `<option value="${escapeHtml(e.id)}">${escapeHtml(e.short_code)} — ${escapeHtml(e.name)}</option>`).join('');
    const content = `
      ${pageHeader('Bulk import course', 'Import a course from JSON. Paste the JSON below, preview what will be created, then confirm.')}
      <section class="panel">
        <h2>Import JSON</h2>
        <p class="muted small">Paste a course export JSON. The preview shows what will be created - nothing is written until you confirm.</p>
        <form method="post" action="/admin/import/preview" class="stack panel">
          <label>Course JSON<textarea name="json" rows="20" required placeholder='{"course": {"title": "...", ...}, "modules": [...]}'></textarea></label>
          <label class="checkbox"><input type="checkbox" name="dry_run" value="1" checked> Dry run only (preview, do not write)</label>
          <button class="btn btn-primary" type="submit">Preview import</button>
        </form>
      </section>
      <section class="panel">
        <h2>JSON format</h2>
        <pre class="code small">{
  "course": {
    "title": "SC-300: Identity and Access Administrator",
    "slug": "sc-300-identity",
    "summary": "One-line description",
    "description": "Full description",
    "exam_id": "SC-300",
    "published": true,
    "workload_hours": 40
  },
  "modules": [
    {
      "title": "Domain 1: Implement identity",
      "summary": "Module summary",
      "lessons": [
        {
          "title": "Entra Tenant",
          "overview": "Lesson overview",
          "content": "Lesson body",
          "video_url": "https://youtube.com/watch?v=abc",
          "doc_url": "https://learn.microsoft.com/",
          "doc_label": "Microsoft docs",
          "est_minutes": 60,
          "tasks": ["Understand tenants", "Configure RBAC"],
          "questions": [
            {
              "prompt": "What is a tenant?",
              "options": ["A directory", "A VM", "A subnet", "A region"],
              "correct_index": 0,
              "explanation": "A tenant is a directory.",
              "difficulty": 2,
              "option_reasons": ["Correct.", "Wrong.", "Wrong.", "Wrong."]
            }
          ]
        }
      ]
    }
  ]
}</pre>
      </section>`;
    adminShell(res, req, user, 'Bulk import', content);
  });

  router.post('/admin/import/preview', async (req, res, { body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const url = new URL(req.url, 'http://localhost');
    const dryRun = body.dry_run === '1';
    let json;
    try { json = JSON.parse(String(body.json || '')); } catch {
      return redirect(res, '/admin/import?err=' + encodeURIComponent('Invalid JSON.'));
    }

    const result = validateImportJson(json);
    if (!result.ok) {
      return redirect(res, '/admin/import?err=' + encodeURIComponent(result.error));
    }

    let examName = null;
    if (json.course.exam_id) {
      const exam = get('SELECT id, short_code, name FROM exams WHERE id = ?', json.course.exam_id);
      if (!exam) {
        return redirect(res, '/admin/import?err=' + encodeURIComponent(`Exam "${json.course.exam_id}" not found.`));
      }
      examName = `${exam.short_code} — ${exam.name}`;
    }

    const counts = {
      modules: json.modules.length,
      lessons: json.modules.reduce((a, m) => a + (m.lessons.length || 0), 0),
      questions: json.modules.reduce((a, m) => a + (m.lessons || []).reduce((b, l) => b + (l.questions.length || 0), 0), 0),
    };

    const preview = `
      <section class="panel">
        <h2>Import preview</h2>
        <p class="muted small">${dryRun ? 'Dry run - nothing will be written.' : 'Ready to import. Confirm below to write to the database.'}</p>
        <table class="table compact">
          <tr><td><strong>Course</strong></td><td>${escapeHtml(json.course.title || '(untitled)')}</td></tr>
          <tr><td><strong>Slug</strong></td><td>${escapeHtml(json.course.slug || 'auto-generated')}</td></tr>
          <tr><td><strong>Exam</strong></td><td>${examName || '— none —'}</td></tr>
          <tr><td><strong>Published</strong></td><td>${json.course.published ? 'Yes' : 'No'}</td></tr>
          <tr><td><strong>Modules</strong></td><td class="mono">${counts.modules}</td></tr>
          <tr><td><strong>Lessons</strong></td><td class="mono">${counts.lessons}</td></tr>
          <tr><td><strong>Questions</strong></td><td class="mono">${counts.questions}</td></tr>
        </table>
        <form method="post" action="/admin/import/confirm" class="stack">
          <input type="hidden" name="json" value="${escapeHtml(String(body.json))}">
          <input type="hidden" name="dry_run" value="0">
          <p class="muted small">This will write ${counts.modules} modules, ${counts.lessons} lessons and ${counts.questions} questions to the database.</p>
          <button class="btn btn-primary" type="submit">Confirm import (write to database)</button>
          <a class="btn btn-ghost" href="/admin/import">Start over</a>
        </form>
      </section>`;

    const content = `
      ${pageHeader('Bulk import course', 'Preview what will be created.')}
      ${flashBlock(url.searchParams.get('ok'), url.searchParams.get('err'))}
      ${preview}`;
    adminShell(res, req, user, 'Import preview', content);
  });

  router.post('/admin/import/confirm', async (req, res, { body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const dryRun = body.dry_run === '1';
    let json;
    try { json = JSON.parse(String(body.json || '')); } catch {
      return redirect(res, '/admin/import?err=' + encodeURIComponent('Invalid JSON.'));
    }

    const result = validateImportJson(json);
    if (!result.ok) {
      return redirect(res, '/admin/import?err=' + encodeURIComponent(result.error));
    }

    if (dryRun) {
      return redirect(res, '/admin/import?ok=' + encodeURIComponent('Dry run complete. Confirm below to write.'));
    }

    const counts = {
      modules: json.modules.length,
      lessons: json.modules.reduce((a, m) => a + (m.lessons.length || 0), 0),
      questions: json.modules.reduce((a, m) => a + (m.lessons || []).reduce((b, l) => b + (l.questions.length || 0), 0), 0),
    };

    try {
      const courseId = tx(() => {
        let slug = json.course.slug || slugify(json.course.title || 'course');
        if (get('SELECT 1 AS x FROM courses WHERE slug = ?', slug)) slug += '-' + Date.now().toString(36).slice(-4);
        const courseInfo = run(
          `INSERT INTO courses(slug, exam_id, title, summary, description, published, workload_hours, created_by, position)
           VALUES(?, ?, ?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM courses))`,
          slug, json.course.exam_id || null, String(json.course.title || ''),
          String(json.course.summary || ''), String(json.course.description || ''),
          json.course.published ? 1 : 0, json.course.workload_hours || null, user.id,
        );
        const cid = Number(courseInfo.lastInsertRowid);

        let modulePos = 0;
        for (const m of json.modules || []) {
          modulePos += 1;
          const modInfo = run(
            `INSERT INTO modules(course_id, title, summary, position) VALUES(?, ?, ?, ?)`,
            cid, String(m.title || ''), String(m.summary || ''), modulePos,
          );
          const moduleId = Number(modInfo.lastInsertRowid);

          let lessonPos = 0;
          for (const l of m.lessons || []) {
            lessonPos += 1;
            const lessonInfo = run(
              `INSERT INTO lessons(module_id, title, overview, content, video_url, doc_url, doc_label, est_minutes, position)
               VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              moduleId, String(l.title || ''), String(l.overview || ''), String(l.content || ''),
              String(l.video_url || '') || null, String(l.doc_url || '') || null, String(l.doc_label || '') || null,
              l.est_minutes ? Number(l.est_minutes) : null, lessonPos,
            );
            const lessonId = Number(lessonInfo.lastInsertRowid);

            let taskPos = 0;
            for (const t of l.tasks || []) {
              taskPos += 1;
              run(
                `INSERT INTO lesson_tasks(lesson_id, text, position) VALUES(?, ?, ?)`,
                lessonId, String(t || ''), taskPos,
              );
            }

            let qPos = 0;
            for (const q of l.questions || []) {
              qPos += 1;
              const options = Array.isArray(q.options) ? q.options : [];
              const correct = Math.min(Math.max(0, Number(q.correct_index) || 0), options.length > 0 ? options.length - 1 : 0);
              run(
                `INSERT INTO questions(lesson_id, prompt, options, correct_index, explanation, difficulty, option_reasons, position, source)
                 VALUES(?, ?, ?, ?, ?, ?, ?, ?, 'import')`,
                lessonId, String(q.prompt || ''), JSON.stringify(options), correct,
                String(q.explanation || ''), Number(q.difficulty) || 3,
                JSON.stringify(Array.isArray(q.option_reasons) ? q.option_reasons : []), qPos,
              );
            }
          }
        }
        return cid;
      });

      logAudit({
        actorId: user.id, actorEmail: user.email, action: 'admin.course_imported',
        target: `course:${courseId}`, meta: { title: json.course.title, modules: counts.modules, lessons: counts.lessons, questions: counts.questions },
      });

      redirect(res, `/admin/courses/${courseId}?ok=${encodeURIComponent(`Course imported: ${counts.modules} modules, ${counts.lessons} lessons, ${counts.questions} questions.`)}`);
    } catch (err) {
      logAudit({ actorId: user.id, actorEmail: user.email, action: 'admin.course_import_failed', target: 'import', meta: { error: String(err?.message || err) } });
      redirect(res, '/admin/import?err=' + encodeURIComponent('Import failed: ' + String(err?.message || err)));
    }
  });
}

function validateImportJson(json) {
  if (!json || typeof json !== 'object') return { ok: false, error: 'JSON must be an object.' };
  if (!json.course || typeof json.course !== 'object') return { ok: false, error: 'Missing "course" object.' };
  if (!json.course.title || !String(json.course.title).trim()) return { ok: false, error: 'Course title is required.' };
  if (!Array.isArray(json.modules)) return { ok: false, error: '"modules" must be an array.' };
  if (json.modules.length === 0) return { ok: false, error: 'At least one module is required.' };

  for (const m of json.modules) {
    if (!m.title || !String(m.title).trim()) return { ok: false, error: 'Module title is required.' };
    if (!Array.isArray(m.lessons)) return { ok: false, error: `Module "${m.title}" must have a "lessons" array.` };
    if (m.lessons.length === 0) return { ok: false, error: `Module "${m.title}" needs at least one lesson.` };

    for (const l of m.lessons) {
      if (!l.title || !String(l.title).trim()) return { ok: false, error: 'Lesson title is required.' };
      if (!Array.isArray(l.questions)) return { ok: false, error: `Lesson "${l.title}" must have a "questions" array.` };

      for (const q of l.questions) {
        if (!q.prompt || !String(q.prompt).trim()) return { ok: false, error: 'Question prompt is required.' };
        if (!Array.isArray(q.options) || q.options.length < 2) return { ok: false, error: `Question "${String(q.prompt).slice(0, 40)}…" needs at least 2 options.` };
        const correct = Number(q.correct_index);
        if (!Number.isInteger(correct) || correct < 0 || correct >= q.options.length) return { ok: false, error: `Question "${String(q.prompt).slice(0, 40)}…" has an invalid correct_index.` };
      }
    }
  }

  return { ok: true };
}
