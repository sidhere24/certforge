// Admin: the orders and the money.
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

export function registerAdminOrdersRoutes(router) {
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
}
