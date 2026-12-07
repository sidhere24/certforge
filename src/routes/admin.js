// Admin console: the overview, the funnel, the security log, the settings and
// the metrics; the per-resource editors live beside this file.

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
import { registerAdminContentRoutes } from './adminContent.js';
import { registerAdminUsersRoutes } from './adminUsers.js';
import { registerAdminOrdersRoutes } from './adminOrders.js';
import { registerAdminImportRoutes } from './adminImport.js';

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

  // The per-resource consoles.
  registerAdminContentRoutes(router);
  registerAdminUsersRoutes(router);
  registerAdminOrdersRoutes(router);
  registerAdminImportRoutes(router);
}
