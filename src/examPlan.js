// The plan: what a learner has to do, and by when.
//
// The site already knows the exam date (it is on the learner's settings),
// the domains they are weak in, and how many questions each domain needs.
// What it does not do is put those three facts next to each other, which is
// the difference between "67% in Domain 2" and "two more right in Domain 2
// before the 14th".
//
// The week below goes one step further: it turns the rate into a day-by-day
// list - what to read, what to drill, when the next timed mock is - so the
// learner never has to decide what "study tonight" means.
import {
  dueQuizQueueCount, examBlueprint, flashcardDueCount, getPrefs, nextSession, remainingLabs,
} from './queries.js';
import { escapeHtml } from './util.js';
import { generateStudySchedule } from './studySchedule.js';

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

const TASK_KIND_LABEL = {
  retrieval: 'Review',
  lesson: 'Lesson',
  lab: 'Lab',
  drill: 'Drill',
  mock: 'Mock',
  flashcards: 'Recall',
};

function weekList(week) {
  return week.map((day) => `
    <li class="ep-day">
      <div class="ep-day-head">
        <strong>${escapeHtml(day.dateLabel)}</strong>
        <span class="muted small">${escapeHtml(day.focusLabel)} · ${day.totalMinutes} min</span>
      </div>
      <ul class="ep-tasks">
        ${day.tasks.map((t) => `<li>
          <span class="ep-kind">${escapeHtml(TASK_KIND_LABEL[t.kind] || t.kind)}</span>
          <span>${escapeHtml(t.title)}</span>
          <span class="muted small">${t.estMinutes}m</span>
        </li>`).join('')}
      </ul>
    </li>`).join('');
}

// The plan for one learner and one course.
export function studyPlan({ userId, course, domains = [], prefs = null, plan = null }) {
  const settings = prefs || getPrefs(userId);
  const examDate = settings.exam_date || null;
  if (!course) return { examDate: null, days: null, panel: '' };

  // The week is useful with or without an exam date, so it is built first:
  // a learner who has not set a date still gets "today: these three things".
  const blueprint = course.exam_id ? examBlueprint(course.exam_id) : [];
  const weightByLabel = new Map(blueprint.map((d) => [d.label, Math.round(d.share * 100)]));
  const sectionToLabel = new Map();
  for (const d of blueprint) for (const s of d.sections) sectionToLabel.set(s, d.label);

  const lessonSteps = userId ? nextSession(userId, course.id, 20) : [];
  const labRows = userId ? remainingLabs(userId, course.id, 5) : [];
  const dailyGoal = Math.max(30, Math.min(180, Number(plan?.dailyGoalMinutes) || 60));
  const week = generateStudySchedule({
    domains: domains.map((d) => ({
      id: d.label,
      label: d.label,
      weightPct: weightByLabel.get(d.label) || 1,
      readinessPct: d.readiness,
    })),
    lessons: lessonSteps.map((s) => ({
      id: s.lessonId,
      title: s.lessonTitle,
      domainLabel: s.domainLabel,
      estMinutes: s.estMinutes,
    })),
    labs: labRows.map((l) => ({
      id: l.id,
      title: l.title,
      domainLabel: sectionToLabel.get(l.source_key) || null,
      estMinutes: Math.max(10, Math.round((l.est_minutes || 20) / 2)),
    })),
    dueMistakes: userId ? dueQuizQueueCount(userId) : 0,
    dueFlashcards: userId ? flashcardDueCount(userId, course.exam_id) : 0,
    dailyGoalMinutes: dailyGoal,
  });

  const weekPanel = `
    <h3 class="ep-week-title">The week ahead</h3>
    <ol class="ep-week">${weekList(week)}</ol>`;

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
          ${weekPanel}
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
        ${weekPanel}
        <div class="quiz-actions">
          <a class="btn btn-primary" href="/mock/${encodeURIComponent(course.exam_id || '')}">Take a timed mock</a>
          <a class="btn btn-ghost" href="/settings#exam-date">Change the date</a>
        </div>
      </section>`,
  };
}
