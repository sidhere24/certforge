// Catalog: browse courses, view a course, enroll.

import { countUsers, currentUser } from '../auth.js';
import { feedbackForm } from '../components.js';
import { logEvent } from '../db.js';
import {
  courseAnswerSpread, courseIsIndexable, courseOptionNoteCoverage, courseProgress, courseTree, enroll, enrollmentsFor,
  examDomains, getCourseByExamId, getCourseBySlug, isEnrolled, isInterviewCourse, listCourses, nextLesson, sampleQuestions,
} from '../queries.js';
import { escapeHtml, redirect, safeNext, sendHtml, truncate } from '../util.js';
import { VENDOR_GROUPS, VENDOR_ORDER, vendorCounts, vendorFamily, vendorName } from '../vendor.js';
import { emptyState, flashBlock, layout, pageHeader, progressBar, assetVersion , appScripts } from '../views.js';
import { publicAccessNote, publicBookingSection, publicExamSections } from '../publicExam.js';
import { baseUrl, breadcrumbJsonLd, courseDescription, courseJsonLd, pageMeta } from './seo.js';

// A first-party event endpoint for discovery only. The events table is already
// the operator's funnel history; this is its browser-side door. It accepts an
// allowlist of named actions, never free-form metadata, and a small per-IP
// throttle so a page left open in a tab cannot fill the database. Metrics are
// best effort: they must never break the page that emits them.
const CLIENT_EVENTS = new Set(['catalog_search', 'catalog_vendor', 'catalog_reset', 'catalog_show_all', 'catalog_sort', 'client_error']);
const eventWindows = new Map();

// The text a search has to be able to hit: the exam code, the course title and
// the vendor, reduced to letters and digits. "SC - 300", "sc 300" and "sc300"
// all reduce to "sc300", so the browser can compare them without guessing how
// the learner typed it.
function searchKey(c) {
  const parts = [c.exam_code, c.exam_name, c.title, c.exam_id, c.slug, c.summary, vendorName(c)];
  return parts.filter(Boolean).join(' ').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

// A retired or soon-to-retire exam is still worth showing - people on legacy
// systems still sit it, and the page keeps its search value - but the learner
// has to know which version of the exam they are preparing for.
export function examStatusMark(c) {
  if (!c || !c.exam_status || c.exam_status === 'current') return '';
  if (c.exam_status === 'retired') {
    const when = c.exam_retires_on || '';
    return `<span class="exam-status is-retired" title="This certification was retired${when ? ' on ' + escapeHtml(when) : ''} and can no longer be taken">Retired${when ? ' ' + escapeHtml(when) : ''}</span>`;
  }
  if (c.exam_status === 'scheduled') {
    const when = c.exam_retires_on || '';
    return `<span class="exam-status is-scheduled" title="This exam retires${when ? ' on ' + escapeHtml(when) : ''}. After that it can no longer be taken.">Retires${when ? ' ' + escapeHtml(when) : ''}</span>`;
  }
  return '';
}

// The banner on a course page whose exam is retired or has a retirement date.
// The replacement is linked, not just named: a learner who landed here on a
// retired exam needs the next course in one click, not a code to look up.
export function examStatusNotice(c, successorCourse = null) {
  if (!c || !c.exam_status || c.exam_status === 'current') return '';
  if (c.exam_status === 'retired') {
    const when = c.exam_retires_on ? ` on ${escapeHtml(c.exam_retires_on)}` : '';
    const next = c.exam_successor
      ? (successorCourse
        ? ` The current replacement is <strong><a href="/courses/${encodeURIComponent(successorCourse.slug)}">${escapeHtml(c.exam_successor)}</a></strong>.`
        : ` The current replacement is <strong>${escapeHtml(c.exam_successor)}</strong>.`)
      : '';
    return `<div class="exam-notice is-retired" role="note">
      <strong>This certification was retired${when}</strong> and can no longer be taken.
      The material below is kept for learners on legacy systems and for reference.${next}
    </div>`;
  }
  if (c.exam_status === 'scheduled') {
    const when = c.exam_retires_on ? `on ${c.exam_retires_on}` : 'soon';
    return `<div class="exam-notice is-scheduled" role="note">
      <strong>This exam retires ${escapeHtml(when)}</strong> and cannot be taken after that date.
      If you plan to sit it, book your session before the last day.
    </div>`;
  }
  return '';
}

// One course, one row. The only colour is a 7px vendor dot and the vendor name is
// written next to it, so the row still reads with no colour vision at all.
function courseRow(c, prog) {
  const fam = vendorFamily(c);
  const bits = [`<span class="census-item"><i class="fam f-${fam.id}" aria-hidden="true"></i>${escapeHtml(fam.label)}</span>`];
  if (c.lesson_count) bits.push(`<span class="census-item">${c.lesson_count} lesson${c.lesson_count === 1 ? '' : 's'}</span>`);
  if (c.question_count) bits.push(`<span class="census-item">${c.question_count} questions</span>`);
  if (c.workload_hours) bits.push(`<span class="census-item c-hours">~${c.workload_hours}h</span>`);
  const statusMark = examStatusMark(c);

  // Progress is only a fact for an exam this learner is enrolled in. Printing
  // "Not started" under all 211 rows turned the third column into wallpaper,
  // and it made a guest's page look like a report card they had failed.
  const p = prog ? progressState(c, prog) : null;
  const progress = p
    ? `<span class="cprog${p.cls ? ` ${p.cls}` : ''}">
          <span class="cbar"><i style="width:${p.pct}%"></i></span>
          <span class="cpl${p.near ? ' near' : ''}">${escapeHtml(p.label)}</span>
        </span>`
    : '<span class="cprog is-untracked"><span class="cpl">View exam <span aria-hidden="true">→</span></span></span>';

  // Sort keys are facts already printed in the row: the workload estimate and
  // the question-bank size. No invented "popularity" score is involved.
  return `<a class="crow" data-vendor="${fam.group}" data-search="${escapeHtml(searchKey(c))}"
      data-hours="${Number(c.workload_hours) || 0}" data-questions="${Number(c.question_count) || 0}"
      data-title="${escapeHtml(c.title)}" href="/courses/${encodeURIComponent(c.slug)}">
        <span class="ccode">${escapeHtml(c.exam_code || 'Track')}${statusMark}</span>
        <span class="ctext">
          <span class="ctitle">${escapeHtml(c.title)}</span>
          <span class="csub census">${bits.join('<span class="csep">·</span>')}</span>
        </span>
        ${progress}
      </a>`;
}

// Text, not a bar alone: the row says whether the work is finished, wherever it is
// when there are only a few lessons left, and never invents a number for a visitor
// who has not started.
function progressState(c, prog) {
  if (!prog || !prog.total) return { cls: 'is-new', pct: 0, label: 'Not started', near: false };
  const done = prog.done || 0;
  if (done >= prog.total) return { cls: 'done', pct: 100, label: 'Complete', near: false };
  const remaining = prog.total - done;
  const pct = Math.round(prog.pct || 0);
  if (done === 0) return { cls: 'is-new', pct, label: 'Not started', near: false };
  if (remaining <= 3) return { cls: '', pct, label: `${remaining} lesson${remaining === 1 ? '' : 's'} to go`, near: true };
  return { cls: '', pct, label: `${done} of ${prog.total} lessons`, near: false };
}

const chip = (id, label, count, active) =>
  `<button class="chip${active ? ' is-active' : ''}" type="button" data-vendor="${id}" aria-pressed="${active ? 'true' : 'false'}">${escapeHtml(label)}<i class="chip-n">${count}</i></button>`;

// The signed-in learner's own exams, above the catalogue. A single "continue"
// card answered "where was I?" for one course only; a learner preparing for two
// exams had to find the second one in a 211-row list.
function resumeSection(userId, enrolledCourses) {
  if (!enrolledCourses.length) return '';
  const visible = enrolledCourses.slice(0, 3);
  const items = visible.map((c) => {
    const next = nextLesson(userId, c.id);
    const p = courseProgress(userId, c.id);
    const pct = Math.round(p.pct || 0);
    const where = next ? `/lessons/${next.id}` : `/courses/${encodeURIComponent(c.slug)}`;
    const sub = next
      ? `Next: ${escapeHtml(next.title)}`
      : 'All lessons complete — review or take a mock';
    return `<a class="resume-item" href="${where}">
      <span class="resume-code">${escapeHtml(c.exam_code || 'Track')}</span>
      <span class="resume-main">
        <span class="resume-title">${escapeHtml(c.title)}</span>
        <span class="resume-sub">${sub}</span>
      </span>
      <span class="resume-progress">
        <span class="resume-bar" aria-hidden="true"><i style="width:${pct}%"></i></span>
        <span class="resume-pct">${p.done}/${p.total}<span class="sr-only"> lessons complete</span></span>
      </span>
      <span class="btn btn-primary btn-sm">${next ? 'Resume' : 'Review'}</span>
    </a>`;
  }).join('\n');

  return `<section class="library-resume" aria-labelledby="resume-heading">
    <div class="resume-head">
      <div>
        <p class="eyebrow">Pick up where you left off</p>
        <h2 id="resume-heading">Continue learning</h2>
      </div>
      <a class="muted small" href="/progress">All progress</a>
    </div>
    <div class="resume-list">${items}</div>
    ${enrolledCourses.length > visible.length
      ? `<p class="muted small resume-more">${enrolledCourses.length - visible.length} more enrolled exam${enrolledCourses.length - visible.length === 1 ? '' : 's'} in <a href="/progress">Insights</a>.</p>`
      : ''}
  </section>`;
}

// The library header. The counts are read from the same rows the page prints, so
// the headline number and the list can never disagree.
function libraryHeader(courses, { isReturning = false } = {}) {
  const totals = courses.reduce((a, c) => ({
    lessons: a.lessons + (c.lesson_count || 0),
    questions: a.questions + (c.question_count || 0),
  }), { lessons: 0, questions: 0 });
  const line = [
    `${courses.length} exam tracks`,
    `${totals.lessons.toLocaleString('en-US')} lessons`,
    `${totals.questions.toLocaleString('en-US')} questions`,
  ].join(' · ');

  const title = isReturning ? 'Your library' : 'Find your exam';
  const subtitle = isReturning
    ? 'Continue your current track, or find another exam. Every lesson stays free.'
    : 'Search by exam code or name, then browse by vendor. Every lesson is open before you decide anything.';

  return `<div class="page-head library-head">
    <div>
      <h1>${title}</h1>
      <p class="muted">${subtitle}</p>
      <div class="counts">${escapeHtml(line)}</div>
    </div>
  </div>`;
}

function catalogToolbar(courses) {
  const counts = vendorCounts(courses);
  const chips = [chip('all', 'All', courses.length, true)]
    .concat(VENDOR_GROUPS.filter((g) => counts[g.id]).map((g) => chip(g.id, g.label, counts[g.id], false)))
    .join('');
  const options = ['<option value="all">All vendors (' + courses.length + ')</option>']
    .concat(VENDOR_GROUPS.filter((g) => counts[g.id]).map((g) => `<option value="${escapeHtml(g.id)}">${escapeHtml(g.label)} (${counts[g.id]})</option>`))
    .join('');
  return `<div class="catalog-tools-row">
      <div class="catalog-vendor-select">
        <label for="catalogVendor">Vendor</label>
        <select id="catalogVendor">${options}</select>
      </div>
      <div class="catalog-sort">
        <label for="catalogSort">Sort</label>
        <select id="catalogSort">
          <option value="default">Recommended</option>
          <option value="shortest">Shortest first</option>
          <option value="questions">Largest question bank</option>
          <option value="az">Name A–Z</option>
        </select>
      </div>
      <div class="catalog-tools" role="group" aria-label="Filter by vendor">
        ${chips}
      </div>
      <div class="catalog-view" role="group" aria-label="Layout">
        <button type="button" data-view="list" class="is-active" aria-pressed="true">List</button>
        <button type="button" data-view="cards" aria-pressed="false">Cards</button>
      </div>
    </div>`;
}

export function registerCatalogRoutes(router) {
  router.get('/catalog', (req, res) => {
    const user = currentUser(req);
    // Retired exams are hidden from the default list (a learner hunting for
    // "an exam to start" is served better by the exams still accepting
    // registrations) but kept listed for people on legacy systems. The
    // retired rows go in a details section below the main list.
    const params = new URL(req.url, 'http://localhost').searchParams;
    const showRetired = params.get('showRetired') === '1';
    // A search forged into the URL (the first-run board's "Find my exam") is a
    // funnel step too; the browser never fires an input event for a prefilled
    // box. Keep the value short and shaped like a query before recording it.
    const landingQuery = String(params.get('q') || '').trim();
    if (/^[a-z0-9 -]{1,40}$/i.test(landingQuery)) {
      logEvent(user?.id ?? null, 'catalog_landing_query', { q: landingQuery.toLowerCase() });
    }
    // Interview role tracks live in their own section (/interview), not here.
    const allCourses = listCourses().filter((c) => !isInterviewCourse(c));

    // Progress is per signed-in learner and only exists for an enrolled exam.
    // The page used to call courseProgress() once per course for every signed-in
    // visitor, which was 211 queries to fill 211 redundant "Not started" bars.
    const enrolledCourses = user ? enrollmentsFor(user.id) : [];
    const enrolledIds = new Set(enrolledCourses.map((c) => c.id));
    const progressFor = (c) => (user && enrolledIds.has(c.id) ? courseProgress(user.id, c.id) : null);

    const retiredCourses = allCourses.filter((c) => c.exam_status === 'retired');
    const retiredRows = showRetired ? '' : retiredCourses.map((c) => courseRow(c, progressFor(c))).join('\n');
    const courses = showRetired ? allCourses : allCourses.filter((c) => c.exam_status !== 'retired');

    // The list is capped at one screenful and the rest sits behind a "show
    // all". A candidate standing on a platform has to find one exam out of
    // 211 and start; a page that is 24,000 pixels tall is a page they leave.
    const CAP = 20;
    const allRows = courses.map((c) => courseRow(c, progressFor(c)));
    const rows = allRows.slice(0, CAP).join('\n');
    const rest = allRows.slice(CAP).join('\n');
    const resume = user ? resumeSection(user.id, enrolledCourses) : '';
    const isReturning = Boolean(resume);

    // Guests used to meet a red error banner here ("Sign in to enroll"),
    // although browsing as a guest is a supported, intentional state. It is a
    // plain note now, with one clear way forward and no alarm styling.
    const guestNote = !user
      ? `<div class="library-note">
          <span>Browsing is free and open. ${countUsers() > 0 ? 'Sign in' : 'Create a free account'} to track progress and pick up where you left off.</span>
          <a class="btn btn-ghost btn-sm" href="${countUsers() > 0 ? '/login' : '/register'}?next=%2Fcatalog">${countUsers() > 0 ? 'Sign in' : 'Create account'}</a>
        </div>`
      : '';

    const content = `
      ${libraryHeader(courses, { isReturning })}
      ${guestNote}
      ${resume}
      <div class="list-shell catalog-shell">
        <div class="list-sticky-header">
          <div class="catalog-search">
            <label for="catalogSearch">Search exams</label>
            <input type="search" id="catalogSearch" placeholder="SC-300, AWS SAA, Security+…" aria-describedby="catalogSearchHint" autocomplete="off">
            <p class="muted small" id="catalogSearchHint">Exam code, name, vendor or topic. Spaces are optional.</p>
          </div>
          ${catalogToolbar(courses)}
          <div class="catalog-status-row">
            <p class="catalog-status" id="catalogStatus" role="status">Showing 20 of ${allRows.length} exams</p>
            <button type="button" class="catalog-reset" id="catalogReset" hidden>Clear filters</button>
          </div>
        </div>
        <div id="catalogView" data-view="list">
          <div class="catalog-head" aria-hidden="true"><span>Exam</span><span>Course</span><span>Details</span></div>
          <div class="catalog-list list-cap" id="catalogGrid">${rows || emptyState('No courses yet', 'An administrator needs to create a course first.')}</div>
          ${rest ? `<details class="list-more" id="catalogMore">
            <summary>Show all ${allRows.length} exams <span class="list-count">${allRows.length - CAP} more</span></summary>
            <div class="catalog-list list-remainder" id="catalogRemainder">${rest}</div>
          </details>` : ''}
        </div>
        <p class="catalog-empty-note" id="catalogEmpty" hidden></p>
        ${retiredRows ? `<details class="list-more retired-list" id="retiredExams">
          <summary>${retiredCourses.length} retired exam${retiredCourses.length === 1 ? '' : 's'} (can no longer be taken)</summary>
          <div class="catalog-list list-remainder" id="retiredRows">${retiredRows}</div>
        </details>` : ''}
      </div>
      <p class="catalog-footnote">Starter templates for exams without a written question bank are listed too, but they are kept out of search results until their questions are real.</p>
      ${appScripts()}`;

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

    // "You are here": the first lesson of the course that is not finished.
    // It is marked in the list and it is where the Continue button goes, so
    // the learner never has to hunt for where they stopped.
    const flatLessons = tree.flatMap((m) => (m.lessons || []).map((l) => ({ ...l, module: m })));
    const currentLesson = enrolled ? flatLessons.find((l) => !l.completed) : null;

    const modulesHtml = tree.map((m, index) => {
      const isCurrent = currentLesson && m.lessons.some((l) => l.id === currentLesson.id);
      const isOpen = isCurrent || (!currentLesson && index === 0);
      return `
      <details class="module"${isOpen ? ' open' : ''}>
        <summary>
          <span class="module-summary-title">${m.position}. ${escapeHtml(m.title)}</span>
          <span class="module-progress">${progressBar(m.pct, `${m.completed}/${m.total}`)}</span>
        </summary>
        ${m.summary ? `<p class="muted small module-head">${escapeHtml(m.summary)}</p>` : ''}
        <ol class="lesson-list">
          ${m.lessons.map((l) => `
            <li class="lesson-row${l.completed ? ' is-done' : ''}${currentLesson && l.id === currentLesson.id ? ' is-current' : ''}">
              <span class="lesson-check">${l.completed ? '✓' : '○'}</span>
              <a class="lesson-link" href="${enrolled
    ? `/lessons/${l.id}`
    : `/login?next=${encodeURIComponent(`/lessons/${l.id}`)}`}">${escapeHtml(l.title)}</a>
              ${currentLesson && l.id === currentLesson.id ? '<span class="lesson-here">you are here</span>' : ''}
              <span class="muted small">${l.est_minutes ? l.est_minutes + ' min' : ''}</span>
            </li>`).join('\n')}
        </ol>
      </details>`;
    }).join('\n');

    const action = !user
      ? `<a class="btn btn-primary" href="/login?next=${encodeURIComponent('/courses/' + course.slug)}">Sign in to enrol</a>
         <a class="btn btn-ghost" href="/register?next=${encodeURIComponent('/courses/' + course.slug)}">Create a free account</a>`
      : enrolled
        ? currentLesson
          ? `<a class="btn btn-primary" href="/lessons/${currentLesson.id}">Continue: ${escapeHtml(currentLesson.title)}</a>`
          : `<a class="btn btn-primary" href="/courses/${encodeURIComponent(course.slug)}#curriculum">Review the course</a>`
        : `<form method="post" action="/courses/${course.id}/enroll"><input type="hidden" name="next" value="/courses/${encodeURIComponent(course.slug)}"><button class="btn btn-primary" type="submit">Enroll</button></form>`;

    // The same action follows the learner down a long curriculum. On a phone,
    // a 14,000-pixel course page used to end with the next lesson 12 screens
    // above the fold.
    const courseCta = `<div class="course-cta" aria-label="Course actions">
      ${action}
      ${course.exam_id ? `<a class="btn btn-ghost" href="/mock/${encodeURIComponent(course.exam_id)}">Free timed mock</a>` : ''}
      <span class="course-cta-note muted small">${prog ? `${prog.done}/${prog.total} lessons · ${Math.round(prog.pct)}%` : `${tree.reduce((n, m) => n + m.lessons.length, 0)} lessons · free`}</span>
    </div>`;

    const url = new URL(req.url, 'http://localhost');
    // The retired exam's replacement, as a course the learner can click
    // straight into.
    const successorCourse = course.exam_successor
      ? getCourseByExamId(course.exam_successor)
      : null;
    // Role-based layout ordering:
    // Enrolled & signed-in learners lead with their progress and curriculum first (focus study mode).
    // Prospective visitors lead with the overview, skills measured, and sample questions first (the hook).
    const publicSections = publicExamSections({ course, tree, domains, samples, spread, indexable, signedIn: !!user, notesComplete });
    const curriculumBlock = `<div id="curriculum" class="curriculum">${modulesHtml || emptyState('No content yet', 'This course has no modules.')}</div>`;

    const content = enrolled
      ? `
      ${pageHeader(course.title, course.summary)}
      ${courseCta}
      ${examStatusNotice(course, successorCourse)}
      ${flashBlock(url.searchParams.get('ok'), url.searchParams.get('err'))}
      ${prog ? `<div class="panel"><div class="panel-row"><span class="muted">Your progress</span><span class="mono">${prog.done}/${prog.total} lessons · ${Math.round(prog.pct)}%</span></div>${progressBar(prog.pct)}</div>` : ''}
      ${curriculumBlock}
      ${publicSections}
      ${publicBookingSection(course, spread, !!user, user?.id)}
      ${feedbackForm({
      kind: 'exam',
      examId: course.exam_id || '',
      label: 'Report a problem with this exam page',
      compact: true,
    })}
      ${publicAccessNote()}`
      : `
      ${pageHeader(course.title, course.summary)}
      ${courseCta}
      ${examStatusNotice(course, successorCourse)}
      ${flashBlock(url.searchParams.get('ok'), url.searchParams.get('err'))}
      ${course.description ? `<div class="panel prose"><p>${escapeHtml(course.description)}</p></div>` : ''}
      ${publicSections}
      ${curriculumBlock}
      ${publicBookingSection(course, spread, !!user, user?.id)}
      ${feedbackForm({
      kind: 'exam',
      examId: course.exam_id || '',
      label: 'Report a problem with this exam page',
      compact: true,
    })}
      ${publicAccessNote()}`;

    // Unique per exam, cut on a word boundary — see courseDescription() in seo.js.
    const seoDescription = courseDescription(course);

    // A retired exam, or one with a retirement date, keeps its page for the
    // people who studied it — but it is not a page to rank. It says so, and
    // its canonical points at the exam that replaced it, so the search engine
    // has one page for that credential instead of two that compete.
    const superseded = course.exam_status === 'retired' || course.exam_status === 'scheduled';
    const robots = superseded ? 'noindex,follow' : (indexable ? 'index,follow' : 'noindex,follow');
    const canonical = superseded && successorCourse
      ? `${baseUrl(req)}/courses/${encodeURIComponent(successorCourse.slug)}`
      : '';

    sendHtml(res, layout({
      title: course.title, user, active: 'library', content,
      meta: pageMeta(req, {
        path: `/courses/${encodeURIComponent(course.slug)}`,
        description: seoDescription,
        // A page carrying cloned placeholder questions stays out of the index; see
        // courseIsIndexable() in queries.js for the rule and the reasoning behind it.
        robots,
        canonical,
        jsonLd: [courseJsonLd(req, course), breadcrumbJsonLd(req, course)],
      }),
    }));
  });

  // Every vendor, grouped by the exam's own vendor field. The page used to
  // know only AWS, Cisco and Google Cloud, so everything else - Oracle, SAP,
  // Salesforce, CompTIA and the rest - was invisible here and landed in one
  // "Other" bucket in the catalogue filters.
  router.get('/vendors', (req, res) => {
    const user = currentUser(req);
    const courses = listCourses().filter((c) => !isInterviewCourse(c));
    const enrolledIds = new Set((user ? enrollmentsFor(user.id) : []).map((c) => c.id));
    const progressFor = (c) => (user && enrolledIds.has(c.id) ? courseProgress(user.id, c.id) : null);
    const groups = new Map();
    for (const c of courses) {
      const v = vendorName(c);
      if (!groups.has(v)) groups.set(v, []);
      groups.get(v).push(c);
    }
    const ordered = VENDOR_ORDER.filter((v) => groups.has(v));
    for (const v of groups.keys()) if (!ordered.includes(v)) ordered.push(v);
    // One card per vendor, each with its exams inside, and a row of links to
    // jump between them. Seventy courses in one column was a long scroll
    // with no way to find anything.
    const renderGroup = (title, items) => {
      const anchor = String(title).toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const rows = items
        .map((c) => courseRow(c, progressFor(c)))
        .join('\n');
      const questions = items.reduce((a, c) => a + (c.question_count || 0), 0);
      return `<details class="vendor-group panel" id="${anchor}"${ordered.indexOf(title) === 0 ? ' open' : ''}>
        <summary class="vendor-group-head">
          <span class="vendor-title">${escapeHtml(title)}</span>
          <span class="muted small">${items.length} exam${items.length === 1 ? '' : 's'} · ${questions} questions</span>
        </summary>
        <div class="catalog-list">${rows || emptyState('No courses yet', 'Add authorised courses to seed/courses.')}</div>
      </details>`;
    };
    const total = courses.length;
    const index = ordered.map((v) => `<a class="chip" href="#${String(v).toLowerCase().replace(/[^a-z0-9]+/g, '-')}">${escapeHtml(v)} <span class="chip-n">${groups.get(v).length}</span></a>`).join('');
    const content = `
      ${pageHeader('Certifications by vendor', `Every track in the library, grouped by who issues the certification — ${total} courses across ${ordered.length} vendor${ordered.length === 1 ? '' : 's'}.`)}
      <div class="catalog-search">
        <input type="search" id="catalogSearch" placeholder="Search vendor courses…" aria-label="Search vendor courses" autocomplete="off">
      </div>
      <div class="chip-row vendor-index">${index}</div>
      <div id="catalogView" data-view="list">
        ${ordered.map((v) => renderGroup(v, groups.get(v))).join('\n')}
      </div>
      ${appScripts()}`;
    sendHtml(res, layout({
      title: 'Certifications by vendor', user, active: 'vendors', content,
      meta: pageMeta(req, {
        path: '/vendors',
        description: 'Every certification track in the CertForge library, grouped by vendor — Microsoft, AWS, Google Cloud, Cisco, CompTIA, Oracle, SAP, Salesforce, ServiceNow, PeopleCert, Red Hat, Kubernetes, HashiCorp, Snowflake and Databricks.',
      }),
    }));
  });

  // Browser-side discovery events. POST means the shared CSRF check in the
  // server applies; the allowlist and field scrubbing mean a form crafted on
  // another page cannot write arbitrary rows even with a valid token.
  router.post('/api/events', (req, res, { body }) => {
    const type = String(body?.type || '');
    if (!CLIENT_EVENTS.has(type)) {
      return res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' }).end('Unknown event type.');
    }
    const key = String(req.socket?.remoteAddress || 'unknown');
    const now = Date.now();
    const hits = (eventWindows.get(key) || []).filter((at) => now - at < 60_000);
    if (hits.length >= 60) {
      return res.writeHead(429, { 'content-type': 'text/plain; charset=utf-8' }).end('Too many events.');
    }
    hits.push(now);
    if (hits.length) eventWindows.set(key, hits);

    const meta = {};
    const q = String(body?.q ?? '').toLowerCase().replace(/[^a-z0-9 -]/g, '').slice(0, 40).trim();
    if (q) meta.q = q;
    const vendor = String(body?.vendor ?? '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30);
    if (vendor) meta.vendor = vendor;
    const n = Number(body?.n);
    if (Number.isInteger(n) && n >= 0 && n < 100000) meta.n = n;
    // A page error is worth recording so a dead button is debuggable instead
    // of only visible in one learner's console. Free-form text is the one
    // thing the allowlist must scrub hardest: no PII, no query strings.
    if (type === 'client_error') {
      const message = String(body?.message ?? '').replace(/\s+/g, ' ').slice(0, 200);
      if (message) meta.message = message;
      const where = String(body?.path ?? '').replace(/[^a-zA-Z0-9/_.-]/g, '').slice(0, 80);
      if (where) meta.path = where;
    }

    logEvent(currentUser(req)?.id ?? null, type, meta);
    res.writeHead(204, { 'cache-control': 'no-store' }).end();
  });

  router.get('/api/quick-search', (req, res) => {
    const courses = listCourses();
    const data = courses.map((c) => ({
      code: c.exam_code || '',
      title: c.title,
      slug: c.slug,
      vendor: c.exam_vendor || '',
      summary: truncate(c.summary || '', 90),
      modules: c.module_count || 0,
      lessons: c.lesson_count || 0,
      questions: c.question_count || 0,
    }));
    res.writeHead(200, {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=300',
    }).end(JSON.stringify(data));
  });

  router.post('/courses/:id/enroll', (req, res, { params, body }) => {
    const user = currentUser(req);
    if (!user) return redirect(res, '/login');
    const courseId = Number(params.id);
    enroll(user.id, courseId);
    // The step after "first_run_view" and "catalog_landing_query". Without it
    // the discovery page is a black box: we could see searches but never know
    // whether one turned into a learner.
    logEvent(user.id, 'enroll', { courseId });
    redirect(res, safeNext(body.next, '/catalog'));
  });
}
