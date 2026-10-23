// The hop from a booking button to the exam provider.
//
// Every booking link on the site points here rather than straight at the
// provider, for three reasons:
//
//   1. The click is recorded, so the exam pages can be ranked by what
//      actually sends a learner to a registration instead of by guesswork.
//   2. The target is read from our own table, never from the query string, so
//      this cannot be used as an open redirect.
//   3. When an affiliate link exists, it is the affiliate link that gets
//      used - one place to change it, and one place to report on it.

import { currentUser } from '../auth.js';
import { bookingLinks, recordExamLinkClick, vendorHome } from '../booking.js';
import { get, logAudit } from '../db.js';
import { clientIp } from '../ratelimit.js';
import { redirect } from '../util.js';

// Only a real web address is ever redirected to.
function safeTarget(url) {
  const value = String(url || '').trim();
  if (!/^https:\/\/[a-z0-9.-]+/i.test(value)) return null;
  return value;
}

function examFor(id) {
  return get(
    `SELECT id AS exam_id, short_code AS exam_code, vendor AS exam_vendor, name
       FROM exams WHERE id = ?`,
    String(id),
  );
}

export function registerBookingRoutes(router) {
  // /go/:examId        -> the booking page
  // /go/:examId/voucher -> the voucher page
  const hop = (req, res, { params }, kind) => {
    const exam = examFor(params.examId);
    const links = exam ? bookingLinks(exam) : null;
    // The affiliate URL is the booking destination when one exists. `book_url`
    // is the provider's own page and is always there; the affiliate link only
    // replaces it when a real partner relationship has been configured. A
    // voucher click is separate: it goes to the voucher route, not the
    // registration route. A malformed affiliate URL falls back to the official
    // page rather than to a dead end.
    const wanted = kind === 'voucher' ? links?.voucherUrl : (links?.affiliateUrl || links?.bookUrl);
    const target = safeTarget(wanted) || (kind === 'voucher' ? null : safeTarget(links?.bookUrl));
    if (!target) {
      // Nothing to send them to. The vendor's own certification index is a
      // better answer than a dead end.
      const home = exam ? vendorHome(exam.exam_vendor) : null;
      if (home) return redirect(res, home, 302);
      return redirect(res, '/catalog', 302);
    }
    const via = links.hasAffiliate ? 'affiliate' : 'direct';
    const user = currentUser(req);
    recordExamLinkClick({
      examId: exam.exam_id,
      kind,
      via,
      userId: user?.id || null,
      ip: clientIp(req),
      referer: String(req.headers.referer || '').slice(0, 300) || null,
    });
    logAudit({
      actorId: user?.id || null,
      actorEmail: user?.email || null,
      action: `exam.${kind}_click`,
      target: exam.exam_id,
      meta: { via },
      ip: clientIp(req),
    });
    return redirect(res, target, 302);
  };

  router.get('/go/:examId', (req, res, ctx) => hop(req, res, ctx, 'book'));
  router.get('/go/:examId/voucher', (req, res, ctx) => hop(req, res, ctx, 'voucher'));
}
