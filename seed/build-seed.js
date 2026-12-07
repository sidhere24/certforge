// Seed the database from the datasets extracted out of the original LMS.
// Usage: node seed/build-seed.js [--force] [--reset] [--check]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { all, get, getDb, run, setMeta, tx } from '../src/db.js';
import { deriveFlashcards } from './derive-flashcards.js';

const SEED_DIR = path.dirname(fileURLToPath(import.meta.url));
const RAW = path.join(SEED_DIR, 'raw');
const COURSES_DIR = path.join(SEED_DIR, 'courses');
const read = (name) => JSON.parse(fs.readFileSync(path.join(RAW, `${name}.json`), 'utf8'));
// Same as read(), for a settings file that may not exist yet.
const readOptional = (name) => {
  const p = path.join(RAW, `${name}.json`);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {};
};

// Extra hand-authored courses live as one JSON file per course in seed/courses/.
function readCourseDefs() {
  if (!fs.existsSync(COURSES_DIR)) return [];
  return fs.readdirSync(COURSES_DIR)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(COURSES_DIR, f), 'utf8')));
}

// The source data stores a reason per answer option; keep only the correct one.
function reasonText(reasons, correctIndex) {
  if (!Array.isArray(reasons)) return '';
  const value = reasons[correctIndex];
  return typeof value === 'string' ? value.replace(/^CORRECT:\s*/i, '').trim() : '';
}

// The same reason array kept whole, one entry per option, stored as JSON so the
// app can explain every option and not just the answer. The "CORRECT:"/"WRONG:"
// prefixes are dropped: the answer index already says which is which, and
// leaving them in would leak the answer if the list were ever shown early.
function reasonList(reasons, optionCount) {
  if (!Array.isArray(reasons) || reasons.length !== optionCount) return '[]';
  return JSON.stringify(reasons.map((r) => String(r).replace(/^(?:CORRECT|WRONG):\s*/i, '').trim()));
}

// Validate one question and normalise it. Shared by every import path so the
// raw datasets cannot slip a bad answer index into the database either.
// Difficulty is 1 (recall) to 5 (expert); anything missing or out of range
// falls back to 3 rather than failing the whole seed.
function checkedQuestion(q, where) {
  const prompt = q.prompt ?? q.q;
  const options = Array.isArray(q.options) ? q.options : [];
  const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
  const head = String(prompt ?? '').slice(0, 60);

  if (typeof prompt !== 'string' || prompt.trim() === '') {
    throw new Error(`seed: question is missing its prompt in ${where}`);
  }
  if (options.length < 2) {
    throw new Error(`seed: question needs at least 2 options in ${where} - "${head}"`);
  }
  if (!Number.isInteger(correct) || correct < 0 || correct >= options.length) {
    throw new Error(`seed: question "correct" must be a whole number 0..${options.length - 1} in ${where} `
      + `(got ${JSON.stringify(q.correct ?? q.correct_index)}) - "${head}"`);
  }
  const difficulty = Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5 ? q.difficulty : 3;
  return { prompt, options, correct, difficulty };
}

// Insert one course definition (modules, lessons, tasks, labs, questions) and
// return the new course id and question count. Shared by the full seed and the
// additive top-up so new authored exams can be added without touching progress.
// Exported so tools/publish-exam.mjs can publish one course into a live
// database without re-seeding the whole thing.
export function importCourseDef(def, position, resolveExam, sourceMeta = 'authored') {
  const info = run(
    `INSERT INTO courses(slug, exam_id, title, summary, description, published, position)
     VALUES(?, ?, ?, ?, ?, ?, ?)`,
    def.slug, resolveExam(def.exam), def.title, def.summary || '', def.description || '',
    // A course file may carry `published: 0` for a course that was taken off
    // the site deliberately. A rebuild must reproduce that state rather than
    // publishing it again; files without the field default to published.
    def.published === 0 ? 0 : 1,
    // An explicit position preserves the catalogue order the live site shows.
    // Without it a rebuild numbers courses by file name and the list reorders.
    Number.isInteger(def.position) ? def.position : position,
  );
  const cid = Number(info.lastInsertRowid);
  let qCount = 0;
  (def.modules || []).forEach((mod, mi) => {
    const modInfo = run(
      'INSERT INTO modules(course_id, position, title, summary) VALUES(?, ?, ?, ?)',
      cid, Number.isInteger(mod.position) ? mod.position : mi + 1, mod.title, mod.summary || '',
    );
    const moduleId = Number(modInfo.lastInsertRowid);
    (mod.lessons || []).forEach((lesson, li) => {
      const lessonInfo = run(
        `INSERT INTO lessons(module_id, source_key, position, title, overview, content, video_url, doc_url, doc_label, est_minutes, interview)
         VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        moduleId, lesson.source_key || null,
        // A lesson may carry an explicit position. The signpost lessons sit at
        // position 0 in the live database as a notice above the course, and a
        // rebuild used to move them to 1. Files without the field keep the
        // file order.
        Number.isInteger(lesson.position) ? lesson.position : li + 1,
        lesson.title, lesson.overview || '',
        lesson.content || '',
        // Two shapes exist in seed/courses: the researched-video object
        // ({ id, url, title, channel, duration }) written by
        // tools/apply-videos.mjs, and a bare `video_url`. Only reading the
        // second dropped every researched video on a rebuild (1,575 lessons).
        lesson.video_url || lesson.video?.url || null,
        lesson.doc_url || null,
        lesson.doc_label || null, lesson.est_minutes ?? null,
        JSON.stringify(Array.isArray(lesson.interview) ? lesson.interview : []),
      );
      const lessonId = Number(lessonInfo.lastInsertRowid);
      (lesson.tasks || []).forEach((text, ti) => {
        run('INSERT INTO lesson_tasks(lesson_id, position, text) VALUES(?, ?, ?)', lessonId, ti + 1, text);
      });
      if (lesson.lab) {
        run(
          'INSERT INTO lesson_labs(lesson_id, title, shell_type, arch_flow, code, output) VALUES(?, ?, ?, ?, ?, ?)',
          lessonId, lesson.lab.title || '', lesson.lab.shell_type || null,
          JSON.stringify(lesson.lab.arch_flow || []), lesson.lab.code || null, lesson.lab.output || null,
        );
      }
      let qpos = 1;
      for (const q of lesson.questions || []) {
        // Same validation helper the raw path uses. A wrong "correct" index is
        // the worst corruption possible in exam-prep content, and it is
        // invisible once it is in the database. Run
        // `node tools/validate-content.mjs` first to catch these with context.
        const where = `course "${def.slug}", lesson "${lesson.title}"`;
        const { prompt, options, correct, difficulty } = checkedQuestion(q, where);
        // A multiple-response item ("select TWO") carries the whole set of
        // correct options; correct_index stays the first of them. Without
        // this, the item is published as a single-select question with the
        // second answer silently dropped.
        const correctSet = Array.isArray(q.correctIndices) && q.correctIndices.length > 1
          ? q.correctIndices.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < options.length)
          : [];
        const correctIndex = correctSet.length ? correctSet[0] : correct;
        run(
          `INSERT INTO questions(lesson_id, position, prompt, options, correct_index, correct_indices, difficulty, explanation, option_reasons, source, topic)
           VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          lessonId, qpos++, prompt, JSON.stringify(options),
          correctIndex, JSON.stringify(correctSet),
          difficulty, q.explanation || '', reasonList(q.optionReasons, options.length),
          // A question may cite its own source ("ICH E6(R3) section 2.8.1").
          // Overwriting that with the course-level label destroyed 24,836
          // citations on a rebuild, so the item's own source wins when present.
          q.source || sourceMeta,
          // The question's topic is the domain its lesson teaches (the
          // lesson's source_key): carried at seed time so a rebuild keeps it.
          lesson.source_key || null,
        );
        qCount++;
      }
    });
  });
  return { cid, qCount };
}

export function seedDatabase({ force = false } = {}) {
  getDb();
  const existing = get('SELECT COUNT(*) AS n FROM courses').n;
  if (existing > 0 && !force) {
    topUp();
    return summary();
  }

  const STUDY_PLAN = read('STUDY_PLAN');
  const ENRICH = read('SECTION_ENRICHMENTS');
  const LABS = read('MODULE_LAB_PLAYBOOKS');
  const CATALOG = read('MICROSOFT_EXAM_CATALOG');
  const VIDEOS = read('YOUTUBE_VIDEOS');
  const FLASHCARDS = read('EXAM_TRAP_FLASHCARDS');
  const CASES = read('PEARSON_CASE_STUDIES');
  const BOOKLETS = read('SCENARIO_BOOKLETS').booklets || [];
  const EXAM_DOMAINS = read('EXAM_DOMAINS');
  const HABITS = read('DAILY_HABITS');
  const COURSE_DEFS = readCourseDefs();
  const SITE = readOptional('SITE_SETTINGS');

  tx(() => {
    if (force) {
      for (const t of ['habit_logs', 'habits', 'exam_domains', 'flashcard_reviews', 'task_progress',
        'quiz_attempts', 'lesson_progress', 'enrollments', 'activity', 'lesson_labs', 'lesson_tasks',
        'questions', 'lessons', 'modules', 'case_studies', 'flashcards', 'courses', 'exams']) {
        run(`DELETE FROM ${t}`);
      }
      run("DELETE FROM sqlite_sequence WHERE name IN ('courses','modules','lessons','lesson_tasks','lesson_labs','questions','flashcards','case_studies','exam_domains')");
    }

    // ---- exams ----
    // `registered: false` marks a catalogue entry that is deliberately not in
    // the exam registry: an alias of an exam that is listed under another id
    // (CCNA-200-301 -> CCNA) or a superseded entry (AI-900 -> MS-AI-901). Its
    // course file may still name it; resolveExam then yields no exam, which is
    // what the live site shows. Skipping it here keeps a rebuild in step with
    // the registry instead of re-adding a duplicate.
    let examPosition = 0;
    CATALOG.forEach((e) => {
      if (e.registered === false) return;
      // `passing_scale` is inserted because the catalogue carries it (84
      // entries) and a rebuild that dropped it silently reset the scale the
      // pass mark is reported on. `item_types`, `exam_url` and
      // `scenario_share` are NOT in the catalogue: they come from the
      // blueprint of record and are applied by
      // tools/apply-exam-logistics.mjs, which seed/rebuild.mjs runs as a
      // step after this import. Nothing here may guess any of them.
      run(
        `INSERT OR REPLACE INTO exams(id, short_code, name, level, workload_hours, passing_score, description, badge_class, position, status, retires_on, successor, vendor, item_count, duration_minutes, passing_scale)
         VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        e.id, e.shortCode || e.code || e.id, e.name || e.code || e.id, e.level || null,
        e.workloadHours ?? null, e.passingScore ?? null, e.description || '', e.badgeClass || null, examPosition++,
        e.status || 'current', e.retiresOn || null, e.successor || null, e.vendor || 'Other',
        e.itemCount ?? null, e.durationMinutes ?? null, e.passingScale ?? null,
      );
    });
    const examIds = new Set(CATALOG.filter((e) => e.registered !== false).map((e) => e.id));
    const examIdByCode = new Map();
    for (const e of CATALOG) {
      examIdByCode.set(String(e.id).toLowerCase(), e.id);
      if (e.shortCode) examIdByCode.set(String(e.shortCode).toLowerCase(), e.id);
      if (e.code) examIdByCode.set(String(e.code).toLowerCase(), e.id);
    }
    const resolveExam = (code) => {
      if (!code) return null;
      const id = examIdByCode.get(String(code).toLowerCase());
      return id && examIds.has(id) ? id : null;
    };

    // Generic importer (defined at module scope) bound to this database's exam resolver.
    const importCourse = (def, position, sourceMeta) => importCourseDef(def, position, resolveExam, sourceMeta);

    // ---- the master course built from the 7-day plan ----
    // The multi-track suite is hidden on the live site: it is a collected
    // revision path, not an exam a learner sits, so it is not offered in the
    // catalogue. `seed/raw/SITE_SETTINGS.json` records that decision so a
    // rebuild does not put it back on the shelf. Missing setting = published.
    const master = CATALOG.find((e) => e.id === 'ALL') || CATALOG[0];
    const masterPublished = SITE.masterCoursePublished === 0 ? 0 : 1;
    const courseInfo = run(
      `INSERT INTO courses(slug, exam_id, title, summary, description, published, position)
       VALUES(?, ?, ?, ?, ?, ?, 0)`,
      'security-enterprise-admin-suite',
      master ? master.id : null,
      master ? `${master.name}` : 'Microsoft Certification Track',
      'Structured, hands-on preparation across the Microsoft identity, security and modern-workplace exams.',
      master ? master.description : '',
      masterPublished,
    );
    const courseId = Number(courseInfo.lastInsertRowid);

    // ---- modules (days) + lessons (sections) ----
    let questionCount = 0;
    for (const day of STUDY_PLAN) {
      const modInfo = run(
        'INSERT INTO modules(course_id, position, title, summary) VALUES(?, ?, ?, ?)',
        courseId, day.day, `Day ${day.day}: ${day.shortTitle || day.title}`, day.strategy || '',
      );
      const moduleId = Number(modInfo.lastInsertRowid);

      day.sections.forEach((section, si) => {
        const enrich = ENRICH[section.id] || {};
        const lab = LABS[section.id];
        const videoKey = (enrich.sectionVideos || []).map((k) => VIDEOS[k]).find((v) => v && v.url);
        const topicContent = (enrich.topicDetails || [])
          .map((t) => t && t.explanation)
          .filter(Boolean)
          .join('\n\n');

        const lessonInfo = run(
          `INSERT INTO lessons(module_id, source_key, position, title, overview, content, video_url, doc_url, doc_label, est_minutes, interview)
           VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          moduleId, section.id || null, si + 1, section.title,
          enrich.sectionOverview || '',
          topicContent,
          videoKey ? videoKey.url : null,
          section.docUrl || null,
          section.docLabel || null,
          section.hours ? Math.round(section.hours * 60) : null,
          JSON.stringify(Array.isArray(enrich.interview) ? enrich.interview : []),
        );
        const lessonId = Number(lessonInfo.lastInsertRowid);

        (section.tasks || []).forEach((text, ti) => {
          run('INSERT INTO lesson_tasks(lesson_id, position, text) VALUES(?, ?, ?)', lessonId, ti + 1, text);
        });

        if (lab && (lab.code || lab.labTitle)) {
          run(
            'INSERT INTO lesson_labs(lesson_id, title, shell_type, arch_flow, code, output) VALUES(?, ?, ?, ?, ?, ?)',
            lessonId, lab.labTitle || '', lab.shellType || null,
            JSON.stringify(lab.archFlow || []), lab.code || null, lab.output || null,
          );
        }

        let position = 1;
        const sectionWhere = `study section "${section.id || section.title || '?'}"`;
        for (const q of section.quiz || []) {
          const { prompt, options, correct, difficulty } = checkedQuestion(q, `${sectionWhere} quiz`);
          const reasons = (enrich.existingQuizReasons || {})[q.id];
          run(
            `INSERT INTO questions(lesson_id, position, prompt, options, correct_index, difficulty, explanation, option_reasons, source, topic)
             VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            lessonId, position++, prompt, JSON.stringify(options), correct, difficulty,
            reasonText(reasons, correct) || q.explanation || '', reasonList(reasons, options.length),
            // The question's topic is its lesson's domain (section.id is the
            // lesson's source_key): carried so a rebuild keeps it.
            'core', section.id || null,
          );
          questionCount++;
        }
        for (const q of enrich.extraQuiz || []) {
          const { prompt, options, correct, difficulty } = checkedQuestion(q, `${sectionWhere} extra quiz`);
          run(
            `INSERT INTO questions(lesson_id, position, prompt, options, correct_index, difficulty, explanation, option_reasons, source, topic)
             VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            lessonId, position++, prompt, JSON.stringify(options), correct, difficulty, q.explanation || '',
            reasonList(q.optionReasons, options.length),
            'extra', section.id || null,
          );
          questionCount++;
        }
      });
    }

    // ---- additional hand-authored courses (multi-exam expansion) ----
    COURSE_DEFS.forEach((def, i) => {
      if (get('SELECT id FROM courses WHERE slug = ?', def.slug)) return;
      importCourse(def, i + 1, def.source || 'authored');
    });

    // ---- exam domains (maps study sections to readiness buckets) ----
    {
      const perExam = new Map();
      EXAM_DOMAINS.forEach((d) => {
        const examId = resolveExam(d.exam);
        if (!examId) return;
        const pos = perExam.get(examId) || 0;
        perExam.set(examId, pos + 1);
        run(
          'INSERT INTO exam_domains(exam_id, label, weight, sections, position) VALUES(?, ?, ?, ?, ?)',
          examId, d.label, d.weight || null, JSON.stringify(d.sections || []), pos,
        );
      });
    }

    // ---- domains for exams that have no authored blueprint rows ----
    // Without a domain row the readiness verdict has no breakdown and the
    // domain bars are empty - for most of the catalogue. A course's modules are
    // its study structure, so one domain per module (skipping a module whose
    // lessons only repeat keys an earlier module already covers, like a
    // "Depth (Part 2)" companion) is an honest fallback. The weight stays null:
    // an even split would pretend to be the vendor's blueprint.
    {
      const have = new Set(all('SELECT DISTINCT exam_id FROM exam_domains').map((r) => r.exam_id));
      for (const course of all('SELECT id, exam_id FROM courses WHERE exam_id IS NOT NULL AND published = 1 ORDER BY id')) {
        if (have.has(course.exam_id)) continue;
        const modules = all('SELECT id, title FROM modules WHERE course_id = ? ORDER BY position, id', course.id);
        const usedKeys = new Set();
        let position = 0;
        for (const m of modules) {
          const keys = all('SELECT source_key FROM lessons WHERE module_id = ? AND source_key IS NOT NULL ORDER BY position, id', m.id)
            .map((r) => r.source_key);
          const fresh = [...new Set(keys.filter((k) => !usedKeys.has(k)))];
          if (!fresh.length) continue;
          for (const k of fresh) usedKeys.add(k);
          run('INSERT INTO exam_domains(exam_id, label, weight, sections, position) VALUES(?, ?, NULL, ?, ?)',
            course.exam_id, m.title, JSON.stringify(fresh), position);
          position += 1;
        }
        if (position) have.add(course.exam_id);
      }
    }

    // ---- daily habits (retention rituals that feed the streak chart) ----
    HABITS.forEach((h, i) => {
      run('INSERT OR REPLACE INTO habits(id, name, description, position) VALUES(?, ?, ?, ?)',
        h.id, h.name, h.description || h.desc || '', i);
    });

    // ---- flashcards ----
    // The curated traps first, then the cards derived from every lesson's Key
    // terms / Common mistakes sections. The derivation is shared with
    // tools/build-flashcards.mjs, so a fresh install and a rebuilt deck agree.
    {
      const seen = new Set();
      const insertCard = (examId, category, front, back) => {
        if (!examId || !front) return;
        const key = `${examId}|${category || ''}|${front}`;
        if (seen.has(key)) return;
        seen.add(key);
        run('INSERT INTO flashcards(exam_id, category, front, back) VALUES(?, ?, ?, ?)',
          examId, category || '', front, back || '');
      };
      for (const f of FLASHCARDS) insertCard(resolveExam(f.exam), f.category, f.q || f.front, f.a || f.back);
      for (const c of deriveFlashcards()) insertCard(resolveExam(c.exam_id), c.category, c.front, c.back);
    }

    // ---- case studies ----
    CASES.forEach((c, i) => {
      run('INSERT INTO case_studies(exam_id, title, tabs, questions, position) VALUES(?, ?, ?, ?, ?)',
        resolveExam(c.exam), c.title || `Case study ${i + 1}`,
        JSON.stringify(c.tabs || []), JSON.stringify(c.questions || []), i);
    });

    // ---- shared scenario booklets ----
    // A booklet is a multi-document project pack followed by questions that
    // cannot be answered without it. It lives in the same table as a case
    // study because the simulator and the review renderer are the same, but
    // it is listed and metered separately (first booklet per exam free).
    BOOKLETS.forEach((b, i) => {
      run(
        `INSERT INTO case_studies(exam_id, title, tabs, questions, position, kind, intro, pass_pct, default_minutes)
         VALUES(?, ?, ?, ?, ?, 'booklet', ?, ?, ?)`,
        resolveExam(b.exam), b.title || `Scenario booklet ${i + 1}`,
        JSON.stringify(b.tabs || []), JSON.stringify(b.questions || []), i,
        b.intro || '', Number.isFinite(b.passPct) ? b.passPct : 60,
        Number.isFinite(b.defaultMinutes) ? b.defaultMinutes : 45,
      );
    });

    setMeta('seeded_at', new Date().toISOString());
    setMeta('content_source', 'Microsoft certification sprint plan (original single-file LMS)');
  });

  return summary();
}

// Additive upgrade for databases seeded before domains/habits existed. Never deletes.
function topUp() {
  const { EXAM_DOMAINS, HABITS, STUDY_PLAN, CATALOG, BOOKLETS } = readRaw();
  const examIdByCode = new Map();
  for (const e of CATALOG) {
    examIdByCode.set(String(e.id).toLowerCase(), e.id);
    if (e.shortCode) examIdByCode.set(String(e.shortCode).toLowerCase(), e.id);
    if (e.code) examIdByCode.set(String(e.code).toLowerCase(), e.id);
  }
  const examIds = new Set(all('SELECT id FROM exams').map((r) => r.id));
  const resolveExam = (code) => {
    const id = code ? examIdByCode.get(String(code).toLowerCase()) : null;
    return id && examIds.has(id) ? id : null;
  };

  tx(() => {
    if (get('SELECT COUNT(*) AS n FROM habits').n === 0) {
      HABITS.forEach((h, i) => run(
        'INSERT OR REPLACE INTO habits(id, name, description, position) VALUES(?, ?, ?, ?)',
        h.id, h.name, h.description || h.desc || '', i,
      ));
    }
    // Insert any exam-domain rows missing from this database (matched by
    // exam + label so later additions apply without wiping anything).
    {
      const have = new Set(all("SELECT exam_id || '|' || label AS k FROM exam_domains").map((r) => r.k));
      const perExam = new Map(all('SELECT exam_id, COUNT(*) AS n FROM exam_domains GROUP BY exam_id').map((r) => [r.exam_id, r.n]));
      // An exam that already has ANY domain rows keeps them — the rebuilt
      // blueprint sources (EXAM_CONTRACTS.*) produced different labels than
      // this legacy file, and re-adding this file created a duplicate set.
      // This legacy fallback only fills exams that have no domains at all.
      const hasAny = new Set(all('SELECT DISTINCT exam_id FROM exam_domains').map((r) => r.exam_id));
      for (const d of EXAM_DOMAINS) {
        const examId = resolveExam(d.exam);
        if (!examId) continue;
        if (hasAny.has(examId)) continue;
        if (have.has(`${examId}|${d.label}`)) continue;
        const pos = perExam.get(examId) || 0;
        perExam.set(examId, pos + 1);
        run('INSERT INTO exam_domains(exam_id, label, weight, sections, position) VALUES(?, ?, ?, ?, ?)',
          examId, d.label, d.weight || null, JSON.stringify(d.sections || []), pos);
      }
    }
    // Backfill lesson source keys so domains can map to lessons.
    const titleToKey = new Map();
    for (const day of STUDY_PLAN) for (const s of day.sections) if (s.title) titleToKey.set(s.title, s.id);
    const missing = all(
      `SELECT l.id, l.title FROM lessons l JOIN modules m ON m.id = l.module_id
        WHERE l.source_key IS NULL`);
    for (const l of missing) {
      const key = titleToKey.get(l.title);
      if (key) run('UPDATE lessons SET source_key = ? WHERE id = ?', key, l.id);
    }
    // Backfill source keys for hand-authored courses, matched by slug +
    // module/lesson position (titles may be edited by admins, positions are stable).
    for (const def of readCourseDefs()) {
      const course = get('SELECT id FROM courses WHERE slug = ?', def.slug);
      if (!course) continue;
      const mods = all('SELECT id FROM modules WHERE course_id = ? ORDER BY position, id', course.id);
      (def.modules || []).forEach((m, mi) => {
        const moduleId = mods[mi]?.id;
        if (!moduleId) return;
        const lessons = all('SELECT id FROM lessons WHERE module_id = ? ORDER BY position, id', moduleId);
        ((m.lessons || [])).forEach((lesson, li) => {
          if (lesson.source_key && lessons[li]) {
            run('UPDATE lessons SET source_key = ? WHERE id = ? AND source_key IS NULL', lesson.source_key, lessons[li].id);
          }
        });
      });
    }

    // Add any scenario booklet this database has not seen. Matched by title so
    // a re-run is a no-op and an edited booklet is never silently replaced.
    for (const [i, b] of BOOKLETS.entries()) {
      const examId = resolveExam(b.exam);
      if (!examId) continue;
      if (get("SELECT id FROM case_studies WHERE kind = 'booklet' AND title = ?", b.title)) continue;
      run(
        `INSERT INTO case_studies(exam_id, title, tabs, questions, position, kind, intro, pass_pct, default_minutes)
         VALUES(?, ?, ?, ?, ?, 'booklet', ?, ?, ?)`,
        examId, b.title, JSON.stringify(b.tabs || []), JSON.stringify(b.questions || []), i,
        b.intro || '', Number.isFinite(b.passPct) ? b.passPct : 60,
        Number.isFinite(b.defaultMinutes) ? b.defaultMinutes : 45,
      );
    }
  });

  // Add newly authored course files (additive: existing progress is untouched).
  const defs = readCourseDefs();
  if (defs.length) {
    tx(() => {
      let position = get('SELECT COALESCE(MAX(position), 0) AS p FROM courses').p;
      for (const def of defs) {
        if (get('SELECT id FROM courses WHERE slug = ?', def.slug)) continue;
        position += 1;
        importCourseDef(def, position, resolveExam, def.source || 'authored');
      }
    });
  }
}

function readRaw() {
  return {
    STUDY_PLAN: read('STUDY_PLAN'),
    EXAM_DOMAINS: read('EXAM_DOMAINS'),
    HABITS: read('DAILY_HABITS'),
    CATALOG: read('MICROSOFT_EXAM_CATALOG'),
    BOOKLETS: read('SCENARIO_BOOKLETS').booklets || [],
  };
}

function summary() {
  const q = (sql) => get(sql).n;
  return {
    exams: q('SELECT COUNT(*) AS n FROM exams'),
    courses: q('SELECT COUNT(*) AS n FROM courses'),
    modules: q('SELECT COUNT(*) AS n FROM modules'),
    lessons: q('SELECT COUNT(*) AS n FROM lessons'),
    tasks: q('SELECT COUNT(*) AS n FROM lesson_tasks'),
    labs: q('SELECT COUNT(*) AS n FROM lesson_labs'),
    questions: q('SELECT COUNT(*) AS n FROM questions'),
    flashcards: q('SELECT COUNT(*) AS n FROM flashcards'),
    caseStudies: q('SELECT COUNT(*) AS n FROM case_studies'),
    domains: q('SELECT COUNT(*) AS n FROM exam_domains'),
    habits: q('SELECT COUNT(*) AS n FROM habits'),
    users: q('SELECT COUNT(*) AS n FROM users'),
  };
}

// ---- CLI ----
const invokedDirectly = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedDirectly) {
  const args = process.argv.slice(2);
  if (args.includes('--check')) {
    console.log('Seed status:', summary());
  } else {
    const force = args.includes('--force') || args.includes('--reset');
    const stats = seedDatabase({ force });
    console.log(force ? 'Database re-seeded.' : 'Seed ensured.');
    console.table(stats);
  }
}
