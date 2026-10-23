// The mastery matrix.
//
// A score tells a learner how they did on one attempt. Mastery tells them
// what they can do now: a lesson is mastered when the material has been
// read AND the check on it has been passed. The research is consistent that
// a per-objective mastery signal is far more useful than a course-level
// scorecard - it says what to do next, and it does not move when the learner
// has a bad day.
//
// Four states, in order:
//   new       not started
//   read      the lesson is marked done, the check has not been passed
//   practised the check has been attempted, under the pass mark
//   mastered  the check has been passed
import { all, get } from './db.js';
import { escapeHtml } from './util.js';

export const MASTERY_PASS = 0.8;

export function masteryByLesson(userId, courseId) {
  if (!courseId) return [];
  const lessons = all(
    `SELECT l.id, l.title, l.module_id, m.title AS module_title, m.position AS module_position
       FROM lessons l JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ? ORDER BY m.position, l.position`,
    courseId,
  );
  if (!lessons.length) return [];
  const ids = lessons.map((l) => l.id);
  const ph = ids.map(() => '?').join(',');

  const progress = new Map();
  if (userId) {
    for (const r of all(
      `SELECT lesson_id, completed FROM lesson_progress WHERE user_id = ? AND lesson_id IN (${ph})`,
      userId, ...ids,
    )) progress.set(r.lesson_id, r.completed ? 1 : 0);
  }

  const best = new Map();
  if (userId) {
    for (const r of all(
      `SELECT lesson_id, MAX(score) AS score, MAX(total) AS total FROM quiz_attempts
        WHERE user_id = ? AND lesson_id IN (${ph}) GROUP BY lesson_id`,
      userId, ...ids,
    )) best.set(r.lesson_id, r);
  }

  const out = [];
  for (const l of lessons) {
    const read = progress.get(l.id) || 0;
    const b = best.get(l.id);
    const pct = b && b.total ? b.score / b.total : null;
    let state = 'new';
    if (pct != null && pct >= MASTERY_PASS) state = 'mastered';
    else if (pct != null) state = 'practised';
    else if (read) state = 'read';
    out.push({
      id: l.id,
      title: l.title,
      module: l.module_title,
      modulePosition: l.module_position,
      state,
      read,
      pct: pct == null ? null : Math.round(pct * 100),
    });
  }
  return out;
}

// The one thing to do next. Not a list of everything unfinished - the single
// highest-value action, with a reason.
export function nextBestAction(userId, courseId) {
  const lessons = masteryByLesson(userId, courseId);
  if (!lessons.length) return null;
  const practised = lessons.filter((l) => l.state === 'practised');
  const read = lessons.filter((l) => l.state === 'read');
  const newOnes = lessons.filter((l) => l.state === 'new');

  if (practised.length) {
    const worst = practised.sort((a, b) => (a.pct || 0) - (b.pct || 0))[0];
    return {
      kind: 'retake',
      lesson: worst,
      label: `Retake the check on "${worst.title}"`,
      reason: `You scored ${worst.pct}% on it. The mark for a pass is ${Math.round(MASTERY_PASS * 100)}%.`,
      href: `/lessons/${worst.id}/quiz`,
    };
  }
  if (read.length) {
    const first = read[0];
    return {
      kind: 'check',
      lesson: first,
      label: `Check yourself on "${first.title}"`,
      reason: 'You have read it, but not proved it. The check takes a few minutes.',
      href: `/lessons/${first.id}/quiz`,
    };
  }
  if (newOnes.length) {
    const first = newOnes[0];
    return {
      kind: 'read',
      lesson: first,
      label: `Read "${first.title}"`,
      reason: 'This is the next thing you have not started.',
      href: `/lessons/${first.id}`,
    };
  }
  return null;
}

// ---------------------------------------------------------------------------
// the view
// ---------------------------------------------------------------------------
const STATE_LABEL = {
  new: 'not started',
  read: 'read',
  practised: 'practised',
  mastered: 'mastered',
};

export function masteryMatrix(userId, courseId) {
  const lessons = masteryByLesson(userId, courseId);
  if (!lessons.length) return '';
  const counts = { new: 0, read: 0, practised: 0, mastered: 0 };
  for (const l of lessons) counts[l.state] += 1;

  const byModule = new Map();
  for (const l of lessons) {
    if (!byModule.has(l.module)) byModule.set(l.module, []);
    byModule.get(l.module).push(l);
  }

  const rows = [...byModule.entries()].map(([module, items]) => `
    <div class="mastery-module">
      <div class="mastery-module-title">${escapeHtml(module)}</div>
      <div class="mastery-cells">
        ${items.map((l) => `<a class="mastery-cell is-${l.state}" href="/lessons/${l.id}"
            title="${escapeHtml(l.title)} — ${STATE_LABEL[l.state]}${l.pct != null ? `, ${l.pct}%` : ''}"
            aria-label="${escapeHtml(l.title)}: ${STATE_LABEL[l.state]}${l.pct != null ? `, ${l.pct} percent` : ''}"></a>`).join('')}
      </div>
    </div>`).join('\n');

  return `
    <section class="panel span-6">
      <div class="panel-row">
        <h2>Mastery</h2>
        <span class="mono">${counts.mastered}/${lessons.length} mastered</span>
      </div>
      <p class="muted small">One cell per lesson. Dark means mastered: the material read and the check passed at ${Math.round(MASTERY_PASS * 100)}% or better. A score can be bad on a bad day; this does not move.</p>
      <div class="mastery-legend">
        <span><i class="mastery-cell is-mastered"></i> mastered</span>
        <span><i class="mastery-cell is-practised"></i> practised</span>
        <span><i class="mastery-cell is-read"></i> read</span>
        <span><i class="mastery-cell is-new"></i> not started</span>
      </div>
      ${rows}
    </section>`;
}

export function nextActionPanel(userId, courseId) {
  const action = nextBestAction(userId, courseId);
  if (!action) return '';
  return `
    <section class="panel next-action-panel">
      <div class="muted small">Do this next</div>
      <h2>${escapeHtml(action.label)}</h2>
      <p class="muted small">${escapeHtml(action.reason)}</p>
      <a class="btn btn-primary" href="${escapeHtml(action.href)}">${action.kind === 'read' ? 'Read it' : action.kind === 'check' ? 'Take the check' : 'Retake it'}</a>
    </section>`;
}
