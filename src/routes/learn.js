// Lesson player: content, task checklist, lab playbook, notes and completion.

import { currentUser, requireUser } from '../auth.js';
import { logActivity, logEvent, run } from '../db.js';
import {
  activitySeries, attemptSummary, courseTree, findFlashcard, getLesson, getLessonProgress, isEnrolled, lessonLab, lessonQuestions,
  lessonTasks, relatedQuestions, reviewFlashcard, siblingLessons, taskProgressMap,
} from '../queries.js';
import { escapeHtml, redirect, renderText, sendHtml, youtubeEmbed } from '../util.js';
import { badge, emptyState, flashBlock, layout, progressBar, assetVersion } from '../views.js';
import { focusTimer, conceptDiagram, nextLessonCard, relatedQuestions as relatedQuestionsHtml } from '../components.js';
import { cardCategory, parseCommonMistakes, parseKeyTerms } from '../terms.js';
import { examIsBookable } from '../booking.js';
import { feedbackForm } from '../components.js';

// Give every heading in the rendered lesson an id, and collect them so the
// page can show where the reader is.
function withAnchors(html) {
  const items = [];
  let n = 0;
  const out = String(html).replace(/<h([23])>([\s\S]*?)<\/h\1>/gi, (m, level, inner) => {
    n += 1;
    const id = `sec-${n}`;
    const text = String(inner).replace(/<[^>]+>/g, '').trim();
    items.push({ id, level: Number(level), text });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  return { html: out, items };
}
// The contract is a summary of the checklist, so it is cut to its first
// clause. The full instruction stays in the checklist further down.
function shortenTask(text) {
  const s = String(text || '').trim();
  // Cut at the first ", <gerund>" or ", then" - that is where the
  // instruction starts doing the work rather than naming it.
  const m = s.match(/^(.*?),\s+(then\b|\w+ing\b)/i);
  const cut = m ? m[1] : s.split(/,\s+and\s+/i)[0];
  const clipped = cut.length > 96 ? `${cut.slice(0, 93).replace(/[\s,.]+$/, '')}...` : cut;
  return clipped;
}

// The definition of a term, as the lesson already states it.
function definitionInContent(content, term) {
  const text = String(content || '');
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = text.match(new RegExp(`\\*\\*${escaped}\\*\\*\\s*[-–—:]\\s*([^\\n]+)`, 'i'));
  return m ? m[1].trim() : null;
}

// A flashcard for a term the deck does not have yet.
function createFlashcard(examId, category, term, definition) {
  const front = `What is ${term}?`;
  const existing = findFlashcard(examId, category, term);
  if (existing) return existing.id;
  const info = run(
    'INSERT INTO flashcards(exam_id, category, front, back) VALUES(?, ?, ?, ?)',
    examId, category, front, `${term} - ${definition}`,
  );
  return Number(info.lastInsertRowid);
}

export function registerLearnRoutes(router) {
  router.get('/lessons/:id', (req, res, { params }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lesson = getLesson(Number(params.id));
    if (!lesson) {
      return sendHtml(res, layout({ title: 'Not found', user, content: emptyState('Lesson not found', 'That lesson does not exist.') }), 404);
    }
    if (!isEnrolled(user.id, lesson.course_id)) {
      return sendHtml(res, layout({
        title: lesson.title, user, active: 'library',
        content: emptyState('Not enrolled', `Enroll in "${lesson.course_title}" to open this lesson.`,
          `<a class="btn btn-primary" href="/courses/${encodeURIComponent(lesson.course_slug)}">Go to course</a>`),
      }), 403);
    }

    const tasks = lessonTasks(lesson.id);
    const taskState = taskProgressMap(user.id, lesson.id);
    const lab = lessonLab(lesson.id);
    const questions = lessonQuestions(lesson.id);
    const progress = getLessonProgress(user.id, lesson.id) || { completed: 0, watched_pct: 0, notes: '' };
    const nav = siblingLessons(lesson.id);
    const attempt = questions.length ? attemptSummary(user.id, lesson.id) : null;
    const url = new URL(req.url, 'http://localhost');

    // The lesson's map: the animated diagram sits between the overview and
    // the reading. Steps come from the lab's architecture flow where a lab
    // exists, otherwise from the lesson's own checklist — ordered material,
    // never from thin air.
    const archFlow = (() => {
      try {
        const parsed = JSON.parse(lab?.arch_flow || '[]');
        return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
      } catch { return []; }
    })();
    const conceptMap = conceptDiagram(
      archFlow.length >= 3 ? archFlow : tasks.map((t) => t.text),
      archFlow.length >= 3 ? 'System map' : 'How this lesson fits together',
    );

    const taskList = tasks.length ? `
      <section class="panel">
        <h2>Checklist</h2>
        <ul class="task-list">
          ${tasks.map((t) => {
            const done = taskState.get(t.id);
            return `<li class="task${done ? ' is-done' : ''}">
              <label><input type="checkbox" class="task-check" data-task-id="${t.id}" ${done ? 'checked' : ''}> <span>${escapeHtml(t.text)}</span></label>
            </li>`;
          }).join('\n')}
        </ul>
        <p class="muted small" id="taskSummary"></p>
      </section>` : '';

    // Optional panels are collapsed by default. Five panels of equal visual
    // weight meant the learner scrolled past everything to reach the check;
    // now the label says what is inside, so opening one is a choice.
    // The walkthrough is the lesson's media, not an optional extra, so it
    // opens. The lab, the interview prep and the reference are the optional
    // parts, and they stay closed.
    const disclosure = (title, preview, body, open = false) => `
      <details class="panel disclosure"${open ? ' open' : ''}>
        <summary>
          <span class="disclosure-title">${escapeHtml(title)}</span>
          ${preview ? `<span class="muted small">${escapeHtml(preview)}</span>` : ''}
        </summary>
        <div class="disclosure-body">${body}</div>
      </details>`;

    const library = lesson.doc_url ? disclosure(
      'Reference',
      lesson.doc_label || 'vendor documentation',
      `<p><a href="${escapeHtml(lesson.doc_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lesson.doc_label || lesson.doc_url)}</a></p>`,
    ) : '';

    const embed = youtubeEmbed(lesson.video_url);
    // The walkthrough. It is a card near the top of the lesson with the
    // video's own thumbnail, so a learner can see that there is a walkthrough
    // before they commit to the reading - and the player only loads when
    // they ask for it, so the page stays quick.
    // Once the learner marks it watched it collapses to a compact thumbnail
    // row, so it stops being the biggest block on a long mobile lesson.
    const watched = (progress.watched_pct || 0) >= 100;
    const video = lesson.video_url ? `
      <div class="video-slot" id="videoSlot">
      <section class="panel video-card${watched ? ' is-watched' : ''}" id="videoCard">
        <div class="video-card-header">
          <div class="video-card-title-group">
            <span class="video-badge-icon" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>
            </span>
            <h2 class="video-card-title">Walkthrough</h2>
            ${lesson.video_duration ? `<span class="video-duration-pill">${Math.round(lesson.video_duration / 60)} min</span>` : ''}
          </div>
          <div class="video-card-actions">
            <button type="button" class="video-theater-btn" id="videoTheaterBtn" title="Toggle theater mode (expand full width)" aria-label="Toggle theater mode">
              <svg class="theater-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
              <span class="theater-btn-text">Theater</span>
            </button>
            <a href="${escapeHtml(lesson.video_url)}" target="_blank" rel="noopener noreferrer" class="video-yt-link" title="Open on YouTube in new tab" aria-label="Watch on YouTube">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
          </div>
        </div>
        <div class="video-thumb" data-video-id="${escapeHtml((lesson.video_id || (lesson.video_url.match(/v=([A-Za-z0-9_-]{6,20})/) || [])[1] || ''))}"
             data-embed="${escapeHtml(embed || '')}"
             style="background-image:url('https://i.ytimg.com/vi/${escapeHtml((lesson.video_url.match(/v=([A-Za-z0-9_-]{6,20})/) || [])[1] || '')}/hqdefault.jpg')"
             role="button" tabindex="0"
             aria-label="Play the walkthrough: ${escapeHtml(lesson.video_title || 'video')}">
          <span class="video-play" aria-hidden="true"></span>
        </div>
        <p class="video-caption">
          <strong>${escapeHtml(lesson.video_title || 'Walkthrough video')}</strong>
          ${lesson.video_channel ? `<span class="muted small"> &middot; ${escapeHtml(lesson.video_channel)}</span>` : ''}
          ${lesson.video_duration ? `<span class="muted small"> &middot; ${Math.round(lesson.video_duration / 60)} min</span>` : ''}
        </p>
        <p class="muted small">The text below is the reference; the video is the same material shown. <a href="${escapeHtml(lesson.video_url)}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a></p>
      </section>
      </div>` : '';

    // "Try it first": the two key terms a learner is most likely to meet cold.
    // Answering before reading is what makes the reading stick, and the
    // answer the learner gives decides when the term comes back in Recall.
    const keyTerms = parseKeyTerms(lesson.content);
    const warmup = keyTerms.length ? `
      <section class="panel warmup" id="warmup">
        <h2>Try it first</h2>
        <p class="muted">Two terms from this lesson, before the reading. Write what you think each one means, then open the answer. You will not get this right by guessing - that is the point. What you find here is what comes back to you in <a href="/flashcards">Recall</a>.</p>
        ${keyTerms.slice(0, 2).map((t) => `
          <details class="term-card">
            <summary><strong>${escapeHtml(t.term)}</strong></summary>
            <div class="term-body">
              <p><label class="muted small" for="guess-${escapeHtml(t.term.replace(/[^a-z0-9]+/gi, '-'))}">Your guess, in one line (optional, but it makes the answer stick):</label></p>
              <textarea id="guess-${escapeHtml(t.term.replace(/[^a-z0-9]+/gi, '-'))}" name="guess" rows="2" placeholder="In your own words..."></textarea>
              <p class="term-answer"><strong>${escapeHtml(t.term)}</strong> &mdash; ${escapeHtml(t.definition)}</p>
              <form method="post" action="/lessons/${lesson.id}/term-check" class="term-rating">
                <input type="hidden" name="term" value="${escapeHtml(t.term)}">
                <input type="hidden" name="next" value="/lessons/${lesson.id}">
                <button class="btn btn-ghost btn-small" type="submit" name="grade" value="0" title="Never met this concept before">❓ New to me</button>
                <button class="btn btn-ghost btn-small" type="submit" name="grade" value="1" title="Vaguely familiar or partial guess">🌓 Fuzzy guess</button>
                <button class="btn btn-ghost btn-small" type="submit" name="grade" value="3" title="Confidently knew definition">🎯 Spot on</button>
              </form>
            </div>
          </details>`).join('\n')}
      </section>` : '';

    const labHtml = lab ? disclosure(
      'Lab playbook',
      lab.title || 'hands-on walkthrough',
      `${lab.arch_flow ? `<div class="chip-row">${JSON.parse(lab.arch_flow || '[]').map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join('<span class="chip-arrow">→</span>')}</div>` : ''}
       ${lab.code ? `<pre class="code"><code>${escapeHtml(lab.code)}</code></pre>` : ''}
       ${lab.output ? `<details class="output"><summary>Expected output</summary><pre class="code"><code>${escapeHtml(lab.output)}</code></pre></details>` : ''}
       ${lab.code ? `
       <div class="lab-sandbox" data-sandbox="${escapeHtml(JSON.stringify({ code: lab.code, output: lab.output || '' }))}">
         <details class="sandbox-disclosure">
           <summary><span class="disclosure-title">Practice sandbox</span><span class="muted small">type this lab&rsquo;s commands &mdash; a practice terminal, not a real tenant</span></summary>
           <div class="disclosure-body">
             <p class="muted small">This is a simulation for rehearsal only. It runs nothing and connects nowhere; it recognises the commands in the playbook above and shows the expected output. Use it to build muscle memory before you run the real thing in your own subscription.</p>
             <div class="sandbox-term" role="application" aria-label="Practice terminal">
               <div class="sandbox-screen" aria-live="polite"></div>
               <input class="sandbox-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type a command from the playbook, e.g. az group list" aria-label="Terminal input">
             </div>
             <p class="muted small sandbox-hint">Tip: press <kbd>Tab</kbd> to complete a recognised command.</p>
           </div>
         </details>
       </div>` : ''}`,
    ) : '';

    // Interview prep: the same subdomain, asked the way an interviewer asks it.
    // Stored as JSON on the lesson; a parse failure shows nothing rather than a
    // broken panel.
    const interviewItems = (() => {
      try {
        const parsed = JSON.parse(lesson.interview || '[]');
        return Array.isArray(parsed) ? parsed.filter((x) => x && (x.q || x.a)) : [];
      } catch { return []; }
    })();
    const interviewPanel = interviewItems.length ? disclosure(
      'Interview prep',
      `${interviewItems.length} question${interviewItems.length === 1 ? '' : 's'} an interviewer asks on this topic`,
      `<p class="muted small">Answer out loud before you open each one.</p>
       <ol class="interview-list">
         ${interviewItems.map((item) => `<li class="interview-item">
           <div class="interview-q prose">${renderText(item.q || '')}</div>
           <details class="interview-a">
             <summary>Show a strong answer</summary>
             <div class="prose">${renderText(item.a || '')}</div>
             ${item.why ? `<p class="muted small">What they are testing: ${escapeHtml(item.why)}</p>` : ''}
           </details>
         </li>`).join('\n')}
       </ol>`,
    ) : '';

    // One next action. The page used to offer a pomodoro, a completion
    // button, a video slider, a quiz button, a next-lesson card and a
    // previous button - all equal weight, none of them "the next thing".
    // This strip is the one thing to do, and it changes with the state.
    const nextAction = (() => {
      if (questions.length) {
        if (!attempt || !attempt.attempts) {
          return { href: `/lessons/${lesson.id}/quiz`, label: `Check yourself - ${questions.length} questions`, kind: 'primary' };
        }
        // attemptSummary returns { attempts, best, total } - there is no "score"
        // on it, so this line read undefined and the "you missed N" line
        // never fired.
        const pct = attempt.total ? (attempt.best / attempt.total) * 100 : 0;
        if (pct < 70) {
          return { href: `/lessons/${lesson.id}/quiz`, label: `Retake - ${attempt.total - attempt.best} to fix`, kind: 'primary' };
        }
      }
      if (nav.next) {
        return { href: `/lessons/${nav.next.id}`, label: `Next: ${nav.next.title}`, kind: 'primary' };
      }
      // The last lesson of the course. The next thing to do is not to read
      // another page here - it is to book the exam. The link goes to the
      // course page's booking panel rather than straight to the provider, so
      // the click is only counted when the learner actually books.
      if (examIsBookable(lesson.exam_id)) {
        return { href: `/courses/${encodeURIComponent(lesson.course_slug)}#book-exam`, label: 'Book the exam', kind: 'primary' };
      }
      if (questions.length) {
        return { href: `/lessons/${lesson.id}/quiz`, label: 'Retake the check', kind: 'ghost' };
      }
      return { href: `/courses/${encodeURIComponent(lesson.course_slug)}`, label: 'Back to the course', kind: 'ghost' };
    })();

    const actionStrip = `
      <div class="next-action">
        <a class="btn btn-${nextAction.kind === 'primary' ? 'primary' : 'ghost'}" href="${nextAction.href}">${escapeHtml(nextAction.label)}</a>
      </div>`;

    // The lesson's contract, shown before the reading: what the learner is
    // about to be able to do. It is derived from the checklist, so it is
    // always the real work, never a promise the page cannot keep - and it is
    // shortened, because the contract is a summary and the checklist below
    // holds the full instruction.
    const contract = tasks.length ? `
      <section class="panel lesson-contract">
        <h2>In this lesson you will</h2>
        <ul class="contract-list">
          ${tasks.slice(0, 4).map((t) => `<li>${escapeHtml(shortenTask(t.text))}</li>`).join('\n')}
        </ul>
      </section>` : '';

    // The check comes straight after the reading. Retrieval practice works
    // best while the material is still warm, and it was the only panel with
    // feedback attached - it should not be the last thing on the page.
    const quizPanel = questions.length ? `
      <section class="panel quiz-cta">
        <h2>Check yourself</h2>
        <p class="muted">${questions.length} question${questions.length === 1 ? '' : 's'} on this lesson${attempt && attempt.attempts ? ` · best ${attempt.best}/${attempt.total || questions.length} over ${attempt.attempts} attempt${attempt.attempts === 1 ? '' : 's'}` : ' · not attempted yet'}. Each one explains why the other answers are wrong.</p>
        <a class="btn btn-primary" href="/lessons/${lesson.id}/quiz">${attempt && attempt.attempts ? 'Retake the check' : `Start the ${questions.length}-question check`}</a>
      </section>` : '';

    // Trap Buster: Refutational learning. Confront common misconceptions and distractors
    // before the candidate attempts the knowledge check.
    const commonMistakes = parseCommonMistakes(lesson.content);
    const trapBuster = commonMistakes.length ? `
      <section class="panel trap-buster" id="traps">
        <div class="trap-header">
          <span class="trap-badge">Trap Buster</span>
          <h2>Common exam traps & misconceptions</h2>
        </div>
        <p class="muted small">Certification questions are engineered to catch candidates who confuse these concepts. Confront the misconception before you check yourself:</p>
        <div class="trap-cards">
          ${commonMistakes.slice(0, 3).map((m, idx) => `
            <details class="trap-card">
              <summary>
                <span class="trap-icon" aria-hidden="true">⚠️</span>
                <span><strong>Trap ${idx + 1}:</strong> ${escapeHtml(m.term)}</span>
              </summary>
              <div class="trap-body">
                <div class="trap-reality">
                  <span class="reality-label">The Reality:</span>
                  <p>${escapeHtml(m.definition)}</p>
                </div>
              </div>
            </details>`).join('\n')}
        </div>
      </section>` : '';

    // FIX 7: Related questions from the same course
    const related = relatedQuestions(lesson.course_id, lesson.id, 3);
    const relatedHtml = related.length ? relatedQuestionsHtml(related) : '';

    // FIX 7: Next lesson preview
    const nextPreview = nav.next ? nextLessonCard({ ...nav.next, module_title: lesson.module_title }) : '';

    // The lesson's own outline, in the sidebar, with the section the reader
    // is in highlighted. A learner who is two thirds of the way down a long
    // lesson should be able to see that at a glance, and jump.
    const rendered = lesson.content ? withAnchors(renderText(lesson.content)) : { html: '', items: [] };
    const outline = rendered.items.length ? `
      <div class="panel lesson-outline">
        <h2>In this lesson</h2>
        <ol class="outline-list">
          ${rendered.items.map((i) => `<li class="outline-item level-${i.level}"><a href="#${i.id}" data-outline="${i.id}">${escapeHtml(i.text)}</a></li>`).join('\n')}
        </ol>
      </div>` : '';
    // The study notes: the exam-facing facts, in one place, for revision.
    const notesPanel = lesson.notes && String(lesson.notes).trim() ? `
      <section class="panel study-notes">
        <h2>Study notes</h2>
        <p class="muted small">The facts this lesson is responsible for - the ones the exam will ask about.</p>
        <ul>${String(lesson.notes).split('\n').filter((l) => l.trim()).map((l) => `<li>${renderText(l.replace(/^\s*[-*]\s*/, ''))}</li>`).join('\n')}</ul>
      </section>` : '';

    // The course contents, as a menu in the top bar. It lives there rather
    // than in the sidebar because the sidebar scrolls with the lesson: a
    // reader who was halfway down the text had to scroll back up to find it.
    const tree = courseTree(lesson.course_id, user.id);
    const contentsMenu = tree.length ? `
      <details class="topbar-contents">
        <summary class="topbar-contents-btn" aria-label="Course contents">Contents</summary>
        <div class="topbar-contents-panel">
          <div class="topbar-contents-title">${escapeHtml(lesson.course_title)}</div>
          ${tree.map((m) => `
            <div class="contents-module">
              <div class="contents-module-title">${escapeHtml(m.title)}</div>
              ${(m.lessons || []).map((l) => `<a class="contents-lesson${l.id === lesson.id ? ' is-current' : ''}${l.completed ? ' is-done' : ''}" href="/lessons/${l.id}">${escapeHtml(l.title)}</a>`).join('\n')}
            </div>`).join('\n')}
        </div>
      </details>` : '';

    const reportForm = feedbackForm({
    kind: 'lesson',
    targetId: String(lesson.id),
    examId: lesson.exam_id || '',
    label: 'Report a problem with this lesson',
    compact: true,
  });

  const content = `
      <div class="lesson-layout">
        <article class="lesson-main">
          <!-- Tier 1: Outcome & Focus Contract -->
          <header class="lesson-tier-1">
            <div class="lesson-title-row">
              <h1>${escapeHtml(lesson.title)}</h1>
              ${progress.completed ? badge('Completed', 'ok') : badge('In progress', 'neutral')}
            </div>
            <div class="census" style="margin:0.25rem 0 0.85rem;">
              <span class="census-item">Lesson ${nav.index} of ${nav.total}</span>
              ${lesson.est_minutes ? `<span class="census-item"> · ~${lesson.est_minutes} min</span>` : ''}
              ${questions.length ? `<span class="census-item"> · ${questions.length} questions</span>` : ''}
            </div>
            ${flashBlock(url.searchParams.get('ok'), url.searchParams.get('err'))}
            ${contract}
            ${actionStrip}
          </header>

          <!-- Tier 2: The Core Learning Flow (Mental model, Reading & Immediate Knowledge Check) -->
          <div class="lesson-tier-2">
            ${warmup}
            ${lesson.overview ? `<section class="prose" id="overview">${renderText(lesson.overview)}</section>` : ''}
            ${conceptMap}
            ${lesson.content ? `<section class="prose" id="content">${rendered.html}</section>` : ''}
            ${trapBuster}
            ${quizPanel}
          </div>

          <!-- Tier 3: Applied Practice, Media & Disclosures -->
          <div class="lesson-tier-3">
            ${video}
            ${taskList}
            ${notesPanel}
            ${labHtml}
            ${interviewPanel}
            ${library}
            ${relatedHtml}
            ${reportForm}
            <div class="lesson-nav">
              ${nav.prev ? `<a class="btn btn-ghost" href="/lessons/${nav.prev.id}">← ${escapeHtml(nav.prev.title)}</a>` : '<span></span>'}
              ${nav.next ? `<a class="btn btn-ghost" href="/lessons/${nav.next.id}">${escapeHtml(nav.next.title)} →</a>` : '<span></span>'}
            </div>
            ${nextPreview}
          </div>
        </article>
        <aside class="lesson-side is-sticky">
          <div class="video-dock" id="videoDock"></div>
          ${outline}
          <div class="panel">
            <h2>Progress</h2>
            <form method="post" action="/lessons/${lesson.id}/complete">
              <input type="hidden" name="next" value="/lessons/${lesson.id}">
              <button class="btn ${progress.completed ? 'btn-ghost' : 'btn-primary'} btn-block" type="submit">
                ${progress.completed ? 'Mark as not done' : 'Mark complete'}
              </button>
            </form>
            ${lesson.video_url ? `<div class="watch">
              <p class="muted small">Watch it, then mark it. Nothing here measures you - it is your own record.</p>
              <button class="btn btn-ghost btn-small" type="button" id="watchBtn"
                      data-url="/lessons/${lesson.id}/watch"
                      data-pct="${progress.watched_pct || 0}">${progress.watched_pct ? 'Watched' : 'I watched the walkthrough'}</button>
            </div>` : ''}
          </div>
          <div class="panel lesson-notes">
            <h2>My notes</h2>
            <form method="post" action="/lessons/${lesson.id}/notes" class="stack" id="notesForm">
              <input type="hidden" name="next" value="/lessons/${lesson.id}">
              <textarea name="notes" id="lessonNotes" rows="8" placeholder="Your notes, your gotchas, what you want to remember from this lesson." aria-label="Lesson notes">${escapeHtml(progress.notes || '')}</textarea>
              <button class="btn btn-ghost" type="submit">Save notes</button>
              <span class="muted small" id="notesStatus" role="status" aria-live="polite"></span>
            </form>
          </div>
        </aside>
      </div>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

    sendHtml(res, layout({
      title: lesson.title,
      user,
      active: 'library',
      content,
      rail: true,
      contentsMenu,
      // The top bar needs a title on this page: without one it is a blank
      // space where the brand used to be.
      breadcrumbs: `<nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="/courses/${encodeURIComponent(lesson.course_slug)}">${escapeHtml(lesson.course_title)}</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(lesson.module_title)}</span>
      </nav>`,
    }));
  });

  router.post('/tasks/:id/toggle', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const taskId = Number(params.id);
    const done = body.done === true || body.done === 'true' || body.done === '1' ? 1 : 0;
    run(
      `INSERT INTO task_progress(user_id, task_id, done) VALUES(?, ?, ?)
       ON CONFLICT(user_id, task_id) DO UPDATE SET done = excluded.done`,
      user.id, taskId, done,
    );
    if (done) logActivity(user.id, 3);
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, done: !!done }));
  });

  router.post('/lessons/:id/complete', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lessonId = Number(params.id);
    const current = getLessonProgress(user.id, lessonId);
    const next = current && current.completed ? 0 : 1;
    run(
      `INSERT INTO lesson_progress(user_id, lesson_id, completed, updated_at) VALUES(?, ?, ?, datetime('now'))
       ON CONFLICT(user_id, lesson_id) DO UPDATE SET completed = excluded.completed, updated_at = datetime('now')`,
      user.id, lessonId, next,
    );
    if (next) { logActivity(user.id, 10); logEvent(user.id, 'lesson_complete', { lessonId }); }
    redirect(res, safeLessonNext(body.next, lessonId));
  });

  // The learner's own answer to a key term decides when that term comes back
  // in the Recall deck. "I did not know it" puts it back in minutes; "I knew
  // it" pushes it a day out. This is the one place the lesson page writes to
  // the spaced-repetition schedule, and it is what makes the warm-up count.
  router.post('/lessons/:id/term-check', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lessonId = Number(params.id);
    const lesson = getLesson(lessonId);
    if (!lesson) return redirect(res, '/catalog');
    const term = String(body.term || '').trim();
    const rawGrade = Number(body.grade);
    const grade = [0, 1, 3].includes(rawGrade) ? rawGrade : (rawGrade >= 2 ? 3 : 0);
    const card = findFlashcard(lesson.exam_id, cardCategory(lesson.module_title, lesson.title), term);
    if (card) {
      const result = reviewFlashcard(user.id, card.id, grade);
      logActivity(user.id, 1);
      const msg = grade === 3
        ? `Noted: Spot on! "${term}" scheduled for maintenance recall in ${result.dueAt ? new Date(result.dueAt).toLocaleDateString() : '3 days'}.`
        : grade === 1
          ? `Noted: Fuzzy on "${term}". It will come back in Recall tomorrow to solidify your memory.`
          : `Noted: "${term}" is new to you. It is queued in Recall for immediate practice.`;
      return redirect(res, `/lessons/${lessonId}?ok=${encodeURIComponent(msg)}`);
    }

    // No card for this term yet. The warm-up promised the learner it would
    // come back in Recall, and in 43% of cases it quietly did not - so the
    // card is created now, from the definition the lesson already carries.
    const definition = definitionInContent(lesson.content, term);
    if (definition) {
      const id = createFlashcard(lesson.exam_id, cardCategory(lesson.module_title, lesson.title), term, definition);
      if (id) {
        const result = reviewFlashcard(user.id, id, grade);
        logActivity(user.id, 1);
        const msg = grade === 3
          ? `Noted: Spot on! "${term}" scheduled for maintenance recall in ${result.dueAt ? new Date(result.dueAt).toLocaleDateString() : '3 days'}.`
          : grade === 1
            ? `Noted: Fuzzy on "${term}". It will come back in Recall tomorrow to solidify your memory.`
            : `Noted: "${term}" is new to you. It is queued in Recall for immediate practice.`;
        return redirect(res, `/lessons/${lessonId}?ok=${encodeURIComponent(msg)}`);
      }
    }
    return redirect(res, `/lessons/${lessonId}?ok=${encodeURIComponent('Noted.')}`);
  });

  router.post('/lessons/:id/notes', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const lessonId = Number(params.id);
    const notes = String(body.notes || '').slice(0, 20000);
    run(
      `INSERT INTO lesson_progress(user_id, lesson_id, notes, updated_at) VALUES(?, ?, ?, datetime('now'))
       ON CONFLICT(user_id, lesson_id) DO UPDATE SET notes = excluded.notes, updated_at = datetime('now')`,
      user.id, lessonId, notes,
    );
    logActivity(user.id, 2);
    // The autosave posts in the background; it must not be answered with a
    // redirect to the whole lesson page.
    if (String(req.headers.accept || '').includes('application/json') || body.json === '1') {
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, notes }));
      return;
    }
    redirect(res, safeLessonNext(body.next, lessonId) + '?ok=' + encodeURIComponent('Notes saved.'));
  });

  router.post('/lessons/:id/watch', (req, res, { params, body }) => {
    const user = requireUser(req, res);
    if (!user) return;
    const pct = Math.max(0, Math.min(100, Number(body.pct) || 0));
    run(
      `INSERT INTO lesson_progress(user_id, lesson_id, watched_pct, updated_at) VALUES(?, ?, ?, datetime('now'))
       ON CONFLICT(user_id, lesson_id) DO UPDATE SET watched_pct = excluded.watched_pct, updated_at = datetime('now')`,
      user.id, Number(params.id), pct,
    );
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, pct }));
  });
}

function safeLessonNext(next, lessonId) {
  if (typeof next === 'string' && /^\/lessons\/\d+$/.test(next)) return next;
  return `/lessons/${lessonId}`;
}
