// Where a learner books the real exam.
//
// The idea: a learner who has finished a course here has one job left -
// book the exam - and today the site sends them off to search for it. A
// "Book your exam" panel does three things: it tells them what the exam
// actually is (code, format, duration, pass mark) and it sends them
// straight to the booking page.
//
// It can also earn. A voucher reseller or testing centre pays an affiliate
// a commission on each exam registration - Pearson IT Certification pays 8%,
// and testing centres advertise up to 15% per registration. That is between
// $10 and $45 on a $100-300 exam.
//
// The rules that come with the money, and that this file exists to respect:
//
//   - The certification vendors do not run public affiliate programmes for
//     exam registrations. Vouchers go through partners, resellers and
//     testing centres, so those are the partners to apply to.
//   - "affiliate" is a material connection and has to be disclosed where the
//     link is, in words - the FTC's Endorsement Guides (16 CFR Part 255)
//     want it clear and conspicuous, and the EU's DSA Article 27 wants ads
//     and affiliate content labelled. `rel="sponsored"` is a signal to a
//     crawler, not a substitute for a sentence a person can read.
//   - Many programmes forbid bidding on the advertiser's trademark in paid
//     search, and some forbid the affiliate from using dumps. The product
//     must be provably original: every question in every bank carries the
//     vendor page it came from, and that is the evidence.

import { escapeHtml } from './util.js';

// The vendor's own certification pages. These are the links a learner should
// be sent to when there is no affiliate relationship yet - the panel is
// useful on its own.
const VENDORS = {
  Microsoft: {
    // The exam page carries the code, the format, the price and the booking
    // button, so the deep link is the right target.
    book: (code) => `https://learn.microsoft.com/en-us/credentials/examinations/${String(code).toLowerCase()}/`,
    vouchers: 'https://www.pearsonvue.com/us/en/microsoft/vouchers.html',
    booking: 'Pearson VUE',
  },
  AWS: {
    book: () => 'https://aws.amazon.com/certification/',
    vouchers: 'https://aws.amazon.com/certification/',
    booking: 'Pearson VUE or a testing centre',
  },
  Cisco: {
    book: () => 'https://www.cisco.com/c/en/us/training-events/certifications.html',
    vouchers: 'https://www.pearsonvue.com/',
    booking: 'Pearson VUE',
  },
  CompTIA: {
    book: () => 'https://www.comptia.org/certifications',
    vouchers: 'https://www.comptia.org/',
    booking: 'a testing centre',
  },
  'Google Cloud': {
    book: () => 'https://cloud.google.com/certification',
    vouchers: 'https://cloud.google.com/certification',
    booking: 'a testing centre',
  },
  Oracle: {
    book: () => 'https://education.oracle.com/oracle-cloud-certification',
    vouchers: 'https://education.oracle.com/oracle-cloud-certification',
    booking: 'Oracle University or a testing centre',
  },
  SAP: {
    book: () => 'https://learning.sap.com/certification',
    vouchers: 'https://learning.sap.com/certification',
    booking: 'a testing centre',
  },
  ServiceNow: {
    book: () => 'https://www.servicenow.com/services/certification',
    vouchers: 'https://www.servicenow.com/services/certification',
    booking: 'Pearson VUE',
  },
  Snowflake: {
    book: () => 'https://learn.snowflake.com/en/certifications/',
    vouchers: 'https://learn.snowflake.com/en/certifications/',
    booking: 'a testing centre',
  },
  HashiCorp: {
    book: () => 'https://www.hashicorp.com/en/certification',
    vouchers: 'https://www.hashicorp.com/en/certification',
    booking: 'Credly',
  },
  Kubernetes: {
    book: () => 'https://www.cncf.io/training/certification/',
    vouchers: 'https://www.cncf.io/training/certification/',
    booking: 'the Linux Foundation',
  },
  'Red Hat': {
    book: () => 'https://www.redhat.com/en/services/certification',
    vouchers: 'https://www.redhat.com/en/services/certification',
    booking: 'a testing centre',
  },
  Salesforce: {
    book: () => 'https://trailhead.salesforce.com/',
    vouchers: 'https://trailhead.salesforce.com/',
    booking: 'a testing centre',
  },
  Databricks: {
    book: () => 'https://www.databricks.com/learn/certification',
    vouchers: 'https://www.databricks.com/learn/certification',
    booking: 'a testing centre',
  },
  PeopleCert: {
    book: () => 'https://www.peoplecert.org/',
    vouchers: 'https://www.peoplecert.org/',
    booking: 'a PeopleCert centre',
  },
};

// The affiliate relationships to apply for, and what they pay. The site
// works without them - the panel is a convenience - but this is where the
// money is, and it is worth an application.
export const AFFILIATE_PROGRAMMES = [
  {
    id: 'pearson-it',
    name: 'Pearson IT Certification affiliate programme',
    pays: '8% of the sale',
    note: 'Pearson delivers a large share of the vendor exams, and runs its own affiliate programme with a 60-day cookie.',
    url: 'https://www.pearsonitcertification.com/affiliates/',
  },
  {
    id: 'testing-centres',
    name: 'Testing centres and voucher resellers',
    pays: 'up to 15% per exam registration',
    note: 'The centres that sit in the exam room are the ones who actually take the money for a registration, and several of them run affiliate programmes with a per-registration fee.',
    url: 'https://www.credly.com/',
  },
  {
    id: 'training-platforms',
    name: 'Training platforms (Udemy, Coursera and the like)',
    pays: '15-45% of a course sale',
    note: 'A much larger payment per sale than an exam registration, and it does not require the learner to spend anything on an exam. Worth carrying a small set of deep links from each exam page to the vendor course and the best-priced practice courses.',
    url: 'https://www.coursera.org/about/affiliates',
  },
];

// The disclosure that has to sit next to every link that can earn.
export const DISCLOSURE = 'We may earn a commission if you book through these links. It costs you nothing extra, and it keeps this site free.';

export function vendorFor(exam) {
  return VENDORS[exam?.vendor] || null;
}

// The links for one exam.
export function bookingLinks(exam) {
  const v = vendorFor(exam);
  if (!v) return null;
  const code = String(exam.short_code || exam.exam_code || exam.id || '').trim();
  const bookUrl = typeof v.book === 'function' ? v.book(code) : v.book;
  const affiliateUrl = exam.affiliate_url || null;
  return {
    bookUrl,
    voucherUrl: v.vouchers,
    booking: v.booking,
    affiliateUrl,
    hasAffiliate: Boolean(affiliateUrl),
  };
}

// The panel that goes on the exam page.
export function bookExamPanel(exam, facts = {}) {
  const links = bookingLinks(exam);
  if (!links) return '';
  const target = links.affiliateUrl || links.bookUrl;
  const rel = links.affiliateUrl ? ' rel="sponsored noopener"' : ' rel="noopener"';
  const code = String(exam.short_code || exam.exam_code || exam.id || '').trim();
  const factsHtml = [
    facts.code ? { label: 'Exam code', value: code } : null,
    facts.format ? { label: 'Format', value: facts.format } : null,
    facts.duration ? { label: 'Time limit', value: facts.duration } : null,
    facts.passMark ? { label: 'To pass', value: facts.passMark } : null,
    facts.price ? { label: 'Exam fee', value: facts.price } : null,
  ].filter(Boolean);

  return `
    <section class="panel book-exam" id="book-exam">
      <h2>Book the exam</h2>
      <p class="muted small">You have the preparation. This is the part the exam provider handles - the booking, the identity check and the certificate.</p>
      ${factsHtml.length ? `
      <dl class="exam-facts">
        ${factsHtml.map((f) => `<div><dt>${escapeHtml(f.label)}</dt><dd>${escapeHtml(f.value)}</dd></div>`).join('\n        ')}
      </dl>` : ''}
      <div class="book-actions">
        <a class="btn btn-primary" href="/go/${encodeURIComponent(exam.exam_id || exam.id)}${links.affiliateUrl ? '?via=affiliate' : ''}"${rel} target="_blank" data-track="book-exam">
          Book with ${escapeHtml(links.booking)} <span aria-hidden="true">→</span>
        </a>
        <a class="btn btn-ghost" href="${escapeHtml(links.voucherUrl)}" rel="noopener" target="_blank">Buy a voucher</a>
      </div>
      <p class="book-disclosure">${escapeHtml(DISCLOSURE)}</p>
    </section>`;
}
