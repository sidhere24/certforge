// Home ("Today") bento dashboard, plus the detailed "Insights" study-core page.

import { countUsers, currentUser } from '../auth.js';
import { all, get } from '../db.js';
import {
  activityHeatmapData, activitySeries, courseProgress, courseTree, domainReadiness, earnedBadges, examDomains, listExams,
  enrollmentsFor, flashcardDueCount, getPrefs, getWidgetPrefs, habitMatrix, lastPositionedLesson,
  lessonStats, listCourses, nextSession, pacing, questionTopics, recentAttempts, recentPracticeResults, scoreTrend, streak,
  weakestDomains,
} from '../queries.js';
import { escapeHtml, redirect, relativeTime, sendHtml, truncate } from '../util.js';
import { bandForRequest, formatPrice } from '../pricing.js';
import { masteryMatrix, nextActionPanel } from '../mastery.js';
import { streakState, useStreakFreeze } from '../streak.js';
import {
  activityHeatmap, badgeGrid, continueCard, domainBars, habitMatrixHtml, jumpRow, passingComparison,
  readinessRing, scoreSparkline, sessionCountdown, streakChart,
} from '../components.js';
import { badge, emptyState, layout, pageHeader, progressBar, statCard, assetVersion } from '../views.js';
import { pageMeta, siteJsonLd } from './seo.js';
import { domainBreakdown, passMark, readinessVerdict } from '../readiness.js';
import { studyPlan } from '../examPlan.js';

const VERDICT_KIND = { ahead: 'ok', 'on-track': 'neutral', behind: 'bad' };

function todayMinutes(userId) {
  const s = activitySeries(userId, 1);
  return s.length ? s[0].minutes : 0;
}

// The learner's verdicts: the best mock for each exam they have sat, and what
// it says. This is the product's answer to "am I ready", so it belongs on the
// first page they see, not three clicks away.
function verdictPanel(userId) {
  const rows = all(
    `SELECT pa.*, e.short_code, e.name AS exam_name, e.vendor, e.passing_score
       FROM practice_attempts pa
       JOIN exams e ON e.id = pa.exam_id
      WHERE pa.user_id = ? AND pa.kind = 'mock'
      ORDER BY pa.id DESC`,
    userId,
  );
  if (!rows.length) return '';

  // One row per exam: the latest attempt, because "am I ready" is a question
  // about now. The best score is kept beside it - it is what they have managed
  // once, which is worth knowing, but it is not what the verdict says.
  const best = new Map();
  for (const r of rows) {
    const pct = r.total ? (r.score / r.total) * 100 : 0;
    const seen = best.get(r.exam_id);
    if (!seen) { best.set(r.exam_id, { ...r, pct, bestPct: pct }); continue; }
    if (pct > seen.bestPct) best.set(r.exam_id, { ...seen, bestPct: pct });
  }

  const items = [...best.values()].slice(0, 4).map((r) => {
    const mark = passMark({ vendor: r.vendor, passing_score: r.passing_score });
    const answers = JSON.parse(r.answers || '[]');
    const topics = questionTopics(answers.map((a) => a.questionId));
    const domains = domainBreakdown({ examId: r.exam_id, answers, topics });
    const verdict = readinessVerdict({ pct: r.pct, passPct: mark.pct, domains });
    const cls = verdict.level === 'ready' ? 'is-ok' : verdict.level === 'close' ? 'is-warn' : 'is-bad';
    return `<li class="verdict-item ${cls}">
      <span class="verdict-code">${escapeHtml(r.short_code || r.exam_id)}</span>
      <span class="verdict-head">${escapeHtml(verdict.headline)}</span>
      <span class="muted small">${Math.round(r.pct)}% against ${mark.pct}%</span>
      ${r.bestPct > r.pct + 0.5 ? `<span class="muted small">your best was ${Math.round(r.bestPct)}%</span>` : ''}
      ${verdict.weak.length ? `<span class="muted small">weakest: ${escapeHtml(verdict.weak[0].label)}${verdict.weak[0].questionsToPass ? ` — ${verdict.weak[0].questionsToPass} more right and it is over the mark` : ''}</span>` : ''}
    </li>`;
  }).join('\n');

  return `<section class="panel span-6" id="widget-verdict">
    <h2>Your verdicts</h2>
    <p class="muted small">Your most recent timed mock for each exam, measured against the vendor's own pass mark.</p>
    <ul class="verdict-list">${items}</ul>
    <div class="quiz-actions"><a class="btn btn-ghost btn-sm" href="/readiness">All exams and mocks</a></div>
  </section>`;
}

// The course the Today page is about.
//
// It used to be "the most recently enrolled", which is not what a learner
// means by "my course": after a week of studying SC-300, the page still
// opened on whichever course was enrolled last. Now the course with the
// most recent activity wins, and a course with a real question bank beats
// one without - the legacy suite is a cross-track sampler, not a course
// anybody is preparing an exam from.
function primaryCourse(user) {
  const enrolled = enrollmentsFor(user.id);
  if (!enrolled.length) {
    const all_ = listCourses();
    return all_.length ? all_[0] : null;
  }
  const activity = new Map();
  for (const r of all(
    `SELECT l.module_id AS module_id, m.course_id AS course_id, MAX(lp.updated_at) AS last_at
       FROM lesson_progress lp
       JOIN lessons l ON l.id = lp.lesson_id
       JOIN modules m ON m.id = l.module_id
      WHERE lp.user_id = ? AND lp.completed = 1
      GROUP BY m.course_id`, user.id,
  )) activity.set(r.course_id, r.last_at);

  const scored = enrolled.map((c) => ({
    course: c,
    last: activity.get(c.id) || c.enrolled_at || '',
    questions: c.question_count || 0,
  }));
  scored.sort((a, b) => {
    // Something studied in the last week comes first; then the bigger bank.
    const aRecent = a.last ? 1 : 0;
    const bRecent = b.last ? 1 : 0;
    if (aRecent !== bRecent) return bRecent - aRecent;
    if (a.questions !== b.questions) return b.questions - a.questions;
    return String(b.last).localeCompare(String(a.last));
  });
  return scored[0].course;
}

export function registerDashboardRoutes(router) {
  // Spend a freeze to keep a streak alive.
  // The module table for a course, fetched when the learner opens it. It
  // keeps the Insights page light: fifty-odd courses' tables were 200KB of
  // HTML that nobody looked at.
  router.get('/insights/course/:id', (req, res, { params }) => {
    const user = currentUser(req);
    if (!user) return redirect(res, '/login');
    const courseId = Number(params.id);
    if (!enrollmentsFor(user.id).some((c) => c.id === courseId)) {
      res.writeHead(403, { 'content-type': 'text/plain' }).end('not enrolled');
      return;
    }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
      .end(courseModuleTable(user.id, courseId));
  });

  // The domain list, fetched when the learner asks for the rest of it.
  router.get('/insights/domains', (req, res) => {
    const user = currentUser(req);
    if (!user) return redirect(res, '/login');
    const course = primaryCourse(user);
    const domains = course ? domainReadiness(user.id, course.id) : [];
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
      .end(`<div class="domain-bars">${domainBars(domains.slice(10))}</div>`);
  });

  router.post('/streak/freeze', (req, res) => {
    const user = currentUser(req);
    if (!user) return redirect(res, '/login');
    const result = useStreakFreeze(user.id);
    if (result.ok) {
      return redirect(res, `/?ok=${encodeURIComponent(`Freeze used. Your streak is ${result.streak} days.`)}`);
    }
    return redirect(res, `/?err=${encodeURIComponent(result.reason || 'No streak to protect.')}`);
  });

  router.get('/', (req, res) => {
    const user = currentUser(req);
    if (!user) return renderLanding(req, res);
    return renderToday(req, res, user);
  });

  router.get('/progress', (req, res) => {
    const user = currentUser(req);
    if (!user) return renderLanding(req, res);
    return renderInsights(req, res, user);
  });
}

function renderLanding(req, res) {
  // The landing page is the shop window, and it is a door, not a list. The
  // list of 121 exams lives at /catalog; what belongs here is the promise,
  // the proof and the three reasons somebody would come back.
  //
  // listCourses() used to be called five times here and once per vendor
  // inside the map below - thirty-three identical queries on every request.
  // It is called once now.
  const courses = listCourses();
  const hasUsers = countUsers() > 0;
  const cards = courses.slice(0, 6).map((c) => `
    <a class="course-card" href="/courses/${encodeURIComponent(c.slug)}">
      <div class="course-card-top">
        ${c.exam_code ? badge(c.exam_code, 'exam') : badge('Track', 'neutral')}
        ${c.workload_hours ? `<span class="muted small">${c.workload_hours}h</span>` : ''}
      </div>
      <h3>${escapeHtml(c.title)}</h3>
      <p class="muted">${escapeHtml(truncate(c.summary, 120))}</p>
      <div class="course-card-meta"><span>${c.module_count} modules</span><span>${c.lesson_count} lessons</span><span>${c.question_count} questions</span></div>
    </a>`).join('\n');

  const totalCourses = courses.length;
  const totalQuestions = courses.reduce((a, c) => a + (c.question_count || 0), 0);
  const totalLessons = courses.reduce((a, c) => a + (c.lesson_count || 0), 0);
  const vendors = [...new Set(courses.map((c) => c.exam_vendor).filter(Boolean))];
  const flashcardCount = get('SELECT COUNT(*) n FROM flashcards')?.n || 0;
  const exams = listExams();
  const withDomains = exams.filter((e) => examDomains(e.id).length).length;
  const withPassMark = exams.filter((e) => e.passing_score).length;
  const band = bandForRequest(req).band;
  const sprintPrice = formatPrice('sprint', band);

  const vendorRows = vendors.map((v) => {
    const own = courses.filter((c) => c.exam_vendor === v);
    const q = own.reduce((a, c) => a + (c.question_count || 0), 0);
    return `<a class="vendor-pill" href="/vendors#${escapeHtml(String(v).toLowerCase().replace(/[^a-z0-9]+/g, '-'))}">
      <span class="vendor-pill-name">${escapeHtml(v)}</span>
      <span class="vendor-pill-count">${own.length} exam${own.length === 1 ? '' : 's'} · ${q} questions</span>
    </a>`;
  }).join('');

  // The verdict, shown on the landing page as what it is: the thing the site
  // is for. The numbers are real - the exam's own domains, the vendor's own
  // pass mark - and the example score is labelled as an example.
  const exampleExam = exams.find((e) => e.id === 'SC-300') || exams[0];
  const exampleDomains = exampleExam
    ? examDomains(exampleExam.id).slice(0, 4).map((d, i) => {
      const scores = [72, 91, 58, 84];
      const pct = scores[i % scores.length];
      const pass = exampleExam.passing_score ? Math.round((exampleExam.passing_score / (exampleExam.vendor === 'Microsoft' ? 10 : 1)) / 5) * 5 : 70;
      const gap = Math.round(((pct - pass) / 5)) * 5;
      return `<tr>
        <td>${escapeHtml(d.label)}</td>
        <td class="mono">${pct}%</td>
        <td class="mono ${gap < 0 ? 'is-short' : 'is-ok'}">${gap > 0 ? '+' : ''}${gap}</td>
      </tr>`;
    }).join('')
    : '';

  const content = `
    <section class="hero">
      <p class="eyebrow">Certification exam prep</p>
      <h1>Free to learn. ${escapeHtml(sprintPrice)} to know if you are ready.</h1>
      <p class="lead">Every lesson, every question and one timed mock a month are free, and they stay free.
        For ${escapeHtml(sprintPrice)} you get the verdict: a timed mock in the shape of your real exam, scored
        against the vendor's own published pass mark, with every domain broken down so the next hour of
        study goes where it will change your score.</p>
      <div class="proof-strip">
        <span><strong>${totalQuestions.toLocaleString('en-US')}</strong> questions</span>
        <span><strong>${totalCourses}</strong> exam tracks</span>
        <span><strong>${vendors.length}</strong> vendors</span>
        <span><strong>${flashcardCount.toLocaleString('en-US')}</strong> flashcards</span>
      </div>
      <p class="muted small">Built from the vendors' own published blueprints: ${withDomains} exams with published
        domains, ${withPassMark} with the vendor's own pass mark.</p>
      <div class="hero-actions">
        ${hasUsers
          ? '<a class="btn btn-primary" href="/login">Sign in</a><a class="btn btn-ghost" href="/register">Create a free account</a>'
          : '<a class="btn btn-primary" href="/register">Start studying free</a>'}
        <a class="btn btn-ghost" href="/readiness">Take a free timed mock</a>
        <a class="btn btn-ghost" href="/catalog">Browse the library</a>
      </div>
      <div class="vendor-pills">${vendorRows}</div>
    </section>

    <section class="panel landing-offer">
      <div class="landing-offer-grid">
        <div>
          <p class="eyebrow">If the exam is in the next few weeks</p>
          <h2>Sit the exam's shape before you sit the exam.</h2>
          <p class="muted">The mock is not a random set of questions. It is drawn from the exam's own published
            domains in the exam's own published weights, it runs on the exam's own time limit where the vendor
            publishes one, and it is scored against the vendor's own pass mark. So the number you get is a number
            you can read: ready, close, or not yet - with the one domain that is costing you the most named.
            One mock a month is free for every account; that is not a trial, that is how the site works.</p>
          <ul class="price-includes">
            <li>The domain weights come from the vendor's page, not from us</li>
            <li>Your score measured against the vendor's pass mark</li>
            <li>Every domain with the gap to the mark, and what to do next</li>
            <li>A printable readiness certificate when you reach it</li>
          </ul>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/pricing">See the plans</a>
          </div>
          <p class="muted small">Where a vendor does not publish an item count or a time limit, we use our own
            default and the page says so. Where the vendor's mark is a scaled score rather than a percentage -
            CompTIA's 750 out of 900 - the verdict is measured against a 70% reference mark and says so on the page.</p>
        </div>
        <div>
          <p class="eyebrow">If the interview is before the exam</p>
          <h2>A certification question is an interview question with the answers taken away.</h2>
          <p class="muted">Every question here is a scenario, and every wrong option is explained - not just the
            right one. That is what an interviewer asks you to defend: why not the other three? Every lesson ends
            with the questions an interviewer actually asks about that topic, and the Recall deck brings back the
            ones you get wrong until they stick. All ${totalLessons.toLocaleString('en-US')} lessons, all
            ${totalQuestions.toLocaleString('en-US')} questions and all ${flashcardCount.toLocaleString('en-US')}
            flashcards are free, and stay free.</p>
          <p class="muted small">What we do not do: score your interview, or promise you a job. What we do: give
            you the material to answer the questions you will be asked, in the shape they will be asked.</p>
          <div class="hero-actions">
            <a class="btn btn-ghost" href="/catalog">Find your exam</a>
          </div>
        </div>
      </div>
    </section>

    ${exampleDomains ? `<section class="panel landing-verdict">
      <h2>What the verdict looks like</h2>
      <p class="muted small">An example, from ${escapeHtml(exampleExam.short_code || exampleExam.id)}: the score against the pass mark, and where it came from. The page shows this for your own mock, with your own numbers.</p>
      <table class="verdict-table">
        <thead><tr><th>${escapeHtml(exampleExam.short_code || exampleExam.id)} domain</th><th>Your score</th><th>Gap to the mark</th></tr></thead>
        <tbody>${exampleDomains}</tbody>
      </table>
      <p class="muted small">A negative gap is a domain below the mark: the one to fix first.</p>
    </section>` : ''}

    <section class="panel landing-offer">
      <div class="landing-offer-grid">
        <div>
          <p class="eyebrow">If you know somebody about to sit one</p>
          <h2>Give them 15% off. Get 15% off when they buy.</h2>
          <p class="muted">You get a code. They get 15% off their first order and an extra timed mock. When they
            pay, you get 15% off your next order. At ten paid referrals we give you a Sprint Pack for nothing; at
            twenty-five, a year of everything for nothing. The study material stays free whoever they are.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/referral">Get your code</a>
          </div>
        </div>
        <div>
          <p class="eyebrow">When you are ready to book</p>
          <h2>One click to the vendor's own booking page, with the facts next to it.</h2>
          <p class="muted">Every exam page carries the exam code, the format, the time limit, the pass mark and the
            fee, and a button that takes you straight to where the registration actually happens - Pearson VUE, a
            testing centre, or the vendor's own scheduler. We do not set the price of an exam, so we will never
            promise you a discount on one that we cannot control.</p>
          <p class="muted small">Today, no exam link carries a commission arrangement, so every booking link goes to
            the vendor directly. When one is added, this paragraph changes and the page changes with it.</p>
          <div class="hero-actions">
            <a class="btn btn-ghost" href="/catalog">Book an exam</a>
          </div>
        </div>
      </div>
    </section>

    <section class="panel lead-magnet">
      <div>
        <h2>Try the readiness check, free</h2>
        <p class="muted">A timed mock in the shape of the real ${escapeHtml(exampleExam?.short_code || 'exam')}, scored against the vendor's own pass mark, with your weakest domains named. One mock per exam, free, no card. It is the thing the whole site is for, so try it before you decide anything.</p>
      </div>
      <div class="lead-magnet-action">
        <a class="btn btn-primary" href="/mock/${encodeURIComponent(exampleExam?.id || 'SC-300')}">Take the free readiness check</a>
        <span class="muted small">${exampleExam?.item_count || 40} questions, about ${exampleExam?.duration_minutes || 15} minutes</span>
      </div>
    </section>

    <div class="grid-cards">${cards}</div>`;
  sendHtml(res, layout({
    title: 'Home', user: null, active: 'today', content,
    meta: pageMeta(req, {
      path: '/',
      description: 'Free certification preparation that tracks real readiness — structured lessons, hands-on labs, exam-style questions with explanations, spaced-repetition recall and domain-level progress for Microsoft, AWS, Cisco and Google exams.',
      jsonLd: siteJsonLd(req),
    }),
  }));
}

function renderToday(req, res, user) {
  const url = new URL(req.url, 'http://localhost');
  const course = primaryCourse(user);
  const s = lessonStats(user.id);
  const today = todayMinutes(user.id);
  const due = flashcardDueCount(user.id);
  const streakDays = streak(user.id);

  const domains = course ? domainReadiness(user.id, course.id) : [];
  const overall = domains.length ? Math.round(domains.reduce((a, d) => a + d.readiness, 0) / domains.length)
    : (course ? Math.round(courseProgress(user.id, course.id).pct) : 0);
  const accuracies = domains.filter((d) => d.accuracy != null).map((d) => d.accuracy);
  const avgAccuracy = accuracies.length ? Math.round(accuracies.reduce((a, b) => a + b, 0) / accuracies.length) : null;
  const mastered = domains.filter((d) => d.readiness >= 75).length;
  const pace = course ? pacing(user.id, course.id) : null;
  const steps = course ? nextSession(user.id, course.id, 3) : [];
  const weak = course ? weakestDomains(user.id, course.id, 3) : [];
  const prefs = getPrefs(user.id);

  // FIX 8: Activity heatmap, badges, score trend
  const heatmapData = activityHeatmapData(user.id);
  const badges = earnedBadges(user.id);
  const scoreTrendData = scoreTrend(user.id, 10);
  const recentResults = recentPracticeResults(user.id, 5);

  // FIX 9: Continue studying, session countdown, widget prefs
  const continueLesson = lastPositionedLesson(user.id);
  const widgetPrefs = getWidgetPrefs(user.id);

  const jump = jumpRow([
    { label: 'Day streak', value: `${streakDays}`, hint: 'days in a row', href: '/progress' },
    { label: 'Logged today', value: `${today}m`, hint: `target ${pace ? pace.requiredDaily : 0}h/day`, href: '/progress' },
    { label: 'Lessons', value: `${s.done}/${s.total}`, hint: 'complete', href: '/progress' },
    { label: 'Cards due', value: `${due}`, hint: 'in recall', href: '/flashcards' },
  ]);

  const habits = habitMatrix(user.id, 7);

  // The dated plan: what has to be done, and by when. It is built from the
  // exam date the learner has already set, the domains that are below the
  // mark, and the lessons those domains still owe them.
  const examPlanPanel = studyPlan({
    userId: user.id,
    course,
    domains,
    prefs,
  }).panel;

  const firstStep = steps.length ? steps[0] : null;
  // Goal gradient: nearest unmastered domain with incomplete lessons.
  let milestone = '';
  if (domains.length) {
    const target = domains.find((d) => d.readiness < 75 && d.done < d.lessons);
    if (target) {
      const left = target.lessons - target.done;
      // The label is escaped once, by the template below. Escaping it here as
    // well meant "&" arrived on the page as "&amp;amp;".
    milestone = `${left} lesson${left !== 1 ? 's' : ''} until ${target.label} mastery`;
    }
  }
  const microbreak = today >= 20 ? `
    <div class="microbreak">
      <div><span class="microbreak-title">Time for a microbreak?</span></div>
      <div class="microbreak-body">You've logged ${today} min today. Step away for 60 seconds — look 20 feet away, stretch, then come back fresh.</div>
    </div>` : '';

  // The streak freeze. A streak that punishes one missed day teaches people
  // to quit, so a learner who has shown up can spend a freeze to cover a
  // missed day.
  const streakInfo = streakState(user.id);
  const freezePanel = streakInfo.atRisk ? `
    <div class="panel freeze-panel">
      <h2>Your streak</h2>
      <p class="muted small">${escapeHtml(streakInfo.reason)}</p>
      ${streakInfo.eligible
        ? `<form method="post" action="/streak/freeze"><button class="btn btn-ghost" type="submit">Use a freeze (${streakInfo.freezes} left)</button></form>`
        : `<p class="muted small">A freeze is earned after a week of showing up.</p>`}
    </div>` : '';

  // FIX 9: Widget visibility toggles
  const widgetToggles = `
    <div style="display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:1rem" role="group" aria-label="Dashboard widgets">
      <button class="widget-toggle${widgetPrefs.continue === false ? ' is-off' : ''}" data-widget="continue" aria-pressed="${widgetPrefs.continue !== false}">Continue</button>
      <button class="widget-toggle${widgetPrefs.heatmap === false ? ' is-off' : ''}" data-widget="heatmap" aria-pressed="${widgetPrefs.heatmap !== false}">Heatmap</button>
      <button class="widget-toggle${widgetPrefs.badges === false ? ' is-off' : ''}" data-widget="badges" aria-pressed="${widgetPrefs.badges !== false}">Badges</button>
      <button class="widget-toggle${widgetPrefs.results === false ? ' is-off' : ''}" data-widget="results" aria-pressed="${widgetPrefs.results !== false}">Results</button>
    </div>`;

  // Every toggle needs a target it can find, or the button does nothing.
  // "Continue" had no id and "Results" was only rendered when there were
  // results, so two of the four buttons did nothing at all.
  const continueHtml = `
    <div id="widget-continue"${widgetPrefs.continue === false ? ' class="widget-hidden"' : ''}>
      ${widgetPrefs.continue !== false ? continueCard(continueLesson) : ''}
    </div>`;
  // Every widget is always rendered, hidden or not. If a turned-off widget
  // were removed from the page, its button would have nothing to bring back
  // - which is how two of the four buttons ended up doing nothing.
  const hiddenClass = (on) => (on ? '' : ' class="widget-hidden"');
  const heatmapHtml = `
    <section class="panel span-6" id="widget-heatmap"${hiddenClass(widgetPrefs.heatmap !== false)}>
      <h2>Activity <span class="muted small">· last 365 days</span></h2>
      ${activityHeatmap(heatmapData)}
    </section>`;
  const badgesHtml = `
    <section class="panel span-6" id="widget-badges"${hiddenClass(widgetPrefs.badges !== false)}>
      <h2>Achievements</h2>
      ${badgeGrid(badges)}
    </section>`;
  const resultsHtml = `
    <section class="panel span-6" id="widget-results"${hiddenClass(widgetPrefs.results !== false)}>
      <h2>Recent practice results</h2>
      ${recentResults.length ? `
      <div class="recent-results">
        ${recentResults.map((r) => `
          <div class="rr-item">
            <span class="mono">${r.score}/${r.total}</span>
            <span class="muted small">${escapeHtml(r.exam_code || '')}</span>
            <span class="muted small" style="margin-left:auto">${escapeHtml(relativeTime(r.created_at))}</span>
          </div>`).join('')}
      </div>
      ${scoreSparkline(scoreTrendData)}` : '<p class="muted small">No practice results yet. Every practice set and quiz you finish shows up here.</p>'}
    </section>`;

  const content = `
    ${pageHeader(`Welcome back, ${user.name || user.email}`, 'Your cockpit for today.')}
    ${url.searchParams.get('err') ? `<div class="flash flash-err">${escapeHtml(url.searchParams.get('err'))}</div>` : ''}
    ${examPlanPanel}
    ${microbreak}
    ${freezePanel}
    ${widgetToggles}
    ${continueHtml}
    ${firstStep ? `
    <div class="start-now is-action">
      <div class="start-now-head">
        <h2>Start now</h2>
        <span class="start-now-milestone">${escapeHtml(milestone || 'Keep the streak going')}</span>
      </div>
      <div>
        <span class="muted small">${escapeHtml(firstStep.reason)}</span>
        <h3 style="margin:.25rem 0">${escapeHtml(firstStep.lessonTitle)}</h3>
        <p class="muted small">${escapeHtml(firstStep.moduleTitle)} · ${firstStep.estMinutes ? firstStep.estMinutes + ' min' : 'self-paced'}</p>
      </div>
      <div class="start-now-actions">
        <a class="btn btn-primary" href="/lessons/${firstStep.lessonId}">Start lesson</a>
        ${steps.length > 1 ? `<a class="btn btn-ghost" href="/lessons/${steps[1].lessonId}">Open step 2</a>` : ''}
        <a class="btn btn-ghost" href="/catalog">Browse library</a>
      </div>
    </div>` : ''}
    ${jump}
    <div class="bento">
      <section class="panel span-3">
        <h2>Study progress</h2>
        ${readinessRing(overall, [
          { label: 'Lessons done', value: `${s.done}/${s.total}` },
          { label: 'Quiz accuracy', value: avgAccuracy == null ? '—' : `${avgAccuracy}%` },
          { label: 'Domains on track', value: domains.length ? `${mastered}/${domains.length}` : '—' },
        ])}
        ${avgAccuracy != null ? passingComparison(avgAccuracy, course?.passing_score || 70) : ''}
        ${weak.filter((d) => d.errorRate != null).length ? `<p class="muted small" style="margin-top:.6rem">Weakest: ${weak.filter((d) => d.errorRate != null).map((d) => `${escapeHtml(d.label)} (${d.errorRate}% wrong)`).join(' · ')}</p>` : ''}
        ${course?.exam_id ? `<div class="quiz-actions" style="margin-top:.8rem">
          <a class="btn btn-primary btn-sm" href="/mock/${encodeURIComponent(course.exam_id)}">Take a timed mock</a>
          <a class="btn btn-ghost btn-sm" href="/readiness">All exams</a>
        </div>` : ''}
      </section>

      <section class="panel span-3">
        <h2>Exam domains</h2>
        ${domains.length > 12
          ? `<p class="muted small">${domains.length} domains across the exams you are taking. The ten that need the most work first.</p>
             <div class="domain-bars is-capped">${domainBars(domains.slice(0, 10))}</div>
             <button class="btn btn-ghost btn-sm" type="button" id="load-domains" data-url="/insights/domains" data-count="${domains.length}">Show all ${domains.length} domains</button>`
          : domainBars(domains)}
      </section>

      <section class="panel span-6">
        <h2>Daily habits <span class="muted small">· last 7 days</span></h2>
        ${habitMatrixHtml(habits, { interactive: true })}
        <p class="muted small" style="margin-top:.6rem">Click a cell to check in. Habits feed your streak.</p>
      </section>

      ${heatmapHtml}
      ${badgesHtml}
      ${resultsHtml}
      ${verdictPanel(user.id)}
    </div>
    ${sessionCountdown(continueLesson)}
    <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

  sendHtml(res, layout({
      title: 'Today', user, active: 'today', content,
      // A signed-in page. It should say what it is, and it should not ask to
      // be indexed - there is nothing here for a search engine.
      meta: pageMeta(req, {
        path: '/',
        robots: 'noindex,follow',
        description: 'Your cockpit for today: the next lesson, your streak, your domain readiness, and your readiness verdicts.',
      }),
    }));
}

// The module table for one course, fetched when the learner opens it.
function courseModuleTable(userId, courseId) {
  const tree = courseTree(courseId, userId);
  const p = courseProgress(userId, courseId);
  const modules = tree.map((m) => `
    <tr>
      <td>${escapeHtml(m.title)}</td>
      <td class="mono">${m.completed}/${m.total}</td>
      <td style="width:180px">${progressBar(m.pct)}</td>
    </tr>`).join('\n');
  return `${progressBar(p.pct)}
    <table class="table compact"><thead><tr><th>Module</th><th>Done</th><th>Progress</th></tr></thead><tbody>${modules}</tbody></table>`;
}

function renderInsights(req, res, user) {
  const enrolled = enrollmentsFor(user.id);
  const s = lessonStats(user.id);
  const today = todayMinutes(user.id);
  const prefs = getPrefs(user.id);

  // Every enrolled course used to be rendered in full: a table of modules for
  // each of them. With fifty-odd courses that was 4,400 DOM nodes and 228KB
  // of HTML on the page - on a phone. The tables are now fetched when the
  // learner opens a course, so the page ships a summary line per course.
  const primary = primaryCourse(user);
  const courseRows = enrolled.map((c) => {
    const p = courseProgress(user.id, c.id);
    const isOpen = primary && c.id === primary.id;
    return `
      <details class="panel course-progress" data-course="${c.id}"${isOpen ? ' open' : ''}>
        <summary>
          <span class="course-progress-title"><a href="/courses/${encodeURIComponent(c.slug)}">${escapeHtml(c.title)}</a></span>
          <span class="mono">${p.done}/${p.total} · ${Math.round(p.pct)}%</span>
        </summary>
        <div class="course-progress-body" data-course-body="${c.id}">
          ${isOpen ? courseModuleTable(user.id, c.id) : '<p class="muted small">Loading&hellip;</p>'}
        </div>
      </details>`;
  }).join('\n');

  const attempts = recentAttempts(user.id, 25).map((a) => `
    <tr>
      <td><a href="/lessons/${a.lesson_id}">${escapeHtml(truncate(a.lesson_title, 60))}</a></td>
      <td class="mono">${a.score}/${a.total}</td>
      <td>${a.total ? badge(Math.round((a.score / a.total) * 100) + '%', a.score / a.total >= 0.7 ? 'ok' : 'bad') : badge('—', 'neutral')}</td>
      <td class="muted small">${escapeHtml(relativeTime(a.created_at))}</td>
    </tr>`).join('\n');

  // Study-core breakdown for the primary course.
  // Study-core breakdown for the primary course - the one the learner is
  // actually working through, not simply the one they enrolled in first.
  const course = primaryCourse(user) || listCourses()[0] || null;
  const domains = course ? domainReadiness(user.id, course.id) : [];
  const pace = course ? pacing(user.id, course.id) : null;

  const pacePanel = pace ? `
    <section class="panel span-6">
      <div class="panel-row">
        <h2>Pace &amp; plan</h2>
        ${badge(pace.verdict.replace('-', ' '), VERDICT_KIND[pace.verdict] || 'neutral')}
      </div>
      <div class="stat-row">
        ${statCard(`${pace.totalHours}h`, 'Course workload')}
        ${statCard(`${pace.loggedHours}h`, 'Logged')}
        ${statCard(`${pace.remainingHours}h`, 'Remaining')}
        ${statCard(`${pace.requiredDaily}h`, 'Required / day')}
      </div>
      <p class="muted small">Target ${pace.targetDays} day(s) · day ${pace.daysElapsed} · ${pace.daysRemaining} day(s) left${pace.examDate ? ` · exam ${escapeHtml(pace.examDate)}` : ''}. Expected by now: ${pace.expectedLoggedHours}h.
        Change this in <a href="/settings">Settings</a>.</p>
    </section>` : '';

  const domainPanel = domains.length ? `
    <section class="panel span-6">
      <h2>Domain readiness <span class="muted small">· ${escapeHtml(course ? course.title : '')}</span></h2>
      <p class="muted small">Readiness blends section coverage with your best quiz scores. Weakest domains first.</p>
      ${domainBars(domains)}
    </section>` : '';

  const content = `
    ${pageHeader('Insights', 'Everything you have worked through, and how ready you are.')}
    <div class="stat-row">
      ${statCard(`${s.done}/${s.total}`, 'Lessons complete')}
      ${statCard(String(streak(user.id)), 'Day streak')}
      ${statCard(`${today}m`, 'Logged today')}
      ${statCard(String(enrolled.length), 'Courses enrolled')}
    </div>
    ${nextActionPanel(user.id, course ? course.id : null)}
    <div class="bento">
      ${pacePanel}
      ${domainPanel}
      ${masteryMatrix(user.id, course ? course.id : null)}
      <section class="panel span-6">
        <h2>Daily habits <span class="muted small">· last 14 days</span></h2>
        ${habitMatrixHtml(habitMatrix(user.id, 14), { interactive: true })}
      </section>
      <section class="panel span-6">
        <h2>Activity <span class="muted small">· 30 days</span></h2>
        ${streakChart(activitySeries(user.id, 30))}
      </section>
    </div>
    ${courseRows || emptyState('No enrollments yet', 'Enroll in a course to start tracking progress.', '<a class="btn btn-primary" href="/catalog">Browse library</a>')}
    <section class="panel">
      <h2>Recent quiz attempts</h2>
      ${attempts ? `<table class="table compact"><thead><tr><th>Lesson</th><th>Score</th><th>Result</th><th>When</th></tr></thead><tbody>${attempts}</tbody></table>` : '<p class="muted">No attempts yet.</p>'}
    </section>
    <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

  sendHtml(res, layout({
    title: 'Insights', user, active: 'insights', content,
    meta: pageMeta(req, {
      path: '/progress',
      robots: 'noindex,follow',
      description: 'Your study core: the domains you are weakest in, your mastery matrix, your score trend, your streak and your daily habits.',
    }),
  }));
}
