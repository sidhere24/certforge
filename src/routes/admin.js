// Admin console: manage courses, modules, lessons, tasks, questions and users.

import { approveUser, requireAdmin, setPassword, setUserStatus } from '../auth.js';
import { all, get, getDb, logAudit, recentAudit, run, tx } from '../db.js';
import { fulfillOrder, PLANS, refundOrder } from '../pricing.js';
import { clientIp, rateSummary } from '../ratelimit.js';
import { getCourse, getLesson, lessonQuestions, lessonTasks, listCourses, listExams } from '../queries.js';
import { REGISTRATION_LABELS, REGISTRATION_MODES, getRegistrationMode, setRegistrationMode } from '../settings.js';
import { escapeHtml, redirect, sendHtml, slugify } from '../util.js';
import { badge, emptyState, flashBlock, layout, pageHeader, statusBadge, assetVersion } from '../views.js';
import { snapshot } from '../metrics.js';

function adminShell(res, req, user, title, content, active = 'admin') {
  sendHtml(res, layout({ title, user, active, content }));
}

export function registerAdminRoutes(router) {
  // Machine-readable health for the operator: per-route percentiles plus the
  // product counts /healthz cannot carry. Admin-only, JSON, never cached.
  router.get('/metrics', (req, res) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const product = get(`SELECT
        (SELECT COUNT(*) FROM users) AS users,
        (SELECT COUNT(*) FROM courses) AS courses,
        (SELECT COUNT(*) FROM lessons) AS lessons,
        (SELECT COUNT(*) FROM questions) AS questions,
        (SELECT COUNT(*) FROM flashcards) AS flashcards,
        (SELECT COUNT(*) FROM enrollments) AS enrollments,
        (SELECT COUNT(*) FROM practice_attempts) AS practiceAttempts,
        (SELECT COUNT(*) FROM practice_attempts WHERE kind = 'mock') AS mockAttempts,
        (SELECT COUNT(*) FROM orders WHERE status = 'paid') AS paidOrders`);
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
      .end(JSON.stringify({ ...snapshot(), product }, null, 2));
  });

  // ---- overview ---------------------------------------------------------------
  router.get('/admin', (req, res) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const url = new URL(req.url, 'http://localhost');
    const courses = listCourses({ publishedOnly: false });
    const users = all('SELECT id, email, name, role, status, created_at, last_seen_at FROM users ORDER BY id');
    const pending = users.filter((u) => u.status === 'pending');
    const counts = get(`SELECT
        (SELECT COUNT(*) FROM courses) AS courses,
        (SELECT COUNT(*) FROM lessons) AS lessons,
        (SELECT COUNT(*) FROM questions) AS questions,
        (SELECT COUNT(*) FROM users) AS users,
        (SELECT COUNT(*) FROM flashcards) AS flashcards`);
    const registrationMode = getRegistrationMode();

    const courseRows = courses.map((c) => `
      <tr>
        <td><a href="/admin/courses/${c.id}">${escapeHtml(c.title)}</a></td>
        <td>${c.published ? badge('Published', 'ok') : badge('Draft', 'neutral')}</td>
        <td class="mono">${c.module_count}/${c.lesson_count}/${c.question_count}</td>
        <td><a class="btn btn-ghost btn-sm" href="/admin/courses/${c.id}">Edit</a></td>
      </tr>`).join('\n');

    const userRows = users.map((u) => {
      const isSelf = u.id === user.id;
      return `
      <tr>
        <td>${escapeHtml(u.name || '—')}<div class="muted small">${escapeHtml(u.email)}</div></td>
        <td>${badge(u.role, u.role === 'admin' ? 'exam' : 'neutral')} ${statusBadge(u.status)}</td>
        <td class="muted small">${escapeHtml(u.last_seen_at || 'never')}</td>
        <td class="admin-actions">
          ${!isSelf ? `<form method="post" action="/admin/users/${u.id}/role" class="inline">
            <input type="hidden" name="role" value="${u.role === 'admin' ? 'learner' : 'admin'}">
            <button class="btn btn-ghost btn-sm" type="submit">Make ${u.role === 'admin' ? 'learner' : 'admin'}</button>
          </form>` : '<span class="badge badge-neutral">Current account</span>'}
          ${!isSelf && u.status === 'active' ? `<form method="post" action="/admin/users/${u.id}/status" class="inline">
            <input type="hidden" name="status" value="suspended">
            <button class="btn btn-ghost btn-sm" type="submit">Suspend</button>
          </form>` : ''}
          ${!isSelf && u.status === 'suspended' ? `<form method="post" action="/admin/users/${u.id}/status" class="inline">
            <input type="hidden" name="status" value="active">
            <button class="btn btn-ghost btn-sm" type="submit">Reactivate</button>
          </form>` : ''}
          ${!isSelf ? `<form method="post" action="/admin/users/${u.id}/password" class="inline">
            <input type="password" name="password" minlength="8" maxlength="200" placeholder="new password" required style="max-width:150px">
            <button class="btn btn-ghost btn-sm" type="submit">Set password</button>
          </form>` : ''}
          ${u.id !== user.id ? `<form method="post" action="/admin/users/${u.id}/delete" class="inline" data-confirm="Delete this user and all their progress?"><button class="btn btn-danger btn-sm" type="submit">Delete</button></form>` : ''}
        </td>
      </tr>`;
    }).join('\n');

    const pendingPanel = pending.length ? `
      <section class="panel">
        <h2>Pending approvals <span class="badge badge-warn">${pending.length}</span></h2>
        <table class="table compact"><thead><tr><th>User</th><th>Requested</th><th></th></tr></thead><tbody>
          ${pending.map((u) => `
            <tr>
              <td>${escapeHtml(u.name || '—')}<div class="muted small">${escapeHtml(u.email)}</div></td>
              <td class="muted small">${escapeHtml(u.created_at)}</td>
              <td class="admin-actions">
                <form method="post" action="/admin/users/${u.id}/approve" class="inline"><button class="btn btn-primary btn-sm" type="submit">Approve</button></form>
                <form method="post" action="/admin/users/${u.id}/delete" class="inline" data-confirm="Reject and delete this request?"><button class="btn btn-danger btn-sm" type="submit">Reject</button></form>
              </td>
            </tr>`).join('\n')}
        </tbody></table>
      </section>` : '';

    const modeOptions = REGISTRATION_MODES.map((m) =>
      `<option value="${m}" ${registrationMode === m ? 'selected' : ''}>${escapeHtml(REGISTRATION_LABELS[m])}</option>`).join('');

    const recentSecurity = recentAudit({ limit: 8 });
    const auditPanel = `
      <section class="panel">
        <div class="panel-row">
          <h2>Security log</h2>
          <a class="btn btn-ghost btn-sm" href="/admin/security">View all</a>
        </div>
        ${recentSecurity.length
          ? `<table class="table compact"><thead><tr><th>When</th><th>Action</th><th>Actor</th></tr></thead><tbody>
              ${recentSecurity.map((r) => `<tr>
                <td class="muted small">${escapeHtml(String(r.at).slice(5, 19))}</td>
                <td class="small">${escapeHtml(r.action)}</td>
                <td class="small">${escapeHtml(r.actor_email || '—')}</td>
              </tr>`).join('\n')}
            </tbody></table>`
          : '<p class="muted">Nothing logged yet.</p>'}
      </section>`;

    // The booking clicks. Every click on a "Book the exam" button is recorded,
    // and this is where the operator sees which exams actually send a learner
    // to a registration - and how many of those clicks carry an affiliate id.
    const clickRows = all(
      `SELECT exam_id, kind, via, COUNT(*) AS n, MAX(at) AS last_at
         FROM exam_link_clicks GROUP BY exam_id, kind, via ORDER BY n DESC LIMIT 12`,
    );
    const clickTotals = get(
      `SELECT COUNT(*) AS n, COUNT(DISTINCT exam_id) AS exams FROM exam_link_clicks`,
    );
    const affiliateRows = all(
      `SELECT exam_id, network, affiliate_id FROM exam_links
        WHERE affiliate_url IS NOT NULL ORDER BY exam_id`,
    );

    // The verdict. How many mocks have been taken, and how many of them
    // reached the vendor's mark - the first number in this product that says
    // whether the thing being sold works.
    const mockStats = get(
      `SELECT COUNT(*) AS mocks,
              COUNT(DISTINCT user_id) AS learners,
              SUM(CASE WHEN score * 100.0 / total >= 70 THEN 1 ELSE 0 END) AS above70
         FROM practice_attempts WHERE kind = 'mock'`,
    );
    const orderStats = get(
      `SELECT COUNT(*) AS orders,
              COALESCE(SUM(amount_minor), 0) AS total_minor,
              SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid
         FROM orders`,
    );
    const entitlementStats = get('SELECT COUNT(*) AS n FROM entitlements');
    const verdictPanel = `
      <section class="panel">
        <h2>The verdict and the business</h2>
        <div class="stat-row">
          <div class="stat"><div class="stat-value">${mockStats?.mocks || 0}</div><div class="stat-label">Mocks taken</div></div>
          <div class="stat"><div class="stat-value">${mockStats?.learners || 0}</div><div class="stat-label">Learners</div></div>
          <div class="stat"><div class="stat-value">${mockStats?.above70 || 0}</div><div class="stat-label">At or above 70%</div></div>
          <div class="stat"><div class="stat-value">${orderStats?.orders || 0}</div><div class="stat-label">Orders</div></div>
          <div class="stat"><div class="stat-value">${entitlementStats?.n || 0}</div><div class="stat-label">Entitlements</div></div>
        </div>
        <p class="muted small">A mock is a timed, blueprint-weighted set scored against the vendor's own pass mark. "At or above 70%" is a rough count - the real pass mark is per exam.</p>
      </section>`;

    const bookingPanel = `
      <section class="panel">
        <div class="panel-row">
          <h2>Exam bookings</h2>
          <span class="muted small">${clickTotals?.n || 0} click${clickTotals?.n === 1 ? '' : 's'} across ${clickTotals?.exams || 0} exam${clickTotals?.exams === 1 ? '' : 's'}</span>
        </div>
        <p class="muted small">The clicks on the "Book the exam" button, per exam. A click is a learner who reached the exam provider's booking page - it is not a sale, and it is not a registration.</p>
        ${clickRows.length
      ? `<table class="table compact"><thead><tr><th>Exam</th><th>Button</th><th>Via</th><th>Clicks</th><th>Last</th></tr></thead><tbody>
              ${clickRows.map((r) => `<tr>
                <td class="small">${escapeHtml(r.exam_id || '—')}</td>
                <td class="small">${escapeHtml(r.kind)}</td>
                <td class="small">${escapeHtml(r.via)}</td>
                <td class="mono">${r.n}</td>
                <td class="muted small">${escapeHtml(String(r.last_at || '').slice(5, 16))}</td>
              </tr>`).join('\n')}
            </tbody></table>`
      : '<p class="muted">No clicks yet.</p>'}
        <p class="muted small" style="margin-top:.7rem">
          Affiliate links set: ${affiliateRows.length ? affiliateRows.map((r) => `${escapeHtml(r.exam_id)} (${escapeHtml(r.network || 'network not named')})`).join(' · ') : 'none'}.
          Until an affiliate relationship exists, every button goes to the vendor's own booking page and the disclosure on the page is true.
        </p>
      </section>`;

    const content = `
      ${pageHeader('Admin', 'Manage content and people.', '<a class="btn btn-primary" href="/admin/courses/new">New course</a>')}
      <div class="panel">
        <p class="muted small">
          <a href="/admin/people">The learners dashboard</a> - who is using the site, how ready they are, and what they are telling us is wrong.
          &nbsp;·&nbsp; <a href="/admin/funnel">Learning funnel</a>
          &nbsp;·&nbsp; <a href="/admin/feedback">The feedback queue</a>
          &nbsp;·&nbsp; <a href="/admin/orders">Orders</a>
          &nbsp;·&nbsp; <a href="/admin/import">Bulk import course</a>
        </p>
      </div>
      ${flashBlock(url.searchParams.get('ok'), url.searchParams.get('err'))}
      <div class="stat-row">
        <div class="stat"><div class="stat-value">${counts.courses}</div><div class="stat-label">Courses</div></div>
        <div class="stat"><div class="stat-value">${counts.lessons}</div><div class="stat-label">Lessons</div></div>
        <div class="stat"><div class="stat-value">${counts.questions}</div><div class="stat-label">Questions</div></div>
        <div class="stat"><div class="stat-value">${counts.flashcards}</div><div class="stat-label">Flashcards</div></div>
        <div class="stat"><div class="stat-value">${counts.users}</div><div class="stat-label">Users</div></div>
      </div>
      ${pendingPanel}
      ${verdictPanel}
      ${bookingPanel}
      <section class="panel">
        <h2>Registration</h2>
        <form method="post" action="/admin/settings/registration" class="inline-form">
          <select name="mode">${modeOptions}</select>
          <button class="btn btn-primary btn-sm" type="submit">Save</button>
        </form>
        <p class="muted small">Controls whether new accounts are usable immediately, queued for your approval, or disabled entirely.</p>
      </section>
      <section class="panel">
        <h2>Courses</h2>
        <table class="table compact"><thead><tr><th>Title</th><th>Status</th><th>Mod/Les/Q</th><th></th></tr></thead><tbody>${courseRows}</tbody></table>
      </section>
      <section class="panel">
        <h2>Users</h2>
        <table class="table compact"><thead><tr><th>User</th><th>Role / status</th><th>Last seen</th><th></th></tr></thead><tbody>${userRows}</tbody></table>
      </section>
      ${auditPanel}
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;
    adminShell(res, req, user, 'Admin', content);
  });

  // ---- learning funnel ----------------------------------------------------------
  // The five numbers that matter, per ISO week, straight off the tables.
  // No instrumentation is added; this reads what the app already writes.
  router.get('/admin/funnel', (req, res) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const weeks = all(`
      WITH RECURSIVE series(n) AS (SELECT 0 UNION ALL SELECT n + 1 FROM series WHERE n < 11)
      SELECT strftime('%Y-W%W', datetime('now', '-' || n || ' weeks')) AS week
      FROM series ORDER BY week`);
    const signups = new Map(all("SELECT strftime('%Y-W%W', created_at) AS wk, COUNT(*) AS n FROM users GROUP BY wk").map((r) => [r.wk, r.n]));
    const enrolls = new Map(all("SELECT strftime('%Y-W%W', created_at) AS wk, COUNT(*) AS n FROM enrollments GROUP BY wk").map((r) => [r.wk, r.n]));
    const quizzers = new Map(all("SELECT strftime('%Y-W%W', created_at) AS wk, COUNT(DISTINCT user_id) AS n FROM quiz_attempts GROUP BY wk").map((r) => [r.wk, r.n]));
    const mocks = new Map(all("SELECT strftime('%Y-W%W', created_at) AS wk, COUNT(*) AS n FROM practice_attempts WHERE kind='practice' GROUP BY wk").map((r) => [r.wk, r.n]));
    const revenue = new Map(all("SELECT strftime('%Y-W%W', COALESCE(paid_at, created_at)) AS wk, COUNT(*) AS n, COALESCE(SUM(amount_minor),0) AS total FROM orders WHERE status='paid' GROUP BY wk").map((r) => [r.wk, r]));
    const totals = {
      signups: all('SELECT COUNT(*) AS n FROM users')[0]?.n || 0,
      enrolls: all('SELECT COUNT(*) AS n FROM enrollments')[0]?.n || 0,
      quizzers: all('SELECT COUNT(DISTINCT user_id) AS n FROM quiz_attempts')[0]?.n || 0,
      mocks: all("SELECT COUNT(*) AS n FROM practice_attempts")[0]?.n || 0,
      paid: all("SELECT COUNT(*) AS n FROM orders WHERE status='paid'")[0]?.n || 0,
      revenue: all("SELECT COALESCE(SUM(amount_minor),0) AS s FROM orders WHERE status='paid'")[0]?.s || 0,
    };
    const rows = weeks.map(({ week }) => `
      <tr>
        <td class="mono">${escapeHtml(week)}</td>
        <td>${signups.get(week) || 0}</td>
        <td>${enrolls.get(week) || 0}</td>
        <td>${quizzers.get(week) || 0}</td>
        <td>${mocks.get(week) || 0}</td>
        <td>${revenue.get(week)?.n || 0}</td>
        <td class="mono">${((revenue.get(week)?.total || 0) / 100).toFixed(2)}</td>
      </tr>`).join('\n');

    // Discovery events come from the same first-party table the rest of the
    // app writes to. No vendor pixel and no second dashboard to maintain.
    const discoveryTypes = [
      ['first_run_view', 'Choose-an-exam screens'],
      ['catalog_landing_query', 'Search arrivals'],
      ['catalog_search', 'In-page searches'],
      ['catalog_vendor', 'Vendor filters'],
      ['catalog_show_all', 'Full list expanded'],
      ['catalog_reset', 'Filters cleared'],
      ['catalog_sort', 'Sort changes'],
      ['onboarding_complete', 'Wizard completions'],
      ['enroll', 'Enrollments'],
    ];
    const discovery = new Map(all(
      `SELECT type, COUNT(*) AS all_time,
              SUM(CASE WHEN created_at >= datetime('now', '-7 days') THEN 1 ELSE 0 END) AS week
         FROM events WHERE type IN (${discoveryTypes.map(() => '?').join(',')}) GROUP BY type`,
      ...discoveryTypes.map(([type]) => type),
    ).map((r) => [r.type, r]));
    let topQueries = [];
    try {
      topQueries = all(
        `SELECT json_extract(meta, '$.q') AS q, COUNT(*) AS n FROM events
          WHERE type = 'catalog_search' AND created_at >= datetime('now', '-7 days')
            AND json_extract(meta, '$.q') IS NOT NULL
          GROUP BY q ORDER BY n DESC LIMIT 6`,
      );
    } catch { /* JSON1 is not guaranteed in every SQLite build; counts still work */ }
    const discoveryRows = discoveryTypes.map(([type, label]) => {
      const r = discovery.get(type) || {};
      return `<tr><td>${escapeHtml(label)}</td><td class="mono">${r.week || 0}</td><td class="mono">${r.all_time || 0}</td></tr>`;
    }).join('\n');
    const queryLine = topQueries.length
      ? topQueries.map((r) => `${escapeHtml(String(r.q))} (${r.n})`).join(' · ')
      : 'No searches recorded yet.';

    const content = `
      <div class="breadcrumb"><a href="/admin">← Admin</a></div>
      ${pageHeader('Learning funnel', 'Signups → enrollments → quiz takers → practice runs → paid orders, per ISO week.')}
      <section class="panel">
        <h2>All-time</h2>
        <div class="stat-row">
          <div class="stat"><div class="stat-value">${totals.signups}</div><div class="stat-label">Users</div></div>
          <div class="stat"><div class="stat-value">${totals.enrolls}</div><div class="stat-label">Enrollments</div></div>
          <div class="stat"><div class="stat-value">${totals.quizzers}</div><div class="stat-label">Quiz takers</div></div>
          <div class="stat"><div class="stat-value">${totals.mocks}</div><div class="stat-label">Practice runs</div></div>
          <div class="stat"><div class="stat-value">${totals.paid}</div><div class="stat-label">Paid orders</div></div>
          <div class="stat"><div class="stat-value">${(totals.revenue / 100).toFixed(2)}</div><div class="stat-label">Revenue</div></div>
        </div>
      </section>
      <section class="panel">
        <h2>Last 12 weeks</h2>
        <table class="table compact"><thead><tr><th>Week</th><th>Signups</th><th>Enrolls</th><th>Quiz takers</th><th>Practice runs</th><th>Paid</th><th>Revenue</th></tr></thead>
        <tbody>${rows}</tbody></table>
        <p class="muted small">Quiz takers counts distinct users with ≥1 quiz attempt that week. Revenue is the paid-order total in major units. Empty weeks are real zeros, not missing data.</p>
      </section>
      <section class="panel">
        <h2>Discovery · first-party events</h2>
        <table class="table compact"><thead><tr><th>Step</th><th>7 days</th><th>All time</th></tr></thead>
          <tbody>${discoveryRows}</tbody></table>
        <p class="muted small">Top searches, last 7 days: ${queryLine}</p>
        <p class="muted small">Written to the local events table only — no third-party tracker, no raw keystrokes. Use these counts to judge whether the search and resume changes earn their space.</p>
      </section>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;
    adminShell(res, req, user, 'Learning funnel', content);
  });

  // ---- security log ------------------------------------------------------------
  router.get('/admin/security', (req, res) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const url = new URL(req.url, 'http://localhost');
    const filter = url.searchParams.get('action');
    const rows = recentAudit({ limit: 200, action: filter });
    const rate = rateSummary();

    const actionKinds = [...new Set(rows.map((r) => r.action.split('.')[0]))];
    const filters = [`<a class="chip${!filter ? ' is-active' : ''}" href="/admin/security">All</a>`,
      ...actionKinds.map((k) => `<a class="chip${filter?.startsWith(k) ? ' is-active' : ''}" href="/admin/security?action=${encodeURIComponent(k)}">${escapeHtml(k)}</a>`)];

    const body = rows.length
      ? `<table class="table compact"><thead><tr><th>When</th><th>Action</th><th>Actor</th><th>Target</th><th>IP</th></tr></thead><tbody>
          ${rows.map((r) => `<tr>
            <td class="muted small">${escapeHtml(String(r.at).slice(0, 19))}</td>
            <td>${escapeHtml(r.action)}</td>
            <td class="small">${escapeHtml(r.actor_email || '—')}</td>
            <td class="small">${escapeHtml(r.target || '—')}</td>
            <td class="mono small">${escapeHtml(r.ip || '—')}</td>
          </tr>`).join('\n')}
        </tbody></table>`
      : '<p class="muted">Nothing logged yet. Sign-ins, failed sign-ins, registrations, password resets and role changes all land here.</p>';

    const content = `
      ${pageHeader('Security log', 'Who did what, and when.')}
      <div class="stat-row">
        <div class="stat"><div class="stat-value">${rows.length}</div><div class="stat-label">Events shown</div></div>
        <div class="stat"><div class="stat-value">${rate.buckets}</div><div class="stat-label">Live rate-limit windows</div></div>
        <div class="stat"><div class="stat-value">${get("SELECT COUNT(*) AS n FROM users WHERE locked_until > datetime('now')").n}</div><div class="stat-label">Locked accounts</div></div>
      </div>
      <section class="panel">
        <div class="chip-row">${filters.join('')}</div>
        ${body}
      </section>`;
    adminShell(res, req, user, 'Security log', content);
  });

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

  // ---- users -----------------------------------------------------------------
  // Every action that changes someone else's access is written to the security log.
  router.post('/admin/users/:id/role', (req, res, { params, body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const target = get('SELECT * FROM users WHERE id = ?', Number(params.id));
    if (!target) return redirect(res, '/admin');
    const role = body.role === 'admin' ? 'admin' : 'learner';
    if (target.role === 'admin' && role !== 'admin' && get('SELECT COUNT(*) AS n FROM users WHERE role = \'admin\'').n <= 1) {
      return redirect(res, '/admin?err=' + encodeURIComponent('Cannot remove the last administrator.'));
    }
    run('UPDATE users SET role = ? WHERE id = ?', role, target.id);
    logAudit({
      actorId: user.id, actorEmail: user.email, action: 'admin.role_changed', target: target.email,
      ip: clientIp(req), meta: { from: target.role, to: role },
    });
    redirect(res, '/admin');
  });

  router.post('/admin/users/:id/delete', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    if (Number(params.id) === user.id) return redirect(res, '/admin?err=' + encodeURIComponent('You cannot delete your own account.'));
    const target = get('SELECT id, email, role FROM users WHERE id = ?', Number(params.id));
    run('DELETE FROM users WHERE id = ?', Number(params.id));
    logAudit({
      actorId: user.id, actorEmail: user.email, action: 'admin.user_deleted', target: target?.email || params.id,
      ip: clientIp(req), meta: { role: target?.role },
    });
    redirect(res, '/admin');
  });

  router.post('/admin/users/:id/approve', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const target = get('SELECT * FROM users WHERE id = ?', Number(params.id));
    if (!target) return redirect(res, '/admin');
    approveUser(target.id, user.id);
    logAudit({ actorId: user.id, actorEmail: user.email, action: 'admin.user_approved', target: target.email, ip: clientIp(req) });
    redirect(res, `/admin?ok=${encodeURIComponent(`${target.email} approved.`)}`);
  });

  router.post('/admin/users/:id/password', (req, res, { params, body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const target = get('SELECT * FROM users WHERE id = ?', Number(params.id));
    if (!target) return redirect(res, '/admin');

    // The operator is the support desk. A self-hosted site often has no
    // domain and no mail provider, so "forgot my password" cannot be
    // answered by a link in an inbox. The administrator can set it here
    // instead, and the learner is told to change it.
    const password = String(body.password || '');
    if (password.length < 8) {
      return redirect(res, `/admin?err=${encodeURIComponent('The new password must be at least 8 characters.')}`);
    }
    if (password.length > 200) {
      return redirect(res, `/admin?err=${encodeURIComponent('That password is too long.')}`);
    }
    setPassword(target.id, password);
    logAudit({
      actorId: user.id,
      actorEmail: user.email,
      action: 'admin.user_password_set',
      target: target.email,
      ip: clientIp(req),
    });
    redirect(res, `/admin?ok=${encodeURIComponent(`The password for ${target.email} has been set. Every session for that account has been signed out.`)}`);
  });

  router.post('/admin/users/:id/status', (req, res, { params, body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const target = get('SELECT * FROM users WHERE id = ?', Number(params.id));
    if (!target) return redirect(res, '/admin');
    const status = body.status === 'suspended' ? 'suspended' : 'active';
    if (target.id === user.id && status !== 'active') {
      return redirect(res, '/admin?err=' + encodeURIComponent('You cannot suspend your own account.'));
    }
    if (target.role === 'admin' && status !== 'active' && get('SELECT COUNT(*) AS n FROM users WHERE role = \'admin\' AND status = \'active\'').n <= 1) {
      return redirect(res, '/admin?err=' + encodeURIComponent('Cannot suspend the last active administrator.'));
    }
    setUserStatus(target.id, status);
    redirect(res, `/admin?ok=${encodeURIComponent(`${target.email} is now ${status}.`)}`);
  });

  // ---- orders ---------------------------------------------------------------
  // The orders a learner has placed, and the button that turns one into an
  // entitlement. No payment provider is connected, so this is the checkout:
  // the learner asks, the order waits, and an administrator confirms it. When
  // a provider is configured, its webhook calls the same grant.
  router.get('/admin/orders', (req, res) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const orders = all(`SELECT o.*, u.email AS user_email, u.name AS user_name
                          FROM orders o JOIN users u ON u.id = o.user_id
                         ORDER BY o.status = 'paid' DESC, o.id DESC LIMIT 100`);
    const rows = orders.map((o) => {
      const symbol = o.currency === 'INR' ? '₹' : '$';
      const amount = (o.amount_minor / 100).toFixed(2);
      // The referral attribution and what came off the price. Without it the
      // operator cannot see that a pending order is priced below the list
      // price, or by how much, or on whose code.
      const ref = o.referral_code
        ? `<div class="muted small">code ${escapeHtml(o.referral_code)}${o.provider_payment_id ? ` · ${escapeHtml(o.provider)} ${escapeHtml(String(o.provider_payment_id).slice(0, 14))}` : ''}</div>`
        : '';
      return `<tr>
        <td class="small">${escapeHtml(String(o.created_at).slice(0, 16))}</td>
        <td class="small">${escapeHtml(o.user_email)}</td>
        <td class="small">${escapeHtml(PLANS[o.plan]?.name || o.plan)}${o.exam_id ? ` <span class="muted small">${escapeHtml(o.exam_id)}</span>` : ''}</td>
        <td class="mono">${symbol}${amount} <span class="muted small">${escapeHtml(o.band)}</span>${(o.discount_minor || 0) > 0 ? `<div class="muted small">−${symbol}${(o.discount_minor / 100).toFixed(2)} referral (${escapeHtml(String(o.discount_percent || ''))}%)</div>` : ''}${ref}</td>
        <td class="small">${escapeHtml(o.status)}</td>
        <td>${o.status === 'pending' ? `<form method="post" action="/admin/orders/${o.id}/grant" class="inline">
            <button class="btn btn-primary btn-sm" type="submit">Grant</button>
          </form>` : o.status === 'paid' ? `<form method="post" action="/admin/orders/${o.id}/refund" class="inline" data-confirm="Refund this order and take back what it unlocked?">
            <button class="btn btn-ghost btn-sm" type="submit">Refund</button>
          </form>` : ''}</td>
      </tr>`;
    }).join('\n');

    const content = `
      <div class="breadcrumb"><a href="/admin">← Admin</a></div>
      ${pageHeader('Orders', 'What learners have asked for, and what has been granted.')}
      ${orders.length ? `<section class="panel"><table class="table compact">
        <thead><tr><th>When</th><th>Learner</th><th>Plan</th><th>Price</th><th>Status</th><th></th></tr></thead>
        <tbody>${rows}</tbody></table></section>`
    : '<div class="empty"><h3>No orders</h3><p class="muted">Nobody has ordered anything yet.</p></div>'}`;
    adminShell(res, req, user, 'Orders', content);
  });

  router.post('/admin/orders/:id/grant', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const order = get('SELECT * FROM orders WHERE id = ?', Number(params.id));
    if (!order) return redirect(res, '/admin/orders');
    // One call, one transaction. It marks the order paid, spends the
    // referral credits the order was holding, records the first-purchase
    // rate, grants the entitlement and pays out everything a referral
    // promises - the friend's extra mock, the referrer's credit, the tiers.
    //
    // Clicking Grant twice does not do it twice: the second call sees a paid
    // order inside the same transaction and stops. What this replaced called
    // settleOrder() and then grantEntitlement() unconditionally, so the
    // second click minted a second entitlement for the same order.
    const result = fulfillOrder(order.id, { provider: 'admin' });
    logAudit({
      actorId: user.id,
      actorEmail: user.email,
      action: result?.alreadyPaid ? 'admin.order_grant_ignored' : 'admin.order_granted',
      target: `order:${order.id}`,
      meta: {
        userId: order.user_id, plan: order.plan, examId: order.exam_id,
        referral: result?.referral?.code || null,
        alreadyPaid: Boolean(result?.alreadyPaid),
      },
    });
    const message = result?.alreadyPaid
      ? 'That order was already paid. Nothing was granted again.'
      : 'Order granted.';
    redirect(res, `/admin/orders?ok=${encodeURIComponent(message)}`);
  });

  router.post('/admin/orders/:id/refund', (req, res, { params }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const order = get('SELECT * FROM orders WHERE id = ?', Number(params.id));
    if (!order) return redirect(res, '/admin/orders');
    // One transaction: the entitlement comes back with the money, and the
    // ledger keeps the whole story. Credits the order consumed at payment
    // stay consumed (spent history); reserved ones were already handed back.
    const refunded = refundOrder(order.id);
    logAudit({
      actorId: user.id,
      actorEmail: user.email,
      action: refunded ? 'admin.order_refunded' : 'admin.order_refund_ignored',
      target: `order:${order.id}`,
      meta: {
        userId: order.user_id, plan: order.plan, examId: order.exam_id,
        wasPaid: order.status === 'paid',
      },
    });
    const message = refunded
      ? `Order #${order.id} refunded. The access it unlocked has been taken back.`
      : 'That order was not paid, so there was nothing to refund.';
    redirect(res, `/admin/orders?ok=${encodeURIComponent(message)}`);
  });

  // ---- settings --------------------------------------------------------------
  router.post('/admin/settings/registration', (req, res, { body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    try {
      setRegistrationMode(String(body.mode || ''));
      redirect(res, `/admin?ok=${encodeURIComponent('Registration mode updated.')}`);
    } catch {
      redirect(res, '/admin?err=' + encodeURIComponent('Unknown registration mode.'));
    }
  });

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

// ---- import validation ---------------------------------------------------------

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
