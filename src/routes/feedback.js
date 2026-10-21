// ===========================================================================
//  The feedback routes: what a learner sends, and what the operator does
//  with it.
//
//  The learner side is deliberately small. A report is a form with a reason
//  and a sentence, placed where the learner is looking at the thing they are
//  reporting - the question, the lesson, the exam page. The operator side is
//  the queue: what came in, when it came in, who sent it, and what was done
//  about it.
//
//  Nothing here changes a question. A report is a claim to be checked, not
//  an edit.
// ===========================================================================
import { currentUser, requireAdmin } from '../auth.js';
import {
  createFeedback, listFeedback, setFeedbackStatus, feedbackCounts, feedbackHotspots,
  FEEDBACK_KINDS, FEEDBACK_REASONS, FEEDBACK_STATUS, ensureFeedbackSchema,
} from '../feedback.js';
import { badge, flashBlock, layout, pageHeader } from '../views.js';
import { escapeHtml, redirect, sendHtml } from '../util.js';

export function registerFeedbackRoutes(router) {
  ensureFeedbackSchema();

  // ---- a learner reports something -----------------------------------------
  router.post('/feedback', (req, res, { body }) => {
    const user = currentUser(req);
    const kind = FEEDBACK_KINDS[body.kind] ? body.kind : 'site';
    const reason = FEEDBACK_REASONS[kind]?.[body.reason] ? body.reason : 'other';
    const message = String(body.message || '').trim();
    const email = String(body.email || '').trim() || user?.email || '';

    if (message.length < 4) {
      return redirectBack(res, req, 'Please write a sentence about what is wrong.');
    }
    if (message.length > 2000) {
      return redirectBack(res, req, 'Please keep the report under 2000 characters.');
    }

    createFeedback({
      userId: user?.id || null,
      kind,
      reason,
      targetId: body.target_id || null,
      examId: body.exam_id || null,
      message,
      email: email.slice(0, 200),
    });

    return redirectBack(res, req, 'Thank you - that has gone to the people who write the questions.');
  });

  // ---- the operator's queue ------------------------------------------------
  router.get('/admin/feedback', (req, res) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    const url = new URL(req.url, 'http://localhost');
    const status = String(url.searchParams.get('status') || 'all');
    const kind = String(url.searchParams.get('kind') || 'all');
    const rows = listFeedback({ status, kind });
    const counts = feedbackCounts();
    const hotspots = feedbackHotspots(8);

    const statusTabs = ['all', 'new', 'acknowledged', 'fixed', 'dismissed'].map((s) => {
      const n = s === 'all' ? counts.total : (counts.byStatus[s] || 0);
      return `<a class="chip${s === status ? ' is-active' : ''}" href="/admin/feedback?status=${s}&amp;kind=${kind}">${FEEDBACK_STATUS[s] || s} (${n})</a>`;
    }).join(' ');

    const kindTabs = ['all', 'question', 'lesson', 'exam', 'site'].map((k) => {
      const n = k === 'all' ? counts.total : (counts.byKind[k] || 0);
      return `<a class="chip${k === kind ? ' is-active' : ''}" href="/admin/feedback?status=${status}&amp;kind=${k}">${FEEDBACK_KINDS[k] || k} (${n})</a>`;
    }).join(' ');

    const table = rows.length ? `
      <table class="table compact">
        <thead><tr><th>When</th><th>What</th><th>Why</th><th>Said</th><th>Who</th><th>Status</th><th></th></tr></thead>
        <tbody>
          ${rows.map((r) => `
            <tr>
              <td class="small muted">${escapeHtml(String(r.created_at || '').slice(5, 16))}</td>
              <td class="small">${escapeHtml(FEEDBACK_KINDS[r.kind] || r.kind)}${r.target_id ? `<br><span class="mono muted small">${escapeHtml(String(r.target_id).slice(0, 40))}</span>` : ''}${r.exam_id ? `<br><span class="muted small">${escapeHtml(r.exam_id)}</span>` : ''}</td>
              <td class="small">${escapeHtml(FEEDBACK_REASONS[r.kind]?.[r.reason] || r.reason)}</td>
              <td class="small">${escapeHtml(String(r.message || '').slice(0, 260))}${String(r.message || '').length > 260 ? '…' : ''}${r.note ? `<br><span class="muted small">Note: ${escapeHtml(String(r.note).slice(0, 160))}</span>` : ''}</td>
              <td class="small">${r.user_id ? escapeHtml(r.user_name || r.user_email || 'signed in') : escapeHtml(r.email || 'anonymous')}</td>
              <td>${badge(FEEDBACK_STATUS[r.status] || r.status, r.status === 'new' ? 'warn' : 'ok')}</td>
              <td>
                <form method="post" action="/admin/feedback/${r.id}/status" class="inline-form">
                  <input type="hidden" name="status" value="${r.status === 'new' ? 'acknowledged' : 'fixed'}">
                  <button class="btn btn-ghost btn-sm" type="submit">${r.status === 'new' ? 'Acknowledge' : 'Mark fixed'}</button>
                </form>
              </td>
            </tr>`).join('\n')}
        </tbody>
      </table>` : '<p class="muted">Nothing has come in yet.</p>';

    const hot = hotspots.length ? `
      <table class="table compact">
        <thead><tr><th>What</th><th>Reports</th><th>Last</th></tr></thead>
        <tbody>${hotspots.map((h) => `<tr>
          <td class="small">${escapeHtml(FEEDBACK_KINDS[h.kind] || h.kind)}${h.target_id ? ` <span class="mono muted">${escapeHtml(String(h.target_id).slice(0, 36))}</span>` : ''}${h.exam_id ? ` <span class="muted">${escapeHtml(h.exam_id)}</span>` : ''}</td>
          <td class="mono">${h.n}</td>
          <td class="muted small">${escapeHtml(String(h.last_at || '').slice(5, 16))}</td>
        </tr>`).join('\n')}</tbody>
      </table>` : '<p class="muted">Nothing has been reported yet.</p>';

    const content = `
      ${pageHeader('Feedback', 'What learners have reported, and what was done about it.')}
      ${flashBlock(url.searchParams.get('ok'), url.searchParams.get('err'))}
      <div class="panel">
        <p class="muted small">${statusTabs}</p>
        <p class="muted small">${kindTabs}</p>
      </div>
      <section class="panel">
        <h2>Most reported</h2>
        <p class="muted small">The things learners keep pointing at. This is the list a builder reads first.</p>
        ${hot}
      </section>
      <section class="panel">
        <h2>Everything reported</h2>
        ${table}
      </section>
      <p class="muted small">The builders read this through <span class="mono">tools/feedback-report.mjs</span>, so a report reaches the content rather than sitting in a table.</p>`;

    return sendHtml(res, layout({ title: 'Feedback', user, active: 'admin', content }));
  });

  // ---- move a ticket along -------------------------------------------------
  router.post('/admin/feedback/:id/status', (req, res, { params, body }) => {
    const user = requireAdmin(req, res);
    if (!user) return;
    setFeedbackStatus(params.id, String(body.status || 'acknowledged'), {
      note: String(body.note || ''),
      handledBy: user.email,
    });
    return redirect(res, '/admin/feedback');
  });
}

function redirectBack(res, req, message) {
  const back = String(req.headers.referer || '/').trim() || '/';
  let url;
  try { url = new URL(back, 'http://localhost'); } catch { url = new URL('/', 'http://localhost'); }
  url.searchParams.set('fb', message.slice(0, 90));
  return redirect(res, `${url.pathname}${url.search}`);
}
