// Reusable HTML fragments for the study core: jump points, readiness ring,
// domain bars, habit matrix, streak chart and the focus timer.

import { escapeHtml } from './util.js';
import { FEEDBACK_REASONS } from './feedback.js';
import { correctOptions } from './scoring.js';

// The honest line, verbatim, on every page where a learner answers practice
// questions. This wording is fixed: it appears in the expansion plan as the
// sentence the site promises to show, so it is written once here and rendered
// wherever practice happens instead of being retyped (and drift) per page.
export function honestLine() {
  return `<p class="muted small">CertForge practice questions are original, unofficial study materials written to the published syllabus; they are not endorsed by, affiliated with, or approved by the relevant examining body, and no question is an actual exam question or a prediction of the live exam.</p>`;
}


// The report form. A learner reports a question, a lesson, an exam or the
// site, picks a reason, and writes a sentence.
//
// The form is a <details> so it does not shout on the page, and it is
// labelled properly so a screen reader announces what it is.
export function feedbackForm({
  kind = 'site',
  targetId = '',
  examId = '',
  label = 'Report a problem',
  compact = false,
  options = [],
  note = '',
} = {}) {
  const reasons = FEEDBACK_REASONS[kind] || FEEDBACK_REASONS.site;
  return `<details class="feedback-form${compact ? ' is-compact' : ''}">
    <summary>${escapeHtml(label)}</summary>
    <form method="post" action="/feedback" class="stack">
      <input type="hidden" name="kind" value="${escapeHtml(kind)}">
      ${targetId ? `<input type="hidden" name="target_id" value="${escapeHtml(String(targetId))}">` : ''}
      ${examId ? `<input type="hidden" name="exam_id" value="${escapeHtml(String(examId))}">` : ''}
      <label for="fb-reason-${escapeHtml(String(targetId || kind))}">What is wrong?</label>
      <select id="fb-reason-${escapeHtml(String(targetId || kind))}" name="reason">
        ${Object.entries(reasons).map(([value, text]) => `<option value="${escapeHtml(value)}">${escapeHtml(text)}</option>`).join('\n        ')}
      </select>
      ${options.length ? `
      <label for="fb-target-${escapeHtml(String(targetId || kind))}">Which one?</label>
      <select id="fb-target-${escapeHtml(String(targetId || kind))}" name="target_id">
        ${options.map((o) => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.text)}</option>`).join('\n        ')}
      </select>` : ''}
      <label for="fb-message-${escapeHtml(String(targetId || kind))}">What did you see?</label>
      <textarea id="fb-message-${escapeHtml(String(targetId || kind))}" name="message" rows="${compact ? 3 : 4}" maxlength="2000" placeholder="The shorter and more specific, the faster it can be fixed…"></textarea>
      <div class="quiz-actions">
        <button class="btn btn-ghost btn-sm" type="submit">Send the report</button>
      </div>
      ${note ? `<p class="muted small">${escapeHtml(note)}</p>` : ''}
      <p class="muted small">It goes to the people who write the questions, and it becomes part of the queue they read.</p>
    </form>
  </details>`;
}

export function jumpRow(items) {
  const cells = items.map((it) => `
    <a class="jump" href="${escapeHtml(it.href || '#')}">
      <span class="jump-label">${escapeHtml(it.label)}</span>
      <span class="jump-value">${escapeHtml(String(it.value))}</span>
      ${it.hint ? `<span class="jump-hint">${escapeHtml(it.hint)}</span>` : ''}
    </a>`).join('\n');
  return `<div class="jump-row">${cells}</div>`;
}

// pct 0..100, legend is a list of { label, value }
export function readinessRing(pct, legend = []) {
  const value = Math.max(0, Math.min(100, Math.round(pct)));
  const rows = legend.map((l) => `
    <div class="legend-row"><span class="legend-dot"></span><span>${escapeHtml(l.label)}</span>
      <strong style="margin-left:auto;font-family:var(--mono)">${escapeHtml(String(l.value))}</strong></div>`).join('');
  return `<div class="readiness">
    <div class="ring" style="--pct:${value}"><span>${value}%</span></div>
    <div class="readiness-legend">${rows}</div>
  </div>`;
}

export function domainBars(domains) {
  if (!domains.length) {
    return '<p class="muted">No domain mapping for this course yet.</p>';
  }
  // The progress is a ring, not a bar. At 0% a bar shows a bare line at the
  // far left, which reads as a mistake; a ring keeps its shape at every value
  // and says "not started yet" instead.
  return domains.map((d) => {
    const band = d.readiness >= 75 ? 'is-high' : d.readiness >= 40 ? 'is-mid' : 'is-low';
    const acc = d.accuracy == null ? 'no quiz yet' : `${d.accuracy}% quiz`;
    return `<div class="domain-bar">
      <div class="domain-bar-top">
        <span class="ring-sm ${band}" style="--pct:${Math.max(0, Math.min(100, d.readiness))}" aria-hidden="true"><span>${d.readiness}</span></span>
        <span class="name">${escapeHtml(d.label)}</span>
        <span class="pct">${d.done}/${d.lessons} · ${escapeHtml(acc)}</span>
      </div>
    </div>`;
  }).join('\n');
}

function weekdayNarrow(day) {
  const d = new Date(`${day}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(undefined, { weekday: 'narrow' });
}

export function habitMatrixHtml(matrix, { interactive = true } = {}) {
  if (!matrix.rows.length) return '<p class="muted">No habits configured.</p>';
  const today = new Date().toISOString().slice(0, 10);
  const head = `<div class="habit-head" aria-hidden="true">${matrix.days.map((d) => `<span>${escapeHtml(weekdayNarrow(d))}</span>`).join('')}</div>`;
  const rows = matrix.rows.map((r) => {
    const cells = r.cells.map((c) => {
      const cls = `habit-cell${c.done ? ' is-done' : ''}${c.day === today ? ' is-today' : ''}`;
      const attrs = interactive
        ? `data-habit="${escapeHtml(r.id)}" data-day="${escapeHtml(c.day)}" data-done="${c.done ? '1' : '0'}"`
        : `data-habit="${escapeHtml(r.id)}" data-day="${escapeHtml(c.day)}" data-done="${c.done ? '1' : '0'}" disabled`;
      return `<button type="button" class="${cls}" ${attrs} aria-label="${escapeHtml(r.name)}, ${escapeHtml(c.day)}: ${c.done ? 'done' : 'not done'}" aria-pressed="${c.done ? 'true' : 'false'}" title="${escapeHtml(r.name)} · ${escapeHtml(c.day)}"></button>`;
    }).join('');
    return `<div class="habit-row">
      <span class="habit-name" title="${escapeHtml(r.name)}">${escapeHtml(r.name)}${r.streak ? ` · ${r.streak}d` : ''}</span>
      <span class="habit-cells">${cells}</span>
    </div>`;
  }).join('\n');
  return `<div class="habit-grid">${head}${rows}</div>`;
}

export function streakChart(series) {
  if (!series.length) return '<p class="muted">No activity logged yet.</p>';
  const active = series.filter((s) => s.minutes > 0);
  const total = series.reduce((n, s) => n + (Number(s.minutes) || 0), 0);
  if (!active.length) return '<p class="muted">No activity logged yet. Start a lesson or a focus block and the chart fills in.</p>';
  // A 30-column chart with two bars in it is mostly white space. Below four
  // active days the honest and more useful view is the days themselves.
  if (active.length < 4) {
    return `<div class="activity-summary">
      <p class="muted small">${total} min over ${active.length} active day${active.length === 1 ? '' : 's'} in the last ${series.length} days.</p>
      <ul class="activity-days">
        ${active.map((s) => `<li><span>${escapeHtml(s.day)}</span><strong>${s.minutes} min</strong></li>`).join('')}
      </ul>
    </div>`;
  }
  const max = Math.max(60, ...series.map((s) => s.minutes));
  const cols = series.map((s) => {
    const h = Math.round((s.minutes / max) * 100);
    const label = s.day.slice(8);
    return `<div class="streak-col" title="${escapeHtml(s.day)} · ${s.minutes} min">
      <div class="streak-bar${s.minutes ? '' : ' is-empty'}" style="height:${Math.max(3, h)}%"></div>
      <span class="streak-label">${escapeHtml(label)}</span>
    </div>`;
  }).join('');
  return `<div class="streak-chart">${cols}</div>`;
}

export function focusTimer(todayMinutes = 0) {
  return `<div class="focus">
    <div class="focus-time" id="focusClock">50:00</div>
    <div class="focus-meta">Today: <span id="focusToday">${Number(todayMinutes) || 0}</span> min logged</div>
    <div class="focus-actions">
      <button class="btn btn-primary btn-sm" type="button" data-focus="start">Start 50-min block</button>
      <button class="btn btn-ghost btn-sm" type="button" data-focus="stop" hidden>Stop &amp; log</button>
      <button class="btn btn-ghost btn-sm" type="button" data-focus="reset">Reset</button>
    </div>
  </div>`;
}

// ---- FIX 1: Quiz palette (question grid) ----
// A quiz form that shows one question at a time.
//
// The same markup serves the lesson check, the practice drill and the timed
// mock exam. The questions are all in the form (so the answer keys post
// exactly as before); the script shows one at a time, with a palette, a
// review screen before submitting, and a timer when the exam is timed.
// Inline SVG concept diagram: the lesson's mental model as numbered nodes
// on a guided path (the GIF-like layer). Derived from ordered material, never
// from thin air: a lab's architecture flow first, then the lesson's own
// checklist steps. Text is wrapped manually so it renders anywhere without
// a font engine. Colour comes from the theme tokens, so it works on all
// eleven designs; motion is CSS + one SMIL pulse, paused by the app when
// the learner prefers reduced motion.
export function conceptDiagram(steps, caption = 'How this lesson fits together') {
  const items = (steps || []).map((s) => String(s || '').trim().replace(/\s+/g, ' ')).filter(Boolean).slice(0, 6);
  if (items.length < 3) return '';
  const W = 880, NODE_H = 120, GAP = 34, PAD = 18;
  const boxW = Math.min(246, ((W - PAD * 2) - (items.length - 1) * GAP) / items.length);
  const rows = Math.ceil(items.length / 3);
  const H = PAD * 2 + rows * NODE_H + (rows - 1) * 44;
  const colW = boxW + GAP;
  const wrapText = (t, max) => {
    const words = String(t).split(' ');
    const lines = [];
    let line = '';
    for (const w of words) {
      if ((line + ' ' + w).trim().length > max && line) { lines.push(line); line = w; }
      else line = (line + ' ' + w).trim();
    }
    if (line) lines.push(line);
    return lines.slice(0, 4);
  };
  const esc = escapeHtml;
  const node = (x, y, n, i, out) => {
    const lines = wrapText(items[i], 24);
    out.push(`<g class="cd-node cd-node-${i + 1}">`);
    out.push(`<rect class="cd-box" x="${x}" y="${y}" width="${boxW}" height="${NODE_H}" rx="12"/>`);
    out.push(`<circle class="cd-badge" cx="${x + 20}" cy="${y + 20}" r="11"/><text class="cd-badge-t" x="${x + 20}" y="${y + 24}" text-anchor="middle">${i + 1}</text>`);
    lines.forEach((ln, li) => out.push(`<text class="cd-text" x="${x + boxW / 2}" y="${y + 40 + li * 15}" text-anchor="middle">${esc(ln)}</text>`));
    out.push('</g>');
  };
  const parts = [];
  const pos = [];
  items.forEach((_, i) => {
    const c = i % 3, r = Math.floor(i / 3);
    pos.push({ x: PAD + c * colW, y: PAD + r * (NODE_H + 44) });
  });
  items.forEach((_, i) => node(pos[i].x, pos[i].y, items[i], i, parts));
  // path: bottom-centre of each node to bottom-centre of the next, via a
  // channel 14px below the row so it never crosses a box.
  const cx = (p) => p.x + boxW / 2;
  let path = `M ${cx(pos[0])} ${pos[0].y + NODE_H}`;
  for (let i = 1; i < items.length; i++) {
    const a = pos[i - 1], b = pos[i];
    const sameRow = Math.floor((i - 1) / 3) === Math.floor(i / 3);
    if (sameRow) {
      path += ` V ${a.y + NODE_H + 16} H ${cx(b)} V ${b.y + NODE_H}`;
    } else {
      path += ` V ${a.y + NODE_H + 16} H ${cx(b)} V ${b.y + NODE_H}`;
    }
  }
  const id = `cd-${items.length}-${items[0].length}`;
  const svg = `<svg class="concept-diagram" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="cd-title-${id}">
  <title id="cd-title-${id}">${esc(caption)}: ${esc(items.map((s) => s).join(' — '))}</title>
  <path class="cd-path" d="${path}"/>
  <circle class="cd-pulse" r="5"><animateMotion dur="7s" repeatCount="indefinite" path="${path}"/></circle>
  ${parts.join('\n  ')}
</svg>`;
  return `<figure class="concept-figure"><figcaption><span class="concept-kicker">${esc(caption)}</span></figcaption>${svg}</figure>`;
}

export function singleQuizForm({ action, questions, hidden = '', submitLabel = 'Submit answers', timedMinutes = 0, questionIds = null, saved = null, flagged = null, resumeIndex = 0, mock = false, autosave = false }) {
  // Inline per-option "why" feedback is the learning event the evidence points
  // at (Cavanagh 2020, D=0.6): the reason each option is right or wrong, shown
  // the moment the learner commits an answer. It is only wired up when the run
  // is UNTIMED - a timed mock must never carry the answer in the page, or a
  // learner could read it before submitting. So the data rides on the fieldset
  // only when there is no clock and the content actually carries reasons.
  const inlineEnabled = !mock && !(timedMinutes > 0);
  const items = questions.map((q, i) => {
    // A "select TWO" item is a different shape: checkboxes, and the learner
    // has to pick every one of the right options. The real exams have them,
    // so the rehearsal has them.
    const right = correctOptions(q);
    const multi = right.length > 1;
    const name = `q${q.id}`;
    // A resumed mock re-checks what the learner answered before the tab
    // died; a saved answer that no longer matches an option is ignored.
    const chosen = saved?.[q.id] || [];
    const isFlagged = flagged ? flagged.has(q.id) : false;
    const reasons = Array.isArray(q.optionReasons) && q.optionReasons.length === q.options.length
      ? q.optionReasons
      : null;
    const feedbackAttr = inlineEnabled && reasons
      ? ` data-inline-feedback='${escapeHtml(JSON.stringify({ reasons, correct: right }))}'`
      : '';
    return `
          <fieldset class="question${multi ? ' is-multi' : ''}" data-question="${q.id}" data-question-index="${i}" id="q${i}" aria-labelledby="q-prompt-${i}"${feedbackAttr}>
            <div class="q-prompt" id="q-prompt-${i}"><span class="q-index">Q${i + 1}</span> <span class="prompt-text">${escapeHtml(q.prompt)} ${multi ? `<span class="pick-hint">Select ${right.length}</span>` : ''}</span> ${flagButton(q.id, isFlagged)}</div>
            <div class="options">
              ${q.options.map((opt, oi) => `
                <label class="option" data-opt-idx="${oi}">
                  <input type="${multi ? 'checkbox' : 'radio'}" name="${name}${multi ? `[]` : ''}" value="${oi}" ${multi ? '' : 'required'} ${chosen.includes(oi) ? 'checked' : ''} aria-label="Option ${String.fromCharCode(65 + oi)}">
                  <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                  <span class="option-text">${escapeHtml(opt)}</span>
                  <button type="button" class="opt-strike-btn" title="Eliminate option (Strikethrough)" aria-label="Eliminate option ${String.fromCharCode(65 + oi)}">✕</button>
                </label>`).join('\n')}
            </div>
          </fieldset>`;
  }).join('\n');

  return `
      <form method="post" action="${action}" class="quiz-form" id="quizForm" data-mode="single" data-autosubmit="1"${timedMinutes > 0 ? ' data-timed="1"' : ''}${mock ? ` data-mock="1" data-resume-index="${Number(resumeIndex) || 0}"` : ''}${autosave ? ' data-autosave="1"' : ''}>
        ${hidden}
        <div class="quiz-stage" id="qStage">
        ${items}
        </div>
        <div class="quiz-nav-row">
          <button type="button" class="btn btn-ghost" id="qPrev">← Previous</button>
          <span class="muted small quiz-position" id="qPosition">Question 1 of ${questions.length}</span>
          <button type="button" class="btn btn-primary" id="qNext">Next →</button>
          <button type="submit" class="btn btn-primary" id="qSubmit" hidden>${escapeHtml(submitLabel)}</button>
        </div>
      </form>
      <div class="panel quiz-review" id="quizReview" hidden>
        <h2>Before you submit</h2>
        <p class="muted" id="quizReviewText"></p>
        <div class="quiz-palette" id="quizReviewPalette"></div>
      </div>`;
}

export function quizPalette(questions, flagged = new Set()) {
  const cells = questions.map((q, i) => {
    const isFlagged = flagged.has(q.id);
    const cls = `palette-cell is-unanswered${isFlagged ? ' is-flagged' : ''}`;
    return `<button type="button" class="${cls}" data-question-index="${i}" data-question-id="${q.id}" aria-label="Question ${i + 1}, unanswered${isFlagged ? ', flagged' : ''}">${i + 1}</button>`;
  }).join('');
  return `<div class="quiz-palette" role="navigation" aria-label="Question palette">${cells}</div>`;
}

// ---- FIX 1: Sticky quiz header ----
export function quizStickyHeader(questionCount, timedMinutes = 0, initialSeconds = 0) {
  // A resumed mock starts from the seconds the server says are left, not from
  // the top of the hour: the clock kept running while the learner was away,
  // exactly as it would at the exam centre.
  const secs = initialSeconds > 0
    ? Math.round(initialSeconds)
    : Math.round((Number(timedMinutes) || 0) * 60);
  const timerHtml = timedMinutes > 0
    ? `<button type="button" class="quiz-timer" id="quizTimer" data-minutes="${timedMinutes}" data-seconds="${secs}" title="Click to toggle Zen Mode (hide/show clock)" aria-label="Timer: ${formatClock(secs)}. Click to toggle Zen Mode.">${formatClock(secs)}</button>`
    : '';
  return `<div class="quiz-sticky-header" id="quizStickyHeader">
    ${timerHtml}
    <span class="quiz-progress-text" id="quizProgressText">Question 1 of ${questionCount}</span>
    <span class="quiz-flag-count" id="quizFlagCount">0 flagged</span>
  </div>`;
}

function formatClock(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

// ---- FIX 1: Flag button ----
export function flagButton(questionId, flagged = false) {
  return `<button type="button" class="flag-btn${flagged ? ' is-flagged' : ''}" data-flag-question="${questionId}" aria-label="${flagged ? 'Remove flag' : 'Flag for review'}" aria-pressed="${flagged ? 'true' : 'false'}">⚑</button>`;
}

// ---- FIX 8: Activity heatmap (GitHub-style) ----
export function activityHeatmap(activityData) {
  // activityData: [{ day, minutes }] for last 365 days
  if (!activityData || !activityData.length) return '<p class="muted">No activity yet.</p>';
  const active = activityData.filter((d) => d.minutes > 0);
  if (!active.length) {
    return '<p class="muted small">No study minutes logged yet. Start a lesson or a 50-minute focus block and this fills in.</p>';
  }
  const total = activityData.reduce((n, d) => n + (Number(d.minutes) || 0), 0);
  const summary = `<p class="muted small">${total} min over ${active.length} active day${active.length === 1 ? '' : 's'} in the last year.</p>`;
  // A year heatmap with two lit cells is a blank rectangle. Show the days
  // themselves until there is enough history for the grid to mean something.
  if (active.length < 5) {
    return `${summary}<ul class="activity-days">
      ${active.slice(-10).reverse().map((d) => `<li><span>${escapeHtml(d.day)}</span><strong>${d.minutes} min</strong></li>`).join('')}
    </ul>`;
  }
  const max = Math.max(1, ...activityData.map((d) => d.minutes));
  const cells = activityData.map((d) => {
    const level = d.minutes === 0 ? 0 : d.minutes <= max * 0.25 ? 1 : d.minutes <= max * 0.5 ? 2 : d.minutes <= max * 0.75 ? 3 : 4;
    return `<div class="heatmap-cell" data-level="${level}" title="${escapeHtml(d.day)} · ${d.minutes} min" role="img" aria-label="${d.minutes} minutes on ${escapeHtml(d.day)}"></div>`;
  }).join('');
  return `${summary}<div class="heatmap" role="img" aria-label="Activity heatmap for the last 365 days">${cells}</div>`;
}

// ---- FIX 8: Score sparkline (SVG) ----
export function scoreSparkline(scores) {
  if (!scores || scores.length < 2) return '<p class="muted">Not enough data yet.</p>';
  const w = 200; const h = 50; const pad = 4;
  const max = Math.max(...scores, 100);
  const min = Math.min(...scores, 0);
  const range = max - min || 1;
  const stepX = (w - pad * 2) / (scores.length - 1);
  const points = scores.map((s, i) => {
    const x = pad + i * stepX;
    const y = pad + (1 - (s - min) / range) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const circles = scores.map((s, i) => {
    const x = pad + i * stepX;
    const y = pad + (1 - (s - min) / range) * (h - pad * 2);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.5"><title>${s}%</title></circle>`;
  }).join('');
  return `<div class="sparkline" role="img" aria-label="Score trend: ${scores.join(', ')}%">
    <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
      <polyline points="${points}"/>
      ${circles}
    </svg>
  </div>`;
}

// ---- FIX 8: Badges grid ----
const BADGE_DEFS = [
  { id: 'streak-7', icon: '🔥', name: '7-Day Streak', desc: 'Study 7 days in a row' },
  { id: 'questions-100', icon: '📝', name: '100 Questions', desc: 'Answer 100 questions' },
  { id: 'perfect-score', icon: '⭐', name: 'Perfect Score', desc: 'Get 100% on any quiz' },
  { id: 'exam-passed', icon: '🏆', name: 'Exam Passed', desc: 'Pass a practice exam' },
  { id: 'streak-50', icon: '💎', name: '50-Day Streak', desc: 'Study 50 days in a row' },
  { id: 'questions-500', icon: '📚', name: '500 Questions', desc: 'Answer 500 questions' },
  { id: 'minutes-1000', icon: '⏱', name: '1000 Minutes', desc: 'Log 1000 study minutes' },
  { id: 'domains-80', icon: '🎯', name: 'All Domains >80%', desc: 'Every domain above 80%' },
  { id: 'first-lab', icon: '🔬', name: 'First Lab', desc: 'Complete your first lab' },
  { id: 'flashcard-master', icon: '🧠', name: 'Flashcard Master', desc: 'Master 10 flashcards' },
  { id: 'referral-1', icon: '★', name: 'First Referral', desc: 'Bring one learner with you' },
  { id: 'referral-3', icon: '★', name: 'Trusted', desc: 'Three learners came with you' },
  { id: 'referral-10', icon: '★', name: 'Ambassador', desc: 'Ten learners came with you' },
];

export function badgeGrid(earned = new Set()) {
  const items = BADGE_DEFS.map((b) => {
    const isEarned = earned.has(b.id);
    return `<div class="badge-item${isEarned ? ' is-earned' : ' is-locked'}" data-badge="${escapeHtml(b.id)}">
      <span class="badge-icon" aria-hidden="true">${b.icon}</span>
      <span class="badge-name">${escapeHtml(b.name)}</span>
      <span class="badge-desc">${escapeHtml(b.desc)}</span>
    </div>`;
  }).join('');
  return `<div class="badge-grid">${items}</div>`;
}

export function badgeDefinitions() {
  return BADGE_DEFS;
}

// ---- FIX 8: Passing comparison ----
export function passingComparison(avgPct, passingScore = 70) {
  const pct = Math.max(0, Math.min(100, Math.round(avgPct)));
  const pass = Math.max(0, Math.min(100, passingScore));
  const color = pct >= pass ? 'var(--ok)' : pct >= pass - 15 ? 'var(--warn)' : 'var(--bad)';
  return `<div class="passing-comparison" role="img" aria-label="Your average ${pct}% vs passing score ${pass}%">
    <span class="mono" style="font-weight:700">${pct}%</span>
    <div class="pc-bar">
      <div class="pc-fill" style="width:${pct}%;background:${color}"></div>
      <div class="pc-marker" style="left:${pass}%"></div>
    </div>
    <span class="muted small">${pass}% to pass</span>
  </div>`;
}

// ---- FIX 9: Continue studying card ----
export function continueCard(lesson) {
  if (!lesson) return '';
  // No aria-label: the card's own text ("Continue studying", the lesson title,
  // the module and "Resume") is already the accessible name, and a label that
  // does not repeat the visible text breaks the voice control contract.
  return `<a class="continue-card" href="/lessons/${lesson.id}">
    <span style="font-size:1.4rem" aria-hidden="true">▶</span>
    <div style="flex:1;min-width:0">
      <div class="muted small">Continue studying</div>
      <div style="font-weight:600">${escapeHtml(lesson.title)}</div>
      <div class="muted small">${escapeHtml(lesson.module_title || '')}${lesson.est_minutes ? ` · ${lesson.est_minutes} min` : ''}</div>
    </div>
    <span class="btn btn-primary btn-sm">Resume</span>
  </a>`;
}

// ---- FIX 9: Session countdown ----
// The next thing to study.
//
// This used to be a countdown to 09:00 tomorrow - a deadline the learner
// never agreed to. A live countdown is loss-aversion pressure, and the
// research is clear that a plain statement of where you are beats a timer
// that manufactures urgency. So it says what is next, and how long it takes.
export function sessionCountdown(nextLesson) {
  if (!nextLesson) return '';
  const minutes = nextLesson.est_minutes ? ` · about ${nextLesson.est_minutes} min` : '';
  return `<div class="session-countdown">
    <span style="font-size:1.4rem" aria-hidden="true">→</span>
    <div style="flex:1;min-width:0">
      <div class="muted small">Next up</div>
      <div style="font-weight:600">${escapeHtml(nextLesson.title)}</div>
    </div>
    <span class="cd-time">${nextLesson.est_minutes ? `about ${nextLesson.est_minutes} min` : ''}</span>
  </div>`;
}

// ---- FIX 7: Next lesson preview card ----
export function nextLessonCard(lesson) {
  if (!lesson) return '';
  return `<a class="next-lesson-card" href="/lessons/${lesson.id}" aria-label="Next lesson: ${escapeHtml(lesson.title)}">
    <span style="font-size:1.2rem" aria-hidden="true">→</span>
    <div style="flex:1;min-width:0">
      <div class="muted small">Up next</div>
      <div style="font-weight:600">${escapeHtml(lesson.title)}</div>
      <div class="muted small">${escapeHtml(lesson.module_title || '')}${lesson.est_minutes ? ` · ${lesson.est_minutes} min` : ''}</div>
    </div>
  </a>`;
}

// ---- FIX 7: Related questions ----
export function relatedQuestions(questions) {
  if (!questions || !questions.length) return '';
  const items = questions.map((q) => `
    <a class="rq-item" href="${escapeHtml(q.url || '#')}">
      <div style="font-weight:600;margin-bottom:.25rem">${escapeHtml(q.prompt)}</div>
      <div class="muted small">${q.options.length} options${q.lesson_title ? ` · ${escapeHtml(q.lesson_title)}` : ''} &middot; answer it</div>
    </a>`).join('');
  return `<div class="related-questions">
    <h3>Related practice questions</h3>
    ${items}
  </div>`;
}

// ---- FIX 2: Onboarding step indicator ----
export function onboardingSteps(current, total = 5) {
  const steps = [];
  for (let i = 1; i <= total; i++) {
    const cls = i < current ? 'is-done' : i === current ? 'is-active' : '';
    steps.push(`<div class="onboarding-step ${cls}" aria-label="Step ${i}${i < current ? ' (completed)' : i === current ? ' (current)' : ''}">${i}</div>`);
  }
  return `<div class="onboarding-steps" role="list">${steps.join('')}</div>`;
}

export function onboardingProgress(current, total = 5) {
  const pct = Math.round((current / total) * 100);
  return `<div class="onboarding-progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
    <div class="onboarding-progress-fill" style="width:${pct}%"></div>
  </div>`;
}

// ---- FIX 5: Mobile quiz navigation ----
export function mobileQuizNav(prevUrl, nextUrl) {
  return `<div class="mobile-quiz-nav">
    ${prevUrl ? `<a class="btn btn-ghost" href="${escapeHtml(prevUrl)}">← Previous</a>` : '<span></span>'}
    ${nextUrl ? `<a class="btn btn-ghost" href="${escapeHtml(nextUrl)}">Next →</a>` : '<span></span>'}
  </div>`;
}

// ---- FIX 4: Context tabs ----
export function contextTabs(tabs, active = '') {
  const items = tabs.map((t) => {
    const cls = `context-tab${active === t.key ? ' is-active' : ''}`;
    return `<a class="${cls}" href="${escapeHtml(t.href)}" role="tab" aria-selected="${active === t.key ? 'true' : 'false'}">${escapeHtml(t.label)}</a>`;
  }).join('');
  return `<nav class="context-tabs" role="tablist" aria-label="Course sections">${items}</nav>`;
}
