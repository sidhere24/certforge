// Flashcard drills with a light spaced-repetition schedule (Again / Hard / Good / Easy).

import { currentUser } from '../auth.js';
import { get } from '../db.js';
import { flashcardDueCount, flashcardReviewDetails, listExams, listFlashcards, reviewFlashcard } from '../queries.js';
import { escapeHtml, formatDate, sendHtml } from '../util.js';
import { emptyState, layout, pageHeader, progressBar, assetVersion } from '../views.js';
import { VENDOR_ORDER } from '../vendor.js';
import { pageMeta } from './seo.js';

function dueLabel(review, now) {
  if (!review) return { text: 'New', due: true };
  const due = review.due_at ? new Date(review.due_at).getTime() : 0;
  if (due <= now) return { text: 'Due now', due: true };
  // "Due today" means before midnight - not "within a day". A card that comes
  // back tomorrow is not due today, and treating everything inside 24 hours
  // as due is what made the second day's session identical to the first: the
  // twenty cards were graded, scheduled for tomorrow, and then handed back
  // because they were "due today".
  const endOfToday = new Date(now);
  endOfToday.setHours(23, 59, 59, 999);
  if (due <= endOfToday.getTime()) return { text: 'Due today', due: true };
  const days = Math.ceil((due - now) / 86400000);
  return { text: `Due ${formatDate(review.due_at)}`, due: false };
}

// How many cards of one exam are due right now.
function dueCountForExam(user, examId) {
  if (!user || !examId) return 0;
  const now = new Date().toISOString();
  const row = get(
    `SELECT COUNT(*) AS n FROM flashcards f
       JOIN flashcard_reviews r ON r.flashcard_id = f.id AND r.user_id = ?
      WHERE f.exam_id = ? AND (r.due_at IS NULL OR r.due_at <= ?)`,
    user.id, examId, now,
  );
  return row?.n || 0;
}

export function registerFlashcardRoutes(router) {
  router.get('/flashcards', (req, res) => {
    const user = currentUser(req);
    const url = new URL(req.url, 'http://localhost');
    const examId = url.searchParams.get('exam') || null;
    const vendor = url.searchParams.get('vendor') || null;
    // The vendor filter has to reach the query. It did not: asking for AWS
    // gave back a deck of Microsoft cards, because only the exam filter was
    // passed down.
    const allCards = listFlashcards(examId);
    const vendorExams = vendor
      ? new Set(listExams().filter((e) => e.vendor === vendor).map((e) => e.id))
      : null;
    const viewCards = vendorExams
      ? allCards.filter((c) => vendorExams.has(c.exam_id))
      : allCards;
    const reviews = user ? flashcardReviewDetails(user.id) : new Map();
    const now = Date.now();
    const mastered = allCards.filter((c) => (reviews.get(c.id)?.level ?? -1) >= 2).length;
    const dueCount = user ? flashcardDueCount(user.id) : 0;

    // A drill, not a wall. The due cards come first - they are the ones the
    // schedule says to see now - and the session is bounded to a focused batch (8 cards)
    // so learners make steady, uninterrupted progress without cognitive overload.
    const SESSION = 8;
    const withStatus = viewCards.map((c) => {
      const review = reviews.get(c.id);
      const status = dueLabel(review, now);
      return { card: c, review, status, isMastered: (review?.level ?? -1) >= 2 };
    });
    // The due cards come first, and the one that has been waiting longest
    // comes first of all. The order matters: a card that fell due yesterday
    // and a card that fell due a minute ago are not the same card, and a
    // learner who is told "come back tomorrow" has to find that tomorrow
    // looks different from today.
    const dueAt = (c) => (c.review?.due_at ? new Date(c.review.due_at).getTime() : 0);
    const due = withStatus
      .filter((c) => c.status.due && !c.isMastered)
      .sort((a, b) => dueAt(a) - dueAt(b));
    const rest = withStatus.filter((c) => !c.status.due && !c.isMastered);
    const masteredCards = withStatus.filter((c) => c.isMastered);
    // Only what is DUE. The deck used to fill the session to twenty with cards
    // that were not due yet, so tomorrow looked exactly like today and the
    // promise to "come back for the rest" was a promise the deck could not
    // keep. A spaced-repetition deck shows what is due, and says when the
    // next thing is.
    const session = due.slice(0, SESSION);
    const cards = session;

    // The exam list used to be every exam in the registry - eighty-odd chips
    // in one row, most of them with nothing behind them. It is now grouped by
    // vendor, with the number of cards behind each one, and an exam only
    // appears if it has cards at all.
    const cardCounts = new Map();
    for (const c of listFlashcards(null)) {
      const key = c.exam_id || '';
      cardCounts.set(key, (cardCounts.get(key) || 0) + 1);
    }
    const examsWithCards = listExams()
      .filter((e) => cardCounts.get(e.id))
      .map((e) => ({ ...e, cards: cardCounts.get(e.id) }))
      .sort((a, b) => b.cards - a.cards);

    const byVendor = new Map();
    for (const e of examsWithCards) {
      const v = e.vendor || 'Other';
      if (!byVendor.has(v)) byVendor.set(v, []);
      byVendor.get(v).push(e);
    }
    const vendorOrder = VENDOR_ORDER.filter((v) => byVendor.has(v));
    for (const v of byVendor.keys()) if (!vendorOrder.includes(v)) vendorOrder.push(v);

    const selectedVendor = url.searchParams.get('vendor')
      || (examId ? (examsWithCards.find((e) => e.id === examId)?.vendor || vendorOrder[0]) : vendorOrder[0]);
    const vendorCards = (byVendor.get(selectedVendor) || []).reduce((a, e) => a + e.cards, 0);

    const vendorChips = vendorOrder.map((v) => {
      const total = (byVendor.get(v) || []).reduce((a, e) => a + e.cards, 0);
      const active = v === selectedVendor && !examId;
      return `<a class="chip${active ? ' is-active' : ''}" href="/flashcards?vendor=${encodeURIComponent(v)}">${escapeHtml(v)} <span class="chip-n">${total}</span></a>`;
    }).join('');

    const examChips = (byVendor.get(selectedVendor) || []).map((e) => {
      const active = e.id === examId;
      const due = dueCountForExam(user, e.id);
      return `<a class="chip${active ? ' is-active' : ''}" href="/flashcards?vendor=${encodeURIComponent(selectedVendor)}&exam=${encodeURIComponent(e.id)}">${escapeHtml(e.short_code || e.id)} <span class="chip-n">${e.cards}</span>${due ? `<span class="chip-due">${due}</span>` : ''}</a>`;
    }).join('');

    const cardsHtml = cards.map(({ card: c, review, status, isMastered }, i) => {
      const isLeech = review && review.reps >= 4 && (review.level ?? 0) === 0;
      return `
      <div class="flashcard${isMastered ? ' is-known' : ''}${status.due ? ' is-due' : ''}${isLeech ? ' is-leech' : ''}" data-card-id="${c.id}" data-card-index="${i}">
        <button type="button" class="flashcard-face" aria-pressed="false">
          <div class="flashcard-topbar">
            <span class="flashcard-cat">${escapeHtml(c.category || c.exam_id || 'General')}</span>
            <span class="muted small flashcard-session-step">Card ${i + 1} of ${cards.length}</span>
          </div>
          <span class="flashcard-q">${escapeHtml(c.front)}</span>
          <span class="flashcard-hint">Click to reveal</span>
          <span class="flashcard-a">${escapeHtml(c.back)}</span>
        </button>
        <div class="panel-row" style="margin:.5rem 0 0">
          <span class="fc-status">${escapeHtml(status.text)}${review && review.reps ? ` · seen ${review.reps}×` : ''}</span>
          ${isLeech ? '<span class="badge badge-bad" title="Missed 4+ times — needs focused review">⚠️ Leech</span>' : ''}
          ${isMastered ? '<span class="fc-status">mastered</span>' : ''}
          ${c.category ? `<a class="fc-status" href="/flashcards?exam=${encodeURIComponent(c.exam_id || '')}">${escapeHtml(String(c.category).split(' > ').pop().slice(0, 40))}</a>` : ''}
        </div>
        <div class="grade-row">
          <button class="btn btn-ghost btn-sm grade-btn" data-review="${c.id}" data-grade="0">Again</button>
          <button class="btn btn-ghost btn-sm grade-btn" data-review="${c.id}" data-grade="1">Hard</button>
          <button class="btn btn-ghost btn-sm grade-btn" data-review="${c.id}" data-grade="2">Good</button>
          <button class="btn btn-ghost btn-sm grade-btn" data-review="${c.id}" data-grade="3">Easy</button>
        </div>
      </div>`;
    }).join('\n');

    // The counts are about what is on screen, so they follow the filter.
    const masteredInView = cards.filter((c) => (reviews.get(c.id)?.level ?? -1) >= 2).length;
    // When nothing is due, the honest sentence is when the next card is.
    const nextDue = withStatus
      .filter((c) => !c.isMastered && c.review?.due_at)
      .map((c) => new Date(c.review.due_at).getTime())
      .sort((a, b) => a - b)[0];
    const nextDueText = nextDue
      ? (() => {
        const hours = Math.max(1, Math.round((nextDue - Date.now()) / 3600000));
        if (hours < 24) return `the next card is due in about ${hours} hour${hours === 1 ? '' : 's'}`;
        const days = Math.round(hours / 24);
        return `the next card is due in about ${days} day${days === 1 ? '' : 's'}`;
      })()
      : '';

    const summary = user && cards.length ? `
      <div class="panel">
        <div class="panel-row"><span class="muted">Mastered</span><span class="mono">${masteredInView}/${cards.length}</span></div>
        ${progressBar(cards.length ? (masteredInView / cards.length) * 100 : 0)}
        <p class="muted small" style="margin-top:.5rem">${dueCount} card${dueCount === 1 ? '' : 's'} due across all exams. Grade each card and it returns when you are about to forget it.</p>
        <p class="muted small">This session is the ${cards.length} card${cards.length === 1 ? '' : 's'} that are due now, of ${allCards.length} in the deck. ${nextDueText ? `${nextDueText.charAt(0).toUpperCase()}${nextDueText.slice(1)}.` : 'Everything here is due.'}</p>
      </div>` : (user && nextDueText ? `
      <div class="panel">
        <p class="muted small">Nothing is due right now. ${nextDueText.charAt(0).toUpperCase()}${nextDueText.slice(1)} - the deck will not show you a card before then, because showing you the same twenty every day is not spaced repetition.</p>
        <div class="panel-row"><span class="muted">Mastered</span><span class="mono">${masteredInView}/${allCards.length}</span></div>
      </div>` : '');

    const content = `
      ${pageHeader('Recall', 'Spaced-repetition drills. Click a card to flip, then grade your recall.')}
      ${!user ? '<div class="flash">Sign in to save your recall schedule.</div>' : ''}
      ${summary}
      <div class="recall-filter">
        <div class="muted small">Vendor</div>
        <div class="chip-row">${vendorChips}</div>
        <div class="muted small" style="margin-top:.6rem">${escapeHtml(selectedVendor)} exams${examId ? ' - filtered' : ''}</div>
        <div class="chip-row">${examChips || '<span class="muted small">No cards in this group yet.</span>'}</div>
        ${examId ? `<div class="chip-row"><a class="chip" href="/flashcards?vendor=${encodeURIComponent(selectedVendor)}">Clear the exam filter (${vendorCards} cards in ${escapeHtml(selectedVendor)})</a></div>` : ''}
      </div>
      <div class="flashcard-grid">${cardsHtml || emptyState('No flashcards', 'Nothing here yet.')}</div>
      <script src="/assets/app.js?v=${assetVersion()}" defer></script>`;

    sendHtml(res, layout({
      title: 'Recall', user, active: 'recall', content,
      meta: pageMeta(req, {
        path: '/flashcards',
        robots: 'noindex,follow',
        description: 'The Recall deck: spaced-repetition cards built from the key terms of the lessons you are studying.',
      }),
    }));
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
