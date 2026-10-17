// Reusable HTML fragments for the study core: jump points, readiness ring,
// domain bars, habit matrix, streak chart and the focus timer.

import { escapeHtml } from './util.js';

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
  return domains.map((d) => {
    const band = d.readiness >= 75 ? 'is-high' : d.readiness >= 40 ? 'is-mid' : 'is-low';
    const acc = d.accuracy == null ? 'no quiz yet' : `${d.accuracy}% quiz`;
    return `<div class="domain-bar">
      <div class="domain-bar-top">
        <span class="name">${escapeHtml(d.label)}</span>
        <span class="pct">${d.readiness}% · ${d.done}/${d.lessons} · ${escapeHtml(acc)}</span>
      </div>
      <div class="domain-track"><div class="domain-fill ${band}" style="width:${Math.max(2, d.readiness)}%"></div></div>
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
  const head = `<div class="habit-head">${matrix.days.map((d) => `<span>${escapeHtml(weekdayNarrow(d))}</span>`).join('')}</div>`;
  const rows = matrix.rows.map((r) => {
    const cells = r.cells.map((c) => {
      const cls = `habit-cell${c.done ? ' is-done' : ''}${c.day === today ? ' is-today' : ''}`;
      const attrs = interactive
        ? `data-habit="${escapeHtml(r.id)}" data-day="${escapeHtml(c.day)}" data-done="${c.done ? '1' : '0'}"`
        : `data-habit="${escapeHtml(r.id)}" data-day="${escapeHtml(c.day)}" data-done="${c.done ? '1' : '0'}" disabled`;
      return `<button type="button" class="${cls}" ${attrs} title="${escapeHtml(r.name)} · ${escapeHtml(c.day)}"></button>`;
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
export function quizPalette(questions, flagged = new Set()) {
  const cells = questions.map((q, i) => {
    const isFlagged = flagged.has(q.id);
    const cls = `palette-cell is-unanswered${isFlagged ? ' is-flagged' : ''}`;
    return `<button type="button" class="${cls}" data-question-index="${i}" data-question-id="${q.id}" aria-label="Question ${i + 1}${isFlagged ? ', flagged' : ''}">${i + 1}</button>`;
  }).join('');
  return `<div class="quiz-palette" role="navigation" aria-label="Question palette">${cells}</div>`;
}

// ---- FIX 1: Sticky quiz header ----
export function quizStickyHeader(questionCount, timedMinutes = 0) {
  const timerHtml = timedMinutes > 0
    ? `<span class="quiz-timer" id="quizTimer" data-minutes="${timedMinutes}">${String(timedMinutes).padStart(2, '0')}:00</span>`
    : '';
  return `<div class="quiz-sticky-header" id="quizStickyHeader">
    ${timerHtml}
    <span class="quiz-progress-text" id="quizProgressText">Question 1 of ${questionCount}</span>
    <span class="quiz-flag-count" id="quizFlagCount">0 flagged</span>
  </div>`;
}

// ---- FIX 1: Flag button ----
export function flagButton(questionId, flagged = false) {
  return `<button type="button" class="flag-btn${flagged ? ' is-flagged' : ''}" data-flag-question="${questionId}" aria-label="${flagged ? 'Remove flag' : 'Flag for review'}" aria-pressed="${flagged ? 'true' : 'false'}">⚑</button>`;
}

// ---- FIX 8: Activity heatmap (GitHub-style) ----
export function activityHeatmap(activityData) {
  // activityData: [{ day, minutes }] for last 365 days
  if (!activityData || !activityData.length) return '<p class="muted">No activity yet.</p>';
  const max = Math.max(1, ...activityData.map((d) => d.minutes));
  const cells = activityData.map((d) => {
    const level = d.minutes === 0 ? 0 : d.minutes <= max * 0.25 ? 1 : d.minutes <= max * 0.5 ? 2 : d.minutes <= max * 0.75 ? 3 : 4;
    return `<div class="heatmap-cell" data-level="${level}" title="${escapeHtml(d.day)} · ${d.minutes} min" role="img" aria-label="${d.minutes} minutes on ${escapeHtml(d.day)}"></div>`;
  }).join('');
  return `<div class="heatmap" role="img" aria-label="Activity heatmap for the last 365 days">${cells}</div>`;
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
  return `<a class="continue-card" href="/lessons/${lesson.id}" aria-label="Continue studying: ${escapeHtml(lesson.title)}">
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
export function sessionCountdown(nextLesson) {
  if (!nextLesson) return '';
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(9, 0, 0, 0);
  const diff = Math.max(0, tomorrow.getTime() - now.getTime());
  const hours = Math.floor(diff / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  return `<div class="session-countdown" role="timer" aria-label="Next study session in ${hours} hours ${mins} minutes">
    <span style="font-size:1.4rem" aria-hidden="true">⏰</span>
    <div style="flex:1;min-width:0">
      <div class="muted small">Next study session</div>
      <div style="font-weight:600">${escapeHtml(nextLesson.title)}</div>
    </div>
    <span class="cd-time" id="sessionCountdown" data-target="${tomorrow.toISOString()}">${hours}h ${mins}m</span>
  </div>`;
}

// ---- FIX 6: Course thumbnail (CSS gradient) ----
export function courseThumb(examCode, title) {
  const gradients = {
    'SC-900': 'linear-gradient(135deg, #0078d4, #00bcf2)',
    'SC-200': 'linear-gradient(135deg, #0078d4, #50e6ff)',
    'SC-300': 'linear-gradient(135deg, #0078d4, #00bcf2)',
    'SC-400': 'linear-gradient(135deg, #0078d4, #50e6ff)',
    'AZ-900': 'linear-gradient(135deg, #0078d4, #00bcf2)',
    'AZ-104': 'linear-gradient(135deg, #0078d4, #50e6ff)',
    'AZ-305': 'linear-gradient(135deg, #0078d4, #00bcf2)',
    'AZ-500': 'linear-gradient(135deg, #0078d4, #50e6ff)',
    'MS-900': 'linear-gradient(135deg, #0078d4, #00bcf2)',
    'MS-102': 'linear-gradient(135deg, #0078d4, #50e6ff)',
    'DP-900': 'linear-gradient(135deg, #0078d4, #00bcf2)',
    'PL-900': 'linear-gradient(135deg, #0078d4, #50e6ff)',
  };
  const bg = gradients[examCode] || 'linear-gradient(135deg, #6366f1, #8b5cf6)';
  const label = examCode || (title ? title.slice(0, 3).toUpperCase() : 'CF');
  return `<div class="course-card-thumb" style="background:${bg}" aria-hidden="true">${escapeHtml(label)}</div>`;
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
    <div class="rq-item">
      <div style="font-weight:600;margin-bottom:.25rem">${escapeHtml(q.prompt)}</div>
      <div class="muted small">${q.options.length} options</div>
    </div>`).join('');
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
