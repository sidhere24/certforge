// The public exam page's read models.
//
// These decide what a crawler and a visitor see on the SEO surface: whether a
// course page may be indexed at all, the deterministic sample questions, and
// the coverage measures behind the page's claims. Everything here is
// DETERMINISTIC on purpose - a crawler must see the same sample on every visit,
// so nothing in this module uses ORDER BY RANDOM().
//
// Split out of queries.js because it is a surface with its own rules (the
// indexability gate), not general data access.
import { all, get } from '../db.js';
import { jsonArray } from '../util.js';
import { passMark } from '../readiness.js';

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

// The courses the sitemap may advertise: one query instead of one per course,
// and the same rule as courseIsIndexable, so the sitemap can never advertise a
// page that is marked noindex.
function indexableRows() {
  return all(
    `SELECT c.slug, e.short_code AS exam_code, e.passing_score,
            e.passing_scale, e.item_count, e.vendor,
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
  });
}

export function indexableCourseSlugs() {
  return indexableRows().map((r) => r.slug);
}

// Exam codes whose passing-score page has something real to say: an indexable
// course AND a published pass mark. A page that can only say "we do not have
// the number" is not a page worth ranking, and listing it in the sitemap would
// be advertising a thin page. The route still renders it - as noindex - so a
// visitor who arrives from an old link gets an answer instead of a 404.
//
// "Published" is the same call the page itself makes (passMark in
// readiness.js), not merely "a number is present": the ACT has a composite
// score, not a pass mark, and a page that treated 21 as a pass mark would tell
// a candidate something the vendor never said. Sharing the function is what
// keeps the sitemap and the page from disagreeing.
export function indexableExamCodes() {
  const codes = indexableRows()
    .filter((r) => r.exam_code && passMark({
      vendor: r.vendor,
      passing_score: r.passing_score,
      passing_scale: r.passing_scale,
      item_count: r.item_count,
    }).published)
    .map((r) => String(r.exam_code));
  return [...new Set(codes)];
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
