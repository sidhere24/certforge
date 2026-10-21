// The plan: what a learner has to do, and by when.
//
// The site already knows the exam date (it is on the learner's settings),
// the domains they are weak in, and how many questions each domain needs.
// What it does not do is put those three facts next to each other, which is
// the difference between "67% in Domain 2" and "two more right in Domain 2
// before the 14th".
import { getPrefs } from './queries.js';
import { escapeHtml } from './util.js';

const daysBetween = (from, to) => Math.round((to - from) / 86400000);

// The count of whole days, from the start of today. Comparing against the
// current time instead rounds a date fourteen days away down to thirteen, and
// the learner who set "in two weeks" should not be told they have thirteen
// days.
const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

// The plan for one learner and one course.
export function studyPlan({ userId, course, domains = [], prefs = null, plan = null }) {
  const settings = prefs || getPrefs(userId);
  const examDate = settings.exam_date || null;
  if (!course) return { examDate: null, days: null, panel: '' };

  if (!examDate) {
    return {
      examDate: null,
      days: null,
      panel: `
        <section class="panel span-12 exam-plan">
          <h2>When is your exam?</h2>
          <p class="muted">Set the date and this page will tell you what to do before it, and how much
            of it is left. Nothing is sent anywhere and the date stays on your account.</p>
          <div class="quiz-actions">
            <a class="btn btn-primary" href="/settings#exam-date">Set my exam date</a>
          </div>
        </section>`,
    };
  }

  const days = daysBetween(startOfToday(), new Date(`${examDate}T00:00:00`));
  if (Number.isNaN(days)) return { examDate: null, days: null, panel: '' };

  // The domains that are still below the mark, each with the number of further
  // right answers it needs.
  const weak = domains
    .filter((d) => d.readiness < 75 && d.done < d.lessons)
    .slice(0, 3);

  // A week is the unit a candidate thinks in: "how many lessons a week until
  // the exam".
  const weeks = Math.max(1, Math.ceil(days / 7));
  const lessonsLeft = weak.reduce((a, d) => a + (d.lessons - d.done), 0);
  const perWeek = Math.max(1, Math.ceil(lessonsLeft / weeks));

  const when = days < 0
    ? 'That date has passed'
    : days === 0 ? 'today'
      : days === 1 ? 'tomorrow' : `in ${days} days`;

  const urgency = days <= 7 ? 'is-urgent' : days <= 21 ? 'is-close' : '';

  const planRows = weak.map((d) => {
    const left = d.lessons - d.done;
    return `<li>
        <span class="ep-domain">${escapeHtml(d.label)}</span>
        <span class="muted small">${left} lesson${left === 1 ? '' : 's'} left · ${d.readiness}% ready</span>
      </li>`;
  }).join('');

  return {
    examDate,
    days,
    panel: `
      <section class="panel span-12 exam-plan ${urgency}">
        <h2>Your exam is ${escapeHtml(when)}</h2>
        <p class="muted">${escapeHtml(String(examDate))} · ${weeks} week${weeks === 1 ? '' : 's'} left.
          ${lessonsLeft ? `About <strong>${perWeek} lesson${perWeek === 1 ? '' : 's'} a week</strong> in the domains that are holding you back.` : 'The domains below the mark have their lessons done - take a mock.'}</p>
        ${planRows ? `<ul class="ep-list">${planRows}</ul>` : ''}
        <div class="quiz-actions">
          <a class="btn btn-primary" href="/mock/${encodeURIComponent(course.exam_id || '')}">Take a timed mock</a>
          <a class="btn btn-ghost" href="/settings#exam-date">Change the date</a>
        </div>
      </section>`,
  };
}
