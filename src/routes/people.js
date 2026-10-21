// ===========================================================================
//  The end-user dashboard.
//
//  What an operator needs to know about the people using the site: how many
//  there are, whether they are learning, how close they are to ready, what
//  they are spending, and what they are telling us is wrong.
//
//  The readiness number is the one that matters most, so it is measured
//  against each exam's own published pass mark rather than a flat 70%.
// ===========================================================================
import { requireAdmin } from '../auth.js';
import { all, get } from '../db.js';
import { passMark } from '../readiness.js';
import { feedbackCounts, feedbackHotspots, FEEDBACK_KINDS } from '../feedback.js';
import { badge, flashBlock, layout, pageHeader } from '../views.js';
import { escapeHtml, sendHtml } from '../util.js';

const DAY = 7;

export function registerPeopleRoutes(router) {
  // ---- the dashboard --------------------------------------------------------
  router.get('/admin/people', (req, res) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const url = new URL(req.url, 'http://localhost');

    // ---- the learners -------------------------------------------------------
    // Counts are of learners. The operator is a learner of nothing, and the
    // account that seeded the demo data enrolled in every course when it was
    // created; counting those would report activity that nobody did.
    const learners = get(`
      SELECT
        (SELECT COUNT(*) FROM users WHERE role = 'learner') AS learners,
        (SELECT COUNT(*) FROM users WHERE role = 'learner' AND created_at >= datetime('now', ?)) AS new_week,
        (SELECT COUNT(DISTINCT a.user_id) FROM activity a JOIN users u ON u.id = a.user_id
          WHERE u.role = 'learner' AND a.day >= date('now', ?)) AS active_week,
        (SELECT COUNT(DISTINCT e.user_id) FROM enrollments e JOIN users u ON u.id = e.user_id
          WHERE u.role = 'learner') AS enrolled,
        (SELECT COUNT(DISTINCT p.user_id) FROM practice_attempts p JOIN users u ON u.id = p.user_id
          WHERE u.role = 'learner' AND p.kind = 'mock') AS mocked,
        (SELECT COUNT(*) FROM certificates) AS certificates
    `, `-${DAY} day`, `-${DAY} day`);

    // ---- the readiness signal ----------------------------------------------
    // Per exam: how many mocks, how many learners, and how many of those
    // mocks reached that exam's own published pass mark.
    const examRows = all('SELECT id, short_code, name, vendor, passing_score, passing_scale, item_count FROM exams');
    const exams = new Map(examRows.map((e) => [e.id, e]));
    const mockRows = all(`
      SELECT exam_id,
             COUNT(*) AS mocks,
             COUNT(DISTINCT user_id) AS learners,
             AVG(score * 100.0 / total) AS avg_pct,
             MAX(score * 100.0 / total) AS best_pct
        FROM practice_attempts WHERE kind = 'mock' GROUP BY exam_id ORDER BY mocks DESC`);
    let ready = 0; let close = 0; let notYet = 0; let judged = 0;
    const readiness = mockRows.map((r) => {
      const exam = exams.get(r.exam_id) || {};
      const mark = passMark({ vendor: exam.vendor, passing_score: exam.passing_score, passing_scale: exam.passing_scale, item_count: exam.item_count });
      const passPct = mark.pct;
      const raw = Number(exam.passing_score);
      const scale = Number(exam.passing_scale);
      // A mark on a scale that is not 1000 is a scaled score, not a percentage
      // of the questions, so the verdict is measured against the reference
      // mark and the page has to say which number is which.
      const scaled = Number.isFinite(scale) && scale > 0 && scale !== 1000;
      const vendorMark = !Number.isFinite(raw) || raw <= 0 ? null
        : scaled ? `${raw}/${scale}` : scale === 1000 ? `${raw}/${scale}` : `${raw}%`;
      const isReference = !mark.published || scaled;
      const atOrAbove = all(`
        SELECT COUNT(*) n FROM practice_attempts
         WHERE kind = 'mock' AND exam_id = ? AND score * 100.0 / total >= ?`, r.exam_id, passPct)[0]?.n || 0;
      judged += r.mocks;
      ready += atOrAbove;
      close += Math.max(0, r.mocks - atOrAbove);
      notYet += Math.max(0, r.mocks - atOrAbove);
      return {
        examId: r.exam_id,
        name: exam.name || r.exam_id,
        shortCode: exam.short_code || r.exam_id,
        mocks: r.mocks,
        learners: r.learners,
        avg: Math.round(r.avg_pct || 0),
        best: Math.round(r.best_pct || 0),
        passPct,
        vendorMark,
        isReference,
        published: mark.published,
        atOrAbove,
      };
    });

    // ---- the engagement -----------------------------------------------------
    const engagement = get(`
      SELECT
        (SELECT COUNT(*) FROM lesson_progress WHERE completed = 1) AS lessons_done,
        (SELECT COUNT(*) FROM question_seen) AS questions_seen,
        (SELECT COALESCE(SUM(minutes), 0) FROM activity) AS minutes,
        (SELECT COUNT(DISTINCT user_id) FROM activity WHERE day >= date('now', ?)) AS active_week
    `, `-${DAY} day`);

    // ---- what they are learning ---------------------------------------------
    const studying = all(`
      SELECT c.exam_id, c.title,
             COUNT(DISTINCT e.user_id) AS learners,
             COUNT(DISTINCT a.user_id) AS mockers
        FROM courses c
        LEFT JOIN enrollments e ON e.course_id = c.id
             AND e.user_id IN (SELECT id FROM users WHERE role = 'learner')
        LEFT JOIN practice_attempts a ON a.exam_id = c.exam_id AND a.kind = 'mock'
             AND a.user_id IN (SELECT id FROM users WHERE role = 'learner')
       WHERE c.published = 1
       GROUP BY c.exam_id, c.title
      ORDER BY learners DESC, mockers DESC, c.title LIMIT 12`);

    // ---- the business -------------------------------------------------------
    // Money is reported in the currency it was taken in. Two currencies are
    // two numbers; adding them together would be a number that means nothing.
    const money = get(`
      SELECT COUNT(*) AS orders,
             SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid,
             (SELECT COUNT(*) FROM entitlements) AS entitlements,
             (SELECT COUNT(*) FROM discount_applications) AS discounts
        FROM orders`);
    const revenue = all(`
      SELECT currency, COUNT(*) AS n, COALESCE(SUM(amount_minor), 0) AS minor
        FROM orders WHERE status = 'paid' GROUP BY currency ORDER BY minor DESC`);
    const oneCurrency = revenue.length === 1;
    const plans = all(`
      SELECT plan, currency, COUNT(*) n, COALESCE(SUM(amount_minor), 0) minor
        FROM orders WHERE status = 'paid' GROUP BY plan, currency ORDER BY n DESC`);

    // ---- the feedback -------------------------------------------------------
    const feedback = feedbackCounts();
    const hotspots = feedbackHotspots(6);

    // ---- the learners themselves -------------------------------------------
    const people = all(`
      SELECT u.id, u.email, u.name, u.status, u.created_at, u.last_seen_at,
             (SELECT COUNT(*) FROM enrollments e WHERE e.user_id = u.id) AS enrolments,
             (SELECT COUNT(*) FROM lesson_progress p WHERE p.user_id = u.id AND p.completed = 1) AS lessons_done,
             (SELECT COUNT(*) FROM practice_attempts a WHERE a.user_id = u.id AND a.kind = 'mock') AS mocks,
             (SELECT MAX(a.score * 100.0 / a.total) FROM practice_attempts a WHERE a.user_id = u.id AND a.kind = 'mock') AS best_pct
        FROM users u
       WHERE u.role = 'learner'
       ORDER BY u.last_seen_at DESC, u.id DESC LIMIT 40`);

    const content = `
      ${pageHeader('Learners', 'Who is using the site, how far they have got, and what they are telling us.')}
      ${flashBlock(url.searchParams.get('ok'), url.searchParams.get('err'))}

      <section class="panel">
        <h2>The learners</h2>
        <div class="stat-row">
          <div class="stat"><div class="stat-value">${learners?.learners || 0}</div><div class="stat-label">Accounts</div></div>
          <div class="stat"><div class="stat-value">${learners?.new_week || 0}</div><div class="stat-label">New this week</div></div>
          <div class="stat"><div class="stat-value">${learners?.active_week || 0}</div><div class="stat-label">Active this week</div></div>
          <div class="stat"><div class="stat-value">${learners?.enrolled || 0}</div><div class="stat-label">Enrolled</div></div>
          <div class="stat"><div class="stat-value">${learners?.mocked || 0}</div><div class="stat-label">Taken a mock</div></div>
          <div class="stat"><div class="stat-value">${learners?.certificates || 0}</div><div class="stat-label">Certificates</div></div>
        </div>
      </section>

      <section class="panel">
        <h2>How ready are they?</h2>
        <p class="muted small">A mock is a timed, blueprint-weighted set of questions scored against the vendor's own pass mark. This is the number that says whether the thing being sold works.</p>
        <div class="stat-row">
          <div class="stat"><div class="stat-value">${judged}</div><div class="stat-label">Mocks taken</div></div>
          <div class="stat"><div class="stat-value">${ready}</div><div class="stat-label">At or above the pass mark</div></div>
          <div class="stat"><div class="stat-value">${judged - ready}</div><div class="stat-label">Below it</div></div>
        </div>
        ${readiness.length ? `<table class="table compact">
          <thead><tr><th>Exam</th><th>Mocks</th><th>Learners</th><th>Average</th><th>Best</th><th>Pass mark</th><th>At or above</th></tr></thead>
          <tbody>${readiness.map((r) => `<tr>
            <td class="small">${escapeHtml(r.shortCode)}<br><span class="muted small">${escapeHtml(String(r.name).slice(0, 46))}</span></td>
            <td class="mono">${r.mocks}</td>
            <td class="mono">${r.learners}</td>
            <td class="mono">${r.avg}%</td>
            <td class="mono">${r.best}%</td>
            <td class="mono">${escapeHtml(r.vendorMark || '—')}${r.isReference
              ? `<br><span class="muted small">${r.passPct}% reference</span>`
              : `<br><span class="muted small">${r.passPct}% of the questions</span>`}</td>
            <td class="mono">${r.atOrAbove} of ${r.mocks}</td>
          </tr>`).join('\n')}</tbody>
        </table>` : '<p class="muted">No mocks have been taken yet.</p>'}
      </section>

      <section class="panel">
        <h2>What they are doing</h2>
        <div class="stat-row">
          <div class="stat"><div class="stat-value">${engagement?.lessons_done || 0}</div><div class="stat-label">Lessons completed</div></div>
          <div class="stat"><div class="stat-value">${engagement?.questions_seen || 0}</div><div class="stat-label">Questions seen</div></div>
          <div class="stat"><div class="stat-value">${Math.round((engagement?.minutes || 0) / 60)}</div><div class="stat-label">Hours logged</div></div>
        </div>
        ${studying.length ? `<table class="table compact">
          <thead><tr><th>Exam</th><th>Enrolled</th><th>Took a mock</th></tr></thead>
          <tbody>${studying.map((r) => `<tr>
            <td class="small">${escapeHtml(String(r.title).slice(0, 56))}</td>
            <td class="mono">${r.learners}</td>
            <td class="mono">${r.mockers}</td>
          </tr>`).join('\n')}</tbody>
        </table>` : '<p class="muted">Nothing has been enrolled yet.</p>'}
      </section>

      <section class="panel">
        <h2>The business</h2>
        <div class="stat-row">
          <div class="stat"><div class="stat-value">${money?.orders || 0}</div><div class="stat-label">Orders</div></div>
          <div class="stat"><div class="stat-value">${money?.paid || 0}</div><div class="stat-label">Paid</div></div>
          <div class="stat"><div class="stat-value">${oneCurrency
            ? `${(revenue[0].minor / 100).toFixed(0)} <span class="muted small">${escapeHtml(revenue[0].currency || '')}</span>`
            : `${revenue.length} currencies`}</div><div class="stat-label">Revenue</div></div>
          <div class="stat"><div class="stat-value">${money?.entitlements || 0}</div><div class="stat-label">Entitlements</div></div>
          <div class="stat"><div class="stat-value">${money?.discounts || 0}</div><div class="stat-label">Referral discounts</div></div>
        </div>
        ${revenue.length > 1 ? '<p class="muted small">Revenue is held in the currency each order was paid in. The amounts are not added together, because a rupee and a dollar do not make a sum.</p>' : ''}
        ${plans.length ? `<table class="table compact">
          <thead><tr><th>Plan</th><th>Sold</th><th>Value</th></tr></thead>
          <tbody>${plans.map((p) => `<tr>
            <td class="small">${escapeHtml(p.plan || '—')}</td>
            <td class="mono">${p.n}</td>
            <td class="mono">${(p.minor / 100).toFixed(2)} <span class="muted small">${escapeHtml(p.currency || '')}</span></td>
          </tr>`).join('\n')}</tbody>
        </table>` : '<p class="muted">No orders yet.</p>'}
      </section>

      <section class="panel">
        <h2>What they are telling us</h2>
        <div class="stat-row">
          <div class="stat"><div class="stat-value">${feedback.byStatus.new || 0}</div><div class="stat-label">New reports</div></div>
          <div class="stat"><div class="stat-value">${feedback.byStatus.acknowledged || 0}</div><div class="stat-label">Acknowledged</div></div>
          <div class="stat"><div class="stat-value">${feedback.byStatus.fixed || 0}</div><div class="stat-label">Fixed</div></div>
          <div class="stat"><div class="stat-value">${feedback.total}</div><div class="stat-label">Reports in all</div></div>
        </div>
        ${hotspots.length ? `<table class="table compact">
          <thead><tr><th>What</th><th>Reports</th><th>Last</th></tr></thead>
          <tbody>${hotspots.map((h) => `<tr>
            <td class="small">${escapeHtml(FEEDBACK_KINDS[h.kind] || h.kind)}${h.target_id ? ` <span class="mono muted">${escapeHtml(String(h.target_id).slice(0, 34))}</span>` : ''}${h.exam_id ? ` <span class="muted">${escapeHtml(h.exam_id)}</span>` : ''}</td>
            <td class="mono">${h.n}</td>
            <td class="muted small">${escapeHtml(String(h.last_at || '').slice(5, 16))}</td>
          </tr>`).join('\n')}</tbody>
        </table>` : '<p class="muted">Nothing has been reported yet.</p>'}
        <p class="muted small" style="margin-top:.7rem"><a href="/admin/feedback">The full queue</a></p>
      </section>

      <section class="panel">
        <h2>The learners</h2>
        ${people.length ? `<table class="table compact">
          <thead><tr><th>Who</th><th>Enrolled</th><th>Lessons done</th><th>Mocks</th><th>Best</th><th>Last seen</th></tr></thead>
          <tbody>${people.map((p) => `<tr>
            <td class="small">${escapeHtml(p.name || p.email)}<br><span class="muted small">${escapeHtml(p.email)}</span></td>
            <td class="mono">${p.enrolments}</td>
            <td class="mono">${p.lessons_done}</td>
            <td class="mono">${p.mocks}</td>
            <td class="mono">${p.best_pct == null ? '—' : `${Math.round(p.best_pct)}%`}</td>
            <td class="muted small">${escapeHtml(String(p.last_seen_at || '').slice(0, 16))}</td>
          </tr>`).join('\n')}</tbody>
        </table>` : '<p class="muted">No learners yet.</p>'}
      </section>`;

    return sendHtml(res, layout({ title: 'Learners', user, active: 'admin', content }));
  });
}
