// The week, planned.
//
// The dashboard already knows three things that were never put next to each
// other: how ready each domain is, what lessons are left, and what is due for
// review. The dated plan says "N lessons a week"; this turns it into "today:
// clear 3 due mistakes, then lesson 2.1; tomorrow: drill domain 3; Friday: a
// timed mock". A plan a learner can do beats a rate they have to interpret.
//
// Pure functions only: the caller supplies the rows, and the same input always
// produces the same week. That is what makes it testable and what stops a
// dashboard render from quietly changing the plan.
const MS_PER_DAY = 86_400_000;

function weightedDeficit(domain) {
  const readiness = Number.isFinite(domain.readinessPct) ? domain.readinessPct : 0;
  const weight = Number.isFinite(domain.weightPct) && domain.weightPct > 0 ? domain.weightPct : 1;
  return (Math.max(0, 100 - readiness) * weight) / 100;
}

function dayLabel(offset, date) {
  if (offset === 0) return 'Today';
  if (offset === 1) return 'Tomorrow';
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

// Input rows:
//   domains       [{ id, label, weightPct, readinessPct }]
//   lessons       remaining lessons: [{ id, code, title, domainLabel, estMinutes }]
//   labs          remaining labs:    [{ id, title, domainLabel, estMinutes, steps }]
//   dueMistakes   questions waiting in the missed-question queue
//   dueFlashcards cards due in the Recall deck
export function generateStudySchedule({
  domains = [],
  lessons = [],
  labs = [],
  dueMistakes = 0,
  dueFlashcards = 0,
  dailyGoalMinutes = 60,
  days = 7,
  nowMs = Date.now(),
} = {}) {
  const orderedDomains = [...domains].sort(
    (a, b) => weightedDeficit(b) - weightedDeficit(a) || (b.weightPct || 0) - (a.weightPct || 0),
  );
  const goal = Math.max(15, Number(dailyGoalMinutes) || 60);
  const horizon = Math.max(1, Math.min(14, Math.floor(days) || 7));

  let lessonCursor = 0;
  let labCursor = 0;
  const out = [];

  for (let offset = 0; offset < horizon; offset += 1) {
    const date = new Date(nowMs + offset * MS_PER_DAY);
    const focusDomain = orderedDomains[offset % Math.max(1, orderedDomains.length)] || null;
    const tasks = [];
    let minutes = 0;

    // The retrieval queue goes first, on the first day, because it is the only
    // work whose value decays if it is skipped: a missed question due today is
    // worth less tomorrow.
    if (offset === 0 && dueMistakes > 0) {
      const n = Math.min(dueMistakes, 5);
      tasks.push({
        id: `plan-d${offset}-retrieval`,
        kind: 'retrieval',
        title: `Clear ${n} due mistake${n === 1 ? '' : 's'}`,
        detail: 'Retry them from the missed queue and tag why each one went wrong.',
        estMinutes: 10,
      });
      minutes += 10;
    }

    // Two checkpoints in the week: a sprint midweek, the full timed mock at
    // the end. A plan with no test in it is a reading list.
    if (offset === 4 || offset === 6) {
      const isFull = offset === 6;
      const est = isFull ? Math.min(goal, 45) : 20;
      tasks.push({
        id: `plan-d${offset}-mock`,
        kind: 'mock',
        title: isFull ? 'Half-contract timed mock' : 'Adaptive blueprint sprint mock',
        detail: isFull
          ? 'Check the domain safety floor and look for time sinks.'
          : 'A shorter draw weighted toward your weakest domains.',
        estMinutes: est,
      });
      minutes += est;
    } else {
      const nextLesson = lessons[lessonCursor];
      if (nextLesson) {
        lessonCursor += 1;
        const est = Math.min(20, Math.max(10, Number(nextLesson.estMinutes) || 12));
        tasks.push({
          id: `plan-d${offset}-lesson`,
          kind: 'lesson',
          title: `Lesson ${nextLesson.code ? `${nextLesson.code}: ` : ''}${nextLesson.title}`,
          detail: `Next in ${nextLesson.domainLabel || 'the course path'}.`,
          estMinutes: est,
          domainId: nextLesson.domainId || null,
        });
        minutes += est;
      }

      // A lab on odd days when one is left, otherwise a focused drill.
      if (offset % 2 === 1 && labs[labCursor]) {
        const lab = labs[labCursor];
        labCursor += 1;
        const est = Math.max(10, Number(lab.estMinutes) || 15);
        tasks.push({
          id: `plan-d${offset}-lab`,
          kind: 'lab',
          title: lab.title || 'Hands-on lab',
          detail: `${lab.steps ? `${lab.steps}-step ` : ''}exercises in the terminal.`,
          estMinutes: est,
          domainId: lab.domainId || null,
        });
        minutes += est;
      } else if (focusDomain) {
        tasks.push({
          id: `plan-d${offset}-drill`,
          kind: 'drill',
          title: `Drill 10 scenarios: ${focusDomain.label}`,
          detail: `${focusDomain.weightPct ? `${focusDomain.weightPct}% of the exam · ` : ''}Focus on eliminating distractors.`,
          estMinutes: 15,
          domainId: focusDomain.id || null,
        });
        minutes += 15;
      }
    }

    // Light card review every other day, and always when cards are due today.
    if ((offset === 0 && dueFlashcards > 0) || offset % 2 === 0) {
      const n = Math.min(Math.max(dueFlashcards, 8), 15);
      tasks.push({
        id: `plan-d${offset}-cards`,
        kind: 'flashcards',
        title: `Recall: ${n} card${n === 1 ? '' : 's'}`,
        detail: 'High-frequency traps and service limits.',
        estMinutes: 8,
      });
      minutes += 8;
    }

    out.push({
      dayOffset: offset,
      dateLabel: dayLabel(offset, date),
      focusLabel: offset === 4 || offset === 6
        ? 'Timed checkpoint'
        : focusDomain ? focusDomain.label : 'Core review',
      totalMinutes: Math.max(15, minutes),
      tasks,
    });
  }

  return out;
}
