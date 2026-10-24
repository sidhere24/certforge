// Timed exam simulator: case-study hub, timed case exams (server-side grading),
// and the single-pass non-reversible Yes/No drill. Open to any signed-in user.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { currentUser, requireUser } from '../auth.js';
import { get, logActivity } from '../db.js';
import { FREE_SHARE, listCaseStudies, listExams } from '../queries.js';
import { entitledForExam, formatPrice, bandForRequest } from '../pricing.js';
import { escapeHtml, redirect, renderText, sendHtml } from '../util.js';
import { badge, emptyState, layout, pageHeader, progressBar, reviewOptions } from '../views.js';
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
  return {
    prompt: String(prompt),
    options: options.map(String),
    optionReasons,
    correct,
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
    const studies = listCaseStudies();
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
        <a class="course-card" href="/practice">
          <div class="course-card-top">${badge('Practice', 'ok')}<span class="muted small">balanced draw</span></div>
          <h2>Practice by exam</h2>
          <p class="muted">A balanced draw from the exam pool - the first 20% of every bank is free, and the Sprint Pack draws from the whole bank. Questions you have already seen are held back.</p>
          <div class="course-card-meta"><span>10 · 20 · 40 questions</span><span>scored, with full review</span></div>
        </a>
      </div>
      ${groupHtml || emptyState('No case studies', 'Case studies have not been seeded yet.')}`;
    sendHtml(res, layout({
      title: 'Exam simulator', user, active: 'examsim', content,
      meta: pageMeta(req, {
        path: '/exam',
        robots: 'noindex,follow',
        description: 'The exam simulator: timed case studies and a locked-backward drill that will not let you go back over an answer.',
      }),
    }));
  });

  // ---- timed case study -----------------------------------------------------
  // The meter, enforced on the door (GET) and, since the 2026-10-25 red-team
  // pass, on the submission (POST) too. The POST used to skip this check, so
  // a free learner could hand-build a form for a locked case study and
  // receive the full graded review - every correct answer and every
  // explanation - instead of the lock page the GET shows.
  function caseLockMarkup(user, cs, req) {
    if (!cs.exam_id) return null;
    const siblings = listCaseStudies(cs.exam_id);
    const freeTake = Math.max(1, Math.ceil(siblings.length * FREE_SHARE));
    const position = siblings.findIndex((s) => s.id === cs.id);
    if (position >= freeTake && !entitledForExam(user.id, cs.exam_id)) {
      const examLabelName = examLabel(cs.exam_id, new Map(listExams().map((e) => [e.id, e])));
      const price = formatPrice('sprint', bandForRequest(req).band);
      return `<div class="breadcrumb"><a href="/exam">← Exam simulator</a></div>
      <section class="panel">
        <h2>“${escapeHtml(cs.title)}” is part of the Sprint Pack</h2>
        <p class="muted">This case study is beyond the free share of ${escapeHtml(examLabelName)} — the first ${freeTake} of ${siblings.length} are open to every signed-in learner. The Sprint Pack (${escapeHtml(price)} for this exam) unlocks every case study and the whole question bank.</p>
        <div class="quiz-actions">
          <a class="btn btn-primary" href="/pricing?exam=${encodeURIComponent(cs.exam_id)}&plan=sprint">See the Sprint Pack</a>
          <a class="btn btn-ghost" href="/exam">Back to the free case studies</a>
        </div>
      </section>`;
    }
    return null;
  }

  router.get('/exam/case/:id', (req, res, { params }) => {
    const user = currentUser(req);
    if (!user) {
      return sendHtml(res, layout({ title: 'Exam simulator', user: null, active: 'examsim', content: signInPrompt() }));
    }
    const cs = getCaseStudy(params.id);
    if (!cs) {
      return sendHtml(res, layout({ title: 'Not found', user, active: 'examsim', content: emptyState('Case study not found', 'No such case study.') }), 404);
    }
    // The meter enforced on the door itself, not just on the cards: a study
    // beyond the free share of its exam needs the Sprint Pack, All-Access or
    // a licence. Free studies open for anybody signed in.
    const lock = caseLockMarkup(user, cs, req);
    if (lock) {
      return sendHtml(res, layout({ title: `${cs.title} — Sprint Pack`, user, active: 'examsim', content: lock }));
    }
    const questions = (cs.questions || []).map((q, i) => normalizeQuestion(q, i));
    if (!questions.length) {
      return sendHtml(res, layout({ title: cs.title, user, active: 'examsim', content: emptyState('No questions', 'This case study has no questions yet.') }), 404);
    }
    const url = new URL(req.url, 'http://localhost');
    const minutes = clampMinutes(url.searchParams.get('minutes'), 30);
    const totalSeconds = minutes * 60;
    const tabs = tabEntries(cs.tabs);

    const content = `
      <div class="breadcrumb"><a href="/exam">← Exam simulator</a></div>
      ${pageHeader(cs.title, `${questions.length} questions · ${minutes} minutes · locked-backward: do not go back once you start answering.`)}
      <form method="get" action="/exam/case/${cs.id}" class="inline-form" style="margin-bottom:1rem">
        <label for="minutes">Time limit (5–180 min)</label>
        <input id="minutes" name="minutes" type="number" min="5" max="180" value="${minutes}" style="max-width:120px">
        <button class="btn btn-ghost btn-sm" type="submit">Set timer</button>
      </form>
      <section class="panel">
        <h2>Scenario — read first</h2>
        ${tabs.map((t) => `<h3>${escapeHtml(t.label)}</h3><div class="prose">${renderText(t.body)}</div>`).join('\n')}
      </section>
      <div class="notice">Time remaining: <span id="exam-clock" class="mono">${minutes}:00</span> — the form auto-submits at zero. Do not use the back button; only submitted answers are graded.</div>
      <form id="exam-form" method="post" action="/exam/case/${cs.id}?minutes=${minutes}" class="quiz-form">
        <input type="hidden" name="started_at" value="${Date.now()}">
        <input type="hidden" name="budget" value="${minutes}">
        ${questions.map((q, i) => `
          <fieldset class="question">
            <legend><span class="q-index">Q${i + 1}</span> ${escapeHtml(q.prompt)}</legend>
            <div class="options">
              ${q.options.map((opt, oi) => `
                <label class="option">
                  <input type="radio" name="q${i}" value="${oi}" required>
                  <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                  <span>${escapeHtml(opt)}</span>
                </label>`).join('\n')}
            </div>
          </fieldset>`).join('\n')}
        <div class="quiz-actions">
          <button class="btn btn-primary" type="submit">Submit exam</button>
          <a class="btn btn-ghost" href="/exam">Abandon</a>
        </div>
      </form>
      <script nonce="{{nonce}}">
      (function () {
        var remaining = ${totalSeconds};
        var clock = document.getElementById('exam-clock');
        var form = document.getElementById('exam-form');
        function pad(n) { return (n < 10 ? '0' : '') + n; }
        var timer = setInterval(function () {
          remaining -= 1;
          if (clock) clock.textContent = Math.floor(Math.max(0, remaining) / 60) + ':' + pad(Math.max(0, remaining) % 60);
          if (remaining <= 0) {
            clearInterval(timer);
            if (form) {
              var inputs = form.querySelectorAll('input[type="radio"]');
              for (var k = 0; k < inputs.length; k++) { inputs[k].required = false; }
              form.submit();
            }
          }
        }, 1000);
      })();
      </script>`;
    sendHtml(res, layout({ title: cs.title, user, active: 'examsim', content }));
  });

  router.post('/exam/case/:id', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const cs = getCaseStudy(params.id);
    if (!cs) return redirect(res, '/exam');
    // The same lock as the door: a graded POST must never serve content the
    // GET would have refused.
    const lock = caseLockMarkup(user, cs, req);
    if (lock) {
      return sendHtml(res, layout({ title: `${cs.title} — Sprint Pack`, user, active: 'examsim', content: lock }));
    }
    const questions = (cs.questions || []).map((q, i) => normalizeQuestion(q, i));

    const answers = questions.map((q, i) => {
      const chosen = Number(body[`q${i}`]);
      return {
        prompt: q.prompt,
        options: q.options,
        optionReasons: q.optionReasons,
        chosen: Number.isInteger(chosen) ? chosen : -1,
        correct: q.correct,
        explanation: q.explanation,
      };
    });
    const score = answers.filter((a) => a.chosen === a.correct).length;
    const pct = questions.length ? (score / questions.length) * 100 : 0;
    const passed = pct >= 70;

    const started = Number(body.started_at);
    let elapsed = Number.isFinite(started) ? Math.round((Date.now() - started) / 60000) : NaN;
    if (!Number.isFinite(elapsed) || elapsed < 1) {
      const budget = Number(body.budget);
      elapsed = Number.isFinite(budget) && budget > 0 ? Math.min(180, Math.round(budget)) : Math.max(1, Math.round(questions.length * 0.75));
    }
    logActivity(user.id, Math.max(1, Math.min(180, elapsed)));

    const content = `
      <div class="breadcrumb"><a href="/exam">← Exam simulator</a></div>
      <div class="score-hero ${passed ? 'is-pass' : 'is-fail'}">
        <div class="score-value">${score}<span>/${questions.length}</span></div>
        <div>
          <h1>${passed ? 'Pass' : 'Not yet passing'} — ${escapeHtml(cs.title)}</h1>
          <p class="muted">${Math.round(pct)}% correct · pass mark 70%${passed ? '' : ' — review the explanations below and try again.'}</p>
          ${progressBar(pct)}
        </div>
      </div>
      <ol class="review-list">
        ${answers.map((a, i) => {
          const ok = a.chosen === a.correct;
          return `<li class="review-item ${ok ? 'is-correct' : 'is-wrong'}">
            <div class="review-head">
              <span class="q-index">Q${i + 1}</span>
              ${badge(ok ? 'Correct' : 'Incorrect', ok ? 'ok' : 'bad')}
            </div>
            <p class="review-prompt">${escapeHtml(a.prompt)}</p>
            ${reviewOptions(a)}
          </li>`;
        }).join('\n')}
      </ol>
      <div class="quiz-actions">
        <a class="btn btn-primary" href="/exam/case/${cs.id}">Retake</a>
        <a class="btn btn-ghost" href="/exam">Back to simulator</a>
      </div>`;
    sendHtml(res, layout({ title: `Result: ${cs.title}`, user, active: 'examsim', content }));
  });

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
        <fieldset class="question">
          <legend><span class="q-index">Q${idx + 1}</span> ${escapeHtml(item.proposedSolution || '')}</legend>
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
      </form>`;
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
