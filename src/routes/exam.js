// Timed exam simulator: case-study hub, timed case exams (server-side grading),
// and the single-pass non-reversible Yes/No drill. Open to any signed-in user.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { currentUser, requireUser } from '../auth.js';
import { get, logActivity, logAudit } from '../db.js';
import { FREE_SHARE, listAllCaseStudies, listBooklets, listCaseStudies, listExams, percentileForExam } from '../queries.js';
import { entitledForExam, formatPrice, bandForRequest } from '../pricing.js';
import { chosenFor, correctOptions, isAnswerRight } from '../scoring.js';
import { escapeHtml, redirect, renderText, sendHtml } from '../util.js';
import { badge, emptyState, layout, pageHeader, progressBar, reviewOptions } from '../views.js';
import { honestLine } from '../components.js';
import { pageMeta } from './seo.js';

const RAW_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'seed', 'raw');

function loadDrill() {
  try {
    const data = JSON.parse(fs.readFileSync(path.join(RAW_DIR, 'NON_REVERSIBLE_SERIES.json'), 'utf8'));
    if (!data || !Array.isArray(data.items)) return null;
    return data;
  } catch {
    return null;
  }
}

// Tolerate every question shape seen in the wild:
// {q|prompt|question|text, options|choices, correct|correct_index|correctIndex|answer|answer_index,
//  explanation|why|rationale, optionReasons|option_reasons}
function normalizeQuestion(raw, index) {
  const q = raw && typeof raw === 'object' ? raw : {};
  const prompt = q.q ?? q.prompt ?? q.question ?? q.text ?? `Question ${index + 1}`;
  const options = Array.isArray(q.options) ? q.options : (Array.isArray(q.choices) ? q.choices : []);
  let correct = q.correct ?? q.correct_index ?? q.correctIndex ?? q.answer ?? q.answer_index ?? q.answerIndex;
  if (typeof correct === 'string') {
    const asNum = Number(correct);
    if (Number.isInteger(asNum)) correct = asNum;
    else correct = options.findIndex((o) => String(o) === correct);
  }
  correct = Number.isInteger(Number(correct)) ? Number(correct) : -1;
  const explanation = q.explanation ?? q.why ?? q.rationale ?? '';
  const rawReasons = q.optionReasons ?? q.option_reasons;
  const optionReasons = Array.isArray(rawReasons) && rawReasons.length === options.length
    ? rawReasons.map(String)
    : [];
  // A "select TWO" item stores its whole key set. The renderer has to know,
  // or it publishes a single-answer question and silently drops the rest of
  // the key. correctOptions() is the one place that knows both shapes.
  const correctIndices = correctOptions({ correctIndices: q.correctIndices ?? q.correct_indices, correct });
  return {
    prompt: String(prompt),
    options: options.map(String),
    optionReasons,
    correct: correctIndices.length ? correctIndices[0] : correct,
    correctIndices,
    multi: correctIndices.length > 1,
    explanation: String(explanation),
  };
}

function getCaseStudy(id) {
  const num = Number(id);
  if (!Number.isInteger(num)) return null;
  const row = get('SELECT * FROM case_studies WHERE id = ?', num);
  if (!row) return null;
  let tabs = [];
  let questions = [];
  try { tabs = JSON.parse(row.tabs || '[]'); } catch { tabs = []; }
  try { questions = JSON.parse(row.questions || '[]'); } catch { questions = []; }
  return { ...row, tabs, questions };
}

// Tabs arrive as an object {overview, environment, ...} of HTML fragments
// (or, tolerantly, an array of strings / {title, body} objects).
// Seeded tab bodies contain simple HTML (<strong>, <br>, <ul>), so convert to
// plain text before the markdown-lite renderer (which would escape raw tags).
function tabEntries(tabs) {
  if (Array.isArray(tabs)) {
    return tabs.map((t, i) => {
      if (typeof t === 'string') return { label: `Section ${i + 1}`, body: htmlToText(t) };
      const o = t && typeof t === 'object' ? t : {};
      const raw = o.body ?? o.content ?? o.text ?? o.html ?? '';
      return { label: o.title ?? o.label ?? o.name ?? `Section ${i + 1}`, body: htmlToText(raw) };
    });
  }
  if (tabs && typeof tabs === 'object') {
    return Object.entries(tabs).map(([label, body]) => ({ label, body: htmlToText(body) }));
  }
  return [];
}

function htmlToText(value) {
  return String(value ?? '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|li|tr|h[1-6])>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function signInPrompt() {
  return `
    <section class="hero">
      <h1>Exam simulator</h1>
      <p class="lead">Timed case studies plus a locked-backward non-reversible drill. Sign in to start a simulation.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/login?next=%2Fexam">Sign in</a>
        <a class="btn btn-ghost" href="/register">Create account</a>
      </div>
    </section>`;
}

function clampMinutes(value, fallback = 30) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(5, Math.min(180, Math.floor(n)));
}

function examLabel(examId, examsById) {
  const exam = examsById.get(examId);
  return exam ? (exam.short_code || exam.name || examId) : (examId || 'General');
}

export function registerExamRoutes(router) {
  // ---- hub -----------------------------------------------------------------
  router.get('/exam', (req, res) => {
    const user = currentUser(req);
    if (!user) {
      return sendHtml(res, layout({ title: 'Exam simulator', user: null, active: 'examsim', content: signInPrompt() }));
    }
    const examsById = new Map(listExams().map((e) => [e.id, e]));
    const studies = listAllCaseStudies();
    const booklets = listBooklets();
    const groups = new Map();
    for (const cs of studies) {
      const key = cs.exam_id || '';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(cs);
    }
    const drill = loadDrill();
    const drillCount = drill ? drill.items.length : 0;

    const groupHtml = [...groups.entries()].map(([examId, list]) => {
      // The meter, stated where the cards are: the free tier opens the first
      // share of each exam's case studies; the rest are cards, not buttons,
      // with the price next to them. list is already in stable order
      // (position, id), so "first" means the same studies for everybody.
      const entitled = entitledForExam(user.id, examId);
      const freeTake = entitled ? list.length : Math.max(1, Math.ceil(list.length * FREE_SHARE));
      const price = formatPrice('sprint', bandForRequest(req).band);
      const cards = list.map((cs, i) => {
        if (i < freeTake) {
          return `
            <a class="course-card" href="/exam/case/${cs.id}">
              <div class="course-card-top">${badge(examLabel(cs.exam_id, examsById), 'exam')}</div>
              <h3>${escapeHtml(cs.title)}</h3>
              <p class="muted">${escapeHtml(`${(cs.questions || []).length} questions · timed simulation`)}</p>
            </a>`;
        }
        return `
          <div class="course-card is-muted">
            <div class="course-card-top">${badge(examLabel(cs.exam_id, examsById), 'exam')}<span class="muted small">Sprint Pack</span></div>
            <h3>${escapeHtml(cs.title)}</h3>
            <p class="muted">${escapeHtml(`${(cs.questions || []).length} questions · timed simulation`)}</p>
            <div class="card-actions">
              <a class="btn btn-primary btn-sm" href="/pricing?exam=${encodeURIComponent(examId)}&plan=sprint">Unlock with the Sprint Pack (${escapeHtml(price)})</a>
            </div>
          </div>`;
      }).join('\n');
      const unlockedNote = entitled
        ? ''
        : `<p class="muted small">The first ${freeTake} case ${freeTake === 1 ? 'study' : 'studies'} of ${list.length} ${freeTake === 1 ? 'is' : 'are'} free. The Sprint Pack (${escapeHtml(price)} for this exam) unlocks every case study and the whole question bank.</p>`;

      return `
      <section class="panel">
        <div class="panel-row">
          <h2>${escapeHtml(examLabel(examId, examsById))}</h2>
          ${badge(`${list.length} case ${list.length === 1 ? 'study' : 'studies'}`, 'exam')}
        </div>
        <div class="grid-cards">
          ${cards}
        </div>
        ${unlockedNote}
      </section>`;
    }).join('\n');

    const content = `
      ${pageHeader('Exam simulator', 'Timed case studies plus the locked-backward drill. The first 20% of every exam\'s case studies is free; no enrollment needed.')}
      <div class="grid-cards" style="margin-bottom:1.2rem">
        <a class="course-card" href="/exam/drill">
          <div class="course-card-top">${badge('Drill', 'warn')}<span class="muted small">${drillCount ? `${drillCount} steps` : 'unavailable'}</span></div>
          <h2>Non-reversible series</h2>
          <p class="muted">${drill ? escapeHtml(drill.title) : 'Drill data is currently unavailable.'}</p>
          <div class="course-card-meta"><span>one question at a time</span><span>no going back</span></div>
        </a>
        <a class="course-card" href="/exam/booklet">
          <div class="course-card-top">${badge('Booklet', 'exam')}<span class="muted small">${booklets.length ? `${booklets.length} pack${booklets.length === 1 ? '' : 's'}` : 'none yet'}</span></div>
          <h2>Scenario booklets</h2>
          <p class="muted">A multi-document project pack you read first, then answer questions that depend on it - the format some live exams use.</p>
          <div class="course-card-meta"><span>read the pack</span><span>then answer</span></div>
        </a>
        <a class="course-card" href="/practice">
          <div class="course-card-top">${badge('Practice', 'ok')}<span class="muted small">balanced draw</span></div>
          <h2>Practice by exam</h2>
          <p class="muted">A balanced draw from the exam pool - the first 20% of every bank is free, and the Sprint Pack draws from the whole bank. Questions you have already seen are held back.</p>
          <div class="course-card-meta"><span>10 · 20 · 40 questions</span><span>scored, with full review</span></div>
        </a>
      </div>
      ${groupHtml || emptyState('No case studies', 'Case studies have not been seeded yet.')}
      ${booklets.length ? `
      <section class="panel" id="booklets">
        <div class="panel-row">
          <h2>Shared scenario booklets</h2>
          ${badge(`${booklets.length} booklet${booklets.length === 1 ? '' : 's'}`, 'exam')}
        </div>
        <p class="muted">A booklet gives you a full project pack - business case, organisation, plan, registers and progress report - and then asks questions that can only be answered from it. The first booklet for an exam is free; further booklets are part of that exam's Sprint Pack.</p>
        <p class="muted small">CertForge booklets are original mock project packs written to the published syllabus. They are not the examining body's own booklet and are not past papers.</p>
        <div class="grid-cards">
          ${booklets.map((b) => {
            const siblings = b.exam_id ? listBooklets(b.exam_id) : [b];
            const position = siblings.findIndex((s) => s.id === b.id);
            const open = position < 1 || (b.exam_id && entitledForExam(user.id, b.exam_id));
            const price = formatPrice('sprint', bandForRequest(req).band);
            return open ? `
              <a class="course-card" href="/exam/booklet/${b.id}">
                <div class="course-card-top">${badge(examLabel(b.exam_id, examsById), 'exam')}</div>
                <h3>${escapeHtml(b.title)}</h3>
                <p class="muted">${escapeHtml(`${(b.questions || []).length} questions · ${(b.tabs || []).length} documents · ${b.default_minutes || 45} minutes`)}</p>
              </a>` : `
              <div class="course-card is-muted">
                <div class="course-card-top">${badge(examLabel(b.exam_id, examsById), 'exam')}<span class="muted small">Sprint Pack</span></div>
                <h3>${escapeHtml(b.title)}</h3>
                <p class="muted">${escapeHtml(`${(b.questions || []).length} questions · ${(b.tabs || []).length} documents`)}</p>
                <div class="card-actions">
                  <a class="btn btn-primary btn-sm" href="/pricing?exam=${encodeURIComponent(b.exam_id)}&plan=sprint">Unlock with the Sprint Pack (${escapeHtml(price)})</a>
                </div>
              </div>`;
          }).join('\n')}
        </div>
      </section>` : ''}
      ${honestLine()}`;
    sendHtml(res, layout({
      title: 'Exam simulator', user, active: 'examsim', content,
      meta: pageMeta(req, {
        path: '/exam',
        robots: 'noindex,follow',
        description: 'The exam simulator: timed case studies and a locked-backward drill that will not let you go back over an answer.',
      }),
    }));
  });

  // ---- scenario booklet hub --------------------------------------------------
  router.get('/exam/booklet', (req, res) => {
    const user = currentUser(req);
    if (!user) {
      return sendHtml(res, layout({ title: 'Scenario booklets', user: null, active: 'examsim', content: signInPrompt() }));
    }
    const examsById = new Map(listExams().map((e) => [e.id, e]));
    const booklets = listBooklets();
    const price = formatPrice('sprint', bandForRequest(req).band);
    const cards = booklets.map((b) => {
      const siblings = b.exam_id ? listBooklets(b.exam_id) : [b];
      const position = siblings.findIndex((s) => s.id === b.id);
      const open = position < 1 || (b.exam_id && entitledForExam(user.id, b.exam_id));
      const meta = `${(b.questions || []).length} questions · ${(b.tabs || []).length} documents · ${b.default_minutes || 45} minutes`;
      if (open) {
        return `
          <a class="course-card" href="/exam/booklet/${b.id}">
            <div class="course-card-top">${badge(examLabel(b.exam_id, examsById), 'exam')}<span class="muted small">free</span></div>
            <h3>${escapeHtml(b.title)}</h3>
            <p class="muted">${escapeHtml(meta)}</p>
          </a>`;
      }
      return `
        <div class="course-card is-muted">
          <div class="course-card-top">${badge(examLabel(b.exam_id, examsById), 'exam')}<span class="muted small">Sprint Pack</span></div>
          <h3>${escapeHtml(b.title)}</h3>
          <p class="muted">${escapeHtml(meta)}</p>
          <div class="card-actions">
            <a class="btn btn-primary btn-sm" href="/pricing?exam=${encodeURIComponent(b.exam_id)}&plan=sprint">Unlock with the Sprint Pack (${escapeHtml(price)})</a>
          </div>
        </div>`;
    }).join('\n');

    const content = `
      <div class="breadcrumb"><a href="/exam">← Exam simulator</a></div>
      ${pageHeader('Scenario booklets', 'Read a full project pack, then answer questions that depend on it. The format some live exams use, rebuilt as an original mock.')}
      <div class="notice">CertForge booklets are original, unofficial mock project packs written to the published syllabus. They are not the examining body's own booklet, not a past paper, and no question is a prediction of the live exam.</div>
      ${honestLine()}
      ${booklets.length ? `<div class="grid-cards">${cards}</div>` : emptyState('No booklets yet', 'Scenario booklets have not been seeded yet.')}
      <section class="panel">
        <h2>How to use a booklet</h2>
        <ol>
          <li><strong>Read the pack first.</strong> The documents are the scenario: business case, organisation, plan, registers and progress report.</li>
          <li><strong>Answer from the documents.</strong> A plausible textbook answer can still be wrong for this project. Check the tolerance, the owner and the date.</li>
          <li><strong>Review every option.</strong> The marked review explains why each wrong option is wrong, not only why the key is right.</li>
        </ol>
        <p class="muted small">The first booklet for an exam is free. Further booklets are part of that exam's Sprint Pack, alongside the whole question bank.</p>
      </section>`;
    sendHtml(res, layout({
      title: 'Scenario booklets', user, active: 'examsim', content,
      meta: pageMeta(req, {
        path: '/exam/booklet',
        robots: 'noindex,follow',
        description: 'Original mock scenario booklets: read a project pack, then answer questions that depend on it.',
      }),
    }));
  });

  // ---- timed case study and shared scenario booklet -------------------------
  // Both use the same simulator: read a pack, answer under time, grade on the
  // server, review with per-option reasons. They are metered separately: case
  // studies keep the 20% share, a booklet opens the first one per exam.
  // The meter is enforced on the door (GET) and on the submission (POST): a
  // free learner must not be able to hand-build a form for a locked pack and
  // receive the full graded review instead of the lock page.
  function studyLockMarkup(user, cs, req) {
    if (!cs.exam_id) return null;
    const isBooklet = cs.kind === 'booklet';
    const siblings = isBooklet ? listBooklets(cs.exam_id) : listCaseStudies(cs.exam_id);
    const freeTake = isBooklet
      ? Math.min(1, siblings.length)
      : Math.max(1, Math.ceil(siblings.length * FREE_SHARE));
    const position = siblings.findIndex((s) => s.id === cs.id);
    if (position >= freeTake && !entitledForExam(user.id, cs.exam_id)) {
      const examLabelName = examLabel(cs.exam_id, new Map(listExams().map((e) => [e.id, e])));
      const price = formatPrice('sprint', bandForRequest(req).band);
      const what = isBooklet ? 'scenario booklet' : 'case study';
      return `<div class="breadcrumb"><a href="/exam">← Exam simulator</a></div>
      <section class="panel">
        <h2>“${escapeHtml(cs.title)}” is part of the Sprint Pack</h2>
        <p class="muted">This ${what} is beyond the free share of ${escapeHtml(examLabelName)} — ${isBooklet ? 'the first booklet is open to every signed-in learner' : `the first ${freeTake} of ${siblings.length} are open to every signed-in learner`}. The Sprint Pack (${escapeHtml(price)} for this exam) unlocks every ${what} and the whole question bank.</p>
        <div class="quiz-actions">
          <a class="btn btn-primary" href="/pricing?exam=${encodeURIComponent(cs.exam_id)}&plan=sprint">See the Sprint Pack</a>
          <a class="btn btn-ghost" href="${isBooklet ? '/exam/booklet' : '/exam'}">Back to the free ${what}s</a>
        </div>
      </section>`;
    }
    return null;
  }

  function studyGet(req, res, { params }) {
    const user = currentUser(req);
    if (!user) {
      return sendHtml(res, layout({ title: 'Exam simulator', user: null, active: 'examsim', content: signInPrompt() }));
    }
    const cs = getCaseStudy(params.id);
    if (!cs) {
      const what = params.id && String(params.id).startsWith('booklet') ? 'Booklet' : 'Case study';
      return sendHtml(res, layout({ title: 'Not found', user, active: 'examsim', content: emptyState(`${what} not found`, `No such ${what.toLowerCase()}.`) }), 404);
    }
    const isBooklet = cs.kind === 'booklet';
    const base = isBooklet ? '/exam/booklet' : '/exam/case';
    // The meter enforced on the door itself, not just on the cards: a pack
    // beyond the free share of its exam needs the Sprint Pack, All-Access or
    // a licence. Free packs open for anybody signed in.
    const lock = studyLockMarkup(user, cs, req);
    if (lock) {
      return sendHtml(res, layout({ title: `${cs.title} — Sprint Pack`, user, active: 'examsim', content: lock }));
    }
    const questions = (cs.questions || []).map((q, i) => normalizeQuestion(q, i));
    if (!questions.length) {
      return sendHtml(res, layout({ title: cs.title, user, active: 'examsim', content: emptyState('No questions', `This ${isBooklet ? 'booklet' : 'case study'} has no questions yet.`) }), 404);
    }
    const url = new URL(req.url, 'http://localhost');
    const fallbackMinutes = Number.isInteger(cs.default_minutes) ? cs.default_minutes : 30;
    let minutes = clampMinutes(url.searchParams.get('minutes'), fallbackMinutes);
    // Time accommodation: 1.5×, 2×, or untimed. Applied to every timed attempt.
    const accommodation = user.time_accommodation || 'none';
    let accommodationLabel = '';
    if (accommodation === 'time-and-half') { minutes = Math.round(minutes * 1.5); accommodationLabel = ' (time and a half)'; }
    else if (accommodation === 'double-time') { minutes = minutes * 2; accommodationLabel = ' (double time)'; }
    else if (accommodation === 'untimed') { accommodationLabel = ' (untimed)'; }
    const totalSeconds = minutes * 60;
    const tabs = tabEntries(cs.tabs);
    const isUntimed = accommodation === 'untimed';
    const clockHtml = isUntimed
      ? ''
      : `<div class="notice">Time remaining: <span id="exam-clock" class="mono">${minutes}:00</span>${accommodationLabel} — the form auto-submits at zero. Do not use the back button; only submitted answers are graded.</div>`;

    const content = `
      <div class="breadcrumb"><a href="${isBooklet ? '/exam/booklet' : '/exam'}">← ${isBooklet ? 'Scenario booklets' : 'Exam simulator'}</a></div>
      ${pageHeader(cs.title, `${questions.length} questions · ${tabs.length} document${tabs.length === 1 ? '' : 's'} · ${minutes} minutes${accommodationLabel} · locked-backward: do not go back once you start answering.`)}
      ${isBooklet && cs.intro ? `<div class="notice">${escapeHtml(cs.intro)}</div>` : ''}
      <form method="get" action="${base}/${cs.id}" class="inline-form" style="margin-bottom:1rem">
        <label for="minutes">Time limit (5–180 min)</label>
        <input id="minutes" name="minutes" type="number" min="5" max="180" value="${minutes}" style="max-width:120px">
        <button class="btn btn-ghost btn-sm" type="submit">Set timer</button>
      </form>
      <section class="panel">
        <h2>${isBooklet ? 'The project pack — read first' : 'Scenario — read first'}</h2>
        ${tabs.map((t) => `<h3>${escapeHtml(t.label)}</h3><div class="prose">${renderText(t.body)}</div>`).join('\n')}
      </section>
      ${clockHtml}
      <form id="exam-form" method="post" action="${base}/${cs.id}?minutes=${minutes}" class="quiz-form"${isUntimed ? ' data-untimed="1"' : ''}>
        <input type="hidden" name="started_at" value="${Date.now()}">
        <input type="hidden" name="budget" value="${isUntimed ? 99999 : minutes}">
        <input type="hidden" name="violations" id="exam-violations" value="0">
        <div id="exam-proctor-notice" class="notice is-warn" style="display:none">Exam conduct: please stay on this tab. Switching tabs, copying or pasting is logged.</div>
        ${questions.map((q, i) => {
          const type = q.multi ? 'checkbox' : 'radio';
          const name = `q${i}${q.multi ? '[]' : ''}`;
          return `
          <fieldset class="question" aria-labelledby="exam-prompt-${i}">
            <div class="q-prompt" id="exam-prompt-${i}"><span class="q-index">Q${i + 1}</span> <span class="prompt-text">${escapeHtml(q.prompt)}</span></div>
            ${q.multi ? `<p class="muted small">Select ${q.correctIndices.length}.</p>` : ''}
            <div class="options">
              ${q.options.map((opt, oi) => `
                <label class="option" data-opt-idx="${oi}">
                  <input type="${type}" name="${name}" value="${oi}" ${q.multi ? '' : 'required'}>
                  <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                  <span class="option-text">${escapeHtml(opt)}</span>
                  <button type="button" class="opt-strike-btn" title="Eliminate option (Strikethrough)" aria-label="Eliminate option ${String.fromCharCode(65 + oi)}">✕</button>
                </label>`).join('\n')}
            </div>
          </fieldset>`;
        }).join('\n')}
        <div class="quiz-actions">
          <button class="btn btn-primary" type="submit">Submit ${isBooklet ? 'booklet' : 'exam'}</button>
          <a class="btn btn-ghost" href="${isBooklet ? '/exam/booklet' : '/exam'}">Abandon</a>
        </div>
      </form>
      ${honestLine()}
      <script nonce="{{nonce}}">
      (function () {
        var remaining = ${totalSeconds};
        var clock = document.getElementById('exam-clock');
        var form = document.getElementById('exam-form');
        var notice = document.getElementById('exam-proctor-notice');
        var violationsField = document.getElementById('exam-violations');
        var violations = 0;
        var MAX_VIOLATIONS = 5;
        function pad(n) { return (n < 10 ? '0' : '') + n; }
        function logViolation() {
          violations += 1;
          violationsField.value = violations;
          if (notice) notice.style.display = 'block';
          if (violations >= MAX_VIOLATIONS && form) {
            var inputs = form.querySelectorAll('input[required]');
            for (var k = 0; k < inputs.length; k++) { inputs[k].required = false; }
            form.submit();
          }
        }
        // Tab/window switches: navigating away from the exam tab.
        document.addEventListener('visibilitychange', function () {
          if (document.hidden) logViolation();
        });
        window.addEventListener('blur', function () { logViolation(); });
        // Copy / paste / cut / right-click inside the exam page.
        window.addEventListener('copy', logViolation);
        window.addEventListener('paste', logViolation);
        window.addEventListener('cut', logViolation);
        window.addEventListener('contextmenu', logViolation);
        var timer;
        if (!form.dataset.untimed) {
          timer = setInterval(function () {
            remaining -= 1;
            if (clock) clock.textContent = Math.floor(Math.max(0, remaining) / 60) + ':' + pad(Math.max(0, remaining) % 60);
            if (remaining <= 0) {
              clearInterval(timer);
              if (form) {
                var inputs = form.querySelectorAll('input[required]');
                for (var k = 0; k < inputs.length; k++) { inputs[k].required = false; }
                form.submit();
              }
            }
          }, 1000);
        }
        // Write the final count before any manual submit too.
        form.addEventListener('submit', function () {
          violationsField.value = violations;
        });
      })();
      </script>`;
    sendHtml(res, layout({ title: cs.title, user, active: 'examsim', content }));
  }

  function studyPost(req, res, { params, body }) {
    const user = requireUser(req, res);
    if (!user) return;
    const cs = getCaseStudy(params.id);
    if (!cs) return redirect(res, '/exam');
    const isBooklet = cs.kind === 'booklet';
    const base = isBooklet ? '/exam/booklet' : '/exam/case';
    // The same lock as the door: a graded POST must never serve content the
    // GET would have refused.
    const lock = studyLockMarkup(user, cs, req);
    if (lock) {
      return sendHtml(res, layout({ title: `${cs.title} — Sprint Pack`, user, active: 'examsim', content: lock }));
    }
    const questions = (cs.questions || []).map((q, i) => normalizeQuestion(q, i));

    // One grading path for radio and checkbox items. isAnswerRight() requires
    // the selected set to match the key exactly, with no partial credit - the
    // rule the vendors use for "select TWO" items.
    const answers = questions.map((q, i) => {
      const chosen = chosenFor(body, i);
      return {
        prompt: q.prompt,
        options: q.options,
        optionReasons: q.optionReasons,
        chosen,
        correct: q.correct,
        correctIndices: q.correctIndices,
        explanation: q.explanation,
        ok: isAnswerRight(q, chosen),
      };
    });
    const score = answers.filter((a) => a.ok).length;
    const pct = questions.length ? (score / questions.length) * 100 : 0;
    const passMark = Number.isInteger(cs.pass_pct) ? cs.pass_pct : 70;
    const passed = pct >= passMark;
    const percentile = cs.exam_id ? percentileForExam(cs.exam_id, pct) : null;
    const percentileLine = percentile != null
      ? ` · you scored higher than ${percentile}% of all attempts on this exam`
      : '';

    const started = Number(body.started_at);
    let elapsed = Number.isFinite(started) ? Math.round((Date.now() - started) / 60000) : NaN;
    if (!Number.isFinite(elapsed) || elapsed < 1) {
      const budget = Number(body.budget);
      elapsed = Number.isFinite(budget) && budget > 0 ? Math.min(180, Math.round(budget)) : Math.max(1, Math.round(questions.length * 0.75));
    }
    logActivity(user.id, Math.max(1, Math.min(180, elapsed)));

    // Proctoring: tab switches, copy/paste, blur. Logged to the audit trail and
    // shown as a warning on the review page when the count is high enough to
    // matter. A single slip (accidental alt-tab) is not a finding; a cluster is.
    const violations = Number(body.violations) || 0;
    const violationWarn = violations >= 3;
    if (violations > 0) {
      logAudit({
        actorEmail: user.email, action: 'exam.proctoring', target: `case:${cs.id}`,
        meta: { violations, minutes: Math.max(1, Math.min(180, elapsed)) },
      });
    }

    const violationBanner = violationWarn
      ? `<div class="flash flash-warn" role="alert"><strong>Exam conduct noted.</strong> The attempt recorded ${violations} proctoring event${violations === 1 ? '' : 's'} (tab switches, copy/paste or window blur). Your score still stands — treat this as a signal about how you sat the mock, not as a disqualifier.</div>`
      : '';

    const content = `
      <div class="breadcrumb"><a href="${isBooklet ? '/exam/booklet' : '/exam'}">← ${isBooklet ? 'Scenario booklets' : 'Exam simulator'}</a></div>
      ${violationBanner}
      <div class="score-hero ${passed ? 'is-pass' : 'is-fail'}">
        <div class="score-value">${score}<span>/${questions.length}</span></div>
        <div>
          <h1>${passed ? 'Pass' : 'Not yet passing'} — ${escapeHtml(cs.title)}</h1>
          <p class="muted">${Math.round(pct)}% correct · pass mark ${passMark}%${percentileLine}${passed ? '' : ' — review the explanations below and try again.'}</p>
          ${progressBar(pct)}
        </div>
      </div>
      <ol class="review-list">
        ${answers.map((a, i) => {
          return `<li class="review-item ${a.ok ? 'is-correct' : 'is-wrong'}">
            <div class="review-head">
              <span class="q-index">Q${i + 1}</span>
              ${badge(a.ok ? 'Correct' : 'Incorrect', a.ok ? 'ok' : 'bad')}
            </div>
            <p class="review-prompt">${escapeHtml(a.prompt)}</p>
            ${reviewOptions(a)}
          </li>`;
        }).join('\n')}
      </ol>
      ${honestLine()}
      <div class="quiz-actions">
        <a class="btn btn-primary" href="${base}/${cs.id}">Retake</a>
        <a class="btn btn-ghost" href="${isBooklet ? '/exam/booklet' : '/exam'}">Back to ${isBooklet ? 'booklets' : 'simulator'}</a>
      </div>`;
    sendHtml(res, layout({ title: `Result: ${cs.title}`, user, active: 'examsim', content }));
  }

  router.get('/exam/case/:id', studyGet);
  router.get('/exam/booklet/:id', studyGet);
  router.post('/exam/case/:id', studyPost);
  router.post('/exam/booklet/:id', studyPost);

  // ---- non-reversible drill --------------------------------------------------
  router.get('/exam/drill', (req, res) => {
    const user = currentUser(req);
    if (!user) {
      return sendHtml(res, layout({ title: 'Non-reversible drill', user: null, active: 'examsim', content: signInPrompt() }));
    }
    const drill = loadDrill();
    if (!drill) {
      return sendHtml(res, layout({ title: 'Drill unavailable', user, active: 'examsim', content: emptyState('Drill unavailable', 'The drill data file could not be loaded.') }), 404);
    }
    const url = new URL(req.url, 'http://localhost');
    const idx = Math.max(0, Number(url.searchParams.get('i')) || 0);
    if (idx >= drill.items.length) {
      return sendHtml(res, layout({ title: drill.title, user, active: 'examsim', content: emptyState('Step not found', 'That drill step does not exist.', '<a class="btn btn-primary" href="/exam/drill">Restart drill</a>') }), 404);
    }
    const item = drill.items[idx];
    const prior = priorAnswers(url.searchParams, idx);
    const content = `
      <div class="breadcrumb"><a href="/exam">← Exam simulator</a></div>
      ${pageHeader(drill.title, `Step ${idx + 1} of ${drill.items.length} · single pass — you cannot revisit a previous step.`)}
      <section class="panel">
        <h2>Problem statement</h2>
        <div class="prose">${renderText(drill.problemStatement || '')}</div>
      </section>
      <form method="post" action="/exam/drill" class="quiz-form">
        <input type="hidden" name="i" value="${idx}">
        ${prior.map((a, k) => `<input type="hidden" name="a${k}" value="${escapeHtml(String(a))}">`).join('\n')}
        <fieldset class="question" aria-labelledby="drill-prompt">
          <div class="q-prompt" id="drill-prompt"><span class="q-index">Q${idx + 1}</span> <span class="prompt-text">${escapeHtml(item.proposedSolution || '')}</span></div>
          <div class="options">
            ${(item.options || []).map((opt, oi) => `
              <label class="option">
                <input type="radio" name="choice" value="${oi}" required>
                <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                <span>${escapeHtml(opt)}</span>
              </label>`).join('\n')}
          </div>
        </fieldset>
        <div class="quiz-actions">
          <button class="btn btn-primary" type="submit">Lock in answer</button>
        </div>
      </form>
      ${honestLine()}`;
    sendHtml(res, layout({ title: drill.title, user, active: 'examsim', content }));
  });

  router.post('/exam/drill', (req, res, { body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const drill = loadDrill();
    if (!drill) return redirect(res, '/exam');
    const idx = Number(body.i);
    const choice = Number(body.choice);
    if (!Number.isInteger(idx) || idx < 0 || idx >= drill.items.length || !Number.isInteger(choice)) {
      return redirect(res, '/exam/drill');
    }
    const item = drill.items[idx];
    const correct = Number(item.correct);
    const ok = choice === correct;
    const prior = priorAnswers(body, idx).concat([choice]);
    const query = prior.map((a, k) => `a${k}=${encodeURIComponent(String(a))}`).join('&');
    const next = idx + 1;

    if (next < drill.items.length) {
      const content = `
        <div class="breadcrumb"><a href="/exam">← Exam simulator</a></div>
        <div class="review-item ${ok ? 'is-correct' : 'is-wrong'}">
          <div class="review-head">
            <span class="q-index">Q${idx + 1}</span>
            ${badge(ok ? 'Correct' : 'Incorrect', ok ? 'ok' : 'bad')}
          </div>
          <p class="review-prompt">${escapeHtml(item.proposedSolution || '')}</p>
          ${item.explanation ? `<div class="explanation"><strong>Why:</strong> ${escapeHtml(item.explanation)}</div>` : ''}
        </div>
        <div class="quiz-actions">
          <a class="btn btn-primary" href="/exam/drill?i=${next}&${query}">Continue to step ${next + 1} →</a>
        </div>
        <p class="muted small">Your answer to step ${idx + 1} is locked in — there is no way back.</p>`;
      return sendHtml(res, layout({ title: drill.title, user, active: 'examsim', content }));
    }

    // Final step: full review + score.
    const results = drill.items.map((it, k) => ({
      solution: it.proposedSolution || '',
      options: it.options || [],
      optionReasons: Array.isArray(it.optionReasons) && it.optionReasons.length === (it.options || []).length
        ? it.optionReasons.map(String)
        : [],
      chosen: prior[k] ?? -1,
      correct: Number(it.correct),
      explanation: it.explanation || '',
    }));
    const score = results.filter((r) => r.chosen === r.correct).length;
    const pct = results.length ? (score / results.length) * 100 : 0;
    const passed = pct >= 70;
    logActivity(user.id, Math.max(1, Math.min(180, results.length * 2)));

    const content = `
      <div class="breadcrumb"><a href="/exam">← Exam simulator</a></div>
      <div class="score-hero ${passed ? 'is-pass' : 'is-fail'}">
        <div class="score-value">${score}<span>/${results.length}</span></div>
        <div>
          <h1>${passed ? 'Drill passed' : 'Drill complete'}</h1>
          <p class="muted">${Math.round(pct)}% correct${passed ? '' : ' — restart the drill and try for 70% or better.'}</p>
          ${progressBar(pct)}
        </div>
      </div>
      <ol class="review-list">
        ${results.map((r, k) => {
          const good = r.chosen === r.correct;
          return `<li class="review-item ${good ? 'is-correct' : 'is-wrong'}">
            <div class="review-head">
              <span class="q-index">Q${k + 1}</span>
              ${badge(good ? 'Correct' : 'Incorrect', good ? 'ok' : 'bad')}
            </div>
            <p class="review-prompt">${escapeHtml(r.solution)}</p>
            ${reviewOptions(r)}
          </li>`;
        }).join('\n')}
      </ol>
      ${honestLine()}
      <div class="quiz-actions">
        <a class="btn btn-primary" href="/exam/drill">Restart drill</a>
        <a class="btn btn-ghost" href="/exam">Back to simulator</a>
      </div>`;
    sendHtml(res, layout({ title: `Drill result: ${score}/${results.length}`, user, active: 'examsim', content }));
  });
}

// Answers already locked in for steps before `idx`, from query params (GET)
// or hidden form fields (POST). Step `idx` itself is excluded.
function priorAnswers(source, idx) {
  const out = [];
  const getVal = typeof source.get === 'function' ? ((k) => source.get(k)) : ((k) => source[k]);
  for (let k = 0; k < idx; k++) {
    const n = Number(getVal(`a${k}`));
    out.push(Number.isInteger(n) ? n : -1);
  }
  return out;
}
