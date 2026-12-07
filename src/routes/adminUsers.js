// Admin: the people who use the site.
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

export function registerAdminUsersRoutes(router) {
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
}
