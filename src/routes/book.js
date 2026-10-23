// The booking desk: one page for the last step of the journey.
//
// A learner who has finished the course and proved they are ready has one job
// left - book the real exam - and it should not require opening six vendor
// sites to work out where the registration happens. This page puts the exam
// code, the known facts, the official booking route and the voucher route in
// one place.
//
// It is deliberately not a checkout. The certification vendor sets the price,
// runs the identity check and issues the certificate. We can send a learner to
// the right page and, where an affiliate relationship exists, be paid for the
// referral. We cannot discount a fee we do not control, so the page does not
// promise one.
//
// The affiliate rule is enforced in src/routes/links.js as well: the redirect
// uses the affiliate URL only when one is stored. The label here and the
// destination there therefore agree.

import { currentUser } from '../auth.js';
import { all } from '../db.js';
import { bookingLinks, DISCLOSURE, EXAM_FACTS } from '../booking.js';
import { passMark } from '../readiness.js';
import { escapeHtml, sendHtml } from '../util.js';
import { assetVersion, layout, pageHeader } from '../views.js';
import { VENDOR_ORDER, vendorName } from '../vendor.js';
import { baseUrl, pageMeta } from './seo.js';

function normalise(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function vendorSlug(vendor) {
  return String(vendor || 'other').toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function searchKey(exam) {
  return normalise([exam.exam_code, exam.exam_name, exam.exam_vendor, exam.exam_id].filter(Boolean).join(' '));
}

// What is known about the shape of the exam. A missing fact is left out: a
// blank row is better than a number nobody verified.
function examShape(exam) {
  const known = EXAM_FACTS[exam.exam_id] || {};
  const bits = [];
  if (known.format) bits.push(known.format);
  else if (exam.item_count) bits.push(`${exam.item_count} questions`);
  if (known.duration) bits.push(known.duration);
  else if (exam.duration_minutes) bits.push(`${exam.duration_minutes} minutes`);
  return bits;
}

function feeFor(links) {
  return links.price || 'Set by the exam provider';
}

function statusNote(exam) {
  if (exam.exam_status === 'retired') return '<span class="exam-status is-retired">Retired</span>';
  if (exam.exam_status === 'scheduled') {
    const when = exam.exam_retires_on ? ` ${escapeHtml(exam.exam_retires_on)}` : '';
    return `<span class="exam-status is-scheduled">Retires${when}</span>`;
  }
  return '';
}

// The learner's latest mock for this exam, if there is one. The booking page is
// the moment the verdict is most useful: it is the difference between "book it"
// and "study one more domain first".
function latestMocks(userId) {
  const map = new Map();
  if (!userId) return map;
  const rows = all(
    `SELECT pa.exam_id, pa.score, pa.total
       FROM practice_attempts pa
       JOIN (SELECT exam_id, MAX(id) AS id
               FROM practice_attempts
              WHERE user_id = ? AND kind = 'mock'
              GROUP BY exam_id) latest ON latest.id = pa.id`,
    userId,
  );
  for (const row of rows) {
    if (row.total) map.set(row.exam_id, Math.round((row.score / row.total) * 100));
  }
  return map;
}

function verdictFor(exam, mocks) {
  const pct = mocks.get(exam.exam_id);
  if (pct == null) return '';
  const mark = passMark({
    vendor: exam.exam_vendor,
    passing_score: exam.passing_score,
    passing_scale: exam.passing_scale,
    item_count: exam.item_count,
  });
  const cls = pct >= mark.pct ? 'is-ok' : pct >= mark.pct - 10 ? 'is-warn' : 'is-bad';
  return `<span class="book-verdict ${cls}" title="Your most recent timed mock, measured against the vendor's published pass mark">Last mock ${pct}% <span class="muted">/ ${mark.pct}% mark</span></span>`;
}

function bookRow(exam, links, mocks) {
  const shape = examShape(exam);
  const rel = links.hasAffiliate ? ' rel="sponsored noopener"' : ' rel="noopener"';
  const partner = links.hasAffiliate
    ? '<span class="partner-badge">Partner rate</span>'
    : '';
  const voucher = links.voucherUrl
    ? `<a class="btn btn-ghost btn-sm" href="/go/${encodeURIComponent(exam.exam_id)}/voucher" rel="noopener" target="_blank" data-track="book-voucher">Voucher route</a>`
    : '';
  const course = exam.course_slug
    ? `<a class="btn btn-ghost btn-sm" href="/courses/${encodeURIComponent(exam.course_slug)}">Study free</a>`
    : '';
  const facts = [
    shape.length ? `<span>${escapeHtml(shape.join(' · '))}</span>` : '',
    `<span>Exam fee: ${escapeHtml(feeFor(links))}</span>`,
    `<span>Booking: ${escapeHtml(links.booking)}</span>`,
  ].filter(Boolean).join('<span class="csep">·</span>');

  return `<article class="book-row" data-search="${escapeHtml(searchKey(exam))}" data-vendor="${escapeHtml(vendorSlug(exam.exam_vendor))}">
    <div class="book-row-main">
      <div class="book-row-title">
        <span class="book-code">${escapeHtml(exam.exam_code || exam.exam_id)}</span>
        <h3>${escapeHtml(exam.exam_name || exam.exam_id)}</h3>
        ${statusNote(exam)}
        ${partner}
      </div>
      <p class="book-meta muted small">${facts}</p>
      ${verdictFor(exam, mocks)}
    </div>
    <div class="book-row-actions">
      <a class="btn btn-primary btn-sm" href="/go/${encodeURIComponent(exam.exam_id)}"${rel} target="_blank" data-track="book-exam">
        Book with ${escapeHtml(links.booking)}
      </a>
      ${voucher}
      ${course}
      ${exam.exam_id ? `<a class="btn btn-ghost btn-sm" href="/mock/${encodeURIComponent(exam.exam_id)}">Free timed mock</a>` : ''}
    </div>
  </article>`;
}

export function registerBookRoutes(router) {
  router.get('/book', (req, res) => {
    const user = currentUser(req);
    const url = new URL(req.url, 'http://localhost');
    const query = String(url.searchParams.get('q') || '').trim();
    const askedVendor = String(url.searchParams.get('vendor') || '').trim();
    const mocks = latestMocks(user?.id);

    // The exams that can actually be booked today. A retired exam is kept in
    // the library for the people still on it, but sending a learner to book a
    // certification that no longer exists would be a lie told with a link.
    const rows = all(
      `SELECT e.id AS exam_id, e.short_code AS exam_code, e.name AS exam_name,
              e.vendor AS exam_vendor, e.status AS exam_status, e.retires_on AS exam_retires_on,
              e.passing_score AS passing_score, e.passing_scale AS passing_scale, e.item_count AS item_count,
              e.duration_minutes AS duration_minutes,
              (SELECT c.slug FROM courses c
                WHERE c.exam_id = e.id AND c.published = 1
                ORDER BY c.position, c.id LIMIT 1) AS course_slug
         FROM exams e
        ORDER BY e.position, e.id`,
    )
      .map((exam) => ({ ...exam, links: bookingLinks(exam) }))
      .filter((exam) => exam.links && exam.exam_status !== 'retired');

    const totalBookable = rows.length;
    const affiliateCount = rows.filter((exam) => exam.links.hasAffiliate).length;

    const q = normalise(query);
    const filtered = rows.filter((exam) => {
      if (q && !searchKey(exam).includes(q)) return false;
      if (askedVendor && vendorSlug(exam.exam_vendor) !== vendorSlug(askedVendor)) return false;
      return true;
    });

    // Group by the vendor that issues the certificate, not by the code prefix.
    const groups = new Map();
    for (const exam of filtered) {
      const vendor = vendorName(exam);
      if (!groups.has(vendor)) groups.set(vendor, []);
      groups.get(vendor).push(exam);
    }
    const orderedVendors = VENDOR_ORDER.filter((v) => groups.has(v));
    for (const vendor of groups.keys()) if (!orderedVendors.includes(vendor)) orderedVendors.push(vendor);
    for (const vendor of orderedVendors) {
      groups.get(vendor).sort((a, b) => String(a.exam_code || a.exam_id).localeCompare(String(b.exam_code || b.exam_id)));
    }

    const counts = new Map();
    for (const exam of rows) {
      const vendor = vendorName(exam);
      counts.set(vendor, (counts.get(vendor) || 0) + 1);
    }
    const allVendors = [...counts.keys()].sort((a, b) => {
      const ia = VENDOR_ORDER.indexOf(a);
      const ib = VENDOR_ORDER.indexOf(b);
      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || a.localeCompare(b);
    });

    const withQuery = (vendor = '') => {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (vendor) params.set('vendor', vendor);
      const qs = params.toString();
      return qs ? `/book?${qs}` : '/book';
    };

    const vendorLinks = [
      `<a class="chip${askedVendor ? '' : ' is-active'}" href="${withQuery()}">All <span class="chip-n">${totalBookable}</span></a>`,
      ...allVendors.map((vendor) => `<a class="chip${vendorSlug(askedVendor) === vendorSlug(vendor) ? ' is-active' : ''}" href="${withQuery(vendor)}">
        ${escapeHtml(vendor)} <span class="chip-n">${counts.get(vendor)}</span>
      </a>`),
    ].join('\n');

    const groupHtml = orderedVendors.map((vendor) => {
      const exams = groups.get(vendor);
      const id = vendorSlug(vendor);
      // Every group is collapsed until the learner searches or picks a vendor.
      // Opening the first group by default put 20 Microsoft exams on screen and
      // made the page 15,000 pixels tall on a phone.
      const open = Boolean(q || askedVendor);
      return `<details class="panel book-group" id="${id}"${open ? ' open' : ''} data-vendor="${escapeHtml(id)}">
        <summary>
          <span class="book-group-title">${escapeHtml(vendor)}</span>
          <span class="muted small">${exams.length} exam${exams.length === 1 ? '' : 's'} · official booking links</span>
        </summary>
        <div class="book-group-body">
          ${exams.map((exam) => bookRow(exam, exam.links, mocks)).join('\n')}
        </div>
      </details>`;
    }).join('\n');

    const noResults = `<div class="empty">
      <h3>No exam matches that search</h3>
      <p class="muted">Try the exam code without spaces — SC-300, not SC 300. <a href="/book">Clear the search</a>.</p>
    </div>`;

    const honesty = affiliateCount
      ? `${affiliateCount} exam${affiliateCount === 1 ? ' has' : 's have'} a live partner route. They are labelled <strong>Partner rate</strong> and carry the disclosure below. Every other link goes to the exam provider directly.`
      : 'No partner booking route is live today, so every link below goes to the exam provider directly. We earn nothing on a booking, and the price is the provider\'s price.';

    const disclosure = affiliateCount
      ? DISCLOSURE
      : 'We do not earn a commission on these booking links today. If a partner route is added, the link and this notice change together, before it goes live.';

    const content = `
      ${pageHeader('Book the real exam', 'The preparation is done here. This is the part the exam provider handles: the registration, the identity check and the certificate.')}

      <section class="panel book-hero">
        <div>
          <p class="eyebrow">The booking desk</p>
          <h2>Know the exam, then book it at the source.</h2>
          <p class="muted">Exam fees are set by the certification provider and vary by country. We do not add a
            markup, and we do not invent a discount on a fee we do not control. Where a provider sells a voucher,
            the voucher route is beside the booking link.</p>
          <p class="muted small">${honesty}</p>
        </div>
        <div class="book-steps">
          <div><span class="book-step-n">1</span><strong>Check the verdict</strong><span>Take the free timed mock. The score is measured against the vendor's own pass mark.</span></div>
          <div><span class="book-step-n">2</span><strong>Book at the provider</strong><span>Use the exam code on this page. The provider confirms the date, the fee and the identity rules.</span></div>
          <div><span class="book-step-n">3</span><strong>Keep the recall warm</strong><span>The Recall deck and the weak-domain list stay open until exam day.</span></div>
        </div>
      </section>

      <section class="book-search-panel" aria-label="Find an exam to book">
        <form class="book-search" action="/book" method="get" role="search">
          <label class="sr-only" for="book-q">Find an exam by code, name or vendor</label>
          <input id="book-q" type="search" name="q" value="${escapeHtml(query)}" placeholder="SC-300, AWS SAA, CYSA+…" autocomplete="off">
          ${askedVendor ? `<input type="hidden" name="vendor" value="${escapeHtml(askedVendor)}">` : ''}
          <button class="btn btn-primary" type="submit">Find exam</button>
        </form>
        <div class="chip-row book-vendors" aria-label="Filter by vendor">${vendorLinks}</div>
        <p class="muted small book-result-count" id="bookResultCount" data-total="${totalBookable}" aria-live="polite">
          ${filtered.length} of ${totalBookable} bookable exams${query ? ` for “${escapeHtml(query)}”` : ''}${askedVendor ? ` at ${escapeHtml(askedVendor)}` : ''}.${!query && !askedVendor ? ' Open a provider below.' : ''}
        </p>
      </section>

      ${orderedVendors.length ? groupHtml : noResults}

      <section class="panel book-notes">
        <h2>Before you pay the provider</h2>
        <ul class="price-includes">
          <li><strong>The fee is the provider's.</strong> It can change by country and by date. The registration page is the authoritative price.</li>
          <li><strong>A voucher is not always cheaper.</strong> Check the expiry, the exam code and whether it can be refunded before you buy one.</li>
          <li><strong>Your name must match your ID.</strong> The provider checks it on the day; a typo at booking is expensive to fix.</li>
          <li><strong>Retired exams cannot be booked.</strong> If the exam you studied has retired, the course page names its replacement.</li>
        </ul>
        <p class="book-disclosure">${escapeHtml(disclosure)}</p>
      </section>

      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

    const base = baseUrl(req);
    sendHtml(res, layout({
      title: 'Book the exam', user, active: 'book', content,
      meta: pageMeta(req, {
        path: '/book',
        description: 'Book a certification exam at the provider: official registration links, known exam facts, voucher routes and honest fee information for Microsoft, AWS, Cisco, CompTIA, Google Cloud, Oracle, SAP, Salesforce and more.',
        jsonLd: [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
              { '@type': 'ListItem', position: 2, name: 'Book the exam', item: `${base}/book` },
            ],
          },
        ],
      }),
    }));
  });
}
