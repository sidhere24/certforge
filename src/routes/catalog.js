// Catalog: browse courses, view a course, enroll.

import { countUsers, currentUser } from '../auth.js';
import {
  courseAnswerSpread, courseIsIndexable, courseOptionNoteCoverage, courseProgress, courseTree, enroll,
  examDomains, getCourseBySlug, isEnrolled, listCourses, sampleQuestions,
} from '../queries.js';
import { escapeHtml, redirect, safeNext, sendHtml } from '../util.js';
import { badge, emptyState, flashBlock, layout, pageHeader, progressBar } from '../views.js';
import { courseThumb } from '../components.js';
import { publicAccessNote, publicExamSections } from '../publicExam.js';
import { breadcrumbJsonLd, courseDescription, courseJsonLd, pageMeta } from './seo.js';

export function registerCatalogRoutes(router) {
  router.get('/catalog', (req, res) => {
    const user = currentUser(req);
    const courses = listCourses();
    const cards = courses.map((c) => {
      const prog = user ? courseProgress(user.id, c.id) : null;
      return `<a class="course-card" href="/courses/${encodeURIComponent(c.slug)}">
        ${courseThumb(c.exam_code, c.title)}
        <div class="course-card-top">
          ${c.exam_code ? badge(c.exam_code, 'exam') : badge('Track', 'neutral')}
          ${c.workload_hours ? `<span class="muted small">${c.workload_hours}h</span>` : ''}
        </div>
        <h3>${escapeHtml(c.title)}</h3>
        <p class="muted">${escapeHtml(c.summary)}</p>
        <div class="course-card-meta">
          <span>${c.module_count} modules</span><span>${c.lesson_count} lessons</span><span>${c.question_count} questions</span>
        </div>
        ${prog ? `<div class="course-card-progress">${progressBar(prog.pct, `${prog.done}/${prog.total} lessons`)}</div>` : ''}
      </a>`;
    }).join('\n');

    const content = `
      ${pageHeader('Course catalog', 'Pick a track and start working through it.')}
      ${!user && countUsers() > 0 ? flashBlock('', 'Sign in to enroll and track your progress.') : ''}
      <div class="catalog-search">
        <input type="search" id="catalogSearch" placeholder="Search by exam code, name, or topic…" aria-label="Search courses" autocomplete="off">
      </div>
      <div class="catalog-filters" role="group" aria-label="Filter courses">
        <button class="catalog-filter-chip is-active" data-filter="all" aria-pressed="true">All</button>
        <button class="catalog-filter-chip" data-filter="azure" aria-pressed="false">Azure</button>
        <button class="catalog-filter-chip" data-filter="security" aria-pressed="false">Security</button>
        <button class="catalog-filter-chip" data-filter="m365" aria-pressed="false">Microsoft 365</button>
        <button class="catalog-filter-chip" data-filter="dynamics" aria-pressed="false">Dynamics</button>
        <button class="catalog-filter-chip" data-filter="fundamentals" aria-pressed="false">Fundamentals</button>
        <button class="catalog-filter-chip" data-filter="associate" aria-pressed="false">Associate</button>
        <button class="catalog-filter-chip" data-filter="expert" aria-pressed="false">Expert</button>
      </div>
      <div class="grid-cards" id="catalogGrid">${cards || emptyState('No courses yet', 'An administrator needs to create a course first.')}</div>
      <div class="exam-modal-overlay" id="examModal" role="dialog" aria-modal="true" aria-labelledby="examModalTitle">
        <div class="exam-modal">
          <button class="exam-modal-close" id="examModalClose" aria-label="Close">&times;</button>
          <h2 id="examModalTitle"></h2>
          <div id="examModalBody"></div>
        </div>
      </div>
      <script src="/assets/app.js" defer></script>`;

    sendHtml(res, layout({
      title: 'Catalog', user, active: 'library', content,
      meta: pageMeta(req, {
        path: '/catalog',
        description: 'Every certification track in one library — Microsoft, AWS, Cisco and Google Cloud: structured lessons, hands-on labs and exam-style questions with explanations.',
      }),
    }));
  });

  router.get('/courses/:slug', (req, res, { params }) => {
    const user = currentUser(req);
    const course = getCourseBySlug(params.slug);
    if (!course) {
      return sendHtml(res, layout({ title: 'Not found', user, active: 'library', content: emptyState('Course not found', 'That course does not exist.') }), 404);
    }
    const enrolled = isEnrolled(user?.id, course.id);
    const tree = courseTree(course.id, user?.id);
    const prog = user ? courseProgress(user.id, course.id) : null;

    // The public-facing blocks. `indexable` decides the robots meta below as well as
    // the sample questions, so what the page shows and how it asks to be indexed can
    // never disagree. Samples are only fetched when they will actually be rendered.
    const indexable = courseIsIndexable(course.id);
    const spread = courseAnswerSpread(course.id);
    const domains = examDomains(course.exam_id);
    const samples = indexable && !user ? sampleQuestions(course.id) : [];
    // Measured, not assumed: the sample block only claims "every option explained"
    // when every question in the bank really carries per-option notes.
    const notesComplete = indexable && !user ? courseOptionNoteCoverage(course.id).complete : false;

    const modulesHtml = tree.map((m) => `
      <section class="module">
        <header class="module-head">
          <div>
            <h2>${m.position}. ${escapeHtml(m.title)}</h2>
            ${m.summary ? `<p class="muted small">${escapeHtml(m.summary)}</p>` : ''}
          </div>
          <div class="module-progress">${progressBar(m.pct, `${m.completed}/${m.total}`)}</div>
        </header>
        <ol class="lesson-list">
          ${m.lessons.map((l) => `
            <li class="lesson-row${l.completed ? ' is-done' : ''}">
              <span class="lesson-check">${l.completed ? '✓' : '○'}</span>
              <a class="lesson-link" href="${enrolled ? `/lessons/${l.id}` : `/courses/${encodeURIComponent(course.slug)}`}">${escapeHtml(l.title)}</a>
              <span class="muted small">${l.est_minutes ? l.est_minutes + ' min' : ''}</span>
            </li>`).join('\n')}
        </ol>
      </section>`).join('\n');

    const action = !user
      ? `<a class="btn btn-primary" href="/login?next=${encodeURIComponent('/courses/' + course.slug)}">Sign in to enroll</a>`
      : enrolled
        ? `<a class="btn btn-primary" href="/courses/${encodeURIComponent(course.slug)}#curriculum">Continue</a>`
        : `<form method="post" action="/courses/${course.id}/enroll"><input type="hidden" name="next" value="/courses/${encodeURIComponent(course.slug)}"><button class="btn btn-primary" type="submit">Enroll</button></form>`;

    const url = new URL(req.url, 'http://localhost');
    const content = `
      ${pageHeader(course.title, course.summary, action)}
      ${flashBlock(url.searchParams.get('ok'), url.searchParams.get('err'))}
      ${course.description ? `<div class="panel prose"><p>${escapeHtml(course.description)}</p></div>` : ''}
      ${prog ? `<div class="panel"><div class="panel-row"><span class="muted">Your progress</span><span class="mono">${prog.done}/${prog.total} lessons · ${Math.round(prog.pct)}%</span></div>${progressBar(prog.pct)}</div>` : ''}
      ${publicExamSections({ course, tree, domains, samples, spread, indexable, signedIn: !!user, notesComplete })}
      <div id="curriculum" class="curriculum">${modulesHtml || emptyState('No content yet', 'This course has no modules.')}</div>
      ${publicAccessNote()}`;

    // Unique per exam, cut on a word boundary — see courseDescription() in seo.js.
    const seoDescription = courseDescription(course);

    sendHtml(res, layout({
      title: course.title, user, active: 'library', content,
      meta: pageMeta(req, {
        path: `/courses/${encodeURIComponent(course.slug)}`,
        description: seoDescription,
        // A page carrying cloned placeholder questions stays out of the index; see
        // courseIsIndexable() in queries.js for the rule and the reasoning behind it.
        robots: indexable ? 'index,follow' : 'noindex,follow',
        jsonLd: [courseJsonLd(req, course), breadcrumbJsonLd(req, course)],
      }),
    }));
  });

  // Separate vendor section away from the Microsoft catalog. Groups courses by
  // vendor so AWS / Cisco / Google certs don't mix with the M365/S (M365) tracks.
  router.get('/vendors', (req, res) => {
    const user = currentUser(req);
    const courses = listCourses();
    const vendorOf = (c) => {
      const code = String(c.exam_code || '').toUpperCase();
      const id = String(c.exam_id || '').toUpperCase();
      if (id.startsWith('AWS') || code.startsWith('AWS') || code.startsWith('CLF') || code.startsWith('AIF') || code.startsWith('SAA') || code.startsWith('DVA') || code.startsWith('SOA') || code.startsWith('DEA') || code.startsWith('MLA') || code.startsWith('SAP') || code.startsWith('DOP') || code.startsWith('ANS') || code.startsWith('SCS')) return 'AWS';
      if (id === 'CCNA' || code === 'CCNA' || code === '200-301') return 'Cisco';
      if (id === 'GCP-ACE' || code === 'GCP-ACE' || code === 'ACE') return 'Google';
      return null;
    };
    const groups = { AWS: [], Cisco: [], Google: [] };
    for (const c of courses) {
      const v = vendorOf(c);
      if (v && groups[v]) groups[v].push(c);
    }
    const renderGroup = (title, items, accent) => {
      const cards = items.map((c) => {
        const prog = user ? courseProgress(user.id, c.id) : null;
        return `<a class="course-card" href="/courses/${encodeURIComponent(c.slug)}">
          ${courseThumb(c.exam_code, c.title)}
          <div class="course-card-top">
            ${c.exam_code ? badge(c.exam_code, 'exam') : badge('Track', 'neutral')}
            ${c.workload_hours ? `<span class="muted small">${c.workload_hours}h</span>` : ''}
          </div>
          <h3>${escapeHtml(c.title)}</h3>
          <p class="muted">${escapeHtml(c.summary)}</p>
          <div class="course-card-meta">
            <span>${c.module_count} modules</span><span>${c.lesson_count} lessons</span><span>${c.question_count} questions</span>
          </div>
          ${prog ? `<div class="course-card-progress">${progressBar(prog.pct, `${prog.done}/${prog.total} lessons`)}</div>` : ''}
        </a>`;
      }).join('\n');
      return `<section class="vendor-group" style="margin-bottom:1.6rem">
        <h2 class="vendor-title">${escapeHtml(title)} <span class="muted small">· ${items.length} course${items.length===1?'':'s'}</span></h2>
        <div class="grid-cards">${cards || emptyState('No courses yet', 'Add authorised AWS/Cisco/Google courses to seed/courses.')}</div>
      </section>`;
    };
    const content = `
      ${pageHeader('AWS, Cisco & Google certifications', 'A separate track away from the Microsoft catalog.')}
      <div class="catalog-search">
        <input type="search" id="catalogSearch" placeholder="Search vendor courses…" aria-label="Search vendor courses" autocomplete="off">
      </div>
      ${renderGroup('Amazon Web Services (AWS)', groups.AWS, '')}
      ${renderGroup('Cisco', groups.Cisco, '')}
      ${renderGroup('Google Cloud', groups.Google, '')}
      <script src="/assets/app.js" defer></script>`;
    sendHtml(res, layout({
      title: 'Cloud vendors', user, active: 'vendors', content,
      meta: pageMeta(req, {
        path: '/vendors',
        description: 'AWS, Cisco and Google Cloud certification tracks — kept separate from the Microsoft catalog, with lessons, labs and exam-style questions.',
      }),
    }));
  });

  router.post('/courses/:id/enroll', (req, res, { params, body }) => {
    const user = currentUser(req);
    if (!user) return redirect(res, '/login');
    enroll(user.id, Number(params.id));
    redirect(res, safeNext(body.next, '/catalog'));
  });
}
