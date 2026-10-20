// The pricing page, the order, and what the learner gets.
//
// The page is public and indexable: it is the page a search for "SC-300
// practice test" or "certification exam prep price" has to land on.
//
// No payment provider is connected. An order is recorded and an administrator
// grants it, so the flow is real today rather than a button that goes
// nowhere. When Stripe or Razorpay is configured, the webhook calls the same
// grant function the admin button calls.

import { currentUser, requireUser } from '../auth.js';
import { get, logAudit } from '../db.js';import {
  BANDS, PLANS, bandForRequest, createOrder, formatPrice, hasEntitlement, listEntitlements, listOrders, priceFor,
} from '../pricing.js';
import { escapeHtml, redirect, sendHtml } from '../util.js';
import { emptyState, layout, pageHeader } from '../views.js';
import { pageMeta } from './seo.js';

function examName(examId) {
  if (!examId) return null;
  const row = get('SELECT id, short_code, name FROM exams WHERE id = ?', examId);
  return row || null;
}

function planCard(plan, band, query) {
  const p = PLANS[plan];
  if (!p) return '';
  const price = formatPrice(plan, band);
  const isLicence = plan === 'licence';
  const cta = isLicence
    ? '<a class="btn btn-ghost" href="mailto:hello@certforge.example?subject=Self-hosted%20licence">Ask about a licence</a>'
    : `<a class="btn btn-primary" href="/pricing/order?plan=${plan}${query}">Get the ${escapeHtml(p.name)}</a>`;
  return `<article class="panel price-card is-${plan}">
    <h2>${escapeHtml(p.name)}</h2>
    <p class="muted small">${escapeHtml(p.blurb)}</p>
    <p class="price-figure">${escapeHtml(price)}<span class="muted small">${isLicence ? ' from / year' : ' / ' + escapeHtml(p.unit)}</span></p>
    <ul class="price-includes">
      ${p.includes.map((i) => `<li>${escapeHtml(i)}</li>`).join('\n      ')}
    </ul>
    ${cta}
  </article>`;
}

const FAQ = [
  {
    q: 'What is free, and what am I paying for?',
    a: 'Every lesson, every question with its per-option reasoning, the practice draws, the Recall deck and the exam simulator are free, and they stay free. What you pay for is the verdict: the timed mock in the shape of the real exam, your score measured against the vendor\'s own pass mark, every domain broken down, and a readiness certificate you can print.',
  },
  {
    q: 'Is the certificate a certification?',
    a: 'No, and it does not pretend to be. It records a timed mock you sat on this site, on this date, with the score and the domain breakdown. It is not issued by the certification vendor and it does not guarantee a result. The vendor decides the result of the real exam.',
  },
  {
    q: 'Why is the price different in my country?',
    a: 'The band is the currency, not a conversion. $29 against a $165 exam is a 5.6x discount, which is easy to justify. In India, and in the lower-income countries, a dollar price would price the exam out of reach for exactly the people who need the help most, so those bands have their own prices in rupees. The card country governs at checkout.',
  },
  {
    q: 'How long do I keep it?',
    a: 'The Sprint Pack is for one exam, and it does not expire. All-Access is a year from the day it is granted. A self-hosted licence is a year.',
  },
  {
    q: 'Can I get a refund?',
    a: 'If a Sprint Pack has not been used - no mock sat on that exam - then yes, and it is not a fight. Write to us and it is done the same day.',
  },
];

export function registerPricingRoutes(router) {
  // ---- the page ------------------------------------------------------------
  router.get('/pricing', (req, res) => {
    const user = currentUser(req);
    const url = new URL(req.url, 'http://localhost');
    // The band the visitor chose, or the one the server can tell.
    const chosen = String(url.searchParams.get('band') || '').toUpperCase();
    const band = BANDS[chosen] ? chosen : bandForRequest(req);
    const plan = String(url.searchParams.get('plan') || 'sprint');
    const examId = url.searchParams.get('exam') || null;
    const exam = examName(examId);
    const entitled = user && examId ? hasEntitlement(user.id, 'exam', examId) : false;

    const bandLinks = Object.values(BANDS).map((b) => {
      const q = new URLSearchParams({ band: b.id });
      if (plan) q.set('plan', plan);
      if (examId) q.set('exam', examId);
      const current = b.id === band;
      return `<a class="chip${current ? ' is-active' : ''}" href="/pricing?${q.toString()}">${escapeHtml(b.label)}</a>`;
    }).join(' ');

    const examNote = exam
      ? `<div class="notice" role="note">
          <strong>${escapeHtml(exam.short_code || exam.id)}</strong> - ${escapeHtml(exam.name || '')}.
          ${entitled
    ? ' You already have the Sprint Pack for this exam, so the mocks and the certificate are unlocked.'
    : ` The Sprint Pack covers this exam: the timed mock, the verdict and the readiness certificate for ${escapeHtml(exam.short_code || exam.id)}.`}
        </div>`
      : '';

    const content = `
      ${pageHeader('Pricing', 'The study material is free and stays free. What you pay for is the verdict: a timed mock in the shape of the real exam, scored against the vendor\'s own pass mark, with every domain broken down.')}
      ${examNote}
      <div class="panel band-panel">
        <div class="panel-row">
          <span class="muted">Prices for</span>
          <div class="chip-row">${bandLinks}</div>
        </div>
        <p class="muted small">The band is the currency, not a conversion. ${escapeHtml(BANDS[band].label)} pays in ${escapeHtml(BANDS[band].currency)}.</p>
      </div>
      <div class="grid-cards price-grid">
        ${planCard('sprint', band, examId ? `&exam=${encodeURIComponent(examId)}` : '')}
        ${planCard('all', band, '')}
        ${planCard('licence', band, '')}
      </div>
      <section class="panel">
        <h2>What the free tier includes</h2>
        <ul class="price-includes">
          <li>Every lesson, written for someone who does not know the subject yet</li>
          <li>The whole question bank for every exam in the library, with every wrong option explained</li>
          <li>Practice draws weighted to each exam's own domains</li>
          <li>The Recall deck, built from the lessons' own key terms</li>
          <li>The exam simulator: timed case studies and the non-reversible drill</li>
          <li>One timed mock per exam, so you can see the verdict before you buy anything</li>
        </ul>
      </section>
      <section class="panel">
        <h2>Questions</h2>
        <dl class="faq-list">
          ${FAQ.map((f) => `<div><dt>${escapeHtml(f.q)}</dt><dd>${escapeHtml(f.a)}</dd></div>`).join('\n          ')}
        </dl>
      </section>`;

    sendHtml(res, layout({
      title: 'Pricing', user, active: 'pricing',
      content,
      meta: pageMeta(req, {
        path: '/pricing',
        description: 'Free certification exam preparation for Microsoft, AWS, Cisco, Google Cloud, CompTIA, Oracle, SAP, Salesforce, ServiceNow and Snowflake. The timed mock, the readiness verdict scored against the vendor\'s own pass mark, and the readiness certificate are $29 for one exam, or $79 a year for everything.',
      }),
    }));
  });

  // ---- the order -----------------------------------------------------------
  router.get('/pricing/order', (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    const url = new URL(req.url, 'http://localhost');
    const plan = String(url.searchParams.get('plan') || 'sprint');
    const examId = url.searchParams.get('exam') || null;
    const band = String(url.searchParams.get('band') || bandForRequest(req)).toUpperCase();
    if (!PLANS[plan] || plan === 'licence') return redirect(res, '/pricing');

    const amount = priceFor(plan, band);
    const currency = BANDS[band]?.currency || 'USD';
    const orderId = createOrder({ userId: user.id, plan, examId, band, amountMinor: amount, currency, source: 'manual' });
    logAudit({ actorId: user.id, actorEmail: user.email, action: 'pricing.order_created', target: `order:${orderId}`, meta: { plan, examId, band, amount } });
    redirect(res, `/pricing/orders?placed=${orderId}`);
  });

  // ---- the learner's orders ------------------------------------------------
  router.get('/pricing/orders', (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    const url = new URL(req.url, 'http://localhost');
    const orders = listOrders(user.id);
    const entitlements = listEntitlements(user.id);
    const placed = url.searchParams.get('placed');

    const rows = orders.map((o) => {
      const amount = (o.amount_minor / 100).toFixed(2);
      const symbol = o.currency === 'INR' ? '₹' : '$';
      const status = o.status === 'pending' ? 'Waiting for payment' : o.status === 'paid' ? 'Paid' : o.status;
      return `<tr>
        <td class="small">${escapeHtml(String(o.created_at).slice(0, 16))}</td>
        <td>${escapeHtml(PLANS[o.plan]?.name || o.plan)}${o.exam_id ? ` <span class="muted small">${escapeHtml(o.exam_id)}</span>` : ''}</td>
        <td class="mono">${symbol}${amount}</td>
        <td class="small">${escapeHtml(status)}</td>
      </tr>`;
    }).join('\n');

    const content = `
      <div class="breadcrumb"><a href="/pricing">← Pricing</a></div>
      ${pageHeader('Your orders', 'What you have asked for, and what is unlocked.')}
      ${placed ? `<div class="notice" role="note">
        <strong>Your request is recorded.</strong> Card payment is not switched on yet, so an administrator confirms each order by hand - usually the same day. Everything you can do without it stays free and stays open, and the order appears on this page.
      </div>` : ''}
      ${orders.length ? `<section class="panel"><table class="table compact">
        <thead><tr><th>When</th><th>Plan</th><th>Price</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody></table></section>`
    : `<div class="empty"><h3>No orders yet</h3><p class="muted">Everything on the site is free until you order a Sprint Pack.</p><a class="btn btn-primary" href="/pricing">See the plans</a></div>`}
      ${entitlements.length ? `<section class="panel">
        <h2>What is unlocked</h2>
        <ul class="price-includes">
          ${entitlements.map((e) => `<li>${e.scope === 'exam'
    ? `The timed mock, the verdict and the readiness certificate for <strong>${escapeHtml(e.exam_id || '')}</strong>`
    : e.scope === 'all'
      ? 'Every exam, for a year'
      : 'A self-hosted licence'}${e.ends_at ? ` <span class="muted small">until ${escapeHtml(String(e.ends_at).slice(0, 10))}</span>` : ''}</li>`).join('\n          ')}
        </ul>
      </section>` : ''}
      <p style="margin-top:1rem"><a class="btn btn-ghost" href="/readiness">Take a free mock</a></p>`;

    sendHtml(res, layout({ title: 'Your orders', user, active: 'pricing', content }));
  });
}
