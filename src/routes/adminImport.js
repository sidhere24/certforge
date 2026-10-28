// Bulk content import: stage a whole course file, inspect it, then apply it.
//
// The admin console edits one module, one lesson and one question at a time.
// That is the right shape for correcting a typo and the wrong shape for
// adding a vendor, which arrives as a single course file with a hundred
// questions in it. Opening that file in a form is not possible, and trusting
// it unread is worse.
//
// So the file is *staged* first. The inspector reads it the way the publish
// gates do - a title, modules, lessons that teach, questions whose answer
// exists, no repeated prompts - and reports what it found. Nothing reaches
// the library until an administrator has seen that report and pressed apply.
// The staged row stays afterwards as the record of what was submitted and
// what was said about it.
import { requireAdmin } from '../auth.js';
import { all, get, logAudit, run, tx } from '../db.js';
import { invalidateCourseCache } from '../queries.js';
import { escapeHtml, redirect, sendHtml, slugify } from '../util.js';
import { badge, flashBlock, layout, pageHeader } from '../views.js';

// The house band for a question prompt. Outside it a prompt is a warning, not
// an error: the bank has 12 published prompts below the band and they teach.
const HOUSE_BAND = [200, 280];
const MIN_PROMPT = 20;
const MIN_OPTIONS = 2;
const LESSON_MIN_CHARS = 200;
const MAX_SHOWN = 25;

const asArray = (v) => (Array.isArray(v) ? v : []);
const text = (v) => String(v == null ? '' : v).trim();

// A staged import, read once and reported honestly.
//
// Errors stop an apply: a question whose answer points at option 4 of three is
// not a question. Warnings do not: a prompt below the house band is a prompt
// somebody should improve later, and refusing a whole bank over it would keep
// 200 good questions out of the library.
export function inspectCourse(payload) {
  const errors = [];
  const warnings = [];
  const summary = {
    title: '', slug: '', exam: '', modules: 0, lessons: 0, questions: 0,
    tasks: 0, multiResponse: 0, shortPrompts: 0, duplicates: 0,
  };

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    errors.push('The file must be a JSON object (one course file), not a list or a value.');
    return { errors, warnings, summary };
  }

  const title = text(payload.title);
  if (!title) errors.push('The course has no title.');
  summary.title = title;
  summary.slug = slugify(text(payload.slug) || title);
  summary.exam = text(payload.exam || payload.exam_id);

  const modules = asArray(payload.modules);
  if (!modules.length) errors.push('The course has no modules.');

  const seenPrompts = new Map();
  modules.forEach((m, mi) => {
    const moduleName = `Module ${mi + 1}`;
    if (!text(m?.title)) errors.push(`${moduleName} has no title.`);
    const lessons = asArray(m?.lessons);
    if (!lessons.length) errors.push(`${moduleName} ("${text(m?.title)}") has no lessons.`);

    lessons.forEach((l, li) => {
      const lessonName = `${moduleName} lesson ${li + 1}`;
      const lessonTitle = text(l?.title);
      if (!lessonTitle) errors.push(`${lessonName} has no title.`);
      const body = `${text(l?.content)} ${text(l?.overview)}`.trim();
      if (body.length < LESSON_MIN_CHARS) {
        warnings.push(`${lessonName} ("${lessonTitle || 'untitled'}") is ${body.length} characters of teaching; a lesson needs to teach.`);
      }
      summary.lessons++;
      summary.tasks += asArray(l?.tasks).filter((t) => text(typeof t === 'string' ? t : t?.text)).length;

      const questions = asArray(l?.questions);
      if (!questions.length) warnings.push(`${lessonName} has no questions.`);

      questions.forEach((q, qi) => {
        const qName = `${lessonName} question ${qi + 1}`;
        const prompt = text(q?.prompt);
        const options = asArray(q?.options).map(text);

        if (!prompt) errors.push(`${qName} has no prompt.`);
        else if (prompt.length < MIN_PROMPT) errors.push(`${qName} has a ${prompt.length}-character prompt, which is not a question.`);
        else if (prompt.length < HOUSE_BAND[0] || prompt.length > HOUSE_BAND[1]) {
          summary.shortPrompts++;
          warnings.push(`${qName} is ${prompt.length} characters; the house band is ${HOUSE_BAND[0]}-${HOUSE_BAND[1]}.`);
        }

        if (options.length < MIN_OPTIONS) errors.push(`${qName} has ${options.length} option${options.length === 1 ? '' : 's'}.`);
        if (options.some((o) => !o)) errors.push(`${qName} has an empty option.`);
        if (new Set(options).size !== options.length) errors.push(`${qName} repeats one of its own options.`);

        const correct = Number(q?.correct);
        if (!Number.isInteger(correct) || correct < 0 || correct >= options.length) {
          errors.push(`${qName} points its answer at option ${q?.correct}, which does not exist.`);
        }
        if (!text(q?.explanation)) warnings.push(`${qName} has no explanation.`);
        if (Array.isArray(q?.correct_indices) && q.correct_indices.length > 1) {
          summary.multiResponse++;
          const bad = q.correct_indices.filter((i) => !Number.isInteger(Number(i)) || Number(i) < 0 || Number(i) >= options.length);
          if (bad.length) errors.push(`${qName} marks option ${bad.join(', ')} as correct, which does not exist.`);
        }

        if (prompt) {
          const key = prompt.toLowerCase().replace(/\s+/g, ' ');
          if (seenPrompts.has(key)) {
            summary.duplicates++;
            warnings.push(`${qName} repeats the prompt from ${seenPrompts.get(key)}.`);
          } else {
            seenPrompts.set(key, qName);
          }
        }
        summary.questions++;
      });
    });
    summary.modules++;
  });

  return { errors, warnings, summary };
}

// Turn a staged (already inspected and error-free) file into live content.
// One transaction: a bank that half-lands is worse than one that never did.
function applyCourse(payload) {
  return tx(() => {
    const title = text(payload.title);
    let slug = slugify(text(payload.slug) || title);
    if (get('SELECT 1 AS x FROM courses WHERE slug = ?', slug)) {
      slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
    }

    // A vendor the library has never seen is registered from the file that
    // brought it, so adding a vendor is one step and not two. An exam row
    // that already exists is never overwritten.
    const examCode = text(payload.exam || payload.exam_id);
    if (examCode && !get('SELECT 1 AS x FROM exams WHERE id = ?', examCode)) {
      run(
        `INSERT INTO exams(id, short_code, name, description, position)
         VALUES(?, ?, ?, '', (SELECT COALESCE(MAX(position), 0) + 1 FROM exams))`,
        examCode, examCode, title,
      );
    }

    const courseInfo = run(
      `INSERT INTO courses(slug, exam_id, title, summary, description, published, position)
       VALUES(?, ?, ?, ?, ?, 1, (SELECT COALESCE(MAX(position), 0) + 1 FROM courses))`,
      slug, examCode || null, title, text(payload.summary), text(payload.description),
    );
    const courseId = Number(courseInfo.lastInsertRowid);

    asArray(payload.modules).forEach((m, mi) => {
      const moduleInfo = run(
        'INSERT INTO modules(course_id, position, title, summary) VALUES(?, ?, ?, ?)',
        courseId, mi + 1, text(m?.title), text(m?.summary),
      );
      const moduleId = Number(moduleInfo.lastInsertRowid);

      asArray(m?.lessons).forEach((l, li) => {
        const lessonInfo = run(
          `INSERT INTO lessons(module_id, source_key, position, title, overview, content, doc_url, doc_label, est_minutes, interview)
           VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          moduleId, text(l?.source_key) || null, li + 1, text(l?.title), text(l?.overview), text(l?.content),
          text(l?.doc_url) || null, text(l?.doc_label) || null,
          Number.isFinite(Number(l?.est_minutes)) ? Number(l.est_minutes) : null,
          JSON.stringify(asArray(l?.interview)),
        );
        const lessonId = Number(lessonInfo.lastInsertRowid);

        asArray(l?.tasks).forEach((t, ti) => {
          const taskText = text(typeof t === 'string' ? t : t?.text);
          if (taskText) run('INSERT INTO lesson_tasks(lesson_id, position, text) VALUES(?, ?, ?)', lessonId, ti + 1, taskText);
        });

        asArray(l?.questions).forEach((q, qi) => {
          const multi = asArray(q?.correct_indices).map(Number).filter((n) => Number.isInteger(n));
          run(
            `INSERT INTO questions(lesson_id, position, prompt, options, correct_index, correct_indices, difficulty, explanation, option_reasons, source)
             VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            lessonId, qi + 1, text(q?.prompt), JSON.stringify(asArray(q?.options).map(text)),
            Number(q?.correct) || 0, JSON.stringify(multi.length > 1 ? multi : []),
            Number.isFinite(Number(q?.difficulty)) ? Number(q.difficulty) : 3,
            text(q?.explanation), JSON.stringify(asArray(q?.optionReasons)), text(q?.source) || 'import',
          );
        });
      });
    });

    return { courseId, slug };
  });
}




function reportOf(row) {
  try { return JSON.parse(row.report || '{}'); } catch { return {}; }
}

function queueRow(row) {
  const report = reportOf(row);
  const s = report.summary || {};
  const state = row.status === 'applied' ? badge('Applied', 'ok')
    : row.status === 'discarded' ? badge('Discarded', 'neutral')
      : badge('Staged', 'warn');
  const counts = `${s.modules || 0} modules · ${s.lessons || 0} lessons · ${s.questions || 0} questions`;
  const errs = report.errors?.length || 0;
  const warns = report.warnings?.length || 0;
  return `<tr>
    <td>${state}</td>
    <td>${escapeHtml(s.title || '(untitled)')}<div class="muted small mono">${escapeHtml(row.course_id ? `course #${row.course_id}` : String(row.created_at || '').slice(0, 16))}</div></td>
    <td class="small">${escapeHtml(counts)}</td>
    <td class="small">${errs ? `${errs} error${errs === 1 ? '' : 's'}` : 'no errors'}${warns ? ` · ${warns} warning${warns === 1 ? '' : 's'}` : ''}</td>
    <td class="small">${row.status === 'staged' ? `<form method="post" action="/admin/import/${row.id}/apply" class="inline">
        <button class="btn btn-primary btn-sm" type="submit"${errs ? ' disabled' : ''}>Apply</button>
      </form>
      <form method="post" action="/admin/import/${row.id}/discard" class="inline">
        <button class="btn btn-ghost btn-sm" type="submit">Discard</button>
      </form>` : ''}</td>
  </tr>`;
}

function reportBlock(row) {
  const report = reportOf(row);
  const s = report.summary || {};
  const list = (items, strong = false) => (items?.length
    ? `<ul class="check-list">${items.slice(0, MAX_SHOWN).map((m) => `<li>${strong ? `<strong>${escapeHtml(m)}</strong>` : escapeHtml(m)}</li>`).join('')}</ul>
       ${items.length > MAX_SHOWN ? `<p class="muted small">and ${items.length - MAX_SHOWN} more, all in the stored report.</p>` : ''}`
    : '');
  return `<section class="panel">
    <div class="panel-row">
      <h2>${escapeHtml(s.title || '(untitled)')}</h2>
      <span class="muted small">staged ${escapeHtml(String(row.created_at || '').slice(0, 16))}</span>
    </div>
    <p class="muted small">${s.modules || 0} modules · ${s.lessons || 0} lessons · ${s.questions || 0} questions
      · ${s.tasks || 0} study tasks · ${s.multiResponse || 0} multiple-response${s.duplicates ? ` · ${s.duplicates} repeated prompt${s.duplicates === 1 ? '' : 's'}` : ''}</p>
    ${report.errors?.length
      ? `<h3 class="mini-head">Errors — these block an apply</h3>${list(report.errors, true)}`
      : '<p class="muted small">No errors. Apply publishes the file as a course.</p>'}
    ${report.warnings?.length ? `<h3 class="mini-head">Warnings</h3>${list(report.warnings)}` : ''}
  </section>`;
}

export function registerAdminImportRoutes(router) {
  router.get('/admin/import', (req, res) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const url = new URL(req.url, 'http://localhost');
    const staged = url.searchParams.get('staged');
    const rows = all('SELECT * FROM content_imports ORDER BY id DESC LIMIT 50');
    const focus = staged ? get('SELECT * FROM content_imports WHERE id = ?', Number(staged)) : null;

    const content = `
      ${pageHeader('Bulk import', 'Paste a course file, read what the gates would say about it, then apply it. Nothing goes live before you press apply.', '<a class="btn btn-ghost" href="/admin">Back to the console</a>')}
      ${flashBlock(url.searchParams.get('ok'), url.searchParams.get('err'))}
      <section class="panel">
        <h2>Stage a course file</h2>
        <p class="muted small">The shape is the seed file the library is built from: a title, an optional
          exam code and slug, then modules, each with lessons, each with tasks and questions. The inspector
          checks the things the publish gates check. An exam code the library has never seen is registered
          from the file that brought it.</p>
        <form method="post" action="/admin/import" class="stack">
          <textarea name="payload" rows="14" class="mono" placeholder='{ "title": "…", "exam": "AZ-104", "modules": [ … ] }' aria-label="Course file JSON"></textarea>
          <button class="btn btn-primary" type="submit">Inspect and stage</button>
        </form>
      </section>
      ${focus ? reportBlock(focus) : ''}
      <section class="panel">
        <h2>The queue</h2>
        <p class="muted small">Every staged file, what the inspector said about it, and what became of it.</p>
        ${rows.length
      ? `<table class="table compact">
          <thead><tr><th>State</th><th>File</th><th>Content</th><th>Inspection</th><th></th></tr></thead>
          <tbody>${rows.map(queueRow).join('\n')}</tbody>
        </table>`
      : '<p class="muted">Nothing staged yet.</p>'}
      </section>`;

    sendHtml(res, layout({ title: 'Bulk import', user, active: 'admin', content }));
  });

  router.post('/admin/import', (req, res, { body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;

    let payload;
    try {
      payload = JSON.parse(String(body.payload || ''));
    } catch (err) {
      return redirect(res, `/admin/import?err=${encodeURIComponent(`That is not valid JSON: ${err.message}`)}`);
    }

    const report = inspectCourse(payload);
    const info = run(
      'INSERT INTO content_imports(kind, status, payload, report, created_by) VALUES(?, ?, ?, ?, ?)',
      'course', 'staged', JSON.stringify(payload), JSON.stringify(report), user.id,
    );
    logAudit({
      actorId: user.id, actorEmail: user.email, action: 'content.import_staged',
      target: `import:${Number(info.lastInsertRowid)}`,
      meta: { title: report.summary.title, questions: report.summary.questions, errors: report.errors.length, warnings: report.warnings.length },
    });
    redirect(res, `/admin/import?staged=${Number(info.lastInsertRowid)}`);
  });

  router.post('/admin/import/:id/apply', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const row = get('SELECT * FROM content_imports WHERE id = ?', Number(params.id));
    if (!row || row.status !== 'staged') {
      return redirect(res, `/admin/import?err=${encodeURIComponent('That import is not staged any more.')}`);
    }
    let payload;
    try {
      payload = JSON.parse(row.payload);
    } catch {
      return redirect(res, `/admin/import?err=${encodeURIComponent('The staged file could not be read back.')}`);
    }

    // Inspected again at apply time rather than trusting the stored report:
    // the library may have changed between staging and applying, and the
    // answer that decides whether this lands should be given now.
    const report = inspectCourse(payload);
    if (report.errors.length) {
      run('UPDATE content_imports SET report = ? WHERE id = ?', JSON.stringify(report), row.id);
      return redirect(res, `/admin/import?staged=${row.id}&err=${encodeURIComponent('The file still has errors, so it was not applied.')}`);
    }

    let applied;
    try {
      applied = applyCourse(payload);
    } catch (err) {
      return redirect(res, `/admin/import?staged=${row.id}&err=${encodeURIComponent(`Apply failed: ${err.message}`)}`);
    }

    run(
      "UPDATE content_imports SET status = 'applied', course_id = ?, applied_at = datetime('now') WHERE id = ?",
      applied.courseId, row.id,
    );
    // The catalogue caches its rows. The administrator is about to look at the
    // course they just published, so the cache is dropped rather than waited out.
    invalidateCourseCache();
    logAudit({
      actorId: user.id, actorEmail: user.email, action: 'content.import_applied',
      target: `course:${applied.courseId}`,
      meta: { import: row.id, slug: applied.slug, questions: report.summary.questions },
    });
    redirect(res, `/admin/import?ok=${encodeURIComponent(`Applied: ${report.summary.questions} questions in ${report.summary.lessons} lessons.`)}`);
  });

  router.post('/admin/import/:id/discard', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    run("UPDATE content_imports SET status = 'discarded' WHERE id = ? AND status = 'staged'", Number(params.id));
    logAudit({ actorId: user.id, actorEmail: user.email, action: 'content.import_discarded', target: `import:${params.id}` });
    redirect(res, '/admin/import?ok=Discarded.');
  });
}
