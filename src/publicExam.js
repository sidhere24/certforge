// The public, crawlable part of an exam page.
//
// This is the site's SEO surface: real content, present in the HTML that an anonymous
// visitor - and therefore a crawler - receives. Everything here is derived from data
// the LMS already holds. Nothing is invented, because a page that overstates what an
// exam covers is worse than a thin page: the visitor who arrives and immediately
// leaves teaches the search engine that the page did not answer the query.
//
// Two deliberate limits:
//
//   1. Sample questions are shown only when the course has a genuine question bank
//      (courseIsIndexable in queries.js) and only to signed-out visitors. The vendor
//      template courses clone the same questions with the vendor name swapped, so
//      publishing those as "samples" would be both dishonest and duplicate content.
//
//   2. No percentages in the skills list. exam_domains.weight is null for every row
//      in the database, so drawing weight bars would mean inventing numbers a
//      candidate might plan their revision around.

import { escapeHtml } from './util.js';
import { reviewOptions } from './views.js';
import { bookExamPanel } from './booking.js';
import { passMark } from './readiness.js';
import { get } from './db.js';
import { courseSourceCoverage, listCaseStudies } from './queries.js';
import { contractFor } from './contracts.js';
import { honestLine } from './components.js';

// The 1-5 scale the content pipeline uses for question difficulty.
const DIFFICULTY_LABELS = {
  1: 'recall',
  2: 'understanding',
  3: 'application',
  4: 'analysis',
  5: 'expert judgement',
};

function difficultyRange(min, max) {
  const lo = DIFFICULTY_LABELS[min];
  const hi = DIFFICULTY_LABELS[max];
  if (!lo || !hi) return '';
  return lo === hi ? lo : `${lo} to ${hi}`;
}

function factRow(label, value) {
  return `<div class="panel-row"><span class="muted">${escapeHtml(label)}</span><span class="mono">${escapeHtml(value)}</span></div>`;
}

// --- Key facts --------------------------------------------------------------

function keyFacts(course, spread, tree) {
  const lessons = tree.reduce((n, m) => n + m.lessons.length, 0);
  const rows = [];

  if (course.exam_code && course.exam_code !== 'ALL') {
    rows.push(factRow('Exam code', String(course.exam_code)));
  } else if (course.exam_code === 'ALL') {
    // A multi-track suite has no single exam code. Printing "ALL" in the
    // exam-code badge looks like a code the learner could type at a test
    // centre, so the row says what it actually is.
    rows.push(factRow('Exam coverage', 'Multiple exams in one track'));
  }
  if (tree.length) rows.push(factRow('Modules', String(tree.length)));
  if (lessons) rows.push(factRow('Lessons', String(lessons)));
  if (spread.n) rows.push(factRow('Practice questions', String(spread.n)));

  const range = difficultyRange(spread.minDifficulty, spread.maxDifficulty);
  if (range) rows.push(factRow('Question difficulty', range));
  // `workloadHours` is a HOUSE estimate on every catalogue row. Microsoft
  // publishes no study-hour figure, and neither does most of the rest of the
  // trade; the content prompt that produced these numbers asks a builder for
  // "a realistic study estimate for that level". Labelling it "Vendor study
  // estimate" put a number in a vendor's mouth that no vendor published, so
  // the row now says whose estimate it is, and the note under the table says
  // so in words.
  if (course.workload_hours) rows.push(factRow('Suggested study time', `${course.workload_hours} hours`));
  // A multi-track suite spans several exams, each with its own pass mark.
  // Printing one number here would mislead a candidate about which exam it
  // belongs to, so the passing-score row is skipped for multi-track courses.
  if (course.exam_code !== 'ALL' && course.passing_score) {
    rows.push(factRow('Passing score', String(course.passing_score)));
  } else if (course.exam_code) {
    // Some vendors publish no pass mark at all - Cisco says outright that
    // passing scores are set by statistical analysis and are not published.
    // The page has to say so rather than quietly leave the row out.
    //
    // Only when there is an exam record, though. A course whose exam row is
    // absent has no vendor here to speak for, and claiming "the vendor does not
    // publish it" would be a statement about a document this page has not read.
    const mark = passMark({ vendor: course.exam_vendor, passing_score: null });
    if (!mark.published) rows.push(factRow('Passing score', 'Not published by the vendor'));
  }

  // The passing-score page answers the number's question in depth: the scale,
  // what it does and does not mean, and the FAQ. Linked only when the mark is
  // published, so this page never sends a reader to a page that can only say
  // "we do not have it".
  if (course.exam_code && course.exam_code !== 'ALL') {
    const mark = passMark({
      vendor: course.exam_vendor,
      passing_score: course.passing_score,
      passing_scale: course.exam_passing_scale,
      item_count: course.exam_item_count,
    });
    if (mark.published) {
      rows.push(`<div class="panel-row"><span class="muted">What the score means</span><span><a href="/exams/${encodeURIComponent(course.exam_code)}/passing-score">${escapeHtml(String(course.exam_code))} passing score &rarr;</a></span></div>`);
    }
  }

  if (!rows.length) return '';

  // Only shown where a score is actually printed. Vendors genuinely use different
  // scales (Microsoft scores out of 1000; several Google and Cisco exams do not), so
  // a bare number with no caveat would mislead a candidate.
  const caveat = course.passing_score
    ? '<p class="muted small">Passing scores are published by the exam vendor, and the scale differs between vendors.</p>'
    : '';
  // The study figure is the other way round: it is ours, not theirs, and a
  // row sitting three lines below a row of published facts reads as though
  // the vendor said it too.
  const studyNote = course.workload_hours
    ? '<p class="muted small">The study time is CertForge\'s own estimate for this level, not a figure the examining body publishes.</p>'
    : '';

  return `<section class="panel key-facts" id="key-facts">
    <h2>Key facts</h2>
    ${rows.join('\n')}
    ${caveat}
    ${studyNote}
  </section>`;
}

// --- Skills measured --------------------------------------------------------

// The vendor's own domain names for this exam. Only a handful of exams carry this
// data today, so an empty list simply renders nothing.
function skillsMeasured(domains, contract = null) {
  if (!domains.length) return '';
  // The weights matter more than the names: a candidate who cannot see where
  // the marks are cannot budget their hours. Microsoft publishes them as
  // ranges, and the range is shown as published.
  const hasWeights = domains.some((d) => d.weight);
  // What the vendor publishes about the blueprint itself: which version is
  // current, when the skills were last measured, and what changed. This is
  // the honest answer to "what will the next version of this exam ask?" -
  // the vendor publishes the blueprint, and this bank follows it.
  const blueprint = contract ? [
    contract.sources?.studyGuide ? `Study guide: ${contract.sources.studyGuide}` : null,
    contract.sources?.examGuide ? `Exam guide: ${contract.sources.examGuide}` : null,
    contract.sources?.sampleQuestions ? `The vendor's own sample questions: ${contract.sources.sampleQuestions}` : null,
    contract.logistics?.itemTypes?.length ? `The kinds of item it contains: ${contract.logistics.itemTypes.join(', ')}.` : null,
    contract.logistics?.items
      ? `${contract.logistics.items} items, in ${contract.logistics.minutes || 'a timed'} minutes.`
      // Some bodies publish the time and no item count - Cisco says outright
      // that the number of questions on the exam may vary. Saying so is
      // better than quietly substituting a number of our own.
      : contract.logistics?.minutes
        ? `The body publishes the time (${contract.logistics.minutes} minutes) but no item count - some examinations say the number of questions varies - so this mock is a set drawn from the bank rather than a replica of the paper.`
        : null,
    contract.checkedAt ? `Checked against the vendor's pages on ${contract.checkedAt}` : null,
    contract.notes || null,
  ].filter(Boolean) : [];
  return `<section class="panel prose" id="skills-measured">
    <h2>Skills measured</h2>
    <p class="muted small">The domains this exam covers, using the vendor's own names${hasWeights ? ', and the weight each one carries in the exam' : ''}.</p>
    <ul class="skills-list">
      ${domains.map((d) => `<li${d.weight ? ' class="has-weight"' : ''}>
        <span class="skill-name">${escapeHtml(d.label)}</span>
        ${d.weight ? `<span class="skill-weight">${escapeHtml(String(d.weight))}%</span>` : ''}
      </li>`).join('\n')}
    ${blueprint.length ? `<div class="blueprint-note">
      <h3>Which version of the blueprint this is</h3>
      <ul>${blueprint.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n      ')}</ul>
    </div>` : ''}
  </section>`;
}

// --- Sample questions -------------------------------------------------------

function sampleQuestionBlock(course, samples, notesComplete, coverage = null) {
  if (!samples.length) return '';
  const label = course.exam_code ? `${course.exam_code} practice questions` : 'Practice questions';

  // The claim is derived from the data, never hard-coded. `notesComplete` comes from
  // courseOptionNoteCoverage(), so when a bank carries only summary explanations the
  // page promises correspondingly less.
  const claim = notesComplete
    ? `with every option explained. All ${escapeHtml(label)} follow this format.`
    : 'with the answer explained.';

  // Where the questions come from. The provenance is measured, not asserted:
  // every question in this bank carries the vendor's page it was written from.
  const provenance = coverage && coverage.complete
    ? `<p class="muted small">Every one of the ${coverage.total} questions in this bank names the vendor's page it was written from, so you can check any answer against the source.</p>`
    : '';

  const items = samples.map((q, i) => `
    <li class="review-item">
      <div class="review-head">
        <span class="q-index">Q${i + 1}</span>
        <span class="muted small">${escapeHtml(q.lesson_title)}</span>
      </div>
      <p class="review-prompt">${escapeHtml(q.prompt)}</p>
      ${reviewOptions({
        options: q.options,
        correct: q.correct_index,
        chosen: -1,
        optionReasons: q.option_reasons,
        explanation: q.explanation,
      })}
    </li>`).join('\n');

  return `<section class="panel" id="sample-questions">
    <h2>Sample questions</h2>
    <p class="muted small">${samples.length} real questions from this course, ${claim}</p>
    ${provenance}
    <ol class="review-list">
${items}
    </ol>
  </section>`;
}

// --- Access -----------------------------------------------------------------

// What the learner gets, stated as a fact about the course.
//
// NOTE: while studying is free, this paragraph deliberately makes no claim about paid
// exam simulations, because payment does not exist in the app yet. When payments
// ship, add the one-time-unlock line here - not before, so the page never advertises
// something a visitor cannot actually buy.
export function publicAccessNote() {
  return `<section class="panel" id="access">
    <h2>Free to study</h2>
    <p>Every lesson, lab, question and explanation in this course is free. Create an account to work through the full question bank, keep your progress and see which exam domains you are weakest in.</p>
    ${honestLine()}
  </section>`;
}

// --- Assembly ---------------------------------------------------------------

// The last step of the journey: where the learner books the real exam.
// It carries the disclosure, so it is a page fact and not a footnote.
//
// A retired exam gets no panel at all. It cannot be booked, and a button that
// sent a learner to a registration page for a certification that no longer
// exists would be a lie told with a link.
export function publicBookingSection(course, spread, signedIn = false, userId = null) {
  if (!course || course.exam_status === 'retired') return '';
  const panel = bookExamPanel({
    exam_id: course.exam_id,
    exam_code: course.exam_code,
    exam_vendor: course.exam_vendor,
  }, {
    passMark: course.passing_score ? `${course.passing_score}` : null,
    questions: spread ? spread.n : null,
  });
  if (!panel) return '';

  // The learner's own verdict for this exam, if they have sat a mock. The
  // booking button and the verdict belong on the same page: one says "you are
  // ready", the other says "here is where to book it".
  let verdictLine = '';
  if (signedIn && userId && course.exam_id) {
    // The latest mock, not the best: "am I ready" is a question about now.
    // The best score is still shown beside it.
    const best = get(
      `SELECT id, score, total FROM practice_attempts
        WHERE user_id = ? AND exam_id = ? AND kind = 'mock'
        ORDER BY id DESC LIMIT 1`,
      userId, course.exam_id,
    );
    const topScore = get(
      `SELECT id, score, total FROM practice_attempts
        WHERE user_id = ? AND exam_id = ? AND kind = 'mock'
        ORDER BY (CAST(score AS REAL) / NULLIF(total, 0)) DESC, id DESC LIMIT 1`,
      userId, course.exam_id,
    );
    if (best && best.total) {
      const pct = Math.round((best.score / best.total) * 100);
      const mark = passMark({
        vendor: course.exam_vendor,
        passing_score: course.passing_score,
        passing_scale: course.exam_passing_scale,
        item_count: course.exam_item_count,
      });
      const top = topScore && topScore.total && topScore.id !== best.id
        ? ` Your best was ${Math.round((topScore.score / topScore.total) * 100)}%.`
        : '';
      verdictLine = `<p class="muted small">Your last mock: <strong>${pct}%</strong> against the ${mark.pct}% mark.${top}
        <a href="/mock/review/${best.id}">See the verdict</a></p>`;
    }
  }

  const withVerdict = panel.replace('</section>', `${verdictLine}</section>`);

  if (course.exam_status !== 'scheduled') return withVerdict;
  const when = course.exam_retires_on ? ` on ${course.exam_retires_on}` : ' soon';
  return `<div class="exam-notice is-scheduled" role="note">
      <strong>This exam retires${escapeHtml(when)}</strong> and cannot be taken after that date.
      If you plan to sit it, book your session before the last day.
    </div>${withVerdict}`;
}

// The sections that sit between the course description and the curriculum.
// `indexable` gates the sample questions; `signedIn` suppresses them for a learner
// who is already inside the app and can reach the real quiz from any lesson.
// The case studies for an exam, as a block on the exam's own page.
//
// A case study is a different shape of question from the rest of the bank:
// one scenario, several questions hanging off it, the tabs open while you
// answer. A learner who has only practised single questions has not
// practised the exam. So the page that explains what the exam is should
// also show that this exam uses this shape, and give the way in.
function caseStudyBlock(examId) {
  const studies = listCaseStudies(examId);
  if (!studies.length) return '';
  const cards = studies.map((cs) => `
    <a class="course-card" href="/exam/case/${cs.id}">
      <div class="course-card-top"><span class="badge badge-exam">${escapeHtml((cs.questions || []).length)} questions</span></div>
      <h3>${escapeHtml(cs.title)}</h3>
      <p class="muted">Timed case study, timed as the exam times it.</p>
    </a>`).join('\n');
  return `
    <section class="panel">
      <h2>Case studies</h2>
      <p class="muted">This exam uses case studies: a scenario you read once, with tabs you can go back to, and several questions that all hang off it. Read the scenario before the question - the answer is in the tabs, not in your head. Each one here runs on the clock, the way the exam does.</p>
      <div class="grid-cards">${cards}</div>
    </section>`;
}

// How the real examination is actually taken.
//
// A candidate who has practised 170 written questions has not been told that
// the exam is a test-centre session with a tutorial before the clock starts
// and no back button, or that a quarter of it is a hands-on lab, or that the
// body publishes no pass mark at all. The examining body's own pages do say
// so, and the page says it in their words.
//
// The facts are read from the contract's "taking" block, which the research
// fills in from the body's own site. Where the body publishes nothing, the
// field is absent and nothing is shown: a blank row is better than a guess.
function howItIsTaken(contract = null) {
  const taking = contract?.taking;
  if (!taking) return '';

  const LABELS = {
    delivery: 'Where you sit it',
    session: 'How the session runs',
    items: 'What you are asked',
    navigation: 'Whether you can go back',
    marking: 'How it is marked',
    materials: 'What you may bring',
    proctor: 'Who watches',
  };

  const rows = Object.entries(LABELS)
    .filter(([key]) => taking[key])
    .map(([key, label]) => `<tr><th scope="row">${escapeHtml(label)}</th><td>${escapeHtml(String(taking[key]))}</td></tr>`);
  if (!rows.length) return '';

  const note = taking.note ? `<p class="muted small">${escapeHtml(String(taking.note))}</p>` : '';
  const sources = Object.entries(contract.sources || {})
    .filter(([key, value]) => /exam|day|policy|format|guide/i.test(key) && typeof value === 'string' && /^https?:\/\//i.test(value.trim()))
    .map(([, value]) => `<li><a href="${escapeHtml(String(value))}" rel="nofollow noopener">${escapeHtml(String(value))}</a></li>`)
    .join('');

  return `<details class="panel disclosure" id="how-it-is-taken">
    <summary><span class="disclosure-title">How the real examination is taken</span>
      <span class="muted small">the session itself — where, how long, what you may bring</span></summary>
    <div class="disclosure-body">
    <p class="muted small">In the examining body's own words, from its own pages. Practising the
      content is only half of it; the other half is the session itself.</p>
    <table class="table">
      <tbody>
${rows.join('\n')}
      </tbody>
    </table>
    ${note}
    ${sources ? `<p class="muted small">Read at the source:</p><ul class="muted small">${sources}</ul>` : ''}
    </div>
  </details>`;
}

export function publicExamSections({ course, tree, domains, samples, spread, indexable, signedIn, notesComplete = false }) {
  return [
    keyFacts(course, spread, tree),
    skillsMeasured(domains, contractFor(course.exam_id)),
    howItIsTaken(contractFor(course.exam_id)),
    caseStudyBlock(course.exam_id),
    indexable && !signedIn
      ? sampleQuestionBlock(course, samples, notesComplete, courseSourceCoverage(course.id))
      : '',
  ].filter(Boolean).join('\n');
}
