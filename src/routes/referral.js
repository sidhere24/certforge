// The referral page.
//
// A referral is two-sided. The friend gets 20% off their first Sprint Pack and an
// extra mock; the person who shared the link earns a credit towards their
// next order, a free Sprint Pack at ten paid referrals and a free year at
// twenty-five.
//
// The page is the shareable half of that: the link, the words to send with
// it, what it is worth, and what the sharer has earned so far.
import { requireUser } from '../auth.js';
import { generateReferralCode, referralSummary } from '../queries.js';
import { REFERRAL_DISCOUNT_PCT, REFERRAL_SPRINT_PCT, REFERRAL_TIER_SPRINT, REFERRAL_TIER_YEAR } from '../pricing.js';
import { baseUrl } from './seo.js';
import { escapeHtml, sendHtml } from '../util.js';
import { layout, pageHeader } from '../views.js';

const money = (minor) => (minor / 100).toFixed(2);

export function registerReferralRoutes(router) {
  router.get('/referral', (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;

    const summary = referralSummary(user.id);
    const code = summary.code?.code || generateReferralCode(user.id);
    const base = baseUrl(req);
    const link = `${base}/?ref=${code}`;

    const shareText = [
      'I am preparing for a certification exam with CertForge.',
      'The mock is the shape of the real exam and it is scored against the vendor\'s own pass mark,',
      'so you can see which domains you are weak in before you book.',
      `Use my link and you get ${REFERRAL_SPRINT_PCT}% off your first Sprint Pack, plus an extra mock on that exam:`,
      link,
    ].join(' ');

    const mailBody = `I am preparing for a certification exam with CertForge. The mock is the shape of the real exam, scored against the vendor's own pass mark, so you can see which domains you are weak in before you book.\n\nUse my link and you get 20% off your first Sprint Pack, plus an extra mock on that exam:\n${link}\n`;

    const credits = summary.credits || [];
    const held = summary.heldCredits || [];
    const discountCredits = credits.filter((c) => c.kind === 'discount');
    const mockCredits = credits.filter((c) => c.kind === 'mock');
    const creditValue = discountCredits.reduce((a, c) => a + (c.minor || 0), 0);
    const heldValue = held.filter((c) => c.kind === 'discount').reduce((a, c) => a + (c.minor || 0), 0);

    const toSprint = Math.max(0, REFERRAL_TIER_SPRINT - summary.paidReferrals);
    const toYear = Math.max(0, REFERRAL_TIER_YEAR - summary.paidReferrals);

    const content = `
      ${pageHeader('Refer a friend', 'Both of you get something out of it: they get their first Sprint Pack cheaper, and you get credit towards your next one.')}

      <section class="panel">
        <h2>Your link</h2>
        <p class="muted small">Send this to somebody who is preparing for an exam. The code is remembered
          when they arrive, so they do not have to type it in.</p>
        <div class="ref-link mono">${escapeHtml(link)}</div>
        <p class="muted small">Your code: <strong class="mono">${escapeHtml(code)}</strong></p>
        <div class="btn-row">
          <a class="btn btn-primary" href="mailto:?subject=${encodeURIComponent('The certification exam prep that tells you which domains you are weak in')}&body=${encodeURIComponent(mailBody)}">Email it</a>
          <a class="btn" href="https://wa.me/?text=${encodeURIComponent(shareText)}" rel="noopener">WhatsApp</a>
          <a class="btn" href="https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(shareText)}" rel="noopener">Telegram</a>
        </div>
        <label class="muted small" for="share-text">Or copy this</label>
        <textarea id="share-text" class="share-text mono" rows="4" readonly>${escapeHtml(shareText)}</textarea>
      </section>

      <section class="panel">
        <h2>What they get</h2>
        <ul class="check-list">
          <li><strong>20% off</strong> their first Sprint Pack, and 15% off anything else they buy.</li>
          <li><strong>An extra exam mock</strong> on the exam they buy, on top of the one they get.</li>
          <li>Free to sign up. The study material is free for life either way.</li>
        </ul>
      </section>

      <section class="panel">
        <h2>What you have earned</h2>
        <div class="stat-row">
          <div class="stat"><div class="stat-value">${summary.paidReferrals}</div><div class="stat-label">Friends who paid</div></div>
          <div class="stat"><div class="stat-value">${escapeHtml(money(creditValue))}</div><div class="stat-label">Credit to spend</div></div>
          <div class="stat"><div class="stat-value">${mockCredits.length}</div><div class="stat-label">Extra mocks earned</div></div>
        </div>
        <p class="muted small">A referral counts when your friend pays, not when they click. Your credit is
          ${REFERRAL_DISCOUNT_PCT}% of what they paid, and it comes off your next order automatically.</p>
        ${heldValue > 0
    ? `<p class="muted small">${escapeHtml(money(heldValue))} is held for an order that is waiting to be paid.
           It is yours: if that order is cancelled it comes straight back, and it is only spent when the order is.</p>`
    : ''}
        ${toSprint > 0
    ? `<p class="muted small">${toSprint} more paid referral${toSprint === 1 ? '' : 's'} and the next Sprint Pack is free.</p>`
    : '<p class="muted small">You have earned a free Sprint Pack. It is on your account now.</p>'}
        ${toYear > 0
    ? `<p class="muted small">${toYear} more paid referral${toYear === 1 ? '' : 's'} and a year of everything is free.</p>`
    : '<p class="muted small">You have earned a free year of everything.</p>'}
      </section>

      <section class="panel">
        <h2>Share text you can use as it is</h2>
        <textarea class="share-text mono" rows="3" readonly>${escapeHtml(shareText)}</textarea>
      </section>`;

    return sendHtml(res, layout({ title: 'Refer a friend', user, active: 'settings', content }));
  });
}
