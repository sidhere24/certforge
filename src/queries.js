// Read-model helpers: everything the pages need about courses, lessons and progress.

import { randomInt } from 'node:crypto';

import { all, get, run, tx, logActivity } from './db.js';
import { VENDOR_ORDER } from './vendor.js';
import { streak as streakCount } from './streak.js';
import { levelForInterval, ratingForGrade, scheduleReview } from './srs.js';

// The course list, with the counts every page shows.
//
// It is not a cheap query: three correlated counts over every course's
// modules, lessons and questions. The landing page used to ask for it five
// times and once per vendor - thirty-three identical queries for one page,
// and the whole site measured at eight requests a second because of it.
//
// So it is cached for a few seconds. A publish lands in a different process
// and the cache expires on its own, so the site is never more than a few
// seconds behind a publish.
const COURSE_CACHE_MS = 5000;
let courseCache = null;

export function listCourses({ publishedOnly = true } = {}) {
  const key = publishedOnly ? 'published' : 'all';
  const now = Date.now();
  if (courseCache && courseCache.key === key && now - courseCache.at < COURSE_CACHE_MS) {
    return courseCache.rows.map((r) => ({ ...r }));
  }
  const rows = all(
    `SELECT c.*, e.short_code AS exam_code, e.name AS exam_name, e.workload_hours, e.passing_score,
            e.passing_scale AS exam_passing_scale, e.item_count AS exam_item_count,
            e.status AS exam_status, e.retires_on AS exam_retires_on, e.successor AS exam_successor,
            e.vendor AS exam_vendor,
            (SELECT COUNT(*) FROM modules m WHERE m.course_id = c.id) AS module_count,
            (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id) AS lesson_count,
            (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id = q.lesson_id JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id) AS question_count
       FROM courses c
       LEFT JOIN exams e ON e.id = c.exam_id
      ${publishedOnly ? 'WHERE c.published = 1' : ''}
      ORDER BY c.position, c.id`,
  );
  // Grouped by vendor, the way a learner thinks: "I am doing the CompTIA
  // ones" is a real grouping, "I am doing the ones that happen to be
  // course id 12" is not. Within a vendor, the biggest bank comes first, and
  // the legacy cross-track sampler goes last because it is a sampler.
  const order = VENDOR_ORDER;
  rows.sort((a, b) => {
    const va = order.indexOf(a.exam_vendor || 'Other');
    const vb = order.indexOf(b.exam_vendor || 'Other');
    const ra = va < 0 ? 999 : va;
    const rb = vb < 0 ? 999 : vb;
    if (ra !== rb) return ra - rb;
    const samplerA = a.exam_id === 'ALL' ? 1 : 0;
    const samplerB = b.exam_id === 'ALL' ? 1 : 0;
    if (samplerA !== samplerB) return samplerA - samplerB;
    if ((b.question_count || 0) !== (a.question_count || 0)) return (b.question_count || 0) - (a.question_count || 0);
    return String(a.title).localeCompare(String(b.title));
  });
  // The cache is written HERE, after the sort. A `return` before this line
  // would leave the cache empty and every request would pay for the query
  // again - which is the bug the panel found.
  courseCache = { key, at: now, rows };
  return rows.map((r) => ({ ...r }));
}

export function getCourseBySlug(slug) {
  return get(
    `SELECT c.*, e.short_code AS exam_code, e.name AS exam_name, e.workload_hours, e.passing_score,
            e.passing_scale AS exam_passing_scale, e.item_count AS exam_item_count,
            e.description AS exam_description,
            e.status AS exam_status, e.retires_on AS exam_retires_on, e.successor AS exam_successor,
            e.vendor AS exam_vendor
       FROM courses c LEFT JOIN exams e ON e.id = c.exam_id WHERE c.slug = ?`,
    slug,
  );
}

export function getCourse(id) {
  return get('SELECT * FROM courses WHERE id = ?', id);
}

// The course that prepares for one exam. Used to link a retired exam to its
// replacement in one click.
export function getCourseByExamId(examId) {
  if (!examId) return null;
  return get(
    `SELECT c.id, c.slug, c.title, c.published, e.short_code AS exam_code, e.name AS exam_name
       FROM courses c LEFT JOIN exams e ON e.id = c.exam_id
      WHERE c.exam_id = ? ORDER BY c.published DESC, c.id LIMIT 1`,
    examId,
  );
}

export function courseTree(courseId, userId) {
  const modules = all('SELECT * FROM modules WHERE course_id = ? ORDER BY position, id', courseId);
  const lessons = all(
    `SELECT l.* FROM lessons l JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ? ORDER BY l.position, l.id`,
    courseId,
  );
  let progressRows = [];
  if (userId) {
    progressRows = all(
      `SELECT lp.lesson_id, lp.completed, lp.watched_pct FROM lesson_progress lp
         JOIN lessons l ON l.id = lp.lesson_id JOIN modules m ON m.id = l.module_id
        WHERE m.course_id = ? AND lp.user_id = ?`,
      courseId, userId,
    );
  }
  const progress = new Map(progressRows.map((r) => [r.lesson_id, r]));
  const byModule = new Map(modules.map((m) => [m.id, []]));
  for (const lesson of lessons) {
    const p = progress.get(lesson.id);
    byModule.get(lesson.module_id)?.push({ ...lesson, completed: !!(p && p.completed), watched_pct: p ? p.watched_pct : 0 });
  }
  return modules.map((m) => {
    const list = byModule.get(m.id) || [];
    const done = list.filter((l) => l.completed).length;
    return { ...m, lessons: list, completed: done, total: list.length, pct: list.length ? (done / list.length) * 100 : 0 };
  });
}

export function getLesson(lessonId) {
  return get(
    `SELECT l.*, m.title AS module_title, m.position AS module_position, m.course_id,
            c.title AS course_title, c.slug AS course_slug, c.exam_id AS exam_id
       FROM lessons l JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
      WHERE l.id = ?`,
    lessonId,
  );
}

// The card that holds a lesson's key term, so the lesson page and the Recall
// deck are talking about the same thing.
export function findFlashcard(examId, category, term) {
  if (!examId) return null;
  return get(
    `SELECT * FROM flashcards WHERE exam_id = ? AND category = ? AND front = ?`,
    examId, category, `What is ${term}?`,
  );
}

export function lessonTasks(lessonId) {
  return all('SELECT * FROM lesson_tasks WHERE lesson_id = ? ORDER BY position, id', lessonId);
}

// Where a question is taught, and what to call that topic, so that a wrong
// answer can send the learner straight back to the material that explains it.
//
// exam_domains.sections holds SECTION KEYS ("d1s1"), not question ids, so the
// domain a question belongs to is found through the lesson that teaches it.
//
// The keys are the same in every bank - "d1s1" is domain one, section one,
// whatever the exam - so this map is built PER EXAM. A map built from every
// exam labels a question with whichever exam's domain was read first, and a
// CISSP question ends up carrying an Azure domain's name.
const domainKeyCaches = new Map();
function domainLabelByKey(examId) {
  const key = examId || '';
  if (domainKeyCaches.has(key)) return domainKeyCaches.get(key);
  const map = new Map();
  if (examId) {
    for (const d of all('SELECT label, sections FROM exam_domains WHERE exam_id = ?', examId)) {
      let keys = [];
      try { keys = JSON.parse(d.sections || '[]'); } catch { keys = []; }
      for (const k of keys) if (!map.has(String(k))) map.set(String(k), d.label);
    }
  }
  domainKeyCaches.set(key, map);
  return map;
}

export function questionTopic(questionId) {
  const row = get(
    `SELECT q.lesson_id, l.title AS lesson_title, l.source_key,
            c.title AS course_title, c.slug AS course_slug, c.exam_id
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
      WHERE q.id = ?`,
    questionId,
  );
  if (!row) return null;
  const domainLabel = row.source_key ? domainLabelByKey(row.exam_id).get(String(row.source_key)) : null;
  return {
    lessonId: row.lesson_id,
    lessonTitle: row.lesson_title,
    courseTitle: row.course_title,
    courseSlug: row.course_slug,
    topic: domainLabel || row.lesson_title,
    domainLabel: domainLabel || null,
    lessonKey: row.source_key || null,
    url: `/lessons/${row.lesson_id}#content`,
  };
}

// The same, for a whole batch of questions, in one query.
export function questionTopics(questionIds) {
  const map = new Map();
  const ids = [...new Set((questionIds || []).filter((n) => Number.isInteger(n)))];
  if (!ids.length) return map;
  const ph = ids.map(() => '?').join(',');
  const rows = all(
    `SELECT q.id AS question_id, q.lesson_id, l.title AS lesson_title, l.source_key,
            c.title AS course_title, c.slug AS course_slug, c.exam_id
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
      WHERE q.id IN (${ph})`,
    ...ids,
  );
  for (const r of rows) {
    // The label comes from this question's own exam - the section keys are
    // shared between exams, so a map from all of them would label a question
    // with a domain from whichever exam was read first.
    const domainLabel = r.source_key ? domainLabelByKey(r.exam_id).get(String(r.source_key)) : null;
    map.set(r.question_id, {
      lessonId: r.lesson_id,
      lessonTitle: r.lesson_title,
      courseTitle: r.course_title,
      courseSlug: r.course_slug,
      topic: domainLabel || r.lesson_title,
      domainLabel: domainLabel || null,
      lessonKey: r.source_key || null,
      url: `/lessons/${r.lesson_id}#content`,
    });
  }
  return map;
}

export function taskProgressMap(userId, lessonId) {
  if (!userId) return new Map();
  const rows = all(
    `SELECT tp.task_id, tp.done FROM task_progress tp
       JOIN lesson_tasks lt ON lt.id = tp.task_id
      WHERE lt.lesson_id = ? AND tp.user_id = ?`,
    lessonId, userId,
  );
  return new Map(rows.map((r) => [r.task_id, !!r.done]));
}

export function lessonLab(lessonId) {
  return get('SELECT * FROM lesson_labs WHERE lesson_id = ? LIMIT 1', lessonId);
}

export function lessonQuestions(lessonId) {
  return all('SELECT * FROM questions WHERE lesson_id = ? ORDER BY position, id', lessonId).map((q) => {
    const options = jsonArray(q.options);
    return {
      ...q,
      options,
      optionReasons: alignReasons(jsonArray(q.option_reasons), options.length),
    };
  });
}

// Parse a JSON array column without letting a malformed value throw: a bad row
// should degrade one question, not fail the whole page.
function jsonArray(text) {
  try {
    const value = JSON.parse(text || '[]');
    return Array.isArray(value) ? value.map((v) => String(v)) : [];
  } catch {
    return [];
  }
}

// A reason list is position-aligned with the options, so a list of the wrong
// length would explain the wrong option. Drop it rather than risk that; the view
// then falls back to the single stored explanation.
function alignReasons(reasons, optionCount) {
  if (!reasons.length || reasons.length !== optionCount) return [];
  return reasons;
}

export function siblingLessons(lessonId) {
  const lesson = getLesson(lessonId);
  if (!lesson) return { prev: null, next: null, index: 0, total: 0 };
  const list = all(
    `SELECT l.id, l.title FROM lessons l JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ? ORDER BY m.position, m.id, l.position, l.id`,
    lesson.course_id,
  );
  const idx = list.findIndex((l) => l.id === lesson.id);
  return {
    prev: idx > 0 ? list[idx - 1] : null,
    next: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null,
    index: idx + 1,
    total: list.length,
  };
}

export function isEnrolled(userId, courseId) {
  if (!userId) return false;
  return Boolean(get('SELECT 1 AS x FROM enrollments WHERE user_id = ? AND course_id = ?', userId, courseId));
}

export function enroll(userId, courseId) {
  run('INSERT OR IGNORE INTO enrollments(user_id, course_id) VALUES(?, ?)', userId, courseId);
}

export function courseProgress(userId, courseId) {
  const row = get(
    `SELECT COUNT(l.id) AS total,
            COALESCE(SUM(CASE WHEN lp.completed = 1 THEN 1 ELSE 0 END), 0) AS done
       FROM lessons l JOIN modules m ON m.id = l.module_id
       LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = ?
      WHERE m.course_id = ?`,
    userId ?? -1, courseId,
  );
  const total = row?.total || 0;
  const done = row?.done || 0;
  return { total, done, pct: total ? (done / total) * 100 : 0 };
}

export function getLessonProgress(userId, lessonId) {
  if (!userId) return null;
  return get('SELECT * FROM lesson_progress WHERE user_id = ? AND lesson_id = ?', userId, lessonId);
}

// Lesson counts, optionally for one course.
//
// This used to count every lesson in the database (2,219) and compare it with
// the number this learner had finished. A learner with a 16-lesson course on
// the Today page was told "0/2219 complete", which is both useless and
// demoralising: the denominator was every lesson the site had ever shipped.
// Pass a course id and the fraction means what the learner thinks it means.
export function lessonStats(userId, courseId = null) {
  const scoped = courseId != null;
  const row = get(
    scoped
      ? `SELECT COUNT(*) AS total FROM lessons l
           JOIN modules m ON m.id = l.module_id
          WHERE m.course_id = ?`
      : `SELECT COUNT(*) AS total FROM lessons`,
    ...(scoped ? [courseId] : []),
  );
  const done = userId
    ? get(
      scoped
        ? `SELECT COUNT(*) AS n FROM lesson_progress lp
             JOIN lessons l ON l.id = lp.lesson_id
             JOIN modules m ON m.id = l.module_id
            WHERE lp.user_id = ? AND lp.completed = 1 AND m.course_id = ?`
        : `SELECT COUNT(*) AS n FROM lesson_progress WHERE user_id = ? AND completed = 1`,
      ...(scoped ? [userId, courseId] : [userId]),
    ).n
    : 0;
  return { total: row.total, done };
}

export function attemptSummary(userId, lessonId) {
  return get(
    `SELECT COUNT(*) AS attempts, MAX(score) AS best, MAX(total) AS total
       FROM quiz_attempts WHERE user_id = ? AND lesson_id = ?`,
    userId ?? -1, lessonId,
  );
}

export function recentAttempts(userId, limit = 8) {
  return all(
    `SELECT qa.*, l.title AS lesson_title, c.title AS course_title, c.slug AS course_slug
       FROM quiz_attempts qa JOIN lessons l ON l.id = qa.lesson_id
       JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
      WHERE qa.user_id = ? ORDER BY qa.created_at DESC LIMIT ?`,
    userId, limit,
  );
}

export function streak(userId) {
  // The streak with the freezes applied - a learner who used a freeze
  // should not see the number drop. One implementation, in streak.js.
  return streakCount(userId);
}

export function enrollmentsFor(userId) {
  return all(
    `SELECT c.*, e.short_code AS exam_code, en.created_at AS enrolled_at
       FROM enrollments en JOIN courses c ON c.id = en.course_id
       LEFT JOIN exams e ON e.id = c.exam_id
      WHERE en.user_id = ?
      -- created_at has one-second resolution, and the Insights page treats the first row
      -- as "your primary course". Without an id tiebreak, two enrollments made in the
      -- same second come back in an arbitrary order, so that page could show one course
      -- on one load and a different course on the next.
      ORDER BY en.created_at DESC, en.id DESC`,
    userId,
  );
}

export function listExams() {
  return all('SELECT * FROM exams ORDER BY position, id');
}

export function listFlashcards(examId = null) {
  if (examId) return all('SELECT * FROM flashcards WHERE exam_id = ? ORDER BY category, id', examId);
  return all('SELECT * FROM flashcards ORDER BY exam_id, category, id');
}

export function flashcardReviewMap(userId) {
  const rows = all('SELECT flashcard_id, known FROM flashcard_reviews WHERE user_id = ?', userId ?? -1);
  return new Map(rows.map((r) => [r.flashcard_id, r.known]));
}

export function flashcardReviewDetails(userId) {
  const rows = all('SELECT flashcard_id, level, reps, due_at, known FROM flashcard_reviews WHERE user_id = ?', userId ?? -1);
  return new Map(rows.map((r) => [r.flashcard_id, r]));
}

// The case studies written for one exam. A missing exam id means "this course has
// no exam record", not "every exam": returning the whole library put all nine
// Microsoft case studies on each of the 15 courses whose exam row is absent, and
// the page then claimed "this exam uses case studies" about an unrelated exam.
// The hub that genuinely wants all of them calls listAllCaseStudies().
export function listCaseStudies(examId = null) {
  if (!examId) return [];
  const rows = all("SELECT * FROM case_studies WHERE kind = 'case' AND exam_id = ? ORDER BY position, id", examId);
  return rows.map((r) => ({ ...r, tabs: JSON.parse(r.tabs || '[]'), questions: JSON.parse(r.questions || '[]') }));
}

export function listAllCaseStudies() {
  const rows = all("SELECT * FROM case_studies WHERE kind = 'case' ORDER BY position, id");
  return rows.map((r) => ({ ...r, tabs: JSON.parse(r.tabs || '[]'), questions: JSON.parse(r.questions || '[]') }));
}

// Shared scenario booklets: a multi-document project pack read once, then a
// set of questions answered from it. They are kept out of listCaseStudies so
// the case-study meter and the booklet meter cannot eat each other's free
// share.
export function listBooklets(examId = null) {
  const rows = examId
    ? all("SELECT * FROM case_studies WHERE kind = 'booklet' AND exam_id = ? ORDER BY position, id", examId)
    : all("SELECT * FROM case_studies WHERE kind = 'booklet' ORDER BY position, id");
  return rows.map((r) => ({ ...r, tabs: JSON.parse(r.tabs || '[]'), questions: JSON.parse(r.questions || '[]') }));
}

// ---- preferences, habits, domains, pacing -------------------------------------

const PREF_DEFAULTS = {
  theme: 'studio-light',
  accent: 'default',
  avatar_id: 'initials',
  design: 'studio',
  target_days: 7,
  exam_date: null,
  plan_started_at: null,
  auto_complete: 0,
  time_accommodation: 'none',
};

export function getPrefs(userId) {
  if (!userId) return { ...PREF_DEFAULTS };
  const row = get('SELECT * FROM user_prefs WHERE user_id = ?', userId);
  return { ...PREF_DEFAULTS, ...(row || {}) };
}

export function savePrefs(userId, patch = {}) {
  const current = getPrefs(userId);
  const next = { ...current, ...patch };
  run(
    `INSERT INTO user_prefs(user_id, theme, accent, avatar_id, design, target_days, exam_date, plan_started_at, auto_complete, time_accommodation, updated_at)
     VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(user_id) DO UPDATE SET
       theme = excluded.theme, accent = excluded.accent, avatar_id = excluded.avatar_id,
       design = excluded.design,
       target_days = excluded.target_days, exam_date = excluded.exam_date,
       plan_started_at = excluded.plan_started_at, auto_complete = excluded.auto_complete,
       time_accommodation = excluded.time_accommodation,
       updated_at = datetime('now')`,
    userId, next.theme, next.accent, next.avatar_id, next.design, next.target_days,
    next.exam_date, next.plan_started_at, next.auto_complete ? 1 : 0,
    next.time_accommodation,
  );
  return getPrefs(userId);
}

export function listHabits() {
  return all('SELECT * FROM habits ORDER BY position, id');
}

// Grid of habit completion for the last `days` days, plus a per-habit streak.
export function habitMatrix(userId, days = 14) {
  const habits = listHabits();
  const dayKeys = lastDays(days);
  const logs = userId
    ? all('SELECT habit_id, day FROM habit_logs WHERE user_id = ? AND done = 1 AND day >= ?',
      userId, dayKeys[0])
    : [];
  const done = new Set(logs.map((l) => `${l.habit_id}|${l.day}`));
  const rows = habits.map((h) => {
    const cells = dayKeys.map((d) => ({ day: d, done: done.has(`${h.id}|${d}`) }));
    let streak = 0;
    for (let i = cells.length - 1; i >= 0; i--) {
      if (cells[i].done) streak++;
      else if (i === cells.length - 1) continue; // today may be pending
      else break;
    }
    return { ...h, cells, streak };
  });
  return { days: dayKeys, rows };
}

export function setHabit(userId, habitId, day, value) {
  const on = value ? 1 : 0;
  run(
    `INSERT INTO habit_logs(user_id, habit_id, day, done) VALUES(?, ?, ?, ?)
     ON CONFLICT(user_id, habit_id, day) DO UPDATE SET done = excluded.done`,
    userId, habitId, day, on,
  );
}

export function activitySeries(userId, days = 14) {
  const dayKeys = lastDays(days);
  const rows = userId
    ? all('SELECT day, minutes FROM activity WHERE user_id = ? AND day >= ?', userId, dayKeys[0])
    : [];
  const byDay = new Map(rows.map((r) => [r.day, r.minutes]));
  return dayKeys.map((d) => ({ day: d, minutes: byDay.get(d) || 0 }));
}

function lastDays(n) {
  const out = [];
  const cursor = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(cursor);
    d.setDate(cursor.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

// Readiness per exam domain for a course: coverage of its sections + quiz accuracy.
export function domainReadiness(userId, courseId) {
  const lessons = all(
    `SELECT l.id, l.source_key FROM lessons l JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ? AND l.source_key IS NOT NULL`,
    courseId,
  );
  if (!lessons.length) return [];
  // One source key can belong to more than one lesson: a bank and its
  // "Depth 2" companion share the key. Keeping only the last id made the
  // domain count one of them and drop the other from coverage entirely.
  const byKey = new Map();
  for (const l of lessons) {
    if (!l.source_key) continue;
    if (!byKey.has(l.source_key)) byKey.set(l.source_key, []);
    byKey.get(l.source_key).push(l.id);
  }
  const lessonIds = lessons.map((l) => l.id);

  const completed = userId
    ? new Set(all(
      `SELECT lesson_id FROM lesson_progress WHERE user_id = ? AND completed = 1`,
      userId).filter((r) => lessonIds.includes(r.lesson_id)).map((r) => r.lesson_id))
    : new Set();

  const quizByLesson = new Map();
  if (userId) {
    // The best ATTEMPT, not the best score and the biggest total taken from
    // two different attempts: a learner who improved was shown a mastery
    // lower than the one they had already earned.
    for (const r of all(
      `SELECT lesson_id, score, total FROM quiz_attempts
        WHERE user_id = ? AND total > 0
        ORDER BY (score * 1.0 / total) DESC`, userId)) {
      if (!quizByLesson.has(r.lesson_id)) quizByLesson.set(r.lesson_id, r);
    }
  }

  // The domains of THIS course's exam. Reading every exam_domains row put
  // 362 domains from 74 different exams on one page - Azure, AWS and Google
  // side by side - and the source keys are shared between exams, so the
  // same key matched the wrong domain.
  const examId = get('SELECT exam_id FROM courses WHERE id = ?', courseId)?.exam_id;
  const domains = examId
    ? all('SELECT * FROM exam_domains WHERE exam_id = ? ORDER BY position, id', examId)
    : [];
  const out = [];
  for (const d of domains) {
    const sections = JSON.parse(d.sections || '[]');
    const ids = [...new Set(sections.flatMap((s) => byKey.get(s) || []))];
    if (!ids.length) continue; // domain not covered by this course
    const done = ids.filter((id) => completed.has(id)).length;
    const coverage = (done / ids.length) * 100;
    let best = 0; let total = 0;
    for (const id of ids) {
      const q = quizByLesson.get(id);
      if (q && q.total) { best += q.best || 0; total += q.total; }
    }
    const accuracy = total ? (best / total) * 100 : null;
    const readiness = accuracy == null ? coverage * 0.4 : 0.4 * coverage + 0.6 * accuracy;
    out.push({
      label: d.label, exam_id: d.exam_id, lessons: ids.length, done,
      coverage: Math.round(coverage), accuracy: accuracy == null ? null : Math.round(accuracy),
      readiness: Math.round(readiness),
    });
  }
  return out.sort((a, b) => a.readiness - b.readiness);
}

// Required vs logged study hours, with an ahead/behind verdict.
export function pacing(userId, courseId) {
  const totalMinutes = get(
    `SELECT COALESCE(SUM(l.est_minutes), 0) AS n FROM lessons l JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ?`, courseId)?.n || 0;
  const remainingRow = get(
    `SELECT COALESCE(SUM(l.est_minutes), 0) AS n FROM lessons l JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ? AND l.id NOT IN (
        SELECT lesson_id FROM lesson_progress WHERE user_id = ? AND completed = 1)`,
    courseId, userId ?? -1);
  const remainingMinutes = remainingRow?.n || 0;
  const logged = userId ? (get('SELECT COALESCE(SUM(minutes), 0) AS n FROM activity WHERE user_id = ?', userId)?.n || 0) : 0;
  const prefs = getPrefs(userId);
  const started = prefs.plan_started_at || (userId ? get('SELECT MIN(day) AS d FROM activity WHERE user_id = ?', userId)?.d : null);
  const today = new Date().toISOString().slice(0, 10);
  const daysElapsed = started ? Math.max(1, Math.round((Date.parse(today) - Date.parse(started)) / 86400000) + 1) : 0;

  let daysRemaining = prefs.exam_date
    ? Math.max(1, Math.ceil((Date.parse(prefs.exam_date) - Date.parse(today)) / 86400000))
    : Math.max(1, prefs.target_days - Math.max(0, daysElapsed - 1));
  const totalHours = totalMinutes / 60;
  const remainingHours = remainingMinutes / 60;
  const requiredDaily = remainingHours / daysRemaining;
  const expectedLoggedHours = daysElapsed ? (totalHours / Math.max(1, prefs.target_days)) * daysElapsed : 0;
  const delta = logged / 60 - expectedLoggedHours;
  const verdict = Math.abs(delta) < 0.25 ? 'on-track' : (delta > 0 ? 'ahead' : 'behind');
  return {
    totalHours: Math.round(totalHours * 10) / 10,
    remainingHours: Math.round(remainingHours * 10) / 10,
    loggedHours: Math.round((logged / 60) * 10) / 10,
    targetDays: prefs.target_days,
    examDate: prefs.exam_date,
    daysElapsed,
    daysRemaining,
    requiredDaily: Math.round(requiredDaily * 10) / 10,
    expectedLoggedHours: Math.round(expectedLoggedHours * 10) / 10,
    verdict,
  };
}

export function nextLesson(userId, courseId) {
  return get(
    `SELECT l.id, l.title, l.est_minutes, m.title AS module_title, m.position AS module_position, l.position
       FROM lessons l JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ? AND l.id NOT IN (
        SELECT lesson_id FROM lesson_progress WHERE user_id = ? AND completed = 1)
      ORDER BY m.position, m.id, l.position, l.id LIMIT 1`,
    courseId, userId ?? -1,
  );
}

// ---- spaced-repetition flashcards ---------------------------------------------

export function reviewFlashcard(userId, flashcardId, grade) {
  const g = Math.max(0, Math.min(3, Number(grade) || 0));
  const prev = get('SELECT * FROM flashcard_reviews WHERE user_id = ? AND flashcard_id = ?', userId, flashcardId);
  // Rows written before SM-2 carry a ladder level but no interval. The ladder's
  // rungs were the thresholds [10min, 1d, 3d, 7d, 21d, 60d], so an existing
  // review starts from where it had already got to rather than from zero.
  const ladderDays = [10 / 1440, 1, 3, 7, 21, 60];
  const carriedInterval = prev
    ? (Number(prev.interval_days) || ladderDays[Math.min(5, Math.max(0, prev.level || 0))])
    : 0;
  const next = scheduleReview({
    repetitions: prev?.repetitions || 0,
    intervalDays: carriedInterval,
    easeFactor: prev?.ease_factor || 2.5,
  }, ratingForGrade(g));
  // A failed recall is level 0 whatever tomorrow's interval is: the level is
  // what the deck reads to decide "mastered" and "leech", and a card the
  // learner just missed is neither.
  const level = g === 0 ? 0 : levelForInterval(next.intervalDays);
  const reps = (prev?.reps || 0) + 1;
  run(
    `INSERT INTO flashcard_reviews(user_id, flashcard_id, known, level, reps, due_at, reviewed_at, ease_factor, interval_days, repetitions)
     VALUES(?, ?, ?, ?, ?, ?, datetime('now'), ?, ?, ?)
     ON CONFLICT(user_id, flashcard_id) DO UPDATE SET
       known = excluded.known, level = excluded.level, reps = excluded.reps,
       due_at = excluded.due_at, reviewed_at = datetime('now'),
       ease_factor = excluded.ease_factor, interval_days = excluded.interval_days,
       repetitions = excluded.repetitions`,
    userId, flashcardId, level >= 2 ? 1 : 0, level, reps, next.dueAt,
    next.easeFactor, next.intervalDays, next.repetitions,
  );
  return {
    level, reps, dueAt: next.dueAt, known: level >= 2,
    intervalDays: next.intervalDays, easeFactor: next.easeFactor,
  };
}

// How many cards are due in the learner's deck. Scoped to the exam they are
// actually studying: an unscoped count printed the entire 13,000-card bank as
// "cards due", which is a number nobody can act on.
export function flashcardDueCount(userId, examId = null) {
  if (!userId) return 0;
  const now = new Date().toISOString();
  if (examId) {
    return get(
      `SELECT COUNT(*) AS n FROM flashcards f
        WHERE f.exam_id = ? AND NOT EXISTS (
          SELECT 1 FROM flashcard_reviews r WHERE r.user_id = ? AND r.flashcard_id = f.id AND r.due_at > ?)`,
      examId, userId, now,
    )?.n || 0;
  }
  return get(
    `SELECT COUNT(*) AS n FROM flashcards f
      WHERE NOT EXISTS (
        SELECT 1 FROM flashcard_reviews r WHERE r.user_id = ? AND r.flashcard_id = f.id AND r.due_at > ?)`,
    userId, now,
  )?.n || 0;
}

// ---- weakness-driven "next session" read model ---------------------------------

// Per-domain error analysis built on domainReadiness() + quiz_attempts answers JSON.
export function domainWeakness(userId, courseId) {
  const base = domainReadiness(userId, courseId);
  if (!base.length) return [];
  const lessons = all(
    `SELECT l.id, l.source_key FROM lessons l JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ? AND l.source_key IS NOT NULL`,
    courseId,
  );
  // Every lesson under a key, not just the last one read: a bank and its
  // depth companion share a key and both belong to the domain.
  const byKey = new Map();
  for (const l of lessons) {
    if (!byKey.has(l.source_key)) byKey.set(l.source_key, []);
    byKey.get(l.source_key).push(l.id);
  }
  const domains = all('SELECT * FROM exam_domains ORDER BY position, id');
  const idsByDomain = new Map();
  for (const d of domains) {
    let sections = [];
    try {
      sections = JSON.parse(d.sections || '[]');
      if (!Array.isArray(sections)) sections = [];
    } catch {
      sections = [];
    }
    const ids = new Set(sections.flatMap((s) => byKey.get(s) || []));
    idsByDomain.set(`${d.exam_id}|${d.label}`, ids);
  }

  const statsByLesson = new Map();
  if (userId) {
    const rows = all('SELECT lesson_id, answers FROM quiz_attempts WHERE user_id = ?', userId);
    for (const r of rows) {
      let arr;
      try {
        arr = JSON.parse(r.answers || '[]');
      } catch {
        continue;
      }
      if (!Array.isArray(arr)) continue;
      let answered = 0;
      let wrong = 0;
      for (const a of arr) {
        if (!a || typeof a !== 'object') continue;
        answered++;
        if (a.chosen !== a.correct) wrong++;
      }
      if (!answered) continue;
      const prev = statsByLesson.get(r.lesson_id) || { answered: 0, wrong: 0 };
      prev.answered += answered;
      prev.wrong += wrong;
      statsByLesson.set(r.lesson_id, prev);
    }
  }

  const out = base.map((b) => {
    const ids = idsByDomain.get(`${b.exam_id}|${b.label}`) || new Set();
    let answered = 0;
    let wrong = 0;
    for (const id of ids) {
      const s = statsByLesson.get(id);
      if (s) {
        answered += s.answered;
        wrong += s.wrong;
      }
    }
    const errorRate = answered ? Math.round((wrong / answered) * 100) : null;
    return { ...b, answered, wrong, errorRate };
  });
  out.sort((a, b) => {
    if (a.errorRate == null && b.errorRate == null) return a.readiness - b.readiness;
    if (a.errorRate == null) return 1;
    if (b.errorRate == null) return -1;
    if (b.errorRate !== a.errorRate) return b.errorRate - a.errorRate;
    return a.readiness - b.readiness;
  });
  return out;
}

// Up to n concrete next steps: weakest attempted domains first, then path order.
export function nextSession(userId, courseId, n = 3) {
  const limit = n == null ? 3 : Math.max(0, Math.floor(Number(n) || 0));
  if (!limit) return [];
  const weakness = domainWeakness(userId, courseId);
  const ordered = all(
    `SELECT l.id, l.title, l.source_key, l.est_minutes, m.title AS module_title
       FROM lessons l JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ? AND l.id NOT IN (
        SELECT lesson_id FROM lesson_progress WHERE user_id = ? AND completed = 1)
      ORDER BY m.position, m.id, l.position, l.id`,
    courseId, userId ?? -1,
  );
  if (!ordered.length) return [];

  const lessons = all(
    `SELECT l.id, l.source_key FROM lessons l JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ? AND l.source_key IS NOT NULL`,
    courseId,
  );
  // A key can cover several lessons (a bank and its depth companion), so the
  // map holds every id, not whichever one happened to be read last.
  const byKey = new Map();
  for (const l of lessons) {
    if (!byKey.has(l.source_key)) byKey.set(l.source_key, []);
    byKey.get(l.source_key).push(l.id);
  }
  // Only this exam's domains. The section keys are shared between exams, so
  // a map built from all of them labels a lesson with a domain from whichever
  // exam happened to be read first.
  const examRow = get('SELECT exam_id FROM courses WHERE id = ?', courseId);
  const examId = examRow?.exam_id || null;
  const domains = examId
    ? all('SELECT * FROM exam_domains WHERE exam_id = ? ORDER BY position, id', examId)
    : [];
  const idsByDomain = new Map();
  const keyToLabel = new Map();
  for (const d of domains) {
    let sections = [];
    try {
      sections = JSON.parse(d.sections || '[]');
      if (!Array.isArray(sections)) sections = [];
    } catch {
      sections = [];
    }
    const ids = new Set(sections.flatMap((s) => byKey.get(s) || []));
    if (!ids.size) continue;
    idsByDomain.set(`${d.exam_id}|${d.label}`, ids);
    for (const s of sections) {
      if (!keyToLabel.has(s)) keyToLabel.set(s, d.label);
    }
  }
  const domainLabelFor = (sourceKey) => keyToLabel.get(sourceKey) || null;
  const toStep = (row, reason, domainLabel) => ({
    lessonId: row.id,
    lessonTitle: row.title,
    moduleTitle: row.module_title,
    estMinutes: row.est_minutes,
    reason,
    domainLabel,
    source_key: row.source_key,
  });

  const anyAttempted = weakness.some((d) => d.errorRate != null);
  if (!anyAttempted) {
    return ordered.slice(0, limit).map((row) => toStep(row, 'Start here', domainLabelFor(row.source_key)));
  }

  const out = [];
  const chosen = new Set();
  const weakAttempted = weakness.filter((d) => d.errorRate != null && d.errorRate > 0);
  for (const d of weakAttempted) {
    if (out.length >= limit) break;
    const ids = idsByDomain.get(`${d.exam_id}|${d.label}`);
    if (!ids || !ids.size) continue;
    const row = ordered.find((l) => ids.has(l.id) && !chosen.has(l.id));
    if (!row) continue;
    chosen.add(row.id);
    out.push(toStep(row, `Weakest domain: ${d.label} (${d.errorRate}% wrong)`, d.label));
  }
  for (const row of ordered) {
    if (out.length >= limit) break;
    if (chosen.has(row.id)) continue;
    chosen.add(row.id);
    out.push(toStep(row, 'Next in path', domainLabelFor(row.source_key)));
  }
  return out;
}

// The hands-on labs still ahead in a course, in path order. A lab belongs to
// a lesson, and the lesson's completion is the learner's "done with it" signal
// - the same rule the dashboard's lab badge already uses. The plan needs the
// list because a week of reading with no terminal in it is not the week the
// exam asks for.
export function remainingLabs(userId, courseId, limit = 10) {
  return all(
    `SELECT ll.id, ll.title, ll.shell_type, l.source_key, l.est_minutes
       FROM lesson_labs ll
       JOIN lessons l ON l.id = ll.lesson_id
       JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ? AND l.id NOT IN (
        SELECT lesson_id FROM lesson_progress WHERE user_id = ? AND completed = 1)
      ORDER BY m.position, m.id, l.position, l.id LIMIT ?`,
    courseId, userId ?? -1, Math.max(1, Math.floor(Number(limit) || 10)),
  );
}

// Top-n weakest domains: by error rate when attempts exist, else by lowest readiness.
export function weakestDomains(userId, courseId, n = 3) {
  const limit = n == null ? 3 : Math.max(0, Math.floor(Number(n) || 0));
  const allWeak = domainWeakness(userId, courseId);
  const attempted = allWeak.filter((d) => d.errorRate != null);
  if (attempted.length) return attempted.slice(0, limit);
  return [...allWeak].sort((a, b) => a.readiness - b.readiness).slice(0, limit);
}

// ===========================================================================
//  Exam-level practice pool
//
//  A lesson quiz is the same questions for everybody, every time. Practice is
//  the opposite: it draws from the whole exam and gives a different set to each
//  learner by leaning on the questions they have not been shown yet.
// ===========================================================================

// Every question belonging to an exam, reached through its course(s). A course
// carries the exam in `exam_id`, and one course (the multi-track suite) carries
// 'ALL', so an exam's pool is exactly the questions of the courses that name it.
// The blueprint: the domains of an exam and the weight each one carries in
// the real exam. The vendors publish these, and without them a practice draw
// is a random sample of the bank rather than a rehearsal of the exam.
//
// A weight may be a range ("20-25%"), because that is how Microsoft and
// Google publish it; the middle of the range is used.
export function examBlueprint(examId) {
  if (!examId) return [];
  const rows = all('SELECT id, label, weight, sections FROM exam_domains WHERE exam_id = ? ORDER BY position, id', examId);
  const out = [];
  for (const r of rows) {
    if (!r.weight) continue;
    const m = String(r.weight).match(/(\d{1,2})(?:\s*[-–—]\s*(\d{1,2}))?/);
    if (!m) continue;
    const lo = Number(m[1]);
    const hi = m[2] ? Number(m[2]) : lo;
    const share = (lo + hi) / 2 / 100;
    if (!share) continue;
    out.push({ label: r.label, share, sections: JSON.parse(r.sections || '[]') });
  }
  return out;
}

export function examPool(examId) {
  // Only published courses. An unpublished course is a template, and its
  // questions are clones of another exam's - drawing them here would let a
  // learner practise on content that is not the exam they are preparing for,
  // and it is how one answer ended up counting for seven exams.
  return all(
    `SELECT q.id, q.difficulty
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
      WHERE c.exam_id = ? AND c.published = 1`,
    examId,
  );
}

// How many questions each exam has, in one query.
//
// Pages that show a LIST of exams only need the count, but they used to call
// examPool() per exam - one four-table join each, 142 ms for the 210-exam
// readiness page. The count is one grouped scan, cached for a few seconds like
// listCourses(), and it is the same number examPool().length would give.
let examPoolCountCache = null;

export function examPoolCounts() {
  const now = Date.now();
  if (examPoolCountCache && now - examPoolCountCache.at < COURSE_CACHE_MS) {
    return examPoolCountCache.map;
  }
  const rows = all(
    `SELECT c.exam_id AS examId, COUNT(*) AS n
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
      WHERE c.published = 1
      GROUP BY c.exam_id`,
  );
  const map = new Map(rows.map((r) => [r.examId, r.n]));
  examPoolCountCache = { at: now, map };
  return map;
}

export function examPoolCount(examId) {
  return examPoolCounts().get(examId) || 0;
}

// ---- the single question engine ----------------------------------------------
//
// Every surface that decides "which questions, in what order" comes through
// here, so the shaping rule lives in one place and cannot drift:
//   - mocks and practice: drawPracticeQuestions (blueprint-weighted),
//   - lesson knowledge-check retakes: a seeded subset (the same questions in
//     the same order would let a learner learn the wording, not the
//     objective), deterministic per (lesson, attempts, learner).
// Shaping behaviour is unchanged from the call sites it replaced; this is a
// consolidation, not a re-tuning.
export function seededSubset(items, count, seed) {
  let h = 2166136261;
  const s = String(seed ?? '');
  for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  const rand = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; h |= 0; return ((h >>> 0) % 100000) / 100000; };
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  return shuffled.slice(0, Math.min(count, items.length));
}

export function drawQuestions(userId, { examId = null, lessonQuestions = null, count = 0, allowedIds = null, seed = '' } = {}) {
  if (lessonQuestions) {
    return seededSubset(lessonQuestions, count, seed);
  }
  const draw = drawPracticeQuestions(userId, examId, count, allowedIds);
  return draw.ids;
}

// ---- the free share of the bank -----------------------------------------------
//
// The free tier reaches the first FREE_SHARE of every exam's published bank —
// a stable slice (lowest ids first), not a per-user choice, so what "free"
// means cannot drift between surfaces. Lessons, the Recall deck and the drill
// are not part of this; they are free in full.

export const FREE_SHARE = 0.2;

export function examFreeIds(examId) {
  // Per lesson, not per bank: the free share of each lesson's questions,
  // lowest ids first, so every lesson stays partially open. A bank-wide
  // "first N ids" slice would empty whole lessons for free learners,
  // which is a dead page, not a taste of the material.
  const pool = all(
    `SELECT q.id, l.id AS lesson_id
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
      WHERE c.exam_id = ? AND c.published = 1
      ORDER BY l.id, q.id`,
    examId,
  );
  const free = [];
  let lesson = null;
  let bucket = [];
  const flush = () => {
    if (!bucket.length) return;
    const take = Math.max(1, Math.ceil(bucket.length * FREE_SHARE));
    free.push(...bucket.slice(0, take));
    bucket = [];
  };
  for (const row of pool) {
    if (row.lesson_id !== lesson) { flush(); lesson = row.lesson_id; }
    bucket.push(row.id);
  }
  flush();
  return free;
}

export function examFreeCount(examId) {
  return examFreeIds(examId).length;
}

export function unseenCount(userId, examId) {
  if (!userId) return examPool(examId).length;
  const row = get(
    `SELECT COUNT(*) AS n
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
       LEFT JOIN question_seen s ON s.question_id = q.id AND s.user_id = ?
      WHERE c.exam_id = ? AND s.question_id IS NULL`,
    userId, examId,
  );
  return row ? row.n : 0;
}

// Relative tiers, not fixed bands. Each exam has its own difficulty scale, and
// the fixed reading of it fails outright: SC-900 holds no level 4-5 question at
// all, so "hard" would be empty. Ranking the exam's own questions and cutting
// them into thirds gives every exam a usable easy/medium/hard split, and on an
// exam with a healthy spread the thirds land close to the absolute bands anyway.
export function relativeTiers(items) {
  const sorted = [...items].sort((a, b) => a.difficulty - b.difficulty || a.id - b.id);
  const n = sorted.length;
  const cut1 = Math.floor(n / 3);
  const cut2 = Math.floor((2 * n) / 3);
  return {
    easy: sorted.slice(0, cut1),
    medium: sorted.slice(cut1, cut2),
    hard: sorted.slice(cut2),
  };
}

// 30% easy / 40% medium / 30% hard - the split the content brief asks for. The
// remainder goes to the middle tier, so the parts always add up to the total.
export function splitCounts(total) {
  const n = Math.max(0, Math.floor(total));
  const easy = Math.floor(n * 0.3);
  const hard = Math.floor(n * 0.3);
  return { easy, medium: n - easy - hard, hard };
}

function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    const swap = out[i];
    out[i] = out[j];
    out[j] = swap;
  }
  return out;
}

// Draw one practice set.
//
// Inside each tier the order is: never-seen questions first, shuffled; then the
// ones already seen, oldest first. That is what makes two learners get different
// questions from the same bank, and what stops a retake being the same twenty
// questions in the same order. A tier that is too small is topped up from the
// others, so the requested size is met whenever the pool can meet it.
// The pool rows the draw may reach. `allowedIds` (a Set, or null = the whole
// pool) is how the free share of the bank and the entitlement gate scope the
// draw: free learners draw from their slice, always by these rules, no matter
// which route opened the draw.
export function drawPracticeQuestions(userId, examId, total, allowedIds = null, options = {}) {
  const missedIds = options.missedIds instanceof Set ? options.missedIds : new Set(options.missedIds || []);
  const weakLabels = new Set(options.weakDomainIds || []);
  const rawPool = examPool(examId);
  if (!rawPool.length) return { ids: [], mix: { easy: 0, medium: 0, hard: 0, toppedUp: 0 }, poolSize: 0 };
  const pool = allowedIds ? rawPool.filter((r) => allowedIds.has(r.id)) : rawPool;
  if (!pool.length) return { ids: [], mix: { easy: 0, medium: 0, hard: 0, toppedUp: 0 }, poolSize: 0 };
  const inScope = (r) => !allowedIds || allowedIds.has(r.id);

  const seenRows = userId
    ? all('SELECT question_id, last_seen_at FROM question_seen WHERE user_id = ?', userId)
    : [];
  const seen = new Map(seenRows.map((r) => [r.question_id, r]));

  const n = Math.min(Math.max(1, Math.floor(total)), pool.length);
  const wanted = splitCounts(n);
  const wantTotal = wanted.easy + wanted.medium + wanted.hard;
  const tiers = relativeTiers(pool);

  // A question the learner has already missed goes to the front: it is the
  // one item in the bank with evidence that it is not learned yet. After
  // that the old rule holds - never-seen first, then the ones seen longest
  // ago - so a retake is still different from the last sitting.
  const orderTier = (rows) => {
    const missed = shuffle(rows.filter((r) => missedIds.has(r.id)));
    const fresh = shuffle(rows.filter((r) => !missedIds.has(r.id) && !seen.has(r.id)));
    const used = rows
      .filter((r) => !missedIds.has(r.id) && seen.has(r.id))
      .sort((a, b) => String(seen.get(a.id)?.last_seen_at || '').localeCompare(String(seen.get(b.id)?.last_seen_at || '')));
    return [...missed, ...fresh, ...used];
  };

  const ids = [];
  const taken = new Set();
  const mix = { easy: 0, medium: 0, hard: 0, toppedUp: 0 };
  const byDomain = {};

  // The blueprint first. A practice set that follows the vendor's own weights
  // is a rehearsal of the exam; a set drawn evenly from the bank is not. The
  // weights are the exam's, so the set has the same shape as the real thing.
  const blueprint = examBlueprint(examId);
  if (blueprint.length) {
    const rows = all(
      `SELECT q.id, q.difficulty, l.source_key
         FROM questions q
         JOIN lessons l ON l.id = q.lesson_id
         JOIN modules m ON m.id = l.module_id
         JOIN courses c ON c.id = m.course_id
        WHERE c.exam_id = ? AND c.published = 1`,
      examId,
    ).filter(inScope);
    const byKey = new Map();
    for (const r of rows) {
      if (!r.source_key) continue;
      if (!byKey.has(r.source_key)) byKey.set(r.source_key, []);
      byKey.get(r.source_key).push(r);
    }
    // The slots each domain gets, from the vendor's weights. A domain the
    // learner is weak in gets a 15% relative boost - enough to steer the set
    // toward the gap, not enough to stop it being the shape of the exam. The
    // weights are re-normalised after the boost so the slots still add up to
    // the size of the set.
    const effectiveShare = (d) => (weakLabels.has(d.label) ? d.share * 1.15 : d.share);
    const shareTotal = weakLabels.size ? blueprint.reduce((a, d) => a + effectiveShare(d), 0) || 1 : 1;
    const slots = blueprint.map((d) => ({
      ...d,
      rows: d.sections.flatMap((s) => byKey.get(s) || []),
      want: Math.max(1, Math.round((n * effectiveShare(d)) / shareTotal)),
    }));
    const allocated = slots.reduce((a, s) => a + s.want, 0);
    // Trim or extend so the slots add up to the size of the set.
    let over = allocated - n;
    for (const s of slots) {
      if (over <= 0) break;
      const cut = Math.min(over, s.want - 1);
      s.want -= cut;
      over -= cut;
    }
    if (over > 0) for (const s of slots) { s.want += 1; over -= 1; if (over <= 0) break; }

    for (const s of slots) {
      const t = relativeTiers(s.rows);
      const local = splitCounts(s.want);
      let got = 0;
      // The difficulty mix is a preference, not a quota. A domain that does
      // not have enough hard questions must still get its share of the exam:
      // the shape of the paper is the vendor's weights, and a paper that is
      // 13% Security because the Security bank had no enough hard items is
      // not the exam it is rehearsing.
      const missing = [];
      for (const tier of ['easy', 'medium', 'hard']) {
        for (const row of orderTier(t[tier])) {
          if (got >= local[tier]) break;
          if (taken.has(row.id)) continue;
          taken.add(row.id);
          ids.push(row.id);
          mix[tier] += 1;
          got += 1;
        }
        if (got < s.want) missing.push(tier);
      }
      // Fill the rest of the slot from the domain itself, whatever its
      // difficulty, so the domain's weight is what the learner gets.
      if (got < s.want) {
        for (const row of orderTier(s.rows)) {
          if (got >= s.want) break;
          if (taken.has(row.id)) continue;
          taken.add(row.id);
          ids.push(row.id);
          mix[missing[0] || 'medium'] += 1;
          got += 1;
        }
      }
      byDomain[s.label] = got;
    }
  }

  if (!ids.length) {
    for (const tier of ['easy', 'medium', 'hard']) {
      for (const row of orderTier(tiers[tier])) {
        if (mix[tier] >= wanted[tier]) break;
        if (taken.has(row.id)) continue;
        taken.add(row.id);
        ids.push(row.id);
        mix[tier] += 1;
      }
    }
  }

  if (ids.length < wantTotal) {
    for (const row of shuffle(pool)) {
      if (ids.length >= wantTotal) break;
      if (taken.has(row.id)) continue;
      taken.add(row.id);
      ids.push(row.id);
      mix.toppedUp += 1;
    }
  }

  return { ids, mix, poolSize: pool.length, byDomain };
}

// The questions of a stored session, in draw order, with the same parsing the
// lesson quiz uses so the review block renders identically.
export function practiceQuestionsByIds(ids) {
  if (!Array.isArray(ids) || !ids.length) return [];
  const placeholders = ids.map(() => '?').join(',');
  const rows = all(`SELECT * FROM questions WHERE id IN (${placeholders})`, ...ids);
  const byId = new Map(rows.map((r) => [r.id, r]));
  return ids
    .map((id) => byId.get(id))
    .filter(Boolean)
    .map((q) => {
      const options = jsonArray(q.options);
      return { ...q, options, optionReasons: alignReasons(jsonArray(q.option_reasons), options.length) };
    });
}

export function openPracticeSession(userId, examId) {
  return get(
    `SELECT * FROM practice_sessions
      WHERE user_id = ? AND exam_id = ? AND completed = 0
      ORDER BY id DESC LIMIT 1`,
    userId, examId,
  );
}

export function startPracticeSession(userId, examId, ids) {
  const info = run(
    'INSERT INTO practice_sessions(user_id, exam_id, question_ids) VALUES(?, ?, ?)',
    userId, examId, JSON.stringify(ids),
  );
  return Number(info.lastInsertRowid);
}

export function completePracticeSession(id) {
  run('UPDATE practice_sessions SET completed = 1 WHERE id = ?', id);
}

export function discardPracticeSession(id) {
  run('DELETE FROM practice_sessions WHERE id = ?', id);
}

// A referral credit that paid for this drawn mock, linked one session per
// credit exactly once. null/undefined simply clears the link.
export function markSessionPaidCredit(id, creditId) {
  run(
    'UPDATE practice_sessions SET paid_credit_id = ? WHERE id = ?',
    Number.isInteger(creditId) ? creditId : null, id,
  );
}

// The in-progress state of a drawn mock: what was answered and what was
// flagged, posted quietly by the page while the learner works. Only an open
// session can be updated - once the mock is submitted, the attempt is the
// record and the session state is irrelevant.
export function savePracticeSessionState(id, answersJson, flaggedJson, timesJson = '{}') {
  run(
    `UPDATE practice_sessions SET answers = ?, flagged = ?, times = ? WHERE id = ? AND completed = 0`,
    answersJson, flaggedJson, timesJson, id,
  );
}

export function recordQuestionsSeen(userId, entries) {
  if (!entries || !entries.length) return;
  tx(() => {
    for (const e of entries) {
      run(
        `INSERT INTO question_seen(user_id, question_id, seen_count, last_seen_at, last_correct)
         VALUES(?, ?, 1, datetime('now'), ?)
         ON CONFLICT(user_id, question_id) DO UPDATE SET
           seen_count  = seen_count + 1,
           last_seen_at = datetime('now'),
           last_correct = excluded.last_correct`,
        userId, e.questionId, e.correct ? 1 : 0,
      );
    }
  });
}

export function practiceRecord(userId, examId) {
  const row = get(
    `SELECT COUNT(*) AS attempts, MAX(score * 100.0 / NULLIF(total, 0)) AS best_pct
       FROM practice_attempts WHERE user_id = ? AND exam_id = ?`,
    userId, examId,
  );
  return { attempts: row?.attempts || 0, bestPct: row?.best_pct == null ? null : Math.round(row.best_pct) };
}

// Percentile vs cohort: what percentage of all attempts for this exam scored at
// or below this pct. Honest about small cohorts - if there are only your own
// attempts, it says 100% (you're the whole cohort), which is true.
export function percentileForExam(examId, pct) {
  const rows = all(`SELECT score, total FROM practice_attempts WHERE exam_id = ?`, examId);
  if (!rows.length) return null;
  const belowOrEqual = rows.filter((r) => {
    const rPct = r.total ? (r.score / r.total) * 100 : 0;
    return rPct <= pct;
  }).length;
  return Math.round((belowOrEqual / rows.length) * 100);
}

export function percentileForLesson(lessonId, pct) {
  const rows = all(`SELECT score, total FROM quiz_attempts WHERE lesson_id = ?`, lessonId);
  if (!rows.length) return null;
  const belowOrEqual = rows.filter((r) => {
    const rPct = r.total ? (r.score / r.total) * 100 : 0;
    return rPct <= pct;
  }).length;
  return Math.round((belowOrEqual / rows.length) * 100);
}

// The cohort a timed mock is compared against, for the result screen.
//
// A raw score answers "how many did I get right"; a learner also wants "and how
// does that compare?" - the percentile and the peer average the Indian test
// platforms put on every result (NextMock, Testbook, Oliveboard). The cohort is
// every TIMED mock attempt for this exam (kind='mock'), because that is the
// sitting the verdict is about; practice draws are a different, untimed thing
// and folding them in would flatter the number.
//
// Honest about a small cohort: if the only attempts are the learner's own, the
// percentile is 100% (they are the whole cohort) and `peers` says so, so the
// page can show the comparison as "you vs your own sittings" rather than
// inventing a national field that does not exist on a self-hosted install.
export function mockCohortComparison(examId, pct) {
  const rows = all(
    `SELECT user_id, score, total FROM practice_attempts
      WHERE exam_id = ? AND kind = 'mock' AND total > 0`,
    examId,
  );
  if (!rows.length) return null;
  const pcts = rows.map((r) => (r.score / r.total) * 100);
  const belowOrEqual = pcts.filter((p) => p <= pct).length;
  const percentile = Math.round((belowOrEqual / pcts.length) * 100);
  const mean = pcts.reduce((a, b) => a + b, 0) / pcts.length;
  const sorted = [...pcts].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
  const learners = new Set(rows.map((r) => r.user_id)).size;
  return {
    cohortSize: rows.length,
    learners,
    percentile,
    meanPct: Math.round(mean),
    medianPct: Math.round(median),
    yourPct: Math.round(pct),
    // Positive = above the cohort average, negative = below it.
    gapToMean: Math.round(pct - mean),
  };
}

// The learner's timed-mock history for an exam, newest first - the raw material
// the readiness probability is computed from (recency, domain balance and
// consistency all need more than the single latest sitting).
export function mockHistoryForExam(userId, examId, limit = 8) {
  return all(
    `SELECT id, score, total, answers, created_at
       FROM practice_attempts
      WHERE user_id = ? AND exam_id = ? AND kind = 'mock' AND total > 0
      ORDER BY id DESC LIMIT ?`,
    userId, examId, limit,
  );
}

export function savePracticeAttempt(userId, examId, sessionId, score, total, answers, kind = 'practice') {
  const info = run(
    'INSERT INTO practice_attempts(user_id, exam_id, session_id, score, total, answers, kind) VALUES(?, ?, ?, ?, ?, ?, ?)',
    userId, examId, sessionId ?? null, score, total, JSON.stringify(answers), kind,
  );
  return Number(info.lastInsertRowid);
}

export function getPracticeAttempt(id, userId) {
  return get('SELECT * FROM practice_attempts WHERE id = ? AND user_id = ?', id, userId);
}

export function recentPracticeAttempts(userId, examId, limit = 5) {
  return all(
    'SELECT * FROM practice_attempts WHERE user_id = ? AND exam_id = ? ORDER BY id DESC LIMIT ?',
    userId, examId, limit,
  );
}

// One row per exam for the practice picker: how big the pool is, how much of it
// this learner has not seen, and their best score so far.
export function practiceOverview(userId) {
  return listExams().map((exam) => {
    const pool = examPool(exam.id).length;
    const record = practiceRecord(userId, exam.id);
    return {
      ...exam,
      pool,
      unseen: pool ? unseenCount(userId, exam.id) : 0,
      attempts: record.attempts,
      bestPct: record.bestPct,
    };
  });
}

// ---- FIX 8: Activity heatmap data (last 365 days) ----
export function activityHeatmapData(userId) {
  if (!userId) return [];
  const rows = all("SELECT day, minutes FROM activity WHERE user_id = ? AND day >= date('now', '-365 days') ORDER BY day", userId);
  return rows.map((r) => ({ day: r.day, minutes: r.minutes }));
}

// ---- FIX 8: Score trend (practice attempts over time) ----
export function scoreTrend(userId, limit = 10) {
  const rows = all(
    'SELECT score, total, created_at FROM practice_attempts WHERE user_id = ? ORDER BY id DESC LIMIT ?',
    userId, limit,
  );
  return rows.reverse().map((r) => Math.round((r.score / r.total) * 100));
}

// ---- FIX 8: Quiz score trend ----
export function quizScoreTrend(userId, limit = 5) {
  const rows = all(
    'SELECT score, total FROM quiz_attempts WHERE user_id = ? ORDER BY id DESC LIMIT ?',
    userId, limit,
  );
  return rows.reverse().map((r) => Math.round((r.score / r.total) * 100));
}

// ---- FIX 8: Badge evaluation ----
export function earnedBadges(userId) {
  const earned = new Set();

  // 7-day streak
  if (streak(userId) >= 7) earned.add('streak-7');

  // 100 questions answered. The threshold is the badge's name: a badge that
  // says "100 questions" and is handed out after one is a lie on the page.
  const qCount = get('SELECT COUNT(*) AS n FROM quiz_attempts WHERE user_id = ?', userId)?.n || 0;
  if (qCount >= 100) earned.add('questions-100');

  // First perfect score
  const perfect = get('SELECT 1 AS x FROM quiz_attempts WHERE user_id = ? AND score = total LIMIT 1', userId);
  if (perfect) earned.add('perfect-score');

  // Exam passed (practice attempt >= 70%)
  const passed = get('SELECT 1 AS x FROM practice_attempts WHERE user_id = ? AND score * 100.0 / total >= 70 LIMIT 1', userId);
  if (passed) earned.add('exam-passed');

  // 50-day streak
  if (streak(userId) >= 50) earned.add('streak-50');

  // 500 questions. The badge is named for the number, so the number is what
  // it waits for.
  const practiceCount = get('SELECT COUNT(*) AS n FROM practice_attempts WHERE user_id = ?', userId)?.n || 0;
  if (qCount + practiceCount >= 500) earned.add('questions-500');

  // 1000 minutes logged
  const totalMinutes = get('SELECT COALESCE(SUM(minutes), 0) AS n FROM activity WHERE user_id = ?', userId)?.n || 0;
  if (totalMinutes >= 1000) earned.add('minutes-1000');

  // All domains >80%
  const domains = domainReadiness(userId, (enrollmentsFor(userId)[0] || listCourses()[0])?.id);
  if (domains.length && domains.every((d) => d.readiness > 80)) earned.add('domains-80');

  // First lab completed
  const labDone = get('SELECT 1 AS x FROM lesson_progress lp JOIN lesson_labs ll ON ll.lesson_id = lp.lesson_id WHERE lp.user_id = ? AND lp.completed = 1 LIMIT 1', userId);
  if (labDone) earned.add('first-lab');

  // Flashcard master (10+ flashcards at level >= 2)
  const fcMastered = get('SELECT COUNT(*) AS n FROM flashcard_reviews WHERE user_id = ? AND level >= 2', userId)?.n || 0;
  if (fcMastered >= 10) earned.add('flashcard-master');

  // The referral badges. A referral is rewarded with standing rather than
  // with money: the leaderboard position, the badge, and the discount on the
  // referrer's own next purchase. Cash would make the product a pyramid.
  const refUses = get('SELECT COALESCE(SUM(usage_count), 0) AS n FROM referral_codes WHERE user_id = ?', userId)?.n || 0;
  if (refUses >= 1) earned.add('referral-1');
  if (refUses >= 3) earned.add('referral-3');
  if (refUses >= 10) earned.add('referral-10');

  return earned;
}

// ---- FIX 9: Widget preferences ----
export function getWidgetPrefs(userId) {
  if (!userId) return {};
  const row = get('SELECT dashboard_widgets FROM user_prefs WHERE user_id = ?', userId);
  if (!row || !row.dashboard_widgets) return {};
  try {
    return JSON.parse(row.dashboard_widgets);
  } catch {
    return {};
  }
}

export function saveWidgetPrefs(userId, prefs) {
  const current = getWidgetPrefs(userId);
  const next = { ...current, ...prefs };
  run(
    `UPDATE user_prefs SET dashboard_widgets = ?, updated_at = datetime('now') WHERE user_id = ?`,
    JSON.stringify(next), userId,
  );
  return next;
}

// ---- FIX 1: Flagged questions ----
export function getFlaggedQuestions(userId, lessonId) {
  const rows = all(
    'SELECT question_id FROM question_flags WHERE user_id = ? AND lesson_id = ?',
    userId, lessonId,
  );
  return new Set(rows.map((r) => r.question_id));
}

export function toggleQuestionFlag(userId, lessonId, questionId) {
  const existing = get(
    'SELECT 1 AS x FROM question_flags WHERE user_id = ? AND lesson_id = ? AND question_id = ?',
    userId, lessonId, questionId,
  );
  if (existing) {
    run('DELETE FROM question_flags WHERE user_id = ? AND lesson_id = ? AND question_id = ?', userId, lessonId, questionId);
    return false;
  }
  run(
    'INSERT INTO question_flags(user_id, lesson_id, question_id) VALUES(?, ?, ?)',
    userId, lessonId, questionId,
  );
  return true;
}

// ---- FIX 7: Related questions (same exam, different lesson) ----
export function relatedQuestions(courseId, lessonId, limit = 3) {
  return all(
    `SELECT q.id, q.prompt, q.options, l.id AS lesson_id, l.title AS lesson_title
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ? AND q.lesson_id != ?
      ORDER BY RANDOM() LIMIT ?`,
    courseId, lessonId, limit,
  ).map((q) => {
    const options = jsonArray(q.options);
    // The link is what makes the panel worth anything: a question the learner
    // cannot act on is filler.
    return { ...q, options, url: `/lessons/${q.lesson_id}/quiz` };
  });
}

// ---- FIX 9: Last positioned lesson (continue studying) ----
export function lastPositionedLesson(userId) {
  const enrolled = enrollmentsFor(userId);
  // A learner with no enrolment has no lesson to continue. The card used to
  // point at the first course in the library, which sent a brand new account
  // to a page that said "Not enrolled" and nothing else.
  if (!enrolled.length) return null;
  return nextLesson(userId, enrolled[0].id);
}

// ---- FIX 9: Recent practice results ----
export function recentPracticeResults(userId, limit = 5) {
  return all(
    `SELECT pa.*, e.short_code AS exam_code FROM practice_attempts pa
      LEFT JOIN exams e ON e.id = pa.exam_id
     WHERE pa.user_id = ? ORDER BY pa.id DESC LIMIT ?`,
    userId, limit,
  );
}

// ---- FIX 2: Onboarding ----
export function onboardingExamList() {
  return listExams().map((e) => ({
    id: e.id,
    short_code: e.short_code,
    name: e.name,
    level: e.level,
    description: e.description,
    passing_score: e.passing_score,
    workload_hours: e.workload_hours,
  }));
}

export function onboardingDiagnosticQuestions(examId, limit = 10) {
  const questions = all(
    `SELECT q.id, q.prompt, q.options, q.correct_index, q.correct_indices, q.explanation
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
      WHERE c.exam_id = ?
      ORDER BY RANDOM() LIMIT ?`,
    examId, limit,
  );
  return questions.map((q) => {
    const options = jsonArray(q.options);
    return { ...q, options };
  });
}

// Draw a diagnostic by an explicit id list. The render step calls the RANDOM()
// query; the grading step calls this one with the ids the learner actually
// answered, so the graded set is the shown set. Ids that are not in the draw
// (or anywhere in the exam) are rejected by the WHERE clause, so a forged id
// cannot carry in an answer for a question from another exam.
export function questionsByIdsForExam(examId, ids) {
  const wanted = [...new Set(ids.map(Number).filter(Number.isInteger))].slice(0, 50);
  if (!wanted.length) return [];
  const rows = all(
    `SELECT q.id, q.prompt, q.options, q.correct_index, q.correct_indices, q.explanation
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
      WHERE c.exam_id = ? AND q.id IN (${wanted.map(() => '?').join(', ')})`,
    examId, ...wanted,
  );
  // Preserve the order the learner saw: the draw order, not the database's.
  const byId = new Map(rows.map((r) => [r.id, { ...r, options: jsonArray(r.options) }]));
  return wanted.map((id) => byId.get(id)).filter(Boolean);
}

export function saveOnboardingDiagnostic(userId, examId, { ids, answers, score, total }) {
  run(
    `INSERT INTO onboarding_diagnostics(user_id, exam_id, drawn_ids, answers, score, total, taken_at)
     VALUES(?, ?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(user_id) DO UPDATE SET
       exam_id = excluded.exam_id, drawn_ids = excluded.drawn_ids, answers = excluded.answers,
       score = excluded.score, total = excluded.total, taken_at = datetime('now')`,
    userId, String(examId), JSON.stringify(ids), JSON.stringify(answers), score, total,
  );
}

export function getOnboardingDiagnostic(userId) {
  const row = get('SELECT * FROM onboarding_diagnostics WHERE user_id = ?', userId);
  if (!row) return null;
  const parse = (text) => { try { return JSON.parse(text || '[]'); } catch { return []; } };
  return { ...row, drawnIds: parse(row.drawn_ids), answers: parse(row.answers) };
}

export function onboardingStudyPlan(userId, examId, examDate, dailyMinutes) {
  const course = get(
    `SELECT c.id FROM courses c WHERE c.exam_id = ? LIMIT 1`,
    examId,
  );
  if (!course) return null;
  const totalMinutes = get(
    `SELECT COALESCE(SUM(l.est_minutes), 0) AS n
       FROM lessons l JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ?`,
    course.id,
  )?.n || 0;
  const today = new Date().toISOString().slice(0, 10);
  const daysUntilExam = examDate
    ? Math.max(1, Math.ceil((Date.parse(examDate) - Date.parse(today)) / 86400000))
    : 30;
  const lessonsPerDay = Math.max(1, Math.ceil(totalMinutes / dailyMinutes / daysUntilExam));
  return {
    courseId: course.id,
    totalMinutes,
    daysUntilExam,
    dailyMinutes,
    lessonsPerDay,
  };
}

// ---- Public exam page: the read models behind the site's SEO surface ---------
//
// Everything here is DETERMINISTIC on purpose. A crawler must see the same sample
// questions on every visit, so nothing in this section uses ORDER BY RANDOM().

// Correct-answer spread across the four option slots, plus question count and the
// difficulty range.
export function courseAnswerSpread(courseId) {
  const row = get(
    `SELECT COUNT(*) AS n,
            SUM(CASE WHEN q.correct_index = 0 THEN 1 ELSE 0 END) AS s0,
            SUM(CASE WHEN q.correct_index = 1 THEN 1 ELSE 0 END) AS s1,
            SUM(CASE WHEN q.correct_index = 2 THEN 1 ELSE 0 END) AS s2,
            SUM(CASE WHEN q.correct_index = 3 THEN 1 ELSE 0 END) AS s3,
            MIN(q.difficulty) AS dmin,
            MAX(q.difficulty) AS dmax
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ?`,
    courseId,
  ) || {};
  const n = Number(row.n) || 0;
  const max = Math.max(
    Number(row.s0) || 0, Number(row.s1) || 0, Number(row.s2) || 0, Number(row.s3) || 0,
  );
  return {
    n,
    max,
    share: n ? max / n : 1,
    minDifficulty: Number(row.dmin) || 0,
    maxDifficulty: Number(row.dmax) || 0,
  };
}

export const MIN_INDEXABLE_QUESTIONS = 6;
export const MAX_ANSWER_SLOT_SHARE = 0.85;

// The single rule deciding whether a course page may be indexed.
//
// The vendor template courses carry the SAME cloned questions with only the vendor
// name swapped, and every answer sits in one option slot (verified: identical
// prompts differing only by "[CCNA]" vs "[GCP-ACE]"). Publishing them next to the
// real courses would put 38 near-duplicate pages in front of Google - which is
// precisely the pattern a duplicate-content penalty exists for. So: a real number
// of questions, and answers spread across the slots.
export function courseIsIndexable(courseId) {
  // An unpublished course is not on the site. Its page can still be reached
  // by a link, and if that page says "index,follow" the search engine is
  // invited to index a draft - and, where the draft is a near-copy of the
  // published course, to index two pages that compete with each other. The
  // sitemap only lists published courses, so the robots meta has to agree.
  const course = get('SELECT published FROM courses WHERE id = ?', courseId);
  if (!course || !course.published) return false;
  const { n, share } = courseAnswerSpread(courseId);
  return n >= MIN_INDEXABLE_QUESTIONS && share < MAX_ANSWER_SLOT_SHARE;
}

// Slugs of every indexable course, in catalog order, for sitemap.xml. One query
// instead of one per course, and the same rule as courseIsIndexable, so the sitemap
// can never advertise a page that is marked noindex.
export function indexableCourseSlugs() {
  return all(
    `SELECT c.slug,
            COUNT(*) AS n,
            SUM(CASE WHEN q.correct_index = 0 THEN 1 ELSE 0 END) AS s0,
            SUM(CASE WHEN q.correct_index = 1 THEN 1 ELSE 0 END) AS s1,
            SUM(CASE WHEN q.correct_index = 2 THEN 1 ELSE 0 END) AS s2,
            SUM(CASE WHEN q.correct_index = 3 THEN 1 ELSE 0 END) AS s3
       FROM courses c
       JOIN modules m ON m.course_id = c.id
       JOIN lessons l ON l.module_id = m.id
       JOIN questions q ON q.lesson_id = l.id
       LEFT JOIN exams e ON e.id = c.exam_id
      WHERE c.published = 1
        -- A retired exam, or one with a retirement date, keeps its page for the
        -- people who studied it, but it is not a page to rank - so it is not in
        -- the sitemap either. The rule on the page and the rule here must be
        -- the same rule.
        AND (e.status IS NULL OR e.status = 'current')
      GROUP BY c.id
      ORDER BY c.position, c.id`,
  ).filter((r) => {
    const n = Number(r.n) || 0;
    if (n < MIN_INDEXABLE_QUESTIONS) return false;
    const max = Math.max(
      Number(r.s0) || 0, Number(r.s1) || 0, Number(r.s2) || 0, Number(r.s3) || 0,
    );
    return max / n < MAX_ANSWER_SLOT_SHARE;
  }).map((r) => r.slug);
}

// A deterministic sample of real questions for the public page: one per lesson, so
// the sample spans topics instead of repeating the first topic six times.
export function sampleQuestions(courseId, limit = 6) {
  const rows = all(
    `SELECT q.id, q.prompt, q.options, q.correct_index, q.difficulty, q.explanation,
            q.option_reasons, l.id AS lesson_id, l.title AS lesson_title
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ?
      ORDER BY m.position, m.id, l.position, l.id, q.position, q.id`,
    courseId,
  ).map((q) => ({
    ...q,
    options: jsonArray(q.options),
    option_reasons: jsonArray(q.option_reasons),
  }));

  const seen = new Set();
  const picked = [];
  for (const q of rows) {
    if (seen.has(q.lesson_id)) continue;
    seen.add(q.lesson_id);
    picked.push(q);
    if (picked.length >= limit) break;
  }
  // A course with fewer lessons than the limit takes extra questions to fill up.
  if (picked.length < limit) {
    for (const q of rows) {
      if (picked.includes(q)) continue;
      picked.push(q);
      if (picked.length >= limit) break;
    }
  }

  // The public sample showed the answer at A on 26 of the 75 exam pages,
  // because the sample takes the first question of each of the first lessons
  // and those often happen to have A as the answer. A visitor reads that as a
  // rigged bank. The options are rotated for the public sample only - the
  // bank itself is untouched - so the answer lands in a different place on
  // each one.
  return picked.map((q, i) => {
    const options = q.options || [];
    if (options.length < 2) return q;
    const correct = Number(q.correct_index);
    if (!Number.isInteger(correct) || correct < 0 || correct >= options.length) return q;
    // Move the answer to a different slot on each sample, so the six samples
    // on a page show the answer in six different places.
    const target = i % options.length;
    const shift = (correct - target + options.length) % options.length;
    const rotated = options.map((_, k) => options[(k + shift) % options.length]);
    const reasons = q.option_reasons || [];
    const rotatedReasons = reasons.length === options.length
      ? options.map((_, k) => reasons[(k + shift) % options.length])
      : reasons;
    return { ...q, options: rotated, correct_index: target, option_reasons: rotatedReasons };
  });
}

// How many of a course's questions carry a complete set of per-option notes.
//
// The public sample block claims "every option explained", so that claim has to be
// measured rather than assumed. Content arrives from more than one pipeline (the
// hand-authored courses, and the AI knowledge bank still to be imported), so a
// published course can legitimately carry only a summary explanation. When it does,
// the page must say less - never claim a format the bank does not actually use.
// How many of a course's questions name the page they came from.
//
// This is the answer to "is this just the exam dumped out?" - every question
// in the library cites the vendor's own documentation, so the provenance can
// be checked. The page only claims it when it is measured, not assumed.
export function courseSourceCoverage(courseId) {
  const row = get(
    `SELECT COUNT(*) AS total,
            SUM(CASE WHEN q.source IS NOT NULL AND TRIM(q.source) <> '' AND q.source <> 'core' THEN 1 ELSE 0 END) AS cited
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ?`, courseId);
  const total = row?.total || 0;
  const cited = row?.cited || 0;
  return { total, cited, complete: total > 0 && cited === total };
}

export function courseOptionNoteCoverage(courseId) {
  const rows = all(
    `SELECT q.options, q.option_reasons
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ?`,
    courseId,
  );
  let annotated = 0;
  for (const r of rows) {
    const options = jsonArray(r.options);
    const reasons = jsonArray(r.option_reasons);
    if (options.length && reasons.length === options.length
        && reasons.every((x) => String(x || '').trim())) {
      annotated++;
    }
  }
  return {
    total: rows.length,
    annotated,
    complete: rows.length > 0 && annotated === rows.length,
  };
}

// Exam domains with their published weights. Only a handful of exams carry this
// data today, so callers must handle an empty array.
export function examDomains(examId) {
  if (!examId) return [];
  return all('SELECT * FROM exam_domains WHERE exam_id = ? ORDER BY position, id', examId);
}

// ---- Referral codes and referral discounts ----
//
// The scheme: a learner's first purchase made with a referral earns 10% off,
// and every purchase after that earns 5%. "First" is judged against the
// learner's own discount history, so re-quoting the same exam keeps the rate it
// was first quoted at instead of drifting down on every call.
//
// Band list prices, in the smallest currency unit — US cents for Band A, paise
// for Bands B and C, because the band is what decides the currency. The
// prices live in src/pricing.js, which is also where the plan list and the
// band table are, so there is one place that says what things cost.
//
// Band C is a starting point only: the Band C engine in
// docs/HOSTING_AND_PAYMENTS.md lowers it further, and the checkout floor rule
// still applies, so a referral must never take a sale below that floor.
export const BAND_PRICES_MINOR = Object.freeze({ A: 914, B: 49900, C: 39900 });
const FIRST_PURCHASE_PCT = 15;
// The Sprint Pack is the impulse purchase; 20% off is kept as a share of
// whatever the list price happens to be.
const SPRINT_FIRST_PURCHASE_PCT = 20;
const REPEAT_PURCHASE_PCT = 5;

// No 0/O/1/I/L, so a code read aloud or copied by hand resolves to exactly one
// learner.
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function randomCode() {
  let s = '';
  for (let i = 0; i < 8; i += 1) s += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  return `REF${s}`;
}

// The learner's live code, minted on first request and then reused, so opening
// the settings page twice does not pile up two codes.
export function generateReferralCode(userId) {
  const existing = get(
    "SELECT * FROM referral_codes WHERE user_id = ? AND (expires_at IS NULL OR expires_at > datetime('now')) ORDER BY id DESC LIMIT 1",
    userId,
  );
  if (existing) return existing.code;

  for (let attempt = 0; attempt < 10; attempt += 1) {
    const code = randomCode();
    if (get('SELECT 1 AS x FROM referral_codes WHERE code = ?', code)) continue;
    // Expiry is set explicitly rather than leaned on as a column default: an
    // older database carries an early, broken default expression, and the
    // INSERT must succeed on those too.
    run(
      "INSERT INTO referral_codes(user_id, code, expires_at) VALUES(?, ?, datetime('now', '+365 days'))",
      userId, code,
    );
    return code;
  }
  throw new Error('Could not allocate a unique referral code.');
}

export function getReferralCode(code) {
  return get('SELECT * FROM referral_codes WHERE code = ?', code);
}

// Record that a code was used. Only a live code counts: an expired or unknown
// code is a no-op returning null, so the caller decides what to tell the
// learner. The owner and the redeemer are different people, so `used_by` is
// always the redeemer, never the owner.
export function recordReferralCodeUse(code, usedByUserId) {
  const row = get(
    "SELECT * FROM referral_codes WHERE code = ? AND (expires_at IS NULL OR expires_at > datetime('now'))",
    code,
  );
  if (!row) return null;
  run(
    "UPDATE referral_codes SET usage_count = usage_count + 1, used_by = ?, used_at = datetime('now') WHERE id = ?",
    usedByUserId, row.id,
  );
  return getReferralCode(code);
}

export function getReferralInfo(userId) {
  const codes = all('SELECT * FROM referral_codes WHERE user_id = ? ORDER BY id DESC', userId);
  const totalUsages = codes.reduce((sum, c) => sum + (c.usage_count || 0), 0);
  return { codes, totalUsages };
}

// Quote (or re-quote) the referral discount for one exam and return the stored
// row plus the arithmetic, so a checkout page can print the breakdown the way
// the Band C engine prints its own.
//
// The referral percentage this learner would get, without writing anything.
//
// 20% on a Sprint Pack and 15% on anything else for the first purchase, and
// 5% after that. The Sprint Pack is the impulse purchase. The
// deeper plan is a considered purchase, and a big discount on it only trains
// people to wait for a code.
//
// "First purchase" is counted from PAID orders that carried a discount, which
// is the thing the rate is actually protecting: an order that was created and
// abandoned never spent anything, so it must not spend the learner's one-time
// rate either. Orders written before 2026-10-28 recorded the discount at
// creation and were never settled, so the older `discount_applications` rows
// are read as a fallback - a learner who already used the rate keeps having
// used it.
export function referralPercent(userId, examId, plan = null) {
  const paid = get(
    "SELECT COUNT(*) AS n FROM orders WHERE user_id = ? AND status = 'paid' AND discount_minor > 0",
    userId,
  );
  const legacy = get(
    'SELECT COUNT(*) AS n FROM discount_applications WHERE user_id = ?',
    userId,
  );
  const isFirstPurchase = !(paid?.n > 0) && !(legacy?.n > 0);
  if (!isFirstPurchase) return { percent: REPEAT_PURCHASE_PCT, isFirstPurchase };
  const first = plan === 'sprint' ? SPRINT_FIRST_PURCHASE_PCT : FIRST_PURCHASE_PCT;
  return { percent: first, isFirstPurchase };
}

// Record a referral discount that the learner actually PAID for. It is
// called from the settlement transaction, not from order creation: an order
// that was created and abandoned must not spend the learner's one-time rate,
// which is exactly what recording it at creation did.
//
// The row is what tells the next purchase that the first-purchase rate has
// already been used.
export function recordDiscountApplication(userId, examId, band, discountMinor, reason = 'referral') {
  run(
    `INSERT INTO discount_applications(user_id, exam_id, discount_minor, band, reason, applied_at)
     VALUES(?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(user_id, exam_id) DO UPDATE SET
       discount_minor = excluded.discount_minor,
       band = excluded.band,
       reason = excluded.reason,
       applied_at = excluded.applied_at`,
    userId, examId, discountMinor, band, reason,
  );
  return getDiscountInfo(userId, examId);
}

export function applyDiscount(userId, examId, band = 'A') {
  const baseMinor = BAND_PRICES_MINOR[band];
  if (baseMinor == null) throw new Error(`Unknown price band: ${band}`);

  const prior = get(
    'SELECT COUNT(*) AS n FROM discount_applications WHERE user_id = ?',
    userId,
  );
  const isFirstPurchase = !prior || prior.n === 0;
  const percent = isFirstPurchase ? FIRST_PURCHASE_PCT : REPEAT_PURCHASE_PCT;
  const discountMinor = Math.round((baseMinor * percent) / 100);

  run(
    `INSERT INTO discount_applications(user_id, exam_id, discount_minor, band, reason, applied_at)
     VALUES(?, ?, ?, ?, 'referral', datetime('now'))
     ON CONFLICT(user_id, exam_id) DO UPDATE SET
       discount_minor = excluded.discount_minor,
       band = excluded.band,
       reason = excluded.reason,
       applied_at = excluded.applied_at`,
    userId, examId, discountMinor, band,
  );

  return {
    ...getDiscountInfo(userId, examId),
    isFirstPurchase,
    percent,
    baseMinor,
    finalMinor: baseMinor - discountMinor,
  };
}

export function getDiscountInfo(userId, examId) {
  return get('SELECT * FROM discount_applications WHERE user_id = ? AND exam_id = ?', userId, examId);
}

// ---- referral credits --------------------------------------------------------
//
// What a referral earns. The credit is a row rather than a number on the
// user so that it can be consumed exactly once, and so that the history is
// visible to the operator.

export function grantReferralCredit({ userId, kind, examId = null, minor = 0, sourceCode = null, orderId = null }) {
  const info = run(
    `INSERT INTO referral_credits(user_id, kind, exam_id, minor, source_code, order_id)
     VALUES(?, ?, ?, ?, ?, ?)`,
    userId, kind, examId, Math.max(0, Math.round(minor)), sourceCode, orderId ?? null,
  );
  return Number(info.lastInsertRowid);
}

export function listReferralCredits(userId) {
  return all('SELECT * FROM referral_credits WHERE user_id = ? ORDER BY id DESC', userId);
}

export function unspentReferralCredits(userId, kind = null) {
  // Reserved credits are not unspent - they are already promised to the order
  // that asked for them. Leaving them in this list let a second checkout take
  // the same credit while the first order was still waiting to be paid.
  if (kind) {
    return all(
      `SELECT * FROM referral_credits
        WHERE user_id = ? AND kind = ? AND consumed_at IS NULL AND reserved_order_id IS NULL
        ORDER BY id`,
      userId, kind,
    );
  }
  return all(
    `SELECT * FROM referral_credits
      WHERE user_id = ? AND consumed_at IS NULL AND reserved_order_id IS NULL
      ORDER BY id`,
    userId,
  );
}

// Consumed once. The WHERE clause carries the check, so two checkouts racing
// for the same credit cannot both take it. `orderId` is the order that is
// spending it: a credit reserved by another order is not spendable here.
export function consumeReferralCredit(id, orderId = null) {
  const info = orderId == null
    ? run(
      "UPDATE referral_credits SET consumed_at = datetime('now') WHERE id = ? AND consumed_at IS NULL",
      id,
    )
    : run(
      `UPDATE referral_credits SET consumed_at = datetime('now')
        WHERE id = ? AND consumed_at IS NULL AND (reserved_order_id IS NULL OR reserved_order_id = ?)`,
      id, orderId,
    );
  return Number(info.changes || 0) > 0;
}

// Held for the order that asked for it, not spent. The credit is still the
// learner's: an order that is never paid releases it (see
// releaseReferralCreditsForOrder) instead of destroying money they had
// already earned. The reservation is what stops a second checkout taking the
// same credit while this order waits to be paid.
export function reserveReferralCredit(id, orderId) {
  const info = run(
    `UPDATE referral_credits SET reserved_order_id = ?
      WHERE id = ? AND consumed_at IS NULL AND reserved_order_id IS NULL`,
    orderId, id,
  );
  return Number(info.changes || 0) > 0;
}

// The order is cancelled, failed or refunded: what it was holding goes back
// on the shelf. Only reserved-and-unspent credits move - a credit the order
// already consumed at settlement stays consumed.
export function releaseReferralCreditsForOrder(orderId) {
  const info = run(
    `UPDATE referral_credits SET reserved_order_id = NULL
      WHERE reserved_order_id = ? AND consumed_at IS NULL`,
    orderId,
  );
  return Number(info.changes || 0);
}

// What a PAID order actually spends. Called inside the settlement
// transaction, so a credit can only ever be consumed once, by the one order
// that reserved it.
export function consumeReservedReferralCredits(orderId) {
  const info = run(
    `UPDATE referral_credits SET consumed_at = datetime('now')
      WHERE reserved_order_id = ? AND consumed_at IS NULL`,
    orderId,
  );
  return Number(info.changes || 0);
}

// Un-consumed. A drawn mock is a promise reserved; the promise is delivered
// by a submitting, not a drawing. When a credit-paid sitting is thrown away
// before any grade - a deliberate re-draw, a change of mind - the credit goes
// back on the shelf instead of being burned.
export function restoreReferralCredit(id) {
  run(
    'UPDATE referral_credits SET consumed_at = NULL WHERE id = ? AND consumed_at IS NOT NULL',
    id,
  );
}

// How a referral is doing, and what it has earned.
//
// The count is of PAID orders that used this learner's code. An order that
// was created and never settled is not a referral: it costs us nothing and
// it must not count towards a reward.
export function referralSummary(userId) {
  const code = get(
    "SELECT * FROM referral_codes WHERE user_id = ? AND (expires_at IS NULL OR expires_at > datetime('now')) ORDER BY id DESC LIMIT 1",
    userId,
  );
  const paid = code
    ? get(
      // The referrer's own orders never count: a learner using their own
      // code is not a referral, and must not earn themselves a tier.
      //
      // `referral_code` is the attribution column since 2026-10-28. Orders
      // written before that still carry the code in `external_id`, so both
      // are read; the migration backfills the new column where it can.
      `SELECT COUNT(*) n, COALESCE(SUM(amount_minor), 0) total FROM orders
        WHERE status = 'paid' AND user_id != ? AND (referral_code = ? OR external_id = ?)`,
      userId, code.code, `ref:${code.code}`,
    )
    : { n: 0, total: 0 };
  const credits = listReferralCredits(userId);
  const live = credits.filter((c) => !c.consumed_at);
  return {
    code: code || null,
    paidReferrals: paid?.n || 0,
    referredValueMinor: paid?.total || 0,
    // Spendable now. A credit reserved by an order that has not been paid
    // yet is neither spent nor free - it is held, and it goes back to the
    // learner if that order is cancelled - so it is reported separately
    // rather than counted twice or hidden.
    credits: live.filter((c) => !c.reserved_order_id),
    heldCredits: live.filter((c) => c.reserved_order_id),
    spentCredits: credits.filter((c) => c.consumed_at).length,
  };
}

// ---- Question of the Day ----

// A stable, per-user, per-day hash: the same learner sees the same question on
// the same day, and a different question on a different day.
function qodHash(userId, day) {
  let h = 0;
  const s = `${userId}|${day}`;
  for (let i = 0; i < s.length; i += 1) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return h;
}

export function qodQuestionsForCourse(courseId) {
  return all(
    `SELECT q.id, q.prompt, q.options, q.correct_index, q.difficulty, q.explanation,
            q.option_reasons, l.id AS lesson_id, l.title AS lesson_title
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
      WHERE m.course_id = ?
      ORDER BY m.position, m.id, l.position, l.id, q.position, q.id`,
    courseId,
  ).map((q) => ({
    ...q,
    options: jsonArray(q.options),
    option_reasons: jsonArray(q.option_reasons),
  }));
}

// The question of the day for one user. Deterministic: the same user on the
// same day always sees the same question. Drawn from their primary course's
// questions (the enrolled course with the most questions), preferring ones not
// yet answered as QOD; when every question has been seen, repeats are allowed.
export function qodQuestionForDay(userId, day) {
  if (!userId || !day) return null;
  const today = day;

  const already = get('SELECT question_id FROM qod_answers WHERE user_id = ? AND day = ?', userId, today);
  if (already) {
    const row = get(
      `SELECT q.id, q.prompt, q.options, q.correct_index, q.difficulty, q.explanation,
              q.option_reasons, l.id AS lesson_id, l.title AS lesson_title
         FROM questions q
         JOIN lessons l ON l.id = q.lesson_id
         JOIN modules m ON m.id = l.module_id
        WHERE q.id = ?`,
      already.question_id,
    );
    if (row) return { ...row, options: jsonArray(row.options), option_reasons: jsonArray(row.option_reasons), alreadyAnswered: true };
  }

  const enrolled = enrollmentsFor(userId);
  let questions = [];
  for (const c of enrolled) {
    const qs = qodQuestionsForCourse(c.id);
    if (qs.length > questions.length) questions = qs;
  }
  if (!questions.length) return null;

  const answered = new Set();
  for (const r of all('SELECT question_id FROM qod_answers WHERE user_id = ?', userId)) {
    answered.add(r.question_id);
  }
  const unseen = questions.filter((q) => !answered.has(q.id));
  const pool = unseen.length ? unseen : questions;
  const pick = pool[Math.abs(qodHash(userId, today)) % pool.length];

  // qodQuestionsForCourse already parsed options into an array; do not
  // re-parse (JSON.parse on an array stringifies it first and fails).
  return {
    ...pick,
    options: Array.isArray(pick.options) ? pick.options : jsonArray(pick.options),
    option_reasons: Array.isArray(pick.option_reasons) ? pick.option_reasons : jsonArray(pick.option_reasons),
    alreadyAnswered: false,
  };
}

// Record an answer to today's question of the day, and update the QOD streak.
export function qodAnswer(userId, day, questionId, correct) {
  if (!userId || !day || !questionId) return { ok: false };
  const correctInt = correct ? 1 : 0;

  run(
    `INSERT INTO qod_answers(user_id, day, question_id, correct, answered_at)
      VALUES(?, ?, ?, ?, datetime('now'))
      ON CONFLICT(user_id, day) DO UPDATE SET
        question_id = excluded.question_id,
        correct = excluded.correct,
        answered_at = datetime('now')`,
    userId, day, questionId, correctInt,
  );
  logActivity(userId, 5);

  const streak = get('SELECT * FROM qod_streak WHERE user_id = ?', userId);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  let current = 1;
  if (streak && streak.last_day === yesterday) current = streak.current + 1;
  if (streak && streak.last_day === day) current = streak.current;

  run(
    `INSERT INTO qod_streak(user_id, current, best, last_day, updated_at)
      VALUES(?, ?, ?, ?, datetime('now'))
      ON CONFLICT(user_id) DO UPDATE SET
        current = excluded.current,
        best = MAX(best, excluded.current),
        last_day = excluded.last_day,
        updated_at = datetime('now')`,
    userId, current, current, day,
  );
  return { ok: true, current, correct: correctInt };
}

export function qodStreak(userId) {
  if (!userId) return { current: 0, best: 0, last_day: null };
  const row = get('SELECT * FROM qod_streak WHERE user_id = ?', userId);
  if (!row) return { current: 0, best: 0, last_day: null };
  return { current: row.current, best: row.best, last_day: row.last_day };
}

// ---- missed-question spaced repetition ---------------------------------
// One row per (user, question) the learner has ever missed. due_at advances a
// minimal SM-2-ish schedule: first miss is due almost immediately, correct
// reviews stretch it (0.5d -> 1.25d -> 3.1d -> ...), wrong answers halve the
// interval and raise lapses.
export function enqueueMissedQuizQuestions(userId, ids) {
  if (!Array.isArray(ids) || !ids.length) return;
  for (const id of ids) {
    run(
      `INSERT INTO sr_quiz_queue(user_id, question_id, due_at, interval_days, ease, lapses)
       VALUES(?, ?, datetime('now', '+10 minutes'), 0.5, 2.5, 0)
       ON CONFLICT(user_id, question_id) DO UPDATE SET
         due_at = datetime('now', '+10 minutes'),
         lapses = lapses + 1`,
      userId, id,
    );
  }
}

export function dueQuizQueueIds(userId, limit = 20) {
  return all(
    `SELECT question_id FROM sr_quiz_queue
       WHERE user_id = ? AND due_at <= datetime('now')
       ORDER BY due_at, question_id LIMIT ?`,
    userId, limit,
  ).map((r) => r.question_id);
}

export function dueQuizQueueCount(userId) {
  return get(
    "SELECT COUNT(*) AS n FROM sr_quiz_queue WHERE user_id = ? AND due_at <= datetime('now')",
    userId,
  )?.n || 0;
}

// A correct answer grows the interval and the ease; a miss clamps it back to
// a 10-minute retry and bumps lapses. Keep the maths boring on purpose.
export function rescheduleDueQuestion(userId, questionId, wasCorrect) {
  const row = get(
    'SELECT interval_days, ease, lapses FROM sr_quiz_queue WHERE user_id = ? AND question_id = ?',
    userId, questionId,
  );
  if (!row) return;
  if (wasCorrect) {
    const interval = Math.min(row.interval_days * Math.max(1.3, row.ease), 365);
    const ease = Math.max(1.3, Math.min(3.0, row.ease + 0.05));
    run(
      `UPDATE sr_quiz_queue SET interval_days = ?, ease = ?,
         due_at = datetime('now', '+' || CAST(? AS TEXT) || ' days')
       WHERE user_id = ? AND question_id = ?`,
      interval, ease, interval, userId, questionId,
    );
  } else {
    const interval = Math.max(0.007, row.interval_days * 0.5);
    const ease = Math.max(1.3, row.ease - 0.2);
    run(
      `UPDATE sr_quiz_queue SET interval_days = ?, ease = ?, lapses = lapses + 1,
         due_at = datetime('now', '+10 minutes')
       WHERE user_id = ? AND question_id = ?`,
      interval, ease, userId, questionId,
    );
  }
}

