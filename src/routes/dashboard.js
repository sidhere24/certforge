// Home ("Today") bento dashboard, plus the detailed "Insights" study-core page.

import { countUsers, currentUser } from '../auth.js';
import { all, get, logEvent } from '../db.js';
import {
  activityHeatmapData, activitySeries, courseProgress, courseTree, domainReadiness, earnedBadges, examDomains, listExams,
  enrollmentsFor, flashcardDueCount, getPrefs, getWidgetPrefs, habitMatrix,
  lessonStats, listCourses, nextSession, pacing, questionTopics, recentAttempts, recentPracticeResults, scoreTrend, streak,
  dueQuizQueueCount,
  weakestDomains, qodQuestionForDay, qodAnswer, qodStreak, isEnrolled,
} from '../queries.js';
import { escapeHtml, redirect, relativeTime, sendHtml, truncate } from '../util.js';
import { bandForRequest, formatPrice } from '../pricing.js';
import { masteryMatrix, nextActionPanel } from '../mastery.js';
import { streakState, useStreakFreeze } from '../streak.js';
import {
  activityHeatmap, badgeGrid, domainBars, habitMatrixHtml, jumpRow, passingComparison,
  readinessRing, scoreSparkline, streakChart,
} from '../components.js';
import { badge, emptyState, layout, pageHeader, progressBar, statCard, assetVersion } from '../views.js';
import { pageMeta, siteJsonLd } from './seo.js';
import { domainBreakdown, passMark, readinessVerdict } from '../readiness.js';
import { studyPlan } from '../examPlan.js';

const VERDICT_KIND = { ahead: 'ok', 'on-track': 'neutral', behind: 'bad' };

// The honest answers to the questions the landing page has to answer. They are
// rendered on the page and emitted as FAQ structured data from the same list,
// so the two can never drift apart.
const LANDING_FAQ = [
  {
    q: 'Is the learning really free?',
    a: 'Yes. Every lesson, the first 20% of every question bank with the reasoning for each option, the Recall deck, the drill and the first 20% of every exam\'s case studies are free, and they stay free. There is no trial clock and no card required.',
  },
  {
    q: 'What do I pay for?',
    a: 'The readiness verdict: unlimited timed mocks in the shape of the real exam, your score measured against the vendor\'s own published pass mark, every domain broken down, and a printable readiness certificate. One timed mock per exam is free, every week.',
  },
  {
    q: 'Can I book the real exam here?',
    a: 'The booking desk sends you to the exam provider\'s own registration page with the exam code, fee and format in front of you. Exam prices are set by the provider. Where a partner rate exists it is labelled; we will not invent a discount we cannot honour.',
  },
  {
    q: 'How does the referral work?',
    a: 'A friend who uses your link gets 20% off their first Sprint Pack or 15% off anything else. When they pay, you earn credit towards your next order, a free Sprint Pack at ten paid referrals and a free year at twenty-five.',
  },
];

function todayMinutes(userId) {
  const s = activitySeries(userId, 1);
  return s.length ? s[0].minutes : 0;
}

// Question of the Day panel: a single question, answered once per day, with a
// streak that rewards showing up every day.
function qodPanel(q, streak, result = null) {
  if (!q) return `<section class="panel span-3" id="qod">
    <h2>Question of the day</h2>
    <p class="muted small">Answer one question each day to keep your QOD streak alive.</p>
    <p class="muted small">No questions available yet for your enrolled courses.</p>
  </section>`;

  const options = Array.isArray(q.options) ? q.options : [];
  const key = (i) => String.fromCharCode(65 + i);
  const correctIdx = Number.isInteger(q.correct_index) ? q.correct_index : 0;

  let answerHtml = '';
  if (result && result.answered) {
    answerHtml = `
      <div class="qod-answer${result.correct ? ' is-ok' : ' is-bad'}">
        ${result.correct ? 'Correct!' : `Not quite — option ${key(correctIdx)} is correct.`}
        ${q.explanation ? `<p class="muted small">${escapeHtml(q.explanation)}</p>` : ''}
      </div>`;
  } else if (q.alreadyAnswered) {
    answerHtml = `<div class="qod-answer is-ok">You already answered this today.</div>`;
  } else {
    answerHtml = `
      <form class="qod-form" id="qodForm">
        ${options.map((o, i) => `
          <label class="qod-option">
            <input type="radio" name="option" value="${i}"> ${escapeHtml(key(i))}. ${escapeHtml(o)}
          </label>`).join('\n')}
        <input type="hidden" name="question_id" value="${q.id}">
        <input type="hidden" name="day" value="${new Date().toISOString().slice(0, 10)}">
        <button class="btn btn-primary btn-sm" type="submit" id="qodBtn">Answer</button>
      </form>`;
  }

  return `<section class="panel span-3" id="qod">
    <h2>Question of the day <span class="muted small">· day ${streak.current} streak</span></h2>
    <div class="qod-question">
      <p class="muted small">One question. Once a day.</p>
      <p>${escapeHtml(q.prompt)}</p>
      ${answerHtml}
      ${q.lesson_title ? `<p class="muted small">From <strong>${escapeHtml(q.lesson_title)}</strong>. <a href="/lessons/${q.lesson_id}#content">Open the lesson</a></p>` : ''}
    </div>
  </section>`;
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

  // Question of the Day: one question per user per day, drawn from their
  // primary course. GET renders the panel; POST records the answer.
  router.get('/qod/answer', (req, res) => {
    const user = currentUser(req);
    if (!user) return redirect(res, '/login');
    const url = new URL(req.url, 'http://localhost');
    const day = url.searchParams.get('day') || new Date().toISOString().slice(0, 10);
    const streak = qodStreak(user.id);
    const q = qodQuestionForDay(user.id, day);
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(qodPanel(q, streak));
  });

  router.post('/qod/answer', (req, res, { body }) => {
    const user = currentUser(req);
    if (!user) return redirect(res, '/login');
    const today = new Date().toISOString().slice(0, 10);
    const day = today;
    const questionId = Number(body.question_id || 0);
    const selectedOption = Number(body.option);

    // Look up the question from the database to grade it authoritatively server-side
    const qRow = questionId ? get('SELECT id, correct_index FROM questions WHERE id = ?', questionId) : null;
    if (!qRow) return redirect(res, '/');

    // Server-side grading: compare selected option to the question's correct_index
    const correct = Number.isInteger(selectedOption) && selectedOption === qRow.correct_index;
    const result = qodAnswer(user.id, day, questionId, correct);
    if (!result.ok) return redirect(res, '/');
    const q = qodQuestionForDay(user.id, day);
    const streak = qodStreak(user.id);
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(qodPanel(q, streak, { correct, answered: true }));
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
  // The proof a learner can check, not a claim: real outcomes from the real
  // tables. Empty on a fresh install, so the strip is hidden rather than
  // showing "0 learners" to the first visitor.
  const learnerCount = countUsers();
  const mockCount = get("SELECT COUNT(*) n FROM practice_attempts WHERE kind = 'mock'")?.n || 0;
  const readyCount = get('SELECT COUNT(DISTINCT user_id) n FROM certificates')?.n || 0;
  const hasOutcomes = learnerCount > 0;
  const exams = listExams();
  const withDomains = exams.filter((e) => examDomains(e.id).length).length;
  const withPassMark = exams.filter((e) => e.passing_score).length;
  const band = bandForRequest(req).band;
  const sprintPrice = formatPrice('sprint', band);
  const allPrice = formatPrice('all', band);

  // Eight vendors, not thirty-four. The full list is one click away and
  // alphabetised there; on the landing page the pills are a way in, not a
  // second catalogue. The ones with the deepest banks come first.
  const vendorRows = vendors
    .map((v) => {
      const own = courses.filter((c) => c.exam_vendor === v);
      const q = own.reduce((a, c) => a + (c.question_count || 0), 0);
      return { v, own: own.length, q };
    })
    .sort((a, b) => b.q - a.q || a.v.localeCompare(b.v))
    .slice(0, 8)
    .map(({ v, own, q }) => `<a class="vendor-pill" href="/vendors#${escapeHtml(String(v).toLowerCase().replace(/[^a-z0-9]+/g, '-'))}">
      <span class="vendor-pill-name">${escapeHtml(v)}</span>
      <span class="vendor-pill-count">${own} exam${own === 1 ? '' : 's'} · ${q} questions</span>
    </a>`).join('');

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
    <section class="hero landing-hero">
      <p class="eyebrow">Certification prep · free for life</p>
      <h1>Free to learn, for life.<br><span class="hero-em">Walk in knowing.</span></h1>
      <p class="lead">Every lesson, the first 20% of every question bank and the Recall deck are free — not a trial
        and not a teaser. When the exam gets close, the readiness mock answers the only question that matters:
        are you actually ready?</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/register">Start free — no card</a>
        <a class="btn btn-ghost" href="/mock/${encodeURIComponent(exampleExam?.id || 'SC-300')}">Take a free timed mock</a>
      </div>
      <p class="muted small">${hasUsers
        ? 'Already have an account? <a href="/login">Sign in</a>. '
        : ''}One timed mock per exam is free, every week — forever. Every lesson is open before you decide anything.</p>

      <form class="landing-search" action="/catalog" method="get" role="search">
        <label class="sr-only" for="landing-q">Find your exam</label>
        <input id="landing-q" type="search" name="q" placeholder="Find your exam — SC-300, AWS SAA, CYSA+…" autocomplete="off">
        <button class="btn btn-primary" type="submit">Find my exam</button>
      </form>

      <div class="promise-grid" aria-label="What this site is for">
        <a class="promise-card" href="#free">
          <span class="promise-k">Free for life</span>
          <strong>Learn the whole exam first</strong>
          <span>${totalLessons.toLocaleString('en-US')} lessons and ${totalQuestions.toLocaleString('en-US')} questions, open to everyone.</span>
        </a>
        <a class="promise-card" href="#exam-soon">
          <span class="promise-k">Exam soon</span>
          <strong>Know before you book</strong>
          <span>A timed mock, scored against the vendor's own pass mark.</span>
        </a>
        <a class="promise-card" href="#interview">
          <span class="promise-k">Interview next</span>
          <strong>Answer the follow-up</strong>
          <span>Every wrong option explained, every topic asked the way an interviewer asks it.</span>
        </a>
        <a class="promise-card" href="#book">
          <span class="promise-k">Book &amp; verify</span>
          <strong>One click to the provider</strong>
          <span>Official booking links, voucher routes, and any partner rate clearly labelled.</span>
        </a>
      </div>

      <div class="proof-strip">
        <span><strong>${totalQuestions.toLocaleString('en-US')}</strong> questions</span>
        <span><strong>${totalCourses}</strong> exam tracks</span>
        <span><strong>${flashcardCount.toLocaleString('en-US')}</strong> flashcards</span>
        <span><strong>${withPassMark}</strong> with the vendor's own pass mark</span>
      </div>
      ${hasOutcomes ? `<div class="proof-strip" aria-label="What learners have done here">
        ${learnerCount ? `<span><strong>${learnerCount.toLocaleString('en-US')}</strong> learner${learnerCount === 1 ? '' : 's'} learning free</span>` : ''}
        ${mockCount ? `<span><strong>${mockCount.toLocaleString('en-US')}</strong> timed mock${mockCount === 1 ? '' : 's'} sat</span>` : ''}
        ${readyCount ? `<span><strong>${readyCount.toLocaleString('en-US')}</strong> reached the mark and shared the verdict</span>` : ''}
      </div>` : ''}
      <p class="muted small">Built from the vendors' own published blueprints: ${withDomains} exams with published
        domains, ${withPassMark} with the vendor's own pass mark. Where a vendor publishes nothing, the page says so.</p>
    </section>

    <!-- Sticky "start" bar on phones: appears once the hero has scrolled away,
         so the primary CTA is never more than a thumb's reach. -->
    <div class="landing-sticky-cta" id="landingStickyCta" hidden>
      <a class="btn btn-primary" href="/register">Start free — no card</a>
      <a class="btn btn-ghost" href="/mock/${encodeURIComponent(exampleExam?.id || 'SC-300')}">Take a free timed mock</a>
    </div>

    <section class="panel landing-band" id="free">
      <div class="landing-band-head">
        <div>
          <p class="eyebrow">Free for life</p>
          <h2>The study material is not the product.</h2>
          <p class="muted">It is the reason to trust the verdict. Every lesson is written for someone who does
            not know the subject yet, every question is original, and every wrong option is explained. That is
            true whether you ever pay us a cent.</p>
        </div>
        <a class="btn btn-primary" href="/register">Create a free account</a>
      </div>
      <div class="landing-band-grid">
        <ul class="check-list">
          <li><strong>${totalLessons.toLocaleString('en-US')} lessons</strong> across ${totalCourses} tracks, in plain English.</li>
          <li><strong>${totalQuestions.toLocaleString('en-US')} practice questions</strong> with per-option reasoning, not just an answer key — the first 20% of every bank free, the whole bank with the Sprint Pack.</li>
          <li><strong>${flashcardCount.toLocaleString('en-US')} flashcards</strong> built from the lessons' own key terms, scheduled by recall.</li>
          <li><strong>Hands-on labs and case studies</strong>, plus the exam simulator's non-reversible drill.</li>
          <li><strong>One timed mock per exam, every week</strong>, free, so you can see the verdict before you buy anything.</li>
        </ul>
        <div class="band-proof">
          <div><span class="band-num">${vendors.length}</span><span class="muted small">vendors</span></div>
          <div><span class="band-num">${exams.length}</span><span class="muted small">exams mapped</span></div>
          <div><span class="band-num">0</span><span class="muted small">card details needed</span></div>
          <p class="muted small">No trial clock. No locked lesson. No "free" that expires on Friday.</p>
        </div>
      </div>
    </section>

    <section class="panel landing-offer" id="exam-soon">
      <div class="landing-offer-grid">
        <div>
          <p class="eyebrow">If the exam is in the next few weeks</p>
          <h2>Sit the exam's shape before you sit the exam.</h2>
          <p class="muted">The mock is not a random set of questions. It is drawn from the exam's own published
            domains in the exam's own published weights, it runs on the exam's own time limit where the vendor
            publishes one, and it is scored against the vendor's own pass mark. The number you get is a number
            you can read: ready, close, or not yet — with the one domain that is costing you the most named.</p>
          <ul class="price-includes">
            <li>The domain weights come from the vendor's page, not from us</li>
            <li>Your score measured against the vendor's pass mark</li>
            <li>Every domain with the gap to the mark, and what to do next</li>
            <li>A printable readiness certificate when you reach it</li>
          </ul>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/pricing">See the verdict plans</a>
            <a class="btn btn-ghost" href="/register">Take the free mock first</a>
          </div>
        </div>
        <div>
          <h3 class="mini-head">What the verdict looks like</h3>
          <p class="muted small">An example from ${escapeHtml(exampleExam?.short_code || exampleExam?.id || 'SC-300')}, using the exam's real domains. Your page shows your own numbers.</p>
          ${exampleDomains ? `<table class="verdict-table">
            <thead><tr><th>Domain</th><th>Score</th><th>Gap</th></tr></thead>
            <tbody>${exampleDomains}</tbody>
          </table>
          <p class="muted small">A negative gap is a domain below the mark: the one to fix first.</p>` : ''}
          <p class="muted small">Where a vendor publishes a scaled score rather than a percentage — CompTIA's
            750 out of 900 — the verdict is measured against a 70% reference mark and says so on the page.</p>
        </div>
      </div>
    </section>

    <section class="panel landing-offer" id="interview">
      <div class="landing-offer-grid">
        <div>
          <p class="eyebrow">If the interview is before the exam</p>
          <h2>A certification question is an interview question with the answers taken away.</h2>
          <p class="muted">Every question here is a scenario, and every wrong option is explained — not just the
            right one. That is what an interviewer asks you to defend: why not the other three? Every lesson ends
            with the questions an interviewer actually asks about that topic, and the Recall deck brings back the
            ones you get wrong until they stick.</p>
          <p class="muted small">What we do not do: score your interview, or promise you a job. What we do: give
            you the material to answer the questions you will be asked, in the shape they will be asked.</p>
          <div class="hero-actions">
            <a class="btn btn-ghost" href="/catalog">Find your exam</a>
          </div>
        </div>
        <div class="interview-card">
          <p class="eyebrow">Inside every lesson</p>
          <ul class="check-list">
            <li><strong>The scenario</strong> — the question as the exam asks it.</li>
            <li><strong>The trap</strong> — why each wrong option is wrong.</li>
            <li><strong>The follow-up</strong> — the interview question behind the topic.</li>
            <li><strong>The recall</strong> — the term comes back until it is automatic.</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="panel referral-strip" id="refer">
      <div>
        <p class="eyebrow">Share with a friend</p>
        <h2>Give 20% off. Earn credit on yours.</h2>
        <p class="muted">They get <strong>20% off their first Sprint Pack</strong> (15% off anything else) and an
          extra timed mock. When they pay, you earn credit towards your next order. At ten paid referrals a Sprint
          Pack is free; at twenty-five, a year of everything is free. The lessons stay free whoever they are.</p>
      </div>
      <div class="strip-actions">
        <a class="btn btn-primary" href="/referral">Get your code</a>
        <span class="muted small">Free accounts can refer too.</span>
      </div>
    </section>

    <section class="panel landing-offer" id="book">
      <div class="landing-offer-grid">
        <div>
          <p class="eyebrow">When you are ready to book</p>
          <h2>The booking desk, with the facts in front of you.</h2>
          <p class="muted">Every exam page carries the exam code, format, time limit, pass mark and fee, and a
            button straight to where the registration actually happens — Pearson VUE, a testing centre, or the
            vendor's own scheduler. You can buy a voucher where the vendor sells one, and take one more timed mock
            before you commit.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/book">Open the booking desk</a>
            <a class="btn btn-ghost" href="/catalog">Browse exams</a>
          </div>
        </div>
        <div>
          <p class="eyebrow">The honest part</p>
          <p class="muted">Exam prices are set by the exam provider, not by us. We will never promise a discount on
            a fee we do not control. Where a partner rate or voucher route exists, it is labelled in plain words
            next to the link. Today, every booking link goes to the provider directly.</p>
          <p class="muted small">Our own discounts are on our own courses: the referral scheme above, and the
            readiness plans when you want unlimited mocks.</p>
        </div>
      </div>
    </section>

    <section class="landing-courses">
      <div class="landing-band-head">
        <div>
          <p class="eyebrow">Start somewhere</p>
          <h2>Six tracks people start with</h2>
          <p class="muted">Each is a full study path, not a sample. The rest of the library is one click away.</p>
        </div>
        <a class="btn btn-ghost" href="/catalog">All ${totalCourses} courses →</a>
      </div>
      <div class="grid-cards">${cards}</div>
      <div class="vendor-pills" aria-label="Browse by vendor">${vendorRows}
        <a class="vendor-pill vendor-pill-all" href="/vendors">
          <span class="vendor-pill-name">All ${vendors.length} vendors</span>
          <span class="vendor-pill-count">Every track, grouped by issuer</span>
        </a>
      </div>
    </section>

    <section class="panel landing-faq" id="faq">
      <p class="eyebrow">Straight answers</p>
      <h2>Questions people ask before they start</h2>
      <div class="landing-faq-grid">
        ${LANDING_FAQ.map((f) => `<div class="faq-item">
          <h3>${escapeHtml(f.q)}</h3>
          <p class="muted">${escapeHtml(f.a)}</p>
        </div>`).join('\n')}
      </div>
    </section>

    <section class="landing-final">
      <p class="eyebrow">The exam is expensive</p>
      <h2>Being ready should not be.</h2>
      <p class="lead">Learn for free, for as long as you like. When you want the verdict, the Sprint Pack is
        ${escapeHtml(sprintPrice)} for one exam — or ${escapeHtml(allPrice)} for every exam for a year.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/register">Start free — no card</a>
        <a class="btn btn-ghost" href="/mock/${encodeURIComponent(exampleExam?.id || 'SC-300')}">Take the free readiness check</a>
      </div>
      <p class="muted small">Free to learn. Free to practise. Free to find out where you stand.</p>
    </section>
    <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;
  sendHtml(res, layout({
    title: 'Home', user: null, active: 'today', content,
    meta: pageMeta(req, {
      path: '/',
      description: 'Free certification preparation for life: every lesson, the first 20% of every practice bank and every flashcard at no cost. Take a timed mock scored against the vendor\'s own pass mark, find your weakest domains, prepare for the interview, and book the exam with the facts in front of you.',
      jsonLd: [
        ...siteJsonLd(req),
        {
          '@type': 'FAQPage',
          mainEntity: LANDING_FAQ.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    }),
  }));
}

// A brand-new account used to land on the full dashboard: a 0% readiness ring,
// five empty habits, an empty activity chart and "No domain mapping for this
// course yet" — all before it had chosen an exam. The first decision is the
// exam, so the page asks for that and nothing else. The dashboard appears as
// soon as there is a course (or real practice history) to put on it.
function renderFirstRun(req, res, user) {
  // A view is a funnel step, not a page impression metric: it tells us how
  // many accounts actually reached the choose-an-exam decision. The events
  // table is first-party and append-only, and logEvent never throws.
  logEvent(user.id, 'first_run_view');

  // Retired exams stay out of this count so the "what's in the library"
  // numbers agree with the catalogue, which hides them by default.
  const courses = listCourses().filter((c) => c.exam_status !== 'retired');
  const totalLessons = courses.reduce((a, c) => a + (c.lesson_count || 0), 0);
  const totalQuestions = courses.reduce((a, c) => a + (c.question_count || 0), 0);

  const content = `
    ${pageHeader(`Welcome, ${user.name || user.email}`, 'Two minutes of setup, then this page becomes your study plan.')}
    <section class="start-board" aria-labelledby="start-heading">
      <div>
        <p class="eyebrow">Start here · free for life</p>
        <h2 id="start-heading">Choose the exam you are preparing for.</h2>
        <p class="lead">Pick a track and this page becomes your daily plan: the next lesson, your weakest domains, the recall deck and the readiness mock.</p>
        <form class="landing-search" action="/catalog" method="get" role="search">
          <label class="sr-only" for="start-exam-q">Find your exam</label>
          <input id="start-exam-q" type="search" name="q" placeholder="SC-300, AWS SAA, Security+…" autocomplete="off">
          <button class="btn btn-primary" type="submit">Find my exam</button>
        </form>
        <p class="start-help">Know the vendor, not the code? <a href="/vendors">Browse by vendor</a>. Comparing options? <a href="/book">See exam details</a>. Want a diagnostic and a paced plan? <a href="/onboarding">Use the 2-minute setup</a>.</p>
      </div>
      <div class="start-facts" role="group" aria-label="What is in the library">
        <div class="start-fact"><strong>${courses.length} exam tracks</strong><span>Every current track in the library.</span></div>
        <div class="start-fact"><strong>${totalLessons.toLocaleString('en-US')} lessons</strong><span>Written in plain English, with hands-on labs.</span></div>
        <div class="start-fact"><strong>${totalQuestions.toLocaleString('en-US')} practice questions</strong><span>Each with an explanation of every option.</span></div>
      </div>
    </section>

    <ol class="start-steps" aria-label="How to start">
      <li>
        <span class="start-step-n" aria-hidden="true">1</span>
        <div><strong>Pick your track</strong><p>Search by code or name. The library explains what each exam covers before you commit.</p></div>
      </li>
      <li>
        <span class="start-step-n" aria-hidden="true">2</span>
        <div><strong>Set a target date — optional</strong><p>If you have a date, the daily plan will pace the work around it. If not, leave it blank.</p></div>
      </li>
      <li>
        <span class="start-step-n" aria-hidden="true">3</span>
        <div><strong>Start lesson one</strong><p>Read, try the lab, then take the check. Your progress and habit streak begin there.</p></div>
      </li>
    </ol>

    <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

  sendHtml(res, layout({
    title: 'Today', user, active: 'today', content,
    meta: pageMeta(req, {
      path: '/',
      robots: 'noindex,follow',
      description: 'Choose your certification exam to start a daily study plan.',
    }),
  }));
}

function renderToday(req, res, user) {
  const url = new URL(req.url, 'http://localhost');

  // No enrolment and no practice history means this is a first run. A learner
  // who has practised without enrolling still has results worth showing, so
  // the full dashboard is kept for them.
  const enrolledCourses = enrollmentsFor(user.id);
  const practiceCount = get('SELECT COUNT(*) AS n FROM practice_attempts WHERE user_id = ?', user.id)?.n || 0;
  if (!enrolledCourses.length && practiceCount === 0) {
    return renderFirstRun(req, res, user);
  }

  const course = primaryCourse(user);
  const s = lessonStats(user.id, course?.id);
  const today = todayMinutes(user.id);
  const due = flashcardDueCount(user.id, course?.exam_id);
  const streakDays = streak(user.id);

  const domains = course ? domainReadiness(user.id, course.id) : [];
  const overall = domains.length ? Math.round(domains.reduce((a, d) => a + d.readiness, 0) / domains.length)
    : (course ? Math.round(courseProgress(user.id, course.id).pct) : 0);
  const accuracies = domains.filter((d) => d.accuracy != null).map((d) => d.accuracy);
  const avgAccuracy = accuracies.length ? Math.round(accuracies.reduce((a, b) => a + b, 0) / accuracies.length) : null;
  const mastered = domains.filter((d) => d.readiness >= 75).length;
  const pace = course ? pacing(user.id, course.id) : null;
  const steps = course ? nextSession(user.id, course.id, 3) : [];
  // nextSession walks the course's modules without checking enrolment - the
  // user-facing "Start now" must not offer a lesson the lesson page calls
  // "Not enrolled". A learner with no enrolment gets the "start studying"
  // card below instead.
  const enrolled = course ? isEnrolled(user.id, course.id) : false;
  const weak = course ? weakestDomains(user.id, course.id, 3) : [];
  const prefs = getPrefs(user.id);

  // Question of the day: one question per user per day from their primary course.
  const qodToday = new Date().toISOString().slice(0, 10);
  const qod = qodQuestionForDay(user.id, qodToday);
  const qodStreakData = qodStreak(user.id);

  // FIX 8: Activity heatmap, badges, score trend
  const heatmapData = activityHeatmapData(user.id);
  const badges = earnedBadges(user.id);
  const scoreTrendData = scoreTrend(user.id, 10);
  const recentResults = recentPracticeResults(user.id, 5);

  // FIX 9: widget visibility preferences
  const widgetPrefs = getWidgetPrefs(user.id);

  const jump = jumpRow([
    { label: 'Day streak', value: `${streakDays}`, hint: 'days in a row', href: '/progress' },
    { label: 'Logged today', value: `${today}m`, hint: `target ${pace ? pace.requiredDaily : 0}h/day`, href: '/progress' },
    { label: 'Lessons', value: `${s.done}/${s.total}`, hint: 'complete', href: '/progress' },
    { label: 'Cards due', value: `${due}`, hint: 'in recall', href: '/flashcards' },
    ...(dueQuizQueueCount(user.id) ? [{ label: 'Missed due', value: `${dueQuizQueueCount(user.id)}`, hint: 'review missed', href: '/practice/due' }] : []),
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
    // The week is sized to what the learner actually has to cover each day,
    // not to a fixed 60 minutes: a date two weeks out and a nearly finished
    // course should not plan the same evening as a date next month.
    plan: { dailyGoalMinutes: pace ? Math.round((pace.requiredDaily || 1) * 60) : 60 },
  }).panel;

  const firstStep = enrolled && steps.length ? steps[0] : null;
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
    <details class="panel span-6" id="widget-badges"${hiddenClass(widgetPrefs.badges !== false)}>
      <summary class="panel-summary">
        <span class="panel-summary-title">Achievements</span>
        <span class="muted small">${badges.size} earned</span>
      </summary>
      <div class="disclosure-body">${badgeGrid(badges)}</div>
    </details>`;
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
      ${scoreTrendData.length > 1 ? `<p class="muted small" style="margin:.7rem 0 .3rem">Score trend, oldest to newest</p>${scoreSparkline(scoreTrendData)}` : ''}` : '<p class="muted small">No practice results yet. Every practice set and quiz you finish shows up here.</p>'}
    </section>`;

  const content = `
    ${pageHeader(`Welcome back, ${user.name || user.email}`, 'Your cockpit for today.')}
    ${url.searchParams.get('err') ? `<div class="flash flash-err">${escapeHtml(url.searchParams.get('err'))}</div>` : ''}
    ${examPlanPanel}
    ${microbreak}
    ${freezePanel}
    ${widgetToggles}
    <div id="widget-continue"${hiddenClass(widgetPrefs.continue !== false)}>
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
    </div>` : `
    <a class="continue-card" href="/catalog">
      <span style="font-size:1.4rem" aria-hidden="true">▸</span>
      <div style="flex:1;min-width:0">
        <div class="muted small">Start studying</div>
        <div style="font-weight:600">Pick a course in the library</div>
        <div class="muted small">Lessons, labs and practice questions are free.</div>
      </div>
      <span class="btn btn-primary btn-sm">Browse</span>
    </a>`}
    </div>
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
        ${weak.filter((d) => d.errorRate != null).length ? `<p class="muted small" style="margin-top:.6rem">Most-missed domains in quizzes: ${weak.filter((d) => d.errorRate != null).map((d) => `${escapeHtml(d.label)} (${d.errorRate}% wrong)`).join(' · ')}</p>` : ''}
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
        <div class="weekly-momentum">
          <span class="momentum-pill">Weekly rhythm: <strong>${activitySeries(user.id, 7).filter((d) => d.minutes > 0).length} of 7 days</strong> active</span>
        </div>
        <p class="muted small" style="margin-top:.4rem">Click a cell to check in. Regular rhythm beats all-or-nothing cramming.</p>
      </section>

      ${qodPanel(qod, qodStreakData)}

      ${heatmapHtml}
      ${badgesHtml}
      ${resultsHtml}
      ${verdictPanel(user.id)}
    </div>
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
    <table class="table compact module-table"><thead><tr><th>Module</th><th>Done</th><th>Progress</th></tr></thead><tbody>${modules}</tbody></table>`;
}

function renderInsights(req, res, user) {
  const enrolled = enrollmentsFor(user.id);
  // The primary course first: the lesson counts below are that course's
  // lessons, not every lesson in the database.
  const primary = primaryCourse(user);
  const s = lessonStats(user.id, primary?.id);
  const today = todayMinutes(user.id);
  const prefs = getPrefs(user.id);

  // Every enrolled course used to be rendered in full: a table of modules for
  // each of them. With fifty-odd courses that was 4,400 DOM nodes and 228KB
  // of HTML on the page - on a phone. The tables are now fetched when the
  // learner opens a course, so the page ships a summary line per course.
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
  const weakDomains = course ? weakestDomains(user.id, course.id, 3) : [];

  const srsCounts = all(
    `SELECT level, COUNT(*) as c FROM flashcard_reviews WHERE user_id = ? GROUP BY level`,
    user.id,
  );
  const srsMap = new Map(srsCounts.map((r) => [r.level, r.c]));
  const srsStageLabels = [
    { num: 1, name: 'Immediate', interval: '10 min' },
    { num: 2, name: 'Short-Term', interval: '1 day' },
    { num: 3, name: 'Medium-Term', interval: '3 days' },
    { num: 4, name: 'Consolidation', interval: '7 days' },
    { num: 5, name: 'Long-Term', interval: '21 days' },
    { num: 6, name: 'Permanent', interval: '60+ days' },
  ];
  const srsWidget = `
    <section class="panel span-6 srs-stages-widget">
      <h2>Leitner Spaced Retrieval Stability <span class="muted small">· active recall memory curve</span></h2>
      <p class="muted small">Key terms progress across 6 retrieval stages from short-term memory to permanent mastery, defeating the Ebbinghaus forgetting curve.</p>
      <div class="srs-stages-grid">
        ${srsStageLabels.map((st, i) => `
          <div class="srs-stage-card">
            <div class="srs-stage-num">Stage ${st.num}</div>
            <div class="srs-stage-count">${srsMap.get(i) || 0}</div>
            <div class="srs-stage-label">${st.name}<br><span class="muted">(${st.interval})</span></div>
          </div>
        `).join('')}
      </div>
    </section>`;

  const weakDrillPanel = weakDomains.length && course?.exam_id ? `
    <section class="panel span-6" style="border:1px solid var(--accent);background:color-mix(in srgb,var(--accent) 4%,var(--bg-elev));">
      <h2>Targeted Weak-Domain Interleaved Drill</h2>
      <p class="muted small">Interleaving practice across your lowest-scoring domains trains cognitive discriminatory retrieval.</p>
      <p>Target domains: <strong>${weakDomains.map((d) => escapeHtml(d.label)).join(', ')}</strong></p>
      <div class="quiz-actions" style="margin-top:.6rem;">
        <a class="btn btn-primary" href="/practice?exam=${encodeURIComponent(course.exam_id)}">Start Interleaved Weakness Drill</a>
      </div>
    </section>` : '';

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
      ${statCard(`${s.done}/${s.total}`, 'Lessons in this course')}
      ${statCard(String(streak(user.id)), 'Day streak')}
      ${statCard(`${today}m`, 'Logged today')}
      ${statCard(String(enrolled.length), 'Courses enrolled')}
    </div>
    ${nextActionPanel(user.id, course ? course.id : null)}
    <div class="bento">
      ${pacePanel}
      ${domainPanel}
      ${weakDrillPanel}
      ${srsWidget}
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
      ${attempts ? `<table class="table compact attempts-table"><thead><tr><th>Lesson</th><th>Score</th><th>Result</th><th>When</th></tr></thead><tbody>${attempts}</tbody></table>` : '<p class="muted">No attempts yet.</p>'}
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
