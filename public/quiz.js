// Quiz and mock behaviour: palette, flags, timer, keyboard, autosave.
//
// Loaded as an ordered classic script before boot.js: the functions stay
// global, so the page behaves exactly as it did when this was one file.


// ---- FIX 1: Quiz palette ----
function setupQuizPalette() {
  const palette = document.querySelector('.quiz-palette');
  const form = document.getElementById('quizForm');
  if (!form) return;
  // The palette is optional: the one-question-at-a-time mode has to work on
  // a page that has no palette (the practice drill), not only where one is
  // drawn.
  const cells = palette ? palette.querySelectorAll('.palette-cell') : [];

  // One question at a time. The fieldsets are all in the form (so the answer
  // keys post exactly as before), but only the current one is shown: a
  // 20-question quiz used to be 6,000 pixels of scroll ending in a single
  // submit button.
  const single = form.dataset.mode === 'single';
  const stage = document.getElementById('qStage');
  const cards = form.querySelectorAll('.question');
  let current = 0;

  const show = (i, moveFocus = false) => {
    current = Math.max(0, Math.min(cards.length - 1, i));
    cards.forEach((c, n) => {
      c.classList.toggle('is-current', n === current);
      c.hidden = n !== current;
    });
    cells.forEach((c, n) => c.classList.toggle('is-current', n === current));
    const pos = document.getElementById('qPosition');
    if (pos) pos.textContent = `Question ${current + 1} of ${cards.length}`;
    const prev = document.getElementById('qPrev');
    const next = document.getElementById('qNext');
    if (prev) prev.disabled = current === 0;
    if (next) next.textContent = current === cards.length - 1 ? 'Review answers' : 'Next →';
    updateQuizProgress(current);
    if (stage) stage.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    if (moveFocus && cards[current]) {
      // Keyboard users must land on the new question, not stay on the
      // navigation button while the content changed behind them (WCAG 2.4.3).
      if (!cards[current].hasAttribute('tabindex')) cards[current].setAttribute('tabindex', '-1');
      cards[current].focus({ preventScroll: true });
    }
  };

  const answeredCount = () => form.querySelectorAll('.question input[type="radio"]:checked, .question input[type="checkbox"]:checked').length;

  if (single && stage) {
    cards.forEach((c) => c.classList.add('is-staged'));
    // A resumed mock opens on the question the learner was actually on, not
    // on question 1: the server says where they were, and it knows because
    // the answers were saved while they answered.
    show(Number(form.dataset.resumeIndex) || 0);
    const prev = document.getElementById('qPrev');
    const next = document.getElementById('qNext');
    if (prev) prev.addEventListener('click', () => show(current - 1, true));
    if (next) {
      next.addEventListener('click', () => {
        if (current === cards.length - 1) {
          // The review screen: what is still unanswered, one click away.
          const review = document.getElementById('quizReview');
          const text = document.getElementById('quizReviewText');
          const rp = document.getElementById('quizReviewPalette');
          const left = cards.length - answeredCount();
          if (text) {
            text.textContent = left
              ? `${left} of ${cards.length} questions are still unanswered. Answer them, or submit what you have - an unanswered question counts as wrong.`
              : `All ${cards.length} questions are answered. Submit when you are ready.`;
          }
          if (rp) {
            // A NodeList has no .map(). This threw a TypeError, so the
            // review screen never opened and no quiz could be finished.
            rp.innerHTML = Array.from(cards).map((c, n) => {
              const done = !!c.querySelector('input[type="radio"]:checked, input[type="checkbox"]:checked');
              return `<button type="button" class="palette-cell ${done ? 'is-answered' : 'is-unanswered'}" data-jump="${n}">${n + 1}</button>`;
            }).join('');
            rp.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => {
              show(Number(b.dataset.jump), true);
              if (review) review.hidden = true;
            }));
          }
          if (review) {
            review.hidden = false;
            review.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
          }
          return;
        }
        show(current + 1, true);
      });
    }
    // The submit button is only offered at the end of the run, where the
    // review screen is: a learner cannot submit a half-finished quiz by
    // accident.
    const submit = document.getElementById('qSubmit');
    if (submit) {
      submit.hidden = true;
      form.addEventListener('submit', (e) => {
        const left = cards.length - answeredCount();
        if (left > 0) {
          e.preventDefault();
          const review = document.getElementById('quizReview');
          const text = document.getElementById('quizReviewText');
          if (text) text.textContent = `${left} question${left === 1 ? '' : 's'} still unanswered. Answer them, or submit what you have - an unanswered question counts as wrong.`;
          if (review) { review.hidden = false; review.scrollIntoView({ behavior: scrollBehavior(), block: 'start' }); }
        }
      });
    }
    const review = document.getElementById('quizReview');
    if (review) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary';
      btn.textContent = 'Submit answers';
      btn.addEventListener('click', () => {
        const left = cards.length - answeredCount();
        if (left > 0) {
          const text = document.getElementById('quizReviewText');
          if (text) text.textContent = `${left} question${left === 1 ? '' : 's'} still unanswered. Answer them, or submit what you have - an unanswered question counts as wrong.`;
          return;
        }
        form.submit();
      });
      review.appendChild(btn);
    }
  }

  // Update palette when options are selected
  form.addEventListener('change', (e) => {
    if (e.target.type !== 'radio' && e.target.type !== 'checkbox') return;
    const fieldset = e.target.closest('.question');
    if (!fieldset) return;
    const qIndex = Number(fieldset.dataset.questionIndex);
    const cell = cells[qIndex];
    const isDone = !!fieldset.querySelector('input[type="radio"]:checked, input[type="checkbox"]:checked');
    if (cell) {
      cell.classList.toggle('is-answered', isDone);
      cell.classList.toggle('is-unanswered', !isDone);
      const n = qIndex + 1;
      const flagged = cell.classList.contains('is-flagged') ? ', flagged' : '';
      cell.setAttribute('aria-label', `Question ${n}, ${isDone ? 'answered' : 'unanswered'}${flagged}`);
    }
    updateQuizProgress(single ? current : undefined);
  });

  // Click palette cell: in single mode it opens that question, otherwise it
  // scrolls to it.
  cells.forEach((cell) => {
    cell.addEventListener('click', () => {
      const qIndex = Number(cell.dataset.questionIndex);
      if (single) {
        show(qIndex);
        const target = document.getElementById(`q${qIndex}`);
        if (target) target.focus();
        return;
      }
      const target = document.getElementById(`q${qIndex}`);
      if (target) {
        target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        target.focus();
      }
    });
  });

  // Set first question as current
  if (cells.length && !single) cells[0].classList.add('is-current');
}

function updateQuizProgress(explicitCurrent) {
  const progressText = document.getElementById('quizProgressText');
  const form = document.getElementById('quizForm');
  if (!progressText || !form) return;
  const questions = form.querySelectorAll('.question');
  let answered = 0;
  questions.forEach((q) => {
    if (q.querySelector('input[type="radio"]:checked, input[type="checkbox"]:checked')) answered++;
  });
  let current = 0;
  if (explicitCurrent !== undefined) {
    current = explicitCurrent;
  } else if (form.dataset.mode === 'single') {
    const active = form.querySelector('.question.is-current');
    if (active && active.dataset.questionIndex) {
      current = Number(active.dataset.questionIndex);
    }
  } else {
    questions.forEach((q, i) => {
      const rect = q.getBoundingClientRect();
      if (rect.bottom > 140 && rect.top < window.innerHeight - 40) current = i;
    });
  }
  const left = questions.length - answered;
  progressText.textContent = `Question ${current + 1} of ${questions.length} · ${answered} answered${left ? ` · ${left} to go` : ''}`;
}


// ---- FIX 1: Quiz flag toggle ----
function setupQuizFlags() {
  const flagBtns = document.querySelectorAll('.flag-btn');
  if (!flagBtns.length) return;

  flagBtns.forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const questionId = Number(btn.dataset.flagQuestion);
      const quizForm = btn.closest('form');
      const lessonId = quizForm?.action.match(/\/lessons\/(\d+)/)?.[1];
      if (!questionId || (!lessonId && quizForm?.dataset.mock !== '1')) return;

      // The mock's flags are saved with the mock's answers, on the session;
      // they used to be dead buttons because this handler only knew the
      // /lessons/ path a mock form never has.
      if (quizForm?.dataset.mock === '1') {
        const nowFlagged = !btn.classList.contains('is-flagged');
        btn.classList.toggle('is-flagged', nowFlagged);
        btn.setAttribute('aria-pressed', String(nowFlagged));
        btn.setAttribute('aria-label', nowFlagged ? 'Remove flag' : 'Flag for review');
        const qIndex = btn.closest('.question')?.dataset.questionIndex;
        const cell = document.querySelector(`.palette-cell[data-question-index="${qIndex}"]`);
        if (cell) cell.classList.toggle('is-flagged', nowFlagged);
        const flagCount = document.getElementById('quizFlagCount');
        if (flagCount) {
          const count = document.querySelectorAll('.flag-btn.is-flagged').length;
          flagCount.textContent = `${count} flagged`;
        }
        window.__mockAutosave?.saveNow();
        return;
      }

      const data = await postJson(`/lessons/${lessonId}/quiz/flag`, { question_id: questionId });
      if (data.ok) {
        btn.classList.toggle('is-flagged', data.flagged);
        btn.setAttribute('aria-pressed', String(data.flagged));
        btn.setAttribute('aria-label', data.flagged ? 'Remove flag' : 'Flag for review');

        // Update palette cell
        const qIndex = btn.closest('.question')?.dataset.questionIndex;
        const cell = document.querySelector(`.palette-cell[data-question-index="${qIndex}"]`);
        if (cell) cell.classList.toggle('is-flagged', data.flagged);

        // Update flag count
        const flagCount = document.getElementById('quizFlagCount');
        if (flagCount) {
          const count = document.querySelectorAll('.flag-btn.is-flagged').length;
          flagCount.textContent = `${count} flagged`;
        }
      }
    });
  });
}


// ---- quiz autosave ----
//
// A save is quiet: no toast, no spinner, no interruption. If one fails, the
// next answer or the 15-second tick retries, and the pagehide save still has
// a chance. The server keeps the answers on the session, so a reload, an app
// switch, or a phone that killed the browser costs the learner seconds of
// their work, not the whole sitting. Both the timed mock and the untimed
// practice set use it - the practice set is twenty questions of work too.
function setupQuizAutosave() {
  const form = document.getElementById('quizForm');
  if (!form || (form.dataset.mock !== '1' && form.dataset.autosave !== '1')) return;
  const sessionId = form.querySelector('input[name="session"]')?.value;
  if (!sessionId) return;
  const saveUrl = `${form.getAttribute('action')}/save`;
  let lastPayload = '';
  let pending = null;

  // Per-question time. The sitting already has a clock; this records where it
  // went. Only the question on screen is credited, and only while the tab is
  // visible - a tab left open overnight is not study time, and a four-minute
  // average that is really one abandoned tab would blame the wrong domain.
  const spentMs = new Map();
  let lastTick = Date.now();
  const activeQuestionId = () => {
    const fieldsets = [...form.querySelectorAll('fieldset.question')];
    const current = fieldsets.find((f) => f.classList.contains('is-current'))
      || fieldsets.find((f) => !f.hidden);
    return current ? Number(current.dataset.question) : null;
  };
  const tick = () => {
    const now = Date.now();
    const id = activeQuestionId();
    if (id != null && Number.isInteger(id) && document.visibilityState !== 'hidden') {
      spentMs.set(id, (spentMs.get(id) || 0) + (now - lastTick));
    }
    lastTick = now;
  };
  setInterval(tick, 1000);
  document.addEventListener('visibilitychange', tick);

  const collect = () => {
    tick();
    const answers = {};
    form.querySelectorAll('fieldset.question').forEach((fs) => {
      const id = Number(fs.dataset.question);
      if (!Number.isInteger(id)) return;
      const boxes = [...fs.querySelectorAll('input[type="radio"], input[type="checkbox"]')];
      answers[id] = boxes.filter((b) => b.checked).map((b) => Number(b.value));
    });
    const flagged = [...form.querySelectorAll('.flag-btn.is-flagged')]
      .map((b) => Number(b.dataset.flagQuestion))
      .filter(Number.isInteger);
    const times = {};
    for (const [id, ms] of spentMs) {
      const seconds = Math.round(ms / 1000);
      if (seconds > 0) times[id] = seconds;
    }
    return { session: Number(sessionId), answers, flagged, times };
  };

  const push = async () => {
    const payload = collect();
    const text = JSON.stringify(payload);
    if (text === lastPayload) return;
    lastPayload = text;
    try { await postJson(saveUrl, payload); } catch { /* retried on the next change or tick */ }
  };

  const schedule = () => {
    if (pending) return;
    pending = setTimeout(() => { pending = null; push(); }, 700);
  };

  const saveNow = () => {
    if (pending) { clearTimeout(pending); pending = null; }
    push();
  };
  window.__mockAutosave = { saveNow };

  form.addEventListener('change', schedule);
  for (const id of ['qPrev', 'qNext']) {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', schedule);
  }
  setInterval(saveNow, 15000);

  // The tab is closing or hiding: one keepalive post. iOS Safari may drop
  // it, but the 15-second tick and the change saves make that a worst case
  // of seconds, not the whole attempt.
  window.addEventListener('pagehide', () => {
    const payload = collect();
    const text = JSON.stringify(payload);
    if (text === lastPayload) return;
    lastPayload = text;
    try {
      fetch(saveUrl, {
        method: 'POST',
        keepalive: true,
        headers: { 'content-type': 'application/json', 'x-csrf-token': csrfToken() },
        body: text,
      });
    } catch { /* nothing else can be done while the page unloads */ }
  });
}


// ---- FIX 1: Authentic CBT Quiz keyboard shortcuts ----
function setupQuizKeyboard() {
  const form = document.getElementById('quizForm') || document.querySelector('.exam-form');
  if (!form) return;

  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select')) return;
    // Don't hijack arrows when the user is inside a radio group: native
    // arrow-key navigation between options is the expected behaviour there.
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'ArrowRight')
      && e.target.matches && e.target.closest && e.target.closest('.options')) return;
    // Don't hijack shortcuts when a modal dialog is open.
    if (document.querySelector('[role="dialog"]:not(.hidden)')) return;
    const key = e.key.toLowerCase();

    // 1-5 or A-E: select option
    let optIdx = -1;
    if (key >= '1' && key <= '5') optIdx = Number(key) - 1;
    else if (key >= 'a' && key <= 'e') optIdx = key.charCodeAt(0) - 97;

    if (optIdx >= 0) {
      const currentQ = document.querySelector('.question.is-current') || document.querySelector('.question');
      if (currentQ) {
        const options = currentQ.querySelectorAll('input[type="radio"], input[type="checkbox"]');
        if (options[optIdx]) {
          if (options[optIdx].type === 'checkbox') {
            options[optIdx].checked = !options[optIdx].checked;
          } else {
            options[optIdx].checked = true;
          }
          options[optIdx].dispatchEvent(new Event('change', { bubbles: true }));
          announceAria(`Option ${String.fromCharCode(65 + optIdx)} ${options[optIdx].checked ? 'selected' : 'deselected'}`);
        }
      }
      return;
    }

    // F: toggle flag for review
    if (key === 'f') {
      const currentQ = document.querySelector('.question.is-current') || document.querySelector('.question');
      const flagBtn = currentQ?.querySelector('.flag-btn');
      if (flagBtn) {
        flagBtn.click();
        const isFlagged = flagBtn.getAttribute('aria-pressed') === 'true';
        announceAria(isFlagged ? 'Question flagged for review' : 'Question unflagged');
      }
      return;
    }

    // X or E: Distractor strike-through on hovered/focused option
    if (key === 'x') {
      const opt = document.querySelector('.option:hover, .option:focus-within');
      if (opt) {
        const strikeBtn = opt.querySelector('.opt-strike-btn');
        if (strikeBtn) strikeBtn.click();
      }
      return;
    }

    // Z: Toggle Zen Mode timer
    if (key === 'z') {
      const timer = document.getElementById('quizTimer');
      if (timer) timer.click();
      return;
    }

    // ?: Toggle CBT Keyboard Shortcuts cheat sheet
    if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
      e.preventDefault();
      const modal = document.getElementById('cbtShortcutsModal');
      if (modal) {
        if (modal.style.display === 'flex') modal.style.display = 'none';
        else if (typeof modal._open === 'function') modal._open();
        else modal.style.display = 'flex';
      }
      return;
    }

    // Arrow keys or J/K / N/P: navigate
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || key === 'j' || key === 'n') {
      e.preventDefault();
      navigateQuestion(1);
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || key === 'k' || key === 'p') {
      e.preventDefault();
      navigateQuestion(-1);
    }
  });
}

function navigateQuestion(dir) {
  const questions = [...document.querySelectorAll('.question')];
  const current = questions.findIndex((q) => q.classList.contains('is-current'));
  const next = current + dir;
  if (next >= 0 && next < questions.length) {
    questions.forEach((q, n) => {
      q.classList.toggle('is-current', n === next);
      q.hidden = n !== next;
    });
    document.querySelectorAll('.palette-cell').forEach((c, n) => c.classList.toggle('is-current', n === next));
    const pos = document.getElementById('qPosition');
    if (pos) pos.textContent = `Question ${next + 1} of ${questions.length}`;
    questions[next].scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    if (!questions[next].hasAttribute('tabindex')) questions[next].setAttribute('tabindex', '-1');
    questions[next].focus({ preventScroll: true });
    announceAria(`Question ${next + 1} of ${questions.length}`);
  }
}


// ---- FIX 1: Quiz timer (with Zen Mode click-to-hide) ----
function setupQuizTimer() {
  const timer = document.getElementById('quizTimer');
  if (!timer) return;
  const minutes = Number(timer.dataset.minutes) || 0;
  if (!minutes) return;

  // A resumed mock continues from the seconds the server says are left, not
  // from the top of the hour - the clock did not stop while they were away.
  let remaining = Math.max(0, Math.round(Number(timer.dataset.seconds) || minutes * 60));
  let zenMode = localStorage.getItem('certforge_zen_clock') === '1';

  const updateDisplay = (rem) => {
    const m = String(Math.floor(rem / 60)).padStart(2, '0');
    const s = String(rem % 60).padStart(2, '0');
    if (zenMode && rem > 300) {
      timer.textContent = '⏱ Zen Mode';
      timer.classList.add('is-zen');
      timer.setAttribute('title', 'Clock hidden to reduce test anxiety. Click to reveal time.');
    } else {
      timer.textContent = `${m}:${s}`;
      timer.classList.remove('is-zen');
      timer.setAttribute('title', 'Click to toggle Zen Mode (hide clock)');
      if (rem < 300) {
        timer.classList.add('is-warning');
      }
    }
  };

  timer.addEventListener('click', (e) => {
    e.preventDefault();
    zenMode = !zenMode;
    localStorage.setItem('certforge_zen_clock', zenMode ? '1' : '0');
    updateDisplay(remaining);
  });

  updateDisplay(remaining);

  const interval = setInterval(() => {
    remaining--;
    if (remaining === 300) announceAria('Notice: 5 minutes remaining on the exam clock.');
    if (remaining === 60) announceAria('Warning: 1 minute remaining on the exam clock.');
    if (remaining <= 0) {
      clearInterval(interval);
      timer.textContent = '00:00';
      timer.classList.add('is-warning');
      timer.classList.remove('is-zen');
      // The time is up: submit what the learner has. A mock exam that does
      // not end on time teaches the wrong lesson about exam-day timing.
      const form = document.getElementById('quizForm');
      if (form && form.dataset.autosubmit === '1') {
        // A timed mock ends on the clock, unanswered questions and all: that
        // is what the real exam does, and a mock that lets the learner
        // review at zero is not a rehearsal of exam day.
        if (form.dataset.timed === '1') {
          form.submit();
          return;
        }
        const left = form.querySelectorAll('.question').length - form.querySelectorAll('.question input[type="radio"]:checked').length;
        if (left > 0) {
          const text = document.getElementById('quizReviewText');
          if (text) text.textContent = `Time is up. ${left} question${left === 1 ? '' : 's'} unanswered - they will be marked wrong.`;
          const review = document.getElementById('quizReview');
          if (review) review.hidden = false;
          return;
        }
        form.submit();
      }
      return;
    }
    updateDisplay(remaining);
  }, 1000);
}


// Language toggle stub (Feature 5). The real-exam interface has a
// bilingual EN/HI toggle; the banks are English-only today, so this is an
// honest stub - it flips the label and says the second language is coming,
// rather than pretending to translate. It is the seat the toggle will occupy.
function setupMockLangToggle() {
  const btn = document.getElementById('mockLangToggle');
  if (!btn) return;
  let hi = false;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    hi = !hi;
    btn.setAttribute('aria-pressed', String(hi));
    btn.textContent = hi ? '🌐 हिन्दी ▾' : '🌐 English ▾';
    if (hi) toast('हिन्दी में यह मॉक जल्द आ रहा है — this mock is English-only for now.');
  });
}


// CBT Keyboard Shortcuts cheat sheet dialog
function setupCbtShortcutsModal() {
  const form = document.getElementById('quizForm') || document.querySelector('.exam-form');
  if (!form) return;

  let modal = document.getElementById('cbtShortcutsModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'cbtShortcutsModal';
    modal.className = 'cbt-modal-overlay';
    modal.style.display = 'none';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'CBT Keyboard Shortcuts');
    modal.innerHTML = `
      <div class="cbt-modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <h2 style="margin:0;font-size:1.15rem;display:flex;align-items:center;gap:.5rem;">⌨️ CBT Shortcuts</h2>
          <button type="button" class="btn btn-ghost btn-sm" id="btnCloseCbtShortcuts" aria-label="Close" style="font-size:1.2rem;line-height:1;padding:.2rem .5rem;">&times;</button>
        </div>
        <table class="table compact" style="margin-bottom:1rem;font-size:.85rem;">
          <tbody>
            <tr><td><kbd>1</kbd>–<kbd>5</kbd> or <kbd>A</kbd>–<kbd>E</kbd></td><td>Select or toggle option</td></tr>
            <tr><td><kbd>→</kbd> / <kbd>↓</kbd> or <kbd>J</kbd> / <kbd>N</kbd></td><td>Next question</td></tr>
            <tr><td><kbd>←</kbd> / <kbd>↑</kbd> or <kbd>K</kbd> / <kbd>P</kbd></td><td>Previous question</td></tr>
            <tr><td><kbd>F</kbd></td><td>Toggle Flag for review</td></tr>
            <tr><td><kbd>X</kbd></td><td>Eliminate distractor (strike-through)</td></tr>
            <tr><td><kbd>Z</kbd></td><td>Toggle Zen Mode (hide/show clock)</td></tr>
            <tr><td><kbd>?</kbd></td><td>Toggle this shortcut cheat sheet</td></tr>
          </tbody>
        </table>
        <button type="button" class="btn btn-primary btn-block" id="btnDismissCbtShortcuts">Got it</button>
      </div>`;
    document.body.appendChild(modal);

    let lastInvoker = null;
    const openModal = () => {
      lastInvoker = document.activeElement;
      modal.style.display = 'flex';
      modal.querySelector('#btnDismissCbtShortcuts')?.focus();
    };
    const close = () => {
      modal.style.display = 'none';
      if (lastInvoker && document.contains(lastInvoker)) lastInvoker.focus();
    };
    // Expose so the quiz-shortcut handler can open it with focus management.
    modal._open = openModal;
    document.getElementById('btnCloseCbtShortcuts')?.addEventListener('click', close);
    document.getElementById('btnDismissCbtShortcuts')?.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    modal.addEventListener('keydown', (e) => {
      if (trapDialogTab(e, modal)) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
    });
  }
}


// ---- Interactive Option Selection Highlight ----
function setupOptionSelectionHighlight() {
  document.addEventListener('change', (e) => {
    const target = e.target;
    if (target && (target.type === 'radio' || target.type === 'checkbox')) {
      const container = target.closest('.options') || target.closest('.question') || target.closest('form');
      if (container) {
        if (target.type === 'radio') {
          const name = target.name;
          const groupRadios = container.querySelectorAll(`input[name="${name}"]`);
          groupRadios.forEach((r) => {
            const opt = r.closest('.option');
            if (opt) opt.classList.toggle('is-selected', r.checked);
          });
        } else {
          const opt = target.closest('.option');
          if (opt) opt.classList.toggle('is-selected', target.checked);
        }
      }
    }
  });

  document.querySelectorAll('.option input:checked').forEach((input) => {
    const opt = input.closest('.option');
    if (opt) opt.classList.add('is-selected');
  });
}
