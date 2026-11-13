// The Open Library: public-facing free reads, alongside the exam prep.
//
// The articles are real lessons under the hood (module per subject, full
// quiz and lab) but rendered as a public publication: no sign-in needed to
// read them, no paywall, no exam tag. Signed-in learners who open an
// article are silently enrolled so the quiz, tasks and notes machinery
// works exactly like everywhere else.

import { currentUser } from '../auth.js';
import { all, get } from '../db.js';
import { isEnrolled, enroll } from '../queries.js';
import { escapeHtml, renderText, sendHtml } from '../util.js';
import { layout, pageHeader } from '../views.js';
import { pageMeta } from './seo.js';

const OPEN_LIBRARY_SLUG = 'open-library';

function listOpenLessons() {
  return all(
    `SELECT l.id, l.source_key, l.title, l.overview, l.content, l.est_minutes,
            l.video_url, l.video_duration, l.video_title, l.video_channel, l.doc_url, l.doc_label,
            m.title AS module_title, m.summary AS module_summary
       FROM lessons l
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
      WHERE c.slug = ? AND c.published = 1
      ORDER BY l.id`,
    OPEN_LIBRARY_SLUG,
  );
}


function youtubeInfo(lesson) {
  const match = lesson.video_url && /[?&]v=([A-Za-z0-9_-]{6,20})/.exec(lesson.video_url);
  const id = match ? match[1] : null;
  return {
    id,
    channel: lesson.video_channel || '',
    title: lesson.video_title || 'Walkthrough video',
    duration: lesson.video_duration ?? null,
  };
}


export function registerExploreRoutes(router) {
  // ---- the index ------------------------------------------------------
  router.get('/explore', (req, res) => {
    const user = currentUser(req);
    const url = new URL(req.url, 'http://localhost');
    const lessons = listOpenLessons();
    const grouped = new Map();
    for (const lesson of lessons) {
      if (!grouped.has(lesson.module_title)) grouped.set(lesson.module_title, { module: lesson, items: [] });
      grouped.get(lesson.module_title).items.push(lesson);
    }
    const cards = [...grouped.values()].map(({ module, items }) => `
      <article class="panel explore-card">
        <p class="kicker">Free subject</p>
        <h2>${escapeHtml(module.module_title)}</h2>
        <p class="muted">${escapeHtml(module.module_summary || '')}</p>
        <p class="muted small">${items.length} article${items.length === 1 ? '' : 's'}: ${items.map(
          (i) => escapeHtml(i.title.split('—')[0].trim())).join(', ')}</p>
        ${items.map((i) => `<p><a class="btn btn-primary btn-sm" href="/explore/${encodeURIComponent(String(i.source_key || '').replace(/^explore:/, ''))}">Read ${escapeHtml(i.title.split('—')[0].trim())} →</a></p>`).join('')}
      </article>`).join('\n');

    const content = `
      ${pageHeader('The Open Library', 'Free, Wikipedia-sized deep-dives — original writing, real diagrams, curated walkthroughs and hands-on labs. No account needed to read.')}
      <p class="muted">Everything here is written original to CertForge and free forever — not a preview, not a trial sampler. An account only unlocks the check-your-understanding quiz, the task checklist and your progress across articles.</p>
      <div class="grid-cards explore-grid">${cards}</div>
      <p class="muted small">New subjects land regularly. Built for first-time learners; powered by the same hands-on engine as the certification tracks.</p>`;

    sendHtml(res, layout({
      title: 'The Open Library — Learn anything, free',
      user, active: 'explore', content,
      meta: pageMeta(req, {
        path: '/explore',
        robots: 'index,follow',
        description: 'The Open Library: complete, free, Wikipedia-quality deep-dives into science, computing and culture — original writing with real diagrams, YouTube walkthroughs and hands-on labs. No account needed to read.',
      }),
    }));
  });

  // ---- one article ----------------------------------------------------
  router.get('/explore/:slug', (req, res, { params }) => {
    const user = currentUser(req);
    const slug = String(params.slug || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').slice(0, 80);
    const lessons = listOpenLessons();
    const target = lessons.find((item) => String(item.source_key || '') === `explore:${slug}`);

    if (!target) {
      return sendHtml(res, layout({
        title: 'Not found', user, active: 'explore',
        content: `<section class="panel"><h2>That article doesn't exist (yet)</h2><p class="muted">The Open Library is growing. Try one of the <a href="/explore">subjects that are live</a>, or come back soon.</p></section>`,
      }), 404);
    }

    // A signed-in reader is enrolled, silently — the quiz and tasks then work
    // exactly like every other lesson on the site.
    const library = getLibraryCourse();
    if (user && library && !isEnrolled(user.id, library.id)) enroll(user.id, library.id);

    const video = youtubeInfo(target);
    const progress = user ? getProgressForLesson(user.id, target.id) : null;
    const content = `
      <div class="breadcrumb"><a href="/explore">← The Open Library</a></div>
      <article class="prose explore-article">
        <p class="kicker">${escapeHtml(target.module_title)} — free reading</p>
        <h1>${escapeHtml(target.title)}</h1>
        ${target.est_minutes ? `<p class="muted small">About ${target.est_minutes} minutes · hands-on lab at the end</p>` : ''}
        ${video.id ? `
          <div class="video-slot">
            <h2 class="sr-only">Video walkthrough</h2>
            <div class="video-frame"><iframe src="https://www.youtube.com/embed/${escapeHtml(video.id)}?rel=0&modestbranding=1" title="${escapeHtml(video.title)}" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
            <p class="muted small">${escapeHtml(video.title)}${video.channel ? ` · ${escapeHtml(video.channel)}` : ''}</p>
          </div>` : ''}
        ${renderText(target.content)}
        ${target.doc_url ? `<hr><p class="muted small"><strong>Further reading:</strong> <a href="${escapeHtml(target.doc_url)}" target="_blank" rel="noopener">${escapeHtml(target.doc_label || target.doc_url)}</a></p>` : ''}
      </article>
      <section class="panel explore-quizcta">
        <h2>Check your understanding</h2>
        <p class="muted">Eight questions, three options each — drawn fresh, with a written explanation for every answer either way.</p>
        ${user && target.id ? `<a class="btn btn-primary" href="/lessons/${target.id}/quiz">Take the quiz (free)</a>` : ''}
        ${!user ? `<a class="btn btn-primary" href="/login?next=${encodeURIComponent(`/explore/${slug}`)}">Sign in to quiz yourself (free)</a>` : ''}
        ${progress ? `<p class="muted small">You have ${progress.attempts} completed attempt${progress.attempts === 1 ? '' : 's'} on this article.</p>` : ''}
      </section>`;

    sendHtml(res, layout({
      title: target.title,
      user, active: 'explore', content,
      meta: pageMeta(req, {
        path: `/explore/${slug}`,
        robots: 'index,follow',
        description: target.overview || target.content.slice(0, 160),
      }),
    }));
  });
}

// Lookups are keyed off source_key so articles survive re-seeding (ids drift,
// source keys don't).
function getLibraryCourse() {
  return get('SELECT id FROM courses WHERE slug = ? LIMIT 1', OPEN_LIBRARY_SLUG);
}

function getProgressForLesson(userId, lessonId) {
  return get(
    "SELECT COUNT(*) AS attempts FROM quiz_attempts WHERE user_id = ? AND lesson_id = ?",
    userId, lessonId,
  );
}
