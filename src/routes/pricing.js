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
import { get, logAudit, logEvent, run } from '../db.js';
import { getReferralCode, referralPercent, unspentReferralCredits } from '../queries.js';
import { studentPercent, getStudent, isEduEmail } from '../student.js';
import {
  BANDS, PLANS, bandCPrice, bandForCountry, bandForRequest, createOrder, formatPrice, fulfillOrder, hasEntitlement, listEntitlements,
  listOrders, priceFor,
} from '../pricing.js';
import {
  capturePayPalOrder, createPayPalOrder, isPayPalEnabled, normalizePayPalAmount, paypalClientId,
} from '../paypal.js';
import { escapeHtml, redirect, sendHtml } from '../util.js';
import { emptyState, layout, pageHeader } from '../views.js';
import { baseUrl, pageMeta } from './seo.js';
import { absoluteUrl, publicBaseUrl, sendMail } from '../mail.js';

function examName(examId) {
  if (!examId) return null;
  const row = get('SELECT id, short_code, name FROM exams WHERE id = ?', examId);
  return row || null;
}

// The referral code the learner has been given, from the URL or from the
// cookie the pricing page set.
function referralCookie(req) {
  const m = String(req.headers.cookie || '').match(/(?:^|;\s*)lms_ref=([A-Za-z0-9]+)/);
  return m ? m[1] : '';
}

// A code is usable if it exists, has not expired, and is not the learner's
// own (a learner referring themselves is not a referral).
function usableReferral(code, userId) {
  if (!code) return null;
  const row = getReferralCode(String(code).trim().toUpperCase());
  if (!row) return null;
  if (row.expires_at && row.expires_at <= new Date().toISOString().replace('T', ' ').slice(0, 19)) return null;
  if (userId && row.user_id === userId) return null;
  return row;
}

// The pricing as structured data, so a search result can show the price. Only
// the numbers that are on the page are emitted.
export function pricingJsonLd(req, band) {
  // The request's own host, so the price in a search result links to the right
  // site even before LMS_PUBLIC_URL is set.
  const base = baseUrl(req);
  const currency = (BANDS[band] || BANDS.A).currency;
  const offer = (plan) => {
    const minor = priceFor(plan, band);
    if (minor == null) return null;
    return {
      '@type': 'Offer',
      name: PLANS[plan].name,
      price: (minor / 100).toFixed(2),
      priceCurrency: currency,
      availability: 'https://schema.org/InStock',
      url: `${base}/pricing`,
    };
  };
  const offers = [offer('sprint'), offer('all')].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'CertForge readiness verdict',
    description: "A timed mock in the shape of the real certification exam, scored against the vendor's own pass mark, with every domain broken down and a printable readiness certificate.",
    brand: { '@type': 'Brand', name: 'CertForge' },
    offers,
  };
}

function planCard(plan, band, fields) {
  const p = PLANS[plan];  if (!p) return '';
  const isLicence = plan === 'licence';
  const price = isLicence ? `Per seat · ${formatPrice('sprint', band)} / year` : formatPrice(plan, band);
  // Placing an order changes what the server remembers - order rows, referral
  // credits, discount history - so it is a POST, never a link. A link can be
  // crawled, prefetched, shared and embedded in a cross-site page; a POST with
  // the CSRF token cannot. The token itself is injected into every POST form
  // by prepareHtml when the page is sent.
  const f = fields || {};
  const hidden = [
    `<input type="hidden" name="plan" value="${escapeHtml(plan)}">`,
    f.examId ? `<input type="hidden" name="exam" value="${escapeHtml(f.examId)}">` : '',
    f.ref ? `<input type="hidden" name="ref" value="${escapeHtml(f.ref)}">` : '',
  ].join('');
  const cta = isLicence
    ? '<a class="btn btn-ghost" href="mailto:hello@certforge.example?subject=Self-hosted%20licence">Ask about a licence</a>'
    : `<form method="post" action="/pricing/order" class="inline-form">${hidden}<button class="btn btn-primary" type="submit">Get the ${escapeHtml(p.name)}</button></form>`;
  return `<article class="panel price-card is-${plan}">
    <h2>${escapeHtml(p.name)}</h2>
    <p class="muted small">${escapeHtml(p.blurb)}</p>
    <p class="price-figure">${escapeHtml(price)}<span class="muted small">${isLicence ? ' a year, quoted in US dollars' : ' / ' + escapeHtml(p.unit)}</span></p>
    <ul class="price-includes">
      ${p.includes.map((i) => `<li>${escapeHtml(i)}</li>`).join('\n      ')}
    </ul>
    ${cta}
  </article>`;
}


// The student banner: shows what verified students draw off this page, and
// where to get verified. A signed-out visitor gets the offer line too — it is
// honest, it is why EDU email exists as a band signal, and it tells people
// they are welcome here.
function studentBanner(user, band) {
  const suffix = band === 'A'
    ? 'Band A draws 25-50% once per learner.'
    : 'Fixed 10% for Bands B and C.';
  if (!user) {
    return `<div class="panel band-panel" style="margin:0 0 1rem;display:flex;align-items:center;gap:.8rem;flex-wrap:wrap;justify-content:space-between">
      <div><h2 style="margin:0">Students save 25-50%</h2>
        <p class="muted small" style="margin:.2rem 0 0">Verify with your EDU email in Settings — ${suffix}</p></div>
      <a class="btn btn-ghost btn-sm" href="/register">Get verified</a>
    </div>`;
  }
  const student = getStudent(user.id);
  if (student?.is_student) {
    const pct = student.student_discount_pct || 10;
    return `<div class="panel band-panel" style="margin:0 0 1rem">
      <h2 style="margin:0 0 .2rem">✓ Student verified</h2>
      <p class="muted small" style="margin:0">Your draw is <strong>${pct}% off</strong> the Sprint Pack and All-Access — applied automatically at checkout. ${suffix}</p>
    </div>`;
  }
  return `<div class="panel band-panel" style="margin:0 0 1rem">
    <h2 style="margin:0 0 .2rem">Are you a student?</h2>
    <p class="muted small" style="margin:0">${isEduEmail(user.email) ? 'Your account email is recognised as an EDU domain.' : 'EDU-domain emails (.edu, .ac.in, .ac.uk…) verify instantly.'} <a href="/settings">Verify student status in Settings</a> and take ${band === 'A' ? '25-50%' : '10%'} off forever.</p>
  </div>`;
}

// The Band C price for this learner: the list price, the discount and where
// the discount came from. Shown only when there is one to show.
function bandCBlock(user, examId) {
  if (!user || !examId) return '';
  const list = priceFor('sprint', 'C');
  if (list == null) return '';
  const quote = bandCPrice(user.id, examId, list);
  if (!quote.discount) return '';
  const symbol = '₹';
  const rows = quote.parts.map((x) => `<li>${escapeHtml(x.label)} <span class="muted small">-${symbol}${(x.minor / 100).toFixed(0)}</span></li>`).join('\n');
  return `<div class="panel band-panel">
    <h2>Your price in this band</h2>
    <p class="muted small">The price in a lower-income country is worked out from two honest signals: how far through the course you are, and how soon you sit the exam. It never goes up, and it never goes below the floor the payment fee sets.</p>
    <p class="price-figure">${symbol}${(quote.finalMinor / 100).toFixed(0)}<span class="muted small"> of ${symbol}${(quote.listMinor / 100).toFixed(0)}</span></p>
    <ul class="price-includes">${rows}</ul>
  </div>`;
}

const FAQ = [
  {
    q: 'What is free, and what am I paying for?',
    a: 'Every lesson, the first 20% of every question bank with its per-option reasoning, the first 20% of every exam\'s timed case studies, the practice draws from that free share, the Recall deck and the drill are free, and they stay free. What you pay for is depth and the verdict: the whole question bank, every case study, unlimited timed mocks scored against the vendor\'s own pass mark, every domain broken down, and a printable readiness certificate.',
  },
  {
    q: 'Is there a student discount?',
    a: 'Yes, and it never expires. Verify your EDU email in Settings — .edu, .ac.in, .ac.uk and similar domains check instantly, no ID upload, no third party. Band A students draw 25-50% at random, fixed to their account; Bands B and C get a fixed 10%. It applies to the Sprint Pack and All-Access, not to self-hosted licences, and it never stacks with a referral code — whichever is bigger wins.',
  },
  {
    q: 'Is there a licence for teams?',
    a: 'Yes. The self-hosted licence is priced per seat, equal to one Sprint Pack per seat per year: $9.14 / ₹499 / ₹399. Volume discounts apply by seat count — 1-10 at list, 11-25 at 10% off, 26-50 at 15% off, 51-200 at 20% off, 200+ by quote. Same content, your own database, your own domain, your branding. Contact sales for your team size and a quote.',
  },
  {
    q: 'Is the certificate a certification?',
    a: 'No, and it does not pretend to be. It records a timed mock you sat on this site, on this date, with the score and the domain breakdown. It is not issued by the certification vendor and it does not guarantee a result. The vendor decides the result of the real exam.',
  },
  {
    q: 'Why is the price in my currency?',
    a: 'We price in your own currency, worked out from where you are. A dollar price would price the exam out of reach for exactly the people who need the help most, so the price is set per market rather than converted. The card country governs at checkout, which means the price you see is the price you pay.',
  },
  {
    q: 'How long do I keep it?',
    a: 'The Sprint Pack is for one exam, and it does not expire. All-Access is a year from the day it is granted. A self-hosted licence is a year.',
  },
];

// How the price was worked out, said honestly.
//
// The page used to say "priced in your currency, worked out from where you
// are" whatever the truth was - and with the site running without an edge in
// front of it, there is no country to work out, so that was a claim the page
// could not support. Now it says which of the three it was.
function priceOrigin(band, source) {
  const b = BANDS[band] || BANDS.A;
  const money = `Priced in ${b.currency}`;
  if (source === 'country') {
    return `${money} for ${b.label}, from your country. You can change it if that is wrong.`;
  }
  if (source === 'language') {
    return `${money} for ${b.label}, from your browser's language. We cannot see where you are, so if that is wrong, change it.`;
  }
  if (source === 'choice') {
    return `${money}, the region you chose. Change it if that is wrong.`;
  }
  if (source === 'auto') {
    return `${money} for ${b.label}, detected from your country - one lookup, nothing stored. Change it if that is wrong.`;
  }
  return `${money}. We cannot tell where you are, so this is the rest-of-the-world price. If you are in India or a lower-income country, change it - the price there is lower.`;
}

export function registerPricingRoutes(router) {
  // ---- the page ------------------------------------------------------------
  router.get('/pricing', (req, res) => {
    const user = currentUser(req);
    const url = new URL(req.url, 'http://localhost');
    // The band the visitor chose, or the one the server can tell. A band in
    // the URL is the visitor choosing, and it is remembered: their choice is
    // what the price is worked out from next time, even if the country header
    // says something else.
    const chosen = String(url.searchParams.get('band') || '').toUpperCase();
    const resolved = bandForRequest(req);
    const band = BANDS[chosen] ? chosen : resolved.band;
    const bandSource = BANDS[chosen] ? 'choice' : resolved.source;
    if (BANDS[chosen] && chosen !== resolved.band) {
      res.setHeader('Set-Cookie', [
        `lms_band=${chosen}; Path=/; Max-Age=31536000; SameSite=Lax`,
        // A manual choice replaces an automatic detection: clear the marker
        // so the page does not keep calling an explicit choice "detected".
        'lms_region=; Path=/; Max-Age=0; SameSite=Lax',
      ]);
    }
    const plan = String(url.searchParams.get('plan') || 'sprint');
    const examId = url.searchParams.get('exam') || null;
    const exam = examName(examId);
    const entitled = user && examId ? hasEntitlement(user.id, 'exam', examId) : false;

    const bandLinks = Object.values(BANDS).map((b) => {
      const q = new URLSearchParams({ band: b.id });
      if (plan) q.set('plan', plan);
      if (examId) q.set('exam', examId);
      const current = b.id === band;
      return `<a class="chip${current ? ' is-active' : ''}" href="/pricing?${q.toString()}" data-band="${b.id}">${escapeHtml(b.label)}</a>`;
    }).join(' ');

    // Whether the band was worked out from the country header, or from a
    // choice the visitor made before. Only the second needs saying.
    const detected = false;

    const examNote = exam
      ? `<div class="notice" role="note">
          <strong>${escapeHtml(exam.short_code || exam.id)}</strong> - ${escapeHtml(exam.name || '')}.
          ${entitled
    ? ' You already have the Sprint Pack for this exam, so the mocks and the certificate are unlocked.'
    : ` The Sprint Pack covers this exam: the timed mock, the verdict and the printable readiness certificate for ${escapeHtml(exam.short_code || exam.id)}.`}
        </div>`
      : '';

    // A referral code. The first purchase with a code is 15% off and every
    // one after that is 5%, and the code is remembered so the learner does
    // not have to type it twice. The share text promises 15%, so the page
    // has to say the same number.
    const code = String(url.searchParams.get('ref') || referralCookie(req) || '').trim().toUpperCase();
    const refInfo = usableReferral(code, user?.id);
    const firstPurchase = user && examId ? referralPercent(user.id, examId, plan).isFirstPurchase : true;
    const referralPct = user && examId ? referralPercent(user.id, examId, plan).percent : (plan === 'sprint' ? 20 : 15);
    const refBlock = `
      <div class="panel band-panel">
        <h2>Referral code</h2>
        <form method="get" action="/pricing" class="inline-form">
          <input type="hidden" name="band" value="${escapeHtml(band)}">
          ${plan ? `<input type="hidden" name="plan" value="${escapeHtml(plan)}">` : ''}
          ${examId ? `<input type="hidden" name="exam" value="${escapeHtml(examId)}">` : ''}
          <label for="ref-code">Code</label>
          <input id="ref-code" name="ref" value="${escapeHtml(code)}" placeholder="e.g. REFABC1234" maxlength="20" style="text-transform:uppercase">
          <button class="btn btn-ghost btn-sm" type="submit">Apply</button>
        </form>
        <p class="muted small">${refInfo
    ? `Code <strong>${escapeHtml(code)}</strong> is applied: ${firstPurchase ? `${referralPct}% off your first purchase` : '5% off this purchase'}.`
    : code
      ? 'That code is not valid, or it has expired.'
      : `Have a code? A learner's first Sprint Pack is ${referralPct}% off, anything else 15% off, and every purchase after that is 5% off.`}</p>
      </div>`;

    const content = `
      ${pageHeader('Pricing', 'The study material starts free and stays free. What you pay for is depth and the verdict: the whole question bank, the full simulator, and unlimited timed mocks scored against the vendor\'s own pass mark, with every domain broken down.')}
      ${examNote}

      <section class="panel free-first">
        <div>
          <p class="eyebrow">Free, and staying free</p>
          <h2>Learn first. Pay only for the verdict.</h2>
          <p class="muted">Every lesson, the first 20% of every question bank with its per-option reasoning, the first
            20% of every exam's case studies, the Recall deck and the drill cost nothing. One timed mock per exam is
            free too, every 30 days, so you can see the verdict before
            you decide whether you want unlimited ones. No card is asked for at sign-up.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/register">Start free — no card</a>
            <a class="btn btn-ghost" href="/catalog">Browse the library</a>
          </div>
        </div>
        <div>
          <div class="free-price">$0</div>
          <p class="muted small">forever, for the learning</p>
          <ul class="price-includes">
            <li>All lessons and labs</li>
            <li>The first 20% of every question bank</li>
            <li>The first 20% of every exam's case studies</li>
            <li>Recall deck and the drill</li>
            <li>One timed mock per exam, every 30 days</li>
          </ul>
        </div>
      </section>

      <div class="price-region">
        <p class="muted small">${priceOrigin(band, bandSource)}</p>
        <details class="region-switch">
          <summary>Wrong region?</summary>
          <div class="chip-row">${bandLinks}</div>
        </details>
      </div>
      ${band === 'C' ? bandCBlock(user, examId) : ''}
      ${studentBanner(user, band)}
      <div class="grid-cards price-grid">
        ${planCard('sprint', band, { examId, ref: refInfo ? refInfo.code : '' })}
        ${planCard('all', band, { ref: refInfo ? refInfo.code : '' })}
        ${planCard('licence', band, {})}
      </div>
      <div class="notice">Card payment is not switched on yet. An order is recorded and an administrator
        confirms it by hand, usually the same day. Nothing is charged automatically, and everything free stays open.</div>

      <details class="panel plan-compare" id="planCompare" open>
        <summary>Compare the plans</summary>
        <h2>What the plans actually add</h2>
        <p class="muted small">The free column is not a trial. It is the study product at free depth.</p>
        <table>
          <thead><tr><th>What you get</th><th>Free</th><th>Sprint Pack</th><th>All-Access</th></tr></thead>
          <tbody>
            <tr><td>Every lesson and lab</td><td>✓</td><td>✓</td><td>✓</td></tr>
            <tr><td>Question bank</td><td>First 20%</td><td>Whole bank</td><td>Whole bank</td></tr>
            <tr><td>Practice draws</td><td>From the free 20%</td><td>From the whole bank</td><td>From the whole bank</td></tr>
            <tr><td>Timed case studies</td><td>First 20%</td><td>Every one</td><td>Every one</td></tr>
            <tr><td>Recall deck and the drill</td><td>✓</td><td>✓</td><td>✓</td></tr>
            <tr><td>Timed mocks</td><td>One per exam, every 30 days</td><td>Unlimited on one exam</td><td>Unlimited on every exam</td></tr>
            <tr><td>Domain-by-domain verdict against the pass mark</td><td>The free mock's</td><td>Every mock</td><td>Every mock</td></tr>
            <tr><td>Printable readiness certificate</td><td>—</td><td>✓</td><td>✓</td></tr>
            <tr><td>New banks as they are published</td><td>—</td><td>—</td><td>For a year</td></tr>
            <tr><td>Price</td><td><strong>Free</strong></td><td>${escapeHtml(formatPrice('sprint', band))} / one exam</td><td>${escapeHtml(formatPrice('all', band))} / year</td></tr>
          </tbody>
        </table>
      </details>

      <section class="panel competitor-compare" id="whyCertforge">
        <h2>Why CertForge vs. Braindumps & Expensive Subscriptions</h2>
        <p class="muted small">How CertForge protects your professional career, your study hours, and your wallet compared to illicit braindump sites and $50/mo subscription mills.</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Capability / Feature</th>
                <th>CertForge LMS</th>
                <th>Exam-dump sites</th>
                <th>Legacy Test Engines (e.g. MeasureUp, Whizlabs)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>100% Ethical & Legal</strong></td>
                <td><span class="badge badge-ok">✓ 100% Original</span><br><small class="muted">Authored from published blueprints; no third-party exam material in our bank.</small></td>
                <td><span class="badge badge-bad">✕ Leaked exam material</span><br><small class="muted">Breaks the vendor's candidate agreement; risks a ban and sitting-forfeiture.</small></td>
                <td><span class="badge badge-ok">✓ Licensed / Custom</span><br><small class="muted">Permitted, but questions can lag behind vendor syllabus updates.</small></td>
              </tr>
              <tr>
                <td><strong>Deep Option Reasoning</strong></td>
                <td><span class="badge badge-ok">✓ Every Option Explained</span><br><small class="muted">Explains why A is right and exactly why B, C, and D are traps.</small></td>
                <td><span class="badge badge-bad">✕ Crowdsourced Arguing</span><br><small class="muted">Conflicting forum debates with unverified, often incorrect answer keys.</small></td>
                <td><span class="badge badge-neutral">Limited</span><br><small class="muted">Brief references or generic vendor doc links.</small></td>
              </tr>
              <tr>
                <td><strong>Pricing &amp; Model</strong></td>
                <td><span class="badge badge-ok">✓ Free Core + Sprint</span><br><small class="muted">All lessons free for life. No recurring billing trap.</small></td>
                <td><span class="badge badge-bad">✕ Ad-Spam or Shady "VIP"</span><br><small class="muted">Forces recurring fees or captchas and redirects.</small></td>
                <td><span class="badge badge-bad">✕ $40–$60 / month</span><br><small class="muted">Auto-renewing subscriptions and per-test 30-day expiration locks.</small></td>
              </tr>
              <tr>
                <td><strong>Authentic CBT Engine</strong></td>
                <td><span class="badge badge-ok">✓ Full Simulation</span><br><small class="muted">Strike-through distractor elimination, Zen mode timer, autosave, flagging.</small></td>
                <td><span class="badge badge-bad">✕ Static Forum Threads</span><br><small class="muted">No realistic exam pacing or computer-based test simulation.</small></td>
                <td><span class="badge badge-neutral">Clunky Legacy UI</span><br><small class="muted">Outdated desktop wrappers, non-mobile friendly.</small></td>
              </tr>
              <tr>
                <td><strong>Privacy & Tracking</strong></td>
                <td><span class="badge badge-ok">✓ Zero Third-Party Trackers</span><br><small class="muted">Zero ads, zero telemetry selling, offline-capable PWA.</small></td>
                <td><span class="badge badge-bad">✕ Ad-Bloated & Trackers</span><br><small class="muted">Aggressive popups, invasive fingerprinting trackers.</small></td>
                <td><span class="badge badge-neutral">Commercial Trackers</span><br><small class="muted">Heavy marketing pixels and retargeting cookies.</small></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <details class="panel region-switch">
        <summary>Have a referral code?</summary>
        <div class="disclosure-body">${refBlock}</div>
      </details>

      <section class="panel">
        <h2>What the free tier includes</h2>
        <ul class="price-includes">
          <li>Every lesson, written for someone who does not know the subject yet</li>
          <li>The first 20% of every question bank, with every wrong option explained</li>
          <li>Practice draws from that free 20%, weighted to each exam's own domains</li>
          <li>The Recall deck, built from the lessons' own key terms</li>
          <li>The first 20% of every exam's timed case studies, and the non-reversible drill</li>
          <li>One timed mock per exam every 30 days, so you can see the verdict before you buy anything</li>
        </ul>
      </section>
      <section class="panel">
        <h2>Questions</h2>
        <dl class="faq-list">
          ${FAQ.map((f) => `<div><dt>${escapeHtml(f.q)}</dt><dd>${escapeHtml(f.a)}</dd></div>`).join('\n          ')}
        </dl>
      </section>
      <script nonce="{{nonce}}">
        // One-time automatic country detection, only when the visitor has no
        // remembered region. Cloudflare's trace endpoint returns the country
        // it sees the browser from; the lookup sets the band cookie (nothing
        // is stored server-side beyond that choice) and the page reloads once
        // at the right price. If anything fails — no network to Cloudflare,
        // JS off, lookup blocked — the server's own header/language fallbacks
        // and the manual switcher above still apply.
        (function () {
          function hasCookie(name) {
            return document.cookie.split(';').some(function (c) { return c.trim().indexOf(name + '=') === 0; });
          }
          if (hasCookie('lms_band')) return;
          fetch('https://www.cloudflare.com/cdn-cgi/trace', { mode: 'cors' })
            .then(function (r) { return r.text(); })
            .then(function (t) {
              var m = t.match(/\\bloc=([A-Z]{2})\\b/);
              if (m) window.location.href = '/pricing/region?cc=' + m[1] + '&next=/pricing';
            })
            .catch(function () { /* the rest-of-the-world price simply stands */ });
        })();
      </script>`;

    sendHtml(res, layout({
      title: 'Pricing', user, active: 'pricing',
      content,
      meta: pageMeta(req, {
        path: '/pricing',
        description: `Free certification exam preparation for Microsoft, AWS, Cisco, Google Cloud, CompTIA, Oracle, SAP, Salesforce, ServiceNow and Snowflake. The timed mock, the readiness verdict scored against the vendor's own pass mark, and the printable readiness certificate are ${formatPrice('sprint', band)} for one exam, or ${formatPrice('all', band)} a year for everything.`,
        jsonLd: pricingJsonLd(req, band),
      }),
    }));
  });

  // ---- the order -----------------------------------------------------------
  // A GET that creates an order is a hole, found by the 2026-10-25 red-team
  // pass: a plain link could be crawled, prefetched, shared or posted inside
  // another site's page, and each click minted an order, spent referral
  // credits and sent mail. An order changes what the server remembers, so it
  // is created only by the deliberate POST below. A GET here just walks the
  // visitor back to the pricing page, and no band in the URL is honoured -
  // the price is the price for the visitor's own band.
  router.get('/pricing/order', (req, res) => {
    return redirect(res, '/pricing');
  });

  // The browser's one-time country lookup lands here. It is a preference, not
  // anything the site acts on, so it is a GET: the band cookie it sets is the
  // same cookie a ?band= link sets, with the same trust in it. The country
  // code is validated to two letters before it touches anything.
  router.get('/pricing/region', (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const cc = String(url.searchParams.get('cc') || '').trim().toUpperCase();
    const back = url.searchParams.get('next') === '/pricing' ? '/pricing' : '/pricing';
    if (!/^[A-Z]{2}$/.test(cc)) return redirect(res, back);
    const band = bandForCountry(cc);
    if (!band) return redirect(res, back);
    const chosenCookie = String(req.headers.cookie || '').match(/(?:^|;\s*)lms_band=([ABC])/i);
    if (!chosenCookie) {
      res.setHeader('Set-Cookie', [
        `lms_band=${band}; Path=/; Max-Age=31536000; SameSite=Lax`,
        'lms_region=auto; Path=/; Max-Age=31536000; SameSite=Lax',
      ]);
    }
    return redirect(res, back);
  });

  router.post('/pricing/order', async (req, res, { body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const plan = String(body.plan || 'sprint');
    const examId = body.exam ? String(body.exam) : null;
    const band = bandForRequest(req).band;
    if (!PLANS[plan] || plan === 'licence') return redirect(res, '/pricing');

    const currency = BANDS[band]?.currency || 'USD';
    let amount = priceFor(plan, band);
    const listPrice = amount;

    // In Band C the price is worked out from the learner's own progress and
    // their exam date. The same quote the page showed is the price charged.
    let bandC = null;
    if (band === 'C' && plan === 'sprint' && examId) {
      bandC = bandCPrice(user.id, examId, amount);
      amount = bandC.finalMinor;
    }

    // The referral discount. It applies only when a usable code was given:
    // the price on the page is the price, and a code is what changes it.
    //
    // The discount is recorded, so the NEXT purchase is 5% rather than 15%.
    // Without that record the learner would get the first-purchase rate for
    // ever, which is the one way a discount scheme always loses money.
    const code = String(body.ref || referralCookie(req) || '').trim().toUpperCase();
    const refInfo = usableReferral(code, user.id);
    let discountMinor = 0;
    let percent = 0;
    let creditApplied = 0;
    let discountKind = null;

    // What the learner has earned by referring people, spent first. It is
    // money we already gave away, so it comes off before anything else.
    //
    // The cap matters: without it, a referrer with twenty-five paid
    // referrals could apply every credit they had earned to one order and
    // take the whole thing off, on top of the free year the tier gives them.
    //
    // The credits are RESERVED, not spent. Spending them here destroyed the
    // learner's money the moment they opened a checkout and closed it again:
    // the reservation holds the credits for this order, they are spent only
    // if the order is paid, and cancelling the order hands them back.
    const credits = unspentReferralCredits(user.id, 'discount');
    const creditCeiling = Math.round(amount * 0.5);
    const reservedCreditIds = [];
    for (const credit of credits) {
      if (creditApplied >= creditCeiling) break;
      if (credit.exam_id && examId && credit.exam_id !== examId) continue;
      const value = Math.min(credit.minor, amount - creditApplied, creditCeiling - creditApplied);
      if (value <= 0) continue;
      reservedCreditIds.push(credit.id);
      amount -= value;
      creditApplied += value;
    }

    // The student discount competes with the referral percentage — whichever
    // is bigger wins; they never add together. Applies to consumer plans
    // only (Sprint / All-Access); the licence is priced per seat for teams.
    const stuPct = user ? studentPercent(user.id, plan, band) : 0;
    let refPct = 0;
    if (refInfo) {
      const key = examId || plan;
      refPct = referralPercent(user.id, key, plan).percent;
    }
    percent = Math.max(stuPct, refPct);
    discountKind = percent > 0 ? (stuPct >= refPct ? 'student' : 'referral') : null;

    if (percent > 0) {
      // The discount is a percentage of what this learner is actually paying.
      // In Band C that is the progress-based quote, not the list price.
      const baseMinor = amount;
      discountMinor = Math.min(Math.round((baseMinor * percent) / 100), Math.round(baseMinor * 0.5));
      amount = baseMinor - discountMinor;
      // The rate is NOT recorded here. It is recorded when the order is
      // PAID, inside the settlement transaction — so an order that is
      // created and abandoned does not spend the learner's one-time rate.
    }

    // One transaction: the order and the credits it holds. If a reservation
    // fails, no order exists at a price no credit backs.
    //
    // The catch is deliberately narrow. It used to be a bare catch, which
    // turned a programming error (a typo'd variable) into a silent redirect
    // to /pricing - the checkout looked broken rather than wrong, and
    // nothing surfaced until a probe read the audit log. Only the one
    // failure this block exists for is handled; anything else is a bug and
    // must surface as one.
    let orderId;
    try {
      orderId = createOrder({
        userId: user.id, plan, examId, band, amountMinor: amount, currency,
        source: 'manual',
        referralCode: refInfo ? refInfo.code : null,
        discountMinor, discountPercent: percent, discountKind,
        reserveCreditIds: reservedCreditIds,
      });
    } catch (err) {
      if (!/could not be reserved/.test(String(err?.message || err))) throw err;
      logAudit({
        actorId: user.id, actorEmail: user.email, action: 'pricing.order_rejected',
        target: `plan:${plan}`, meta: { plan, examId, band, error: String(err?.message || err) },
      });
      return redirect(res, '/pricing');
    }
    logAudit({
      actorId: user.id, actorEmail: user.email, action: 'pricing.order_created',
      target: `order:${orderId}`,
      meta: { plan, examId, band, amount, listPrice, discountMinor, percent, creditApplied, referral: refInfo ? refInfo.code : null },
    });
    logEvent(user.id, 'checkout_start', { orderId, plan, examId, band, amount });

    // The confirmation. It is the only thing that tells the learner their
    // order exists if they close the tab, so it is sent whether or not the
    // order can be paid yet.
    const symbol = currency === 'INR' ? '₹' : '$';
    try {
      await sendMail({
        to: user.email,
        subject: `Your CertForge order (${PLANS[plan].name}${examId ? ` - ${examId}` : ''})`,
        text: [
          `Your order is recorded.`,
          ``,
          `Plan:     ${PLANS[plan].name}${examId ? ` (${examId})` : ''}`,
          `Price:    ${symbol}${(amount / 100).toFixed(2)} ${currency}${discountMinor ? ` (${percent}% off ${symbol}${(listPrice / 100).toFixed(2)})` : ''}`,
          `Order:    #${orderId}`,
          ``,
          `Card payment is not switched on yet, so an administrator confirms each order by hand - usually the same day.`,
          `Everything else stays free and stays open.`,
          ``,
          `Your orders: ${absoluteUrl('/pricing/orders')}`,
        ].join('\n'),
      });
    } catch (err) {
      logAudit({ actorId: user.id, actorEmail: user.email, action: 'pricing.order_email_failed', target: `order:${orderId}`, meta: { error: err.message } });
    }

    redirect(res, `/pricing/orders?placed=${orderId}`);
  });

  // ---- the learner's orders & PayPal instant checkout -----------------------
  router.get('/pricing/orders', (req, res) => {
    const user = requireUser(req, res);
    if (!user) return;
    const url = new URL(req.url, 'http://localhost');
    const orders = listOrders(user.id);
    const entitlements = listEntitlements(user.id);
    const placed = url.searchParams.get('placed');
    const paid = url.searchParams.get('paid');

    const pendingOrder = placed
      ? orders.find((o) => o.id === Number(placed) && o.status === 'pending')
      : orders.find((o) => o.status === 'pending');

    const paidOrder = paid ? orders.find((o) => o.id === Number(paid)) : null;

    let checkoutBlock = '';
    if (pendingOrder) {
      const pAmount = (pendingOrder.amount_minor / 100).toFixed(2);
      const pSymbol = pendingOrder.currency === 'INR' ? '₹' : '$';
      const ppPricing = normalizePayPalAmount(pendingOrder.amount_minor, pendingOrder.currency);

      if (isPayPalEnabled) {
        checkoutBlock = `
          <section class="panel checkout-card" style="border: 2px solid var(--accent); background: var(--bg-elev);">
            <h2>Complete your order: ${escapeHtml(PLANS[pendingOrder.plan]?.name || pendingOrder.plan)}</h2>
            <p class="muted">Order #${pendingOrder.id} · <strong>${pSymbol}${pAmount} ${escapeHtml(pendingOrder.currency)}</strong>
              ${ppPricing.converted ? ` (PayPal charge: <strong>$${escapeHtml(ppPricing.value)} USD</strong>)` : ''}
            </p>
            <p class="small">Pay securely with PayPal or Credit/Debit Card to unlock your access immediately.</p>
            <div id="paypal-button-container" style="max-width:320px;margin:1rem 0;"></div>
            <script src="https://www.paypal.com/sdk/js?client-id=${escapeHtml(paypalClientId)}&currency=${escapeHtml(ppPricing.currency)}"></script>
            <script nonce="{{nonce}}">
              if (window.paypal) {
                paypal.Buttons({
                  createOrder: async function() {
                    const csrfEl = document.querySelector('meta[name="csrf-token"]');
                    const res = await fetch('/api/paypal/create-order', {
                      method: 'POST',
                      headers: { 'content-type': 'application/json', 'x-csrf-token': csrfEl ? csrfEl.content : '' },
                      body: JSON.stringify({ orderId: ${pendingOrder.id} }),
                    });
                    const data = await res.json();
                    if (!data.ok) throw new Error(data.error || 'Could not start PayPal payment');
                    return data.paypalOrderId;
                  },
                  onApprove: async function(data) {
                    const csrfEl = document.querySelector('meta[name="csrf-token"]');
                    const res = await fetch('/api/paypal/capture-order', {
                      method: 'POST',
                      headers: { 'content-type': 'application/json', 'x-csrf-token': csrfEl ? csrfEl.content : '' },
                      body: JSON.stringify({ orderId: ${pendingOrder.id}, paypalOrderId: data.orderID }),
                    });
                    const json = await res.json();
                    if (json.ok) {
                      window.location.href = '/pricing/orders?paid=${pendingOrder.id}';
                    } else {
                      alert(json.error || 'Payment capture failed. Please check your account.');
                    }
                  },
                }).render('#paypal-button-container');
              }
            </script>
          </section>`;
      } else {
        checkoutBlock = `
          <div class="notice" role="note">
            <strong>PayPal Instant Checkout is ready.</strong>
            To enable one-click PayPal payments, set <code>PAYPAL_CLIENT_ID</code> and <code>PAYPAL_CLIENT_SECRET</code> in your <code>.env</code> file.
            In the meantime, an administrator can instantly confirm your order in the <a href="/admin">Admin Console</a>.
          </div>`;
      }
    }

    const paidBlock = paidOrder ? `
      <div class="flash flash-ok" style="margin-bottom:1.5rem;">
        <strong>Payment confirmed!</strong> Your order #${paidOrder.id} (${escapeHtml(PLANS[paidOrder.plan]?.name || paidOrder.plan)}) is fully paid and unlocked.
        ${paidOrder.exam_id ? `<a class="btn btn-primary btn-sm" style="margin-left:1rem;" href="/mock/${encodeURIComponent(paidOrder.exam_id)}">Start Timed Mock</a>` : `<a class="btn btn-primary btn-sm" style="margin-left:1rem;" href="/readiness">Go to Readiness Hub</a>`}
      </div>` : '';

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
      ${paidBlock}
      ${checkoutBlock}
      ${orders.length ? `<section class="panel"><table class="table compact">
        <thead><tr><th>When</th><th>Plan</th><th>Price</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody></table></section>`
    : `<div class="empty"><h3>No orders yet</h3><p class="muted">Everything on the site is free until you order a Sprint Pack.</p><a class="btn btn-primary" href="/pricing">See the plans</a></div>`}
      ${entitlements.length ? `<section class="panel">
        <h2>What is unlocked</h2>
        <ul class="price-includes">
          ${entitlements.map((e) => `<li>${e.scope === 'exam'
    ? `The timed mock, the verdict and the printable readiness certificate for <strong>${escapeHtml(e.exam_id || '')}</strong>`
    : e.scope === 'all'
      ? 'Every exam, for a year'
      : 'A self-hosted licence'}${e.ends_at ? ` <span class="muted small">until ${escapeHtml(String(e.ends_at).slice(0, 10))}</span>` : ''}</li>`).join('\n          ')}
        </ul>
      </section>` : ''}
      <p style="margin-top:1rem"><a class="btn btn-ghost" href="/readiness">Take a free mock</a></p>`;

    sendHtml(res, layout({ title: 'Your orders', user, active: 'pricing', content }));
  });

  // ---- PayPal Order & Capture APIs ------------------------------------------
  router.post('/api/paypal/create-order', async (req, res, { body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const orderId = Number(body?.orderId);
    const order = get('SELECT * FROM orders WHERE id = ? AND user_id = ?', orderId, user.id);
    if (!order) {
      res.writeHead(404, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: 'Order not found' }));
      return;
    }
    if (order.status !== 'pending') {
      res.writeHead(400, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: 'Order is already settled' }));
      return;
    }
    try {
      const created = await createPayPalOrder(order);
      run('UPDATE orders SET provider = "paypal", provider_session_id = ? WHERE id = ?', created.paypalOrderId, order.id);
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({
        ok: true,
        paypalOrderId: created.paypalOrderId,
      }));
    } catch (err) {
      logAudit({ actorId: user.id, actorEmail: user.email, action: 'paypal.create_failed', target: `order:${orderId}`, meta: { error: err.message } });
      res.writeHead(500, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: err.message }));
    }
  });

  router.post('/api/paypal/capture-order', async (req, res, { body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const orderId = Number(body?.orderId);
    const paypalOrderId = String(body?.paypalOrderId || '').trim();
    const order = get('SELECT * FROM orders WHERE id = ? AND user_id = ?', orderId, user.id);
    if (!order) {
      res.writeHead(404, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: 'Order not found' }));
      return;
    }
    if (order.status === 'paid') {
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, alreadyPaid: true }));
      return;
    }
    try {
      const captureResult = await capturePayPalOrder(paypalOrderId);
      if (captureResult.status === 'COMPLETED') {
        fulfillOrder(order.id, {
          provider: 'paypal',
          providerPaymentId: captureResult.captureId || null,
          providerSessionId: paypalOrderId || null,
        });
        logAudit({
          actorId: user.id, actorEmail: user.email, action: 'paypal.order_captured',
          target: `order:${order.id}`, meta: { captureId: captureResult.captureId },
        });
        res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, unlocked: true }));
      } else {
        res.writeHead(400, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: `Payment not completed (status: ${captureResult.status})` }));
      }
    } catch (err) {
      logAudit({ actorId: user.id, actorEmail: user.email, action: 'paypal.capture_failed', target: `order:${orderId}`, meta: { error: err.message } });
      res.writeHead(500, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: err.message }));
    }
  });
}
