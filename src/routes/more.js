// The mobile bottom nav is the only navigation a phone has - the left rail
// is a desktop thing. This page is what "More" opens: every destination in the
// product, in one list, with the ones that matter most first and the
// housekeeping (feedback, settings) at the bottom.
//
// The icons used to be hand-written path data with malformed coordinates, so
// four of them rendered blank. They come from the shared icon set now, which
// is one source of truth and cannot drift from the rail.
import { currentUser } from '../auth.js';
import { feedbackForm } from '../components.js';
import { icon, layout, pageHeader, assetVersion } from '../views.js';
import { pageMeta } from './seo.js';

export function registerMoreRoutes(router) {
  router.get('/more', (req, res) => {
    const user = currentUser(req);
    if (!user) {
      return res.writeHead(302, { location: '/login' }).end();
    }
    const items = [
      { href: '/catalog', label: 'Library', note: 'Every exam bank in one list', ic: 'library' },
      { href: '/explore', label: 'Open Library', note: 'Learn anything — free, Wikipedia-sized deep-dives', ic: 'book' },
      { href: '/readiness', label: 'Readiness mocks', note: 'A timed mock, scored against the real pass mark', ic: 'cap' },
      { href: '/flashcards', label: 'Recall', note: 'Spaced-repetition deck, built from the lessons', ic: 'recall' },
      { href: '/exam', label: 'Exam simulator', note: 'Timed case studies and the non-reversible drill', ic: 'exam' },
      { href: '/book', label: 'Book the exam', note: 'Official booking links, voucher routes and fees', ic: 'book' },
      { href: '/progress', label: 'Insights', note: 'Readiness, mastery and your study plan', ic: 'insights' },
      { href: '/vendors', label: 'By vendor', note: 'Every track, grouped by who issues it', ic: 'vendors' },
      { href: '/referral', label: 'Refer a friend', note: 'Give 20% off, earn credit on yours', ic: 'gift' },
      { href: '/pricing', label: 'Pricing', note: 'The free tier, and what the Sprint Pack adds', ic: 'tag' },
      { href: '/settings', label: 'Settings', note: 'Profile, design and study plan', ic: 'settings' },
    ];
    if (user.role === 'admin') {
      items.push({ href: '/admin', label: 'Console', note: 'Users, content and the audit trail', ic: 'console' });
    }

    const content = `
      ${pageHeader('Everything', 'Every part of the site, in one list.')}
      <div class="more-list">
        ${items.map((i) => `
          <a class="more-item" href="${i.href}">
            <span class="more-icon" aria-hidden="true">${icon(i.ic, 20)}</span>
            <span class="more-text">
              <span class="more-label">${i.label}</span>
              <span class="muted small">${i.note}</span>
            </span>
            <span class="more-arrow" aria-hidden="true">→</span>
          </a>`).join('\n')}
        <button class="more-item" type="button" id="installApp" hidden>
          <span class="more-icon" aria-hidden="true">${icon('download', 20)}</span>
          <span class="more-text">
            <span class="more-label">Install the app</span>
            <span class="muted small">Add CertForge to your home screen</span>
          </span>
          <span class="more-arrow" aria-hidden="true">+</span>
        </button>
      </div>
      <section class="panel">
        <h2>Tell us what is wrong</h2>
        <p class="muted small">A question with the wrong answer, a lesson that does not make sense, a page that
          does not work — say so here and it goes into the queue the people who write the content read.</p>
        ${feedbackForm({ kind: 'site', label: 'Report a problem with the site', compact: true })}
      </section>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    const html = layout({
      title: 'Everything', user, active: 'more', content,
      meta: pageMeta(req, {
        path: '/more',
        robots: 'noindex,follow',
        description: 'Every part of CertForge in one list: the library, the readiness mocks, the Recall deck, the exam simulator, the booking desk, insights and settings.',
      }),
    });
    res.end(html);
  });
}
