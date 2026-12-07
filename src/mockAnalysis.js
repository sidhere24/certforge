// Where the clock went.
//
// A mock score says what was wrong. It does not say that three of the four
// minutes spent on Domain 2 were spent on one question, or that a domain the
// learner knows was rushed. Those are the two failure modes a timed exam
// punishes, and both are invisible in a percentage. This module turns
// per-question seconds into per-domain averages, flags the domains that run
// over the exam's own pace, and names the single slowest item.
//
// Pure functions: the route supplies the rows, the maths is testable alone.
const MS_PER_DAY = 86_400_000;

// The exam's pace, in seconds per item. The floor of 45 stops a broken
// duration or item count from producing an impossible target.
export function targetSecondsPerItem(officialDurationMinutes, officialQuestionCount) {
  const minutes = Number(officialDurationMinutes) || 0;
  const count = Number(officialQuestionCount) || 0;
  if (minutes > 0 && count > 0) return Math.max(45, Math.round((minutes * 60) / count));
  return 90;
}

// questions: [{ id, domainLabel }]
// times:     { [questionId]: seconds }
// Returns the per-domain table, the slowest question, and the total.
export function computeDomainPacing({
  questions = [],
  times = {},
  officialDurationMinutes = 0,
  officialQuestionCount = 0,
} = {}) {
  const target = targetSecondsPerItem(officialDurationMinutes, officialQuestionCount);
  const byDomain = new Map();
  let slowest = null;
  let totalSeconds = 0;

  for (const q of questions) {
    const seconds = Math.max(0, Math.round(Number(times?.[q.id]) || 0));
    if (!seconds) continue;
    totalSeconds += seconds;
    const label = q.domainLabel || 'Unassigned';
    const bucket = byDomain.get(label) || { total: 0, count: 0 };
    bucket.total += seconds;
    bucket.count += 1;
    byDomain.set(label, bucket);
    if (!slowest || seconds > slowest.seconds) slowest = { id: q.id, label, seconds };
  }

  const domains = [...byDomain.entries()]
    .map(([label, b]) => {
      const avgSeconds = Math.round(b.total / b.count);
      return {
        label,
        avgSeconds,
        totalSeconds: b.total,
        itemCount: b.count,
        isTimeSink: avgSeconds > target * 1.25,
      };
    })
    .sort((a, b) => b.avgSeconds - a.avgSeconds);

  return { targetSecondsPerItem: target, domains, slowestQuestion: slowest, totalSeconds };
}

// Days to the exam and how many timed mocks still fit at one a week. The
// dashboard and the verdict page both need this sentence, so it is written
// once. A date that has passed is not a countdown: it says so plainly.
export function computeExamCadence(examDate, nowMs = Date.now()) {
  if (!examDate) return null;
  // Midnight, not the end of the day: a date fourteen days out must read as
  // fourteen days, and counting to 23:59:59 makes every one of them fifteen.
  const targetMs = Date.parse(`${examDate}T00:00:00`);
  if (Number.isNaN(targetMs)) return null;
  const daysRemaining = Math.ceil((targetMs - nowMs) / MS_PER_DAY);
  if (daysRemaining <= 0) {
    return {
      daysRemaining: 0,
      recommendedMocks: 1,
      summary: 'Exam day has arrived - run a light Recall warm-up and trust the preparation.',
    };
  }
  const recommendedMocks = Math.max(1, Math.floor(daysRemaining / 5));
  return {
    daysRemaining,
    recommendedMocks,
    summary: `${daysRemaining} day${daysRemaining === 1 ? '' : 's'} to your exam · at one timed mock every 5 days, ${recommendedMocks} more mock${recommendedMocks === 1 ? '' : 's'} fit before test day.`,
  };
}
