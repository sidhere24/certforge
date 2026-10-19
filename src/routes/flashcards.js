// Flashcard drills with a light spaced-repetition schedule (Again / Hard / Good / Easy).

import { currentUser } from '../auth.js';
import { flashcardDueCount, flashcardReviewDetails, listExams, listFlashcards, reviewFlashcard } from '../queries.js';
import { escapeHtml, formatDate, sendHtml } from '../util.js';
import { emptyState, layout, pageHeader, progressBar, assetVersion } from '../views.js';

function dueLabel(review, now) {
  if (!review) return { text: 'New', due: true };
  const due = review.due_at ? new Date(review.due_at).getTime() : 0;
  if (due <= now) return { text: 'Due now', due: true };
  const days = Math.ceil((due - now) / 86400000);
  if (days > 1) return { text: `Due ${formatDate(review.due_at)}`, due: false };
  return { text: 'Due today', due: true };
}

export function registerFlashcardRoutes(router) {
  router.get('/flashcards', (req, res) => {
    const user = currentUser(req);
    const url = new URL(req.url, 'http://localhost');
    const examId = url.searchParams.get('exam') || null;
    const allCards = listFlashcards(examId);
    const reviews = user ? flashcardReviewDetails(user.id) : new Map();
    const now = Date.now();
    const mastered = allCards.filter((c) => (reviews.get(c.id)?.level ?? -1) >= 2).length;
    const dueCount = user ? flashcardDueCount(user.id) : 0;

    // A drill, not a wall. The due cards come first - they are the ones the
    // schedule says to see now - and the session is bounded, because a page
    // with 900 cards on it is a page nobody starts.
    const SESSION = 20;
    const withStatus = allCards.map((c) => {
      const review = reviews.get(c.id);
      const status = dueLabel(review, now);
      return { card: c, review, status, isMastered: (review?.level ?? -1) >= 2 };
    });
    const due = withStatus.filter((c) => c.status.due && !c.isMastered);
    const rest = withStatus.filter((c) => !c.status.due && !c.isMastered);
    const masteredCards = withStatus.filter((c) => c.isMastered);
    const session = [...due, ...rest].slice(0, SESSION);
    const cards = session.length ? session : masteredCards.slice(0, SESSION);

    const examChips = [`<a class="chip${!examId ? ' is-active' : ''}" href="/flashcards">All exams</a>`]
      .concat(listExams().map((e) => `<a class="chip${examId === e.id ? ' is-active' : ''}" href="/flashcards?exam=${encodeURIComponent(e.id)}">${escapeHtml(e.short_code)}</a>`))
      .join('');

    const cardsHtml = cards.map(({ card: c, review, status, isMastered }) => `
      <div class="flashcard${isMastered ? ' is-known' : ''}${status.due ? ' is-due' : ''}" data-card-id="${c.id}">
        <button type="button" class="flashcard-face" aria-pressed="false">
          <span class="flashcard-cat">${escapeHtml(c.category || c.exam_id || 'General')}</span>
          <span class="flashcard-q">${escapeHtml(c.front)}</span>
          <span class="flashcard-hint">Click to reveal</span>
          <span class="flashcard-a">${escapeHtml(c.back)}</span>
        </button>
        <div class="panel-row" style="margin:.5rem 0 0">
          <span class="fc-status">${escapeHtml(status.text)}${review && review.reps ? ` · seen ${review.reps}×` : ''}</span>
          ${isMastered ? '<span class="fc-status">mastered</span>' : ''}
          ${c.category ? `<a class="fc-status" href="/flashcards?exam=${encodeURIComponent(c.exam_id || '')}">${escapeHtml(String(c.category).split(' > ').pop().slice(0, 40))}</a>` : ''}
        </div>
        <div class="grade-row">
          <button class="btn btn-ghost btn-sm grade-btn" data-review="${c.id}" data-grade="0">Again</button>
          <button class="btn btn-ghost btn-sm grade-btn" data-review="${c.id}" data-grade="1">Hard</button>
          <button class="btn btn-ghost btn-sm grade-btn" data-review="${c.id}" data-grade="2">Good</button>
          <button class="btn btn-ghost btn-sm grade-btn" data-review="${c.id}" data-grade="3">Easy</button>
        </div>
      </div>`).join('\n');

    const summary = user && allCards.length ? `
      <div class="panel">
        <div class="panel-row"><span class="muted">Mastered</span><span class="mono">${mastered}/${allCards.length}</span></div>
        ${progressBar(allCards.length ? (mastered / allCards.length) * 100 : 0)}
        <p class="muted small" style="margin-top:.5rem">${dueCount} card${dueCount === 1 ? '' : 's'} due across all exams. Grade each card and it returns when you are about to forget it.</p>
        <p class="muted small">This session shows ${cards.length} of ${allCards.length} card${allCards.length === 1 ? '' : 's'} - the ones that are due first. Come back tomorrow for the rest.</p>
      </div>` : '';

    const content = `
      ${pageHeader('Recall', 'Spaced-repetition drills. Click a card to flip, then grade your recall.')}
      ${!user ? '<div class="flash">Sign in to save your recall schedule.</div>' : ''}
      ${summary}
      <div class="chip-row">${examChips}</div>
      <div class="flashcard-grid">${cardsHtml || emptyState('No flashcards', 'Nothing here yet.')}</div>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

    sendHtml(res, layout({ title: 'Recall', user, active: 'recall', content }));
  });

  router.post('/flashcards/:id/review', (req, res, { params, body }) => {
    const user = currentUser(req);
    if (!user) {
      res.writeHead(401, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error: 'Sign in first' }));
      return;
    }
    // Accept either a 0-3 grade or the legacy known/unknown flag.
    let grade = Number(body.grade);
    if (!Number.isInteger(grade) || grade < 0 || grade > 3) {
      grade = body.known === true || body.known === 'true' || body.known === '1' ? 2 : 0;
    }
    const result = reviewFlashcard(user.id, Number(params.id), grade);
    res.writeHead(200, { 'content-type': 'application/json' })
      .end(JSON.stringify({ ok: true, grade, ...result }));
  });
}
