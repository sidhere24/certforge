// The mobile bottom nav is the only navigation a phone has - the left rail
// is a desktop thing. It had five items and none of them was Recall or
// Vendors, so a learner on a phone could not reach the spaced-repetition
// deck at all.
//
// This page is what "More" opens: every destination in the product, in one
// list, with the ones that matter most first.
import { currentUser } from '../auth.js';
import { feedbackForm } from '../components.js';
import { badge, emptyState, layout, pageHeader, assetVersion } from '../views.js';
import { pageMeta } from './seo.js';

const ICONS = {
  library: 'M4 5.5A1.5 1.5 0 0 1 1.5A1.5 1.5 0 0 1-1.5 1.5M4 10.5A1.5 1.5 0 0 1 1.5 1.5 0 0 1-1.5 1.5M7 2h9a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z',
  recall: 'M4 5.5A1.5 1.5 0 0 1 1.5A1.5 1.5 0 0 1-1.5 1.5M4 10.5A1.5 1.5 0 0 1 1.5 1.5 0 0 1-1.5 1.5M9 9l2 2 4-4',
  practice: 'M12 3v18M5 7l7-4 7 4M5 7v10l7 4 7-4V7',
  vendors: 'M3 9l1-5h8l1 5M4 9v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V9M3 9h18',
  insights: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  exam: 'M12 3l9 5-9 5-9-5 9zM3 8v6c0 2 4 3 9 3s9-1 9-3V8',
  cap: 'M22 10 12 5 2 10l10 5 10-5Z M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.6 1.6 0 0 0 .3 2 2 0 0 0 1.6 1.6 1.6 0 0 0 2 1.6 2 2 0 0 0 1.6-1.6 1.6 1.6 0 0 0-2 1.6-1.6-1.6 0 0 0-2-1.6-1.6-2 2 0 0 0-1.6-1.6-1.6-1.6 0 0 0 1.6-1.6 1.6-2 2 0 0 0 1.6 1.6 1.6 1.6 0 0 0 2 1.6',
  console: 'M4 6h16M4 12h16M4 18h16M9 6v12',
};

export function registerMoreRoutes(router) {
  router.get('/more', (req, res) => {
    const user = currentUser(req);
    if (!user) {
      return res.writeHead(302, { location: '/login' }).end();
    }
    const items = [
      { href: '/catalog', label: 'Library', note: 'Every exam bank in one list', ic: 'library' },
      { href: '/readiness', label: 'Readiness', note: 'A timed mock, scored against the pass mark', ic: 'cap' },
      { href: '/flashcards', label: 'Recall', note: 'Spaced-repetition deck', ic: 'recall' },
      { href: '/exam', label: 'Exam simulator', note: 'Timed case studies and mock exams', ic: 'exam' },
      { href: '/vendors', label: 'By vendor', note: 'Every track, grouped by who issues it', ic: 'vendors' },
      { href: '/progress', label: 'Insights', note: 'Readiness, mastery and your plan', ic: 'insights' },
      { href: '/pricing', label: 'Pricing', note: 'The free tier, and what the Sprint Pack adds', ic: 'cap' },
      { href: '/settings', label: 'Settings', note: 'Profile, design, study plan', ic: 'settings' },
    ];
    if (user.role === 'admin') {
      items.push({ href: '/admin', label: 'Console', note: 'Users, content and the audit trail', ic: 'console' });
    }

    const content = `
      ${pageHeader('Everything', 'Every part of the site, in one list.')}
      <section class="panel">
        <h2>Tell us what is wrong</h2>
        <p class="muted small">A question with the wrong answer, a lesson that does not make sense, a page that does not work - say so here and it goes into the queue the people who write the content read.</p>
        ${feedbackForm({ kind: 'site', label: 'Report a problem with the site', compact: true })}
      </section>
      <div class="more-list">
        ${items.map((i) => `
          <a class="more-item" href="${i.href}">
            <span class="more-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[i.ic] || ''}"/></svg>
            </span>
            <span class="more-text">
              <span class="more-label">${i.label}</span>
              <span class="muted small">${i.note}</span>
            </span>
          </a>`).join('\n')}
      </div>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    const html = layout({
      title: 'Everything', user, active: '', content,
      meta: pageMeta(req, {
        path: '/more',
        robots: 'noindex,follow',
        description: 'Every part of CertForge in one list: the library, the readiness mocks, the Recall deck, the exam simulator, insights and settings.',
      }),
    });
    res.end(html);
  });
}
