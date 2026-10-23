// Where a learner books the real exam.
//
// A learner who has just finished a course here has one job left - book the
// exam - and today the site sends them off to search for it. A "Book your
// exam" panel does three things: it tells them what the exam actually is (the
// code, the time limit, the fee, the pass mark) and it sends them straight to
// the page where the booking happens.
//
// It can also earn. A voucher reseller or a testing centre pays an affiliate
// a commission on each exam registration - Pearson IT Certification pays 8%,
// and testing centres advertise up to 15% per registration. On a $100-300
// exam that is $10-45 per referral.
//
// The rules that come with the money, and that this file exists to respect:
//
//   - The certification vendors do not run public affiliate programmes for
//     exam registrations. Vouchers are sold through partners, resellers and
//     testing centres, so those are the partners to apply to.
//   - "affiliate" is a material connection and has to be disclosed where the
//     link is, in words. The FTC's Endorsement Guides (16 CFR Part 255) want
//     the disclosure to be clear and conspicuous, and the EU's DSA Article 27
//     wants ads and affiliate content labelled. `rel="sponsored"` is a signal
//     to a crawler, not a substitute for a sentence a person can read.
//   - Many programmes forbid bidding on the advertiser's trademark in paid
//     search, and some forbid an affiliate that uses exam dumps. The product
//     has to be provably original: every question in every bank carries the
//     vendor page it came from, and that is the evidence.
//
// The disclosure next to the link depends on the relationship. A commission
// sentence is only true where a tracked partner link actually exists; a direct
// link to the provider gets the no-commission sentence instead.

import { get, run } from './db.js';
import { escapeHtml } from './util.js';

// The booking page for each vendor, and the place a voucher is bought.
// `book` is where the registration happens; `vouchers` is where a discount
// voucher is bought; `home` is the vendor's certification index, which is
// where a learner is sent when there is no per-exam booking link.
const VENDORS = {
  Microsoft: {
    home: 'https://learn.microsoft.com/en-us/credentials/certifications/',
    // Pearson VUE takes Microsoft's registrations, and the exam UID in the
    // link drops the learner on the right exam's schedule page.
    book: (code) => `https://learn.microsoft.com/en-us/credentials/certifications/schedule-through-pearson-vue?examUid=exam.${encodeURIComponent(code)}`,
    vouchers: 'https://www.pearsonvue.com/us/en/microsoft/vouchers.html',
    booking: 'Pearson VUE',
    // Microsoft publishes one price per country, and the price is shown on
    // the scheduling page for the learner's own region. Claiming a single
    // number here would be wrong for most of the world.
    price: 'Varies by country',
  },
  AWS: {
    home: 'https://aws.amazon.com/certification/',
    book: () => 'https://cp.certmetrics.com/amazon/',
    vouchers: 'https://aws.amazon.com/certification/bulk-voucher/',
    booking: 'a testing centre or online proctor',
  },
  Cisco: {
    // Cisco's own certifications page moved, and the old URL is a 404. The
    // Certification Tracker is where Cisco registrations actually happen,
    // and it is the same CertMetrics portal AWS uses.
    home: 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/index.html',
    book: () => 'https://cp.certmetrics.com/cisco/en/schedule/schedule-exam',
    vouchers: 'https://cp.certmetrics.com/cisco/en/schedule/schedule-exam',
    booking: 'Pearson VUE',
  },
  CompTIA: {
    home: 'https://www.comptia.org/en-us/certifications/',
    book: () => 'https://www.comptia.org/en-us/certifications/',
    // CompTIA's store lives under the certifications menu now; the old
    // "/certifications/testing" page is a 404.
    vouchers: 'https://www.comptia.org/en-us/certifications/',
    booking: 'a testing centre',
  },
  'Google Cloud': {
    home: 'https://cloud.google.com/certification',
    book: () => 'https://cloud.google.com/certification',
    vouchers: 'https://cloud.google.com/certification',
    booking: 'a testing centre or online proctor',
  },
  Oracle: {
    home: 'https://education.oracle.com/oracle-cloud-certification',
    book: () => 'https://education.oracle.com/oracle-cloud-certification',
    vouchers: 'https://education.oracle.com/oracle-cloud-certification',
    booking: 'Oracle University or a testing centre',
  },
  SAP: {
    home: 'https://learning.sap.com/certification',
    book: () => 'https://learning.sap.com/certification',
    vouchers: 'https://learning.sap.com/certification',
    booking: 'a testing centre',
  },
  Salesforce: {
    home: 'https://trailhead.salesforce.com/',
    book: () => 'https://trailhead.salesforce.com/',
    vouchers: 'https://trailhead.salesforce.com/',
    booking: 'a testing centre',
  },
  ServiceNow: {
    // The marketing page under /services/certification is a 404 now. The
    // certification programme itself moved to Now Learning.
    home: 'https://learning.servicenow.com/lxp/en/pages/now-learning-get-certified',
    book: () => 'https://learning.servicenow.com/lxp/en/pages/now-learning-get-certified',
    vouchers: 'https://learning.servicenow.com/lxp/en/pages/now-learning-get-certified',
    booking: 'Kryterion test centres',
  },
  Snowflake: {
    home: 'https://learn.snowflake.com/en/certifications/',
    book: () => 'https://learn.snowflake.com/en/certifications/',
    vouchers: 'https://learn.snowflake.com/en/certifications/',
    booking: 'a testing centre',
  },
  HashiCorp: {
    home: 'https://www.hashicorp.com/en/certification',
    book: () => 'https://www.hashicorp.com/en/certification',
    vouchers: 'https://www.hashicorp.com/en/certification',
    booking: 'a testing centre',
  },
  Okta: {
    home: 'https://certification.okta.com/',
    book: () => 'https://certification.okta.com/',
    vouchers: 'https://certification.okta.com/',
    booking: 'Okta Certification, online proctored',
  },
  CyberArk: {
    home: 'https://training.cyberark.com/',
    book: () => 'https://training.cyberark.com/',
    vouchers: 'https://training.cyberark.com/',
    booking: 'a CyberArk test centre',
  },
  SailPoint: {
    home: 'https://www.sailpoint.com/',
    book: () => 'https://www.sailpoint.com/',
    vouchers: 'https://www.sailpoint.com/',
    booking: 'the certification body that issues it',
  },
  Duo: {
    home: 'https://duo.com/',
    book: () => 'https://duo.com/',
    vouchers: 'https://duo.com/',
    booking: 'the certification body that issues it',
  },
  PMI: {
    home: 'https://www.pmi.org/certifications',
    book: () => 'https://www.pmi.org/certifications',
    vouchers: 'https://www.pmi.org/certifications',
    booking: 'a Pearson VUE test centre',
  },
  SHRM: {
    home: 'https://www.shrm.org/certification',
    book: () => 'https://www.shrm.org/certification',
    vouchers: 'https://www.shrm.org/certification',
    booking: 'a SHRM exam centre',
  },
  ISACA: {
    home: 'https://www.isaca.org/credentials',
    book: () => 'https://www.isaca.org/credentials',
    vouchers: 'https://www.isaca.org/credentials',
    booking: 'an ISACA exam centre',
  },
  ACRP: {
    home: 'https://www.acrpnet.org/certification/',
    book: () => 'https://www.acrpnet.org/certification/',
    vouchers: 'https://www.acrpnet.org/certification/',
    booking: 'a testing centre',
  },
  IAPP: {
    home: 'https://iapp.org/certification/',
    book: () => 'https://iapp.org/certification/',
    vouchers: 'https://iapp.org/certification/',
    booking: 'a testing centre',
  },
  Kubernetes: {
    home: 'https://www.cncf.io/training/certification/',
    book: () => 'https://www.cncf.io/training/certification/',
    vouchers: 'https://www.cncf.io/training/certification/',
    booking: 'the Linux Foundation',
  },
  'Red Hat': {
    home: 'https://www.redhat.com/en/services/certification',
    book: () => 'https://www.redhat.com/en/services/certification',
    vouchers: 'https://www.redhat.com/en/services/certification',
    booking: 'a testing centre',
  },
  Databricks: {
    home: 'https://www.databricks.com/learn/certification',
    book: () => 'https://www.databricks.com/learn/certification',
    vouchers: 'https://www.databricks.com/learn/certification',
    booking: 'a testing centre',
  },
  PeopleCert: {
    home: 'https://www.peoplecert.org/',
    book: () => 'https://www.peoplecert.org/',
    vouchers: 'https://www.peoplecert.org/',
    booking: 'a PeopleCert centre',
  },
};

// The vendor's own page for one exam, where the vendor has one. Used for the
// facts on the panel and as a second way into the same exam.
// Keyed by the exam's own id, not by the code the learner reads.
const EXAM_PAGES = {
  // AWS publishes one page per certification.
  'AWS-CCP': 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  'AWS-AIF': 'https://aws.amazon.com/certification/certified-ai-practitioner/',
  'AWS-SAA': 'https://aws.amazon.com/certification/certified-solutions-architect-associate/',
  'AWS-SAP3': 'https://aws.amazon.com/certification/certified-solutions-architect-professional/',
  'AWS-MLA': 'https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/',
  'AWS-DEA': 'https://aws.amazon.com/certification/certified-data-engineer-associate/',
  'AWS-SOA': 'https://aws.amazon.com/certification/certified-cloudops-engineer-associate/',
  'AWS-DVA3': 'https://aws.amazon.com/certification/certified-developer-associate/',
  'AWS-DVA': 'https://aws.amazon.com/certification/certified-developer-associate/',
  'AWS-DOP': 'https://aws.amazon.com/certification/certified-devops-engineer-professional/',
  'AWS-SCS': 'https://aws.amazon.com/certification/certified-security-specialty/',
  'AWS-ANS': 'https://aws.amazon.com/certification/certified-advanced-networking-specialty/',
};

// An exam that is not one exam. The multi-track suite is a bundle of three
// Microsoft certifications, and there is nothing to book for it.
const NOT_BOOKABLE = new Set(['ALL']);

// The per-exam facts that were checked against the vendor's own page. A fact
// that is not here is not shown: the panel prints what is known and says
// nothing it has not verified.
export const EXAM_FACTS = {
  'AWS-AIF': { duration: '90 minutes', price: 'US$100', format: '65 questions, 50 scored' },
  'AZ-104': { duration: '100 minutes', price: 'Varies by country', format: 'Multiple choice, 40-50 questions' },
};

// The affiliate relationships to apply for, and what they pay. The site works
// without them - the panel is a convenience - but this is where the money is.
export const AFFILIATE_PROGRAMMES = [
  {
    id: 'pearson-it',
    name: 'Pearson IT Certification affiliate programme',
    pays: '8% of the sale',
    note: 'Pearson delivers a large share of the vendor exams and runs its own affiliate programme with a 60-day cookie.',
    url: 'https://www.pearsonitcertification.com/affiliates/',
  },
  {
    id: 'testing-centres',
    name: 'Testing centres and voucher resellers',
    pays: 'up to 15% per exam registration',
    note: 'The centres that sit the exam are the ones who actually take the money for a registration, and several of them run affiliate programmes with a per-registration fee.',
    url: 'https://certifsit.com/',
  },
  {
    id: 'training-platforms',
    name: 'Training platforms (Udemy, Coursera and the like)',
    pays: '15-45% of a course sale',
    note: 'A much larger payment per sale than an exam registration, and it does not require the learner to spend anything on an exam. Worth a small set of deep links from each exam page to the vendor course and the best-priced practice courses.',
    url: 'https://www.coursera.org/about/affiliates',
  },
];

// The disclosure that sits next to every link that can earn.
export const DISCLOSURE = 'We may earn a commission if you book through these links. It costs you nothing extra, and it keeps this site free.';

// The honest counterpart when the link is the provider's own page: there is no
// tracked partner route, so there is no commission to disclose.
export const DIRECT_DISCLOSURE = 'We do not earn a commission on these booking links today. If a partner route is added, the link and this notice change together, before it goes live.';

// The vendor of a course, taken from the exam's own vendor field.
function vendorOf(exam) {
  return String(exam?.exam_vendor || exam?.vendor || '').trim() || null;
}

// The vendor's certification index, used when there is no per-exam link.
export function vendorHome(vendor) {
  const v = VENDORS[String(vendor || '').trim()];
  return v ? v.home : null;
}

// The vendor's own booking and voucher pages, ignoring anything stored for
// this exam. The stored row wins when there is one, so this is what the
// tool that seeds the rows compares against - the question it answers is
// "is the stored URL still the one the vendor publishes?".
export function vendorBookingDefaults(vendor, code) {
  const v = VENDORS[String(vendor || '').trim()];
  if (!v) return null;
  const bookUrl = typeof v.book === 'function' ? v.book(String(code || '').trim()) : (v.book || null);
  if (!bookUrl) return null;
  return { bookUrl, voucherUrl: v.vouchers || null };
}

// Can this exam be booked? A retired exam cannot, and neither can the
// multi-track suite, which is not one exam.
export function examIsBookable(examId) {
  if (!examId) return false;
  const id = String(examId).trim();
  if (NOT_BOOKABLE.has(id)) return false;
  const exam = get('SELECT id AS exam_id, short_code AS exam_code, vendor AS exam_vendor, status FROM exams WHERE id = ?', id);
  if (!exam) return false;
  if (exam.status === 'retired') return false;
  return Boolean(bookingLinks(exam));
}

// The stored link for an exam, if one has been set up.
export function examLinkRow(examId) {
  if (!examId) return null;
  try {
    return get('SELECT * FROM exam_links WHERE exam_id = ?', String(examId)) || null;
  } catch {
    return null;
  }
}

// The links for one exam: the vendor's own booking page, the voucher page, and
// the affiliate link when there is one.
export function bookingLinks(exam) {
  const examId = String(exam?.exam_id || '').trim();
  if (!examId || NOT_BOOKABLE.has(examId)) return null;
  const vendor = vendorOf(exam);
  const v = vendor ? VENDORS[vendor] : null;
  const row = examLinkRow(examId);
  const code = String(exam.exam_id || exam.exam_code || '').trim();
  const bookUrl = (row && row.book_url)
    || (v && typeof v.book === 'function' ? v.book(code) : (v ? v.book : null));
  if (!bookUrl) return null;
  const affiliateUrl = (row && row.affiliate_url) || null;
  return {
    vendor,
    code: String(exam.exam_code || code).trim(),
    bookUrl,
    voucherUrl: (row && row.voucher_url) || (v ? v.vouchers : null),
    examPage: EXAM_PAGES[examId] || null,
    booking: (v ? v.booking : 'the exam provider'),
    price: (row && row.price_usd ? `US$${row.price_usd}` : (v ? v.price : null)),
    affiliateUrl,
    hasAffiliate: Boolean(affiliateUrl),
    network: (row && row.network) || null,
  };
}

// The facts the panel prints. Only what is known.
function factList(exam, links, extra = {}) {
  const facts = [];
  const push = (label, value) => { if (value) facts.push({ label, value }); };
  push('Exam code', links.code);
  push('Format', extra.format || EXAM_FACTS[exam.exam_id]?.format);
  push('Time limit', extra.duration || EXAM_FACTS[exam.exam_id]?.duration);
  push('Pass mark', extra.passMark);
  push('Exam fee', extra.price || links.price);
  push('Practice questions here', extra.questions ? String(extra.questions) : null);
  return facts;
}

// The panel that goes on the exam page.
export function bookExamPanel(exam, extra = {}) {
  if (!exam) return '';
  const links = bookingLinks(exam);
  if (!links) return '';
  const facts = factList(exam, links, extra);
  const target = links.affiliateUrl || links.bookUrl;
  const rel = links.hasAffiliate ? ' rel="sponsored noopener"' : ' rel="noopener"';
  const examId = encodeURIComponent(exam.exam_id || exam.exam_code || '');

  return `
    <section class="panel book-exam" id="book-exam">
      <h2>Book the exam</h2>
      <p class="muted small">The preparation is done here. This is the part the exam provider handles: the booking, the identity check and the certificate.</p>
      ${facts.length ? `
      <dl class="exam-facts">
        ${facts.map((f) => `<div><dt>${escapeHtml(f.label)}</dt><dd>${escapeHtml(f.value)}</dd></div>`).join('\n        ')}
      </dl>` : ''}
      <div class="book-actions">
        <a class="btn btn-primary" href="/go/${examId}"${rel} target="_blank" data-track="book-exam">
          Book with ${escapeHtml(links.booking)} <span aria-hidden="true">→</span>
        </a>
        ${links.voucherUrl ? `<a class="btn btn-ghost" href="/go/${examId}/voucher" rel="noopener" target="_blank">Buy a voucher</a>` : ''}
        <a class="btn btn-ghost" href="/mock/${examId}">Take a timed mock first</a>
        ${links.examPage ? `<a class="btn btn-ghost" href="${escapeHtml(links.examPage)}" rel="noopener" target="_blank">What the exam covers</a>` : ''}
      </div>
      <p class="book-disclosure">${escapeHtml(links.hasAffiliate ? DISCLOSURE : DIRECT_DISCLOSURE)}</p>
    </section>`;
}

// A click on a booking link. Recorded so the exam pages can be ranked by what
// actually sends a learner to a registration.
export function recordExamLinkClick({ examId, kind = 'book', via = 'direct', userId = null, ip = null, referer = null } = {}) {
  try {
    run(
      `INSERT INTO exam_link_clicks(exam_id, kind, via, user_id, referer, ip) VALUES(?, ?, ?, ?, ?, ?)`,
      examId || null, kind, via, userId, referer, ip,
    );
  } catch {
    // A tracking failure must never break a redirect.
  }
}
