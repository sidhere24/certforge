// Progressive enhancement only — every action here also works without JS where it matters.

let toastTimer = null;

function toast(message, undoLabel, undoAction) {
  const el = document.getElementById('undoToast') || (() => {
    const t = document.createElement('div');
    t.id = 'undoToast';
    t.className = 'toast';
    t.innerHTML = `
      <div class="toast-body"><div class="toast-msg"></div></div>
      <div class="toast-actions"></div>
    `;
    document.body.appendChild(t);
    return t;
  })();
  el.querySelector('.toast-msg').textContent = message;
  const actions = el.querySelector('.toast-actions');
  actions.innerHTML = '';
  if (undoLabel && undoAction) {
    const btn = document.createElement('button');
    btn.textContent = undoLabel;
    btn.type = 'button';
    btn.addEventListener('click', () => { undoAction(); el.classList.add('hidden'); });
    actions.appendChild(btn);
  }
  el.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 5000);
}

function csrfToken() {
  const meta = document.querySelector('meta[name="csrf-token"]');
  return meta ? meta.content : '';
}

async function postJson(url, payload) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-csrf-token': csrfToken() },
    body: JSON.stringify(payload),
  });
  return res.json().catch(() => ({ ok: res.ok }));
}

document.addEventListener('DOMContentLoaded', () => {
  // No automatic theme switching: the server renders the learner's saved theme,
  // light by default, and only an explicit choice in Settings changes it.

  // Confirm destructive forms.
  for (const form of document.querySelectorAll('form[data-confirm]')) {
    form.addEventListener('submit', (e) => {
      if (!window.confirm(form.dataset.confirm)) e.preventDefault();
    });
  }

  setupFlashcards();
  setupTasks();
  setupWatchSlider();
  setupHabits();
  setupFocusTimer();
  setupSettingsPreview();
  setupQuizPalette();
  setupQuizFlags();
  setupQuizKeyboard();
  setupQuizTimer();
  setupOnboarding();
  setupCatalog();
  setupLessonNotes();
  setupWidgetToggles();
  setupReferral();
  setupSessionCountdown();
  setupSwipeGestures();
});

// ---- flashcards: flip + spaced-repetition grading ----
function setupFlashcards() {
  for (const card of document.querySelectorAll('.flashcard')) {
    const face = card.querySelector('.flashcard-face');
    const hint = card.querySelector('.flashcard-hint');
    if (face) {
      face.addEventListener('click', () => {
        card.classList.toggle('is-flipped');
        face.setAttribute('aria-pressed', String(card.classList.contains('is-flipped')));
        if (hint) hint.textContent = card.classList.contains('is-flipped') ? 'Click to hide answer' : 'Click to reveal';
      });
    }
    for (const btn of card.querySelectorAll('[data-review]')) {
      btn.addEventListener('click', async () => {
        const grade = Number(btn.dataset.grade ?? (btn.dataset.known === '1' ? 2 : 0));
        const data = await postJson(`/flashcards/${btn.dataset.review}/review`, { grade });
        if (!data.ok) { alert(data.error || 'Sign in to track flashcards.'); return; }
        card.classList.remove('is-due');
        card.classList.toggle('is-known', (data.level ?? 0) >= 2);
        const status = card.querySelector('.fc-status');
        if (status) status.textContent = nextLabel(data.dueAt);
      });
    }
  }
}

function nextLabel(dueAt) {
  if (!dueAt) return '';
  const ms = new Date(dueAt).getTime() - Date.now();
  if (ms <= 0) return 'Due now';
  const mins = Math.round(ms / 60000);
  if (mins < 60) return `Next in ${mins}m`;
  const days = Math.round(mins / 60 / 24);
  return days <= 1 ? 'Next tomorrow' : `Next in ${days}d`;
}

// Circadian theme: light from 7:00–19:00 local time, dark otherwise.
function circadianTheme() {
  const hour = new Date().getHours();
  return hour >= 7 && hour < 19 ? 'firefox-light' : 'firefox-dark';
}

// ---- checklist tasks ----
function setupTasks() {
  for (const box of document.querySelectorAll('.task-check')) {
    box.addEventListener('change', async () => {
      const li = box.closest('.task');
      const wasChecked = box.checked;
      const taskId = box.dataset.taskId;
      const taskTitle = li?.querySelector('.lesson-link, .task-title')?.textContent?.trim() || 'task';
      if (li) li.classList.toggle('is-done', box.checked);
      try {
        await postJson(`/tasks/${taskId}/toggle`, { done: box.checked });
        if (!wasChecked && box.checked) {
          toast(`Marked “${taskTitle}” complete`, 'Undo', async () => {
            await postJson(`/tasks/${taskId}/toggle`, { done: false });
            li.classList.remove('is-done');
            box.checked = false;
          });
        } else if (wasChecked && !box.checked) {
          toast(`Reopened “${taskTitle}”`, 'Redo', async () => {
            await postJson(`/tasks/${taskId}/toggle`, { done: true });
            li.classList.add('is-done');
            box.checked = true;
          });
        }
      } finally {
        updateTaskSummary();
      }
    });
  }
  updateTaskSummary();
}

function updateTaskSummary() {
  const summary = document.getElementById('taskSummary');
  if (!summary) return;
  const boxes = [...document.querySelectorAll('.task-check')];
  if (!boxes.length) { summary.textContent = ''; return; }
  const done = boxes.filter((b) => b.checked).length;
  summary.textContent = `${done} of ${boxes.length} tasks complete`;
}

// ---- video watched slider ----
function setupWatchSlider() {
  const slider = document.getElementById('watch');
  if (!slider || !slider.dataset.url) return;
  const out = document.getElementById('watchValue');
  let timer = null;
  slider.addEventListener('input', () => {
    if (out) out.textContent = slider.value;
    clearTimeout(timer);
    timer = setTimeout(() => postJson(slider.dataset.url, { pct: Number(slider.value) }), 350);
  });
}

// ---- daily habit check-ins ----
function setupHabits() {
  for (const cell of document.querySelectorAll('.habit-cell[data-habit]')) {
    if (cell.disabled) continue;
    cell.addEventListener('click', async () => {
      const done = cell.dataset.done !== '1';
      cell.dataset.done = done ? '1' : '0';
      cell.classList.toggle('is-done', done);
      await postJson(`/habits/${cell.dataset.habit}/toggle`, { day: cell.dataset.day, done });
    });
  }
}

// ---- 50-minute focus timer ----
function setupFocusTimer() {
  const clock = document.getElementById('focusClock');
  const todayEl = document.getElementById('focusToday');
  const startBtn = document.querySelector('[data-focus="start"]');
  const stopBtn = document.querySelector('[data-focus="stop"]');
  const resetBtn = document.querySelector('[data-focus="reset"]');
  if (!clock || !startBtn) return;

  const BLOCK = 50 * 60; // seconds
  let remaining = BLOCK;
  let startedAt = null;
  let ticker = null;

  const render = () => {
    const m = String(Math.floor(remaining / 60)).padStart(2, '0');
    const s = String(remaining % 60).padStart(2, '0');
    clock.textContent = `${m}:${s}`;
  };
  const elapsedMinutes = () => (startedAt ? Math.max(1, Math.round((Date.now() - startedAt) / 60000)) : 0);
  const addToday = (mins) => { if (todayEl) todayEl.textContent = String((Number(todayEl.textContent) || 0) + mins); };

  const reset = () => {
    clearInterval(ticker);
    ticker = null;
    startedAt = null;
    remaining = BLOCK;
    render();
    startBtn.hidden = false;
    if (stopBtn) stopBtn.hidden = true;
  };

  startBtn.addEventListener('click', () => {
    if (ticker) return;
    startedAt = Date.now();
    startBtn.hidden = true;
    if (stopBtn) stopBtn.hidden = false;
    ticker = setInterval(async () => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(ticker); ticker = null;
        const data = await postJson('/activity', { minutes: 50 });
        addToday(data.minutes || 50);
        clock.textContent = 'Done!';
        startBtn.hidden = false;
        if (stopBtn) stopBtn.hidden = true;
        return;
      }
      render();
      // Microbreak nudge at 20 minutes of continuous focus.
      const elapsed = Math.floor((BLOCK - remaining) / 60);
      if (elapsed === 20 && remaining > 0) {
        toast('20-minute focus block — time for a microbreak?', 'Stand up & stretch', () => {});
      }
    }, 1000);
    render();
  });

  if (stopBtn) {
    stopBtn.addEventListener('click', async () => {
      const mins = elapsedMinutes();
      const data = await postJson('/activity', { minutes: mins });
      addToday(data.minutes || mins);
      reset();
    });
  }
  if (resetBtn) resetBtn.addEventListener('click', reset);

  render();
}

// ---- settings: live theme/accent preview ----
function setupSettingsPreview() {
  const themeInputs = document.querySelectorAll('input[name="theme"]');
  const accentInputs = document.querySelectorAll('input[name="accent"]');
  if (!themeInputs.length && !accentInputs.length) return;

  const select = (input) => {
    const group = input.closest('.skin-grid');
    if (group) for (const opt of group.querySelectorAll('.skin-option')) opt.classList.remove('is-selected');
    input.closest('.skin-option')?.classList.add('is-selected');
  };

  for (const input of themeInputs) {
    input.addEventListener('change', () => {
      document.documentElement.dataset.theme = input.value;
      select(input);
    });
  }
  for (const input of accentInputs) {
    input.addEventListener('change', () => {
      document.documentElement.dataset.accent = input.value;
      select(input);
    });
  }
}

// ---- FIX 1: Quiz palette ----
function setupQuizPalette() {
  const palette = document.querySelector('.quiz-palette');
  if (!palette) return;
  const cells = palette.querySelectorAll('.palette-cell');
  const form = document.getElementById('quizForm');
  if (!form) return;

  // Update palette when options are selected
  form.addEventListener('change', (e) => {
    if (e.target.type !== 'radio') return;
    const fieldset = e.target.closest('.question');
    if (!fieldset) return;
    const qIndex = Number(fieldset.dataset.questionIndex);
    const cell = cells[qIndex];
    if (cell) {
      cell.classList.remove('is-unanswered');
      cell.classList.add('is-answered');
    }
    updateQuizProgress();
  });

  // Click palette cell to scroll to question
  cells.forEach((cell) => {
    cell.addEventListener('click', () => {
      const qIndex = Number(cell.dataset.questionIndex);
      const target = document.getElementById(`q${qIndex}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.focus();
      }
    });
  });

  // Set first question as current
  if (cells.length) cells[0].classList.add('is-current');
}

function updateQuizProgress() {
  const progressText = document.getElementById('quizProgressText');
  const form = document.getElementById('quizForm');
  if (!progressText || !form) return;
  const questions = form.querySelectorAll('.question');
  let answered = 0;
  questions.forEach((q) => {
    if (q.querySelector('input[type="radio"]:checked')) answered++;
  });
  progressText.textContent = `Question ${answered + 1} of ${questions.length}`;
}

// ---- FIX 1: Quiz flag toggle ----
function setupQuizFlags() {
  const flagBtns = document.querySelectorAll('.flag-btn');
  if (!flagBtns.length) return;

  flagBtns.forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const questionId = Number(btn.dataset.flagQuestion);
      const lessonId = btn.closest('form')?.action.match(/\/lessons\/(\d+)/)?.[1];
      if (!questionId || !lessonId) return;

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

// ---- FIX 1: Quiz keyboard shortcuts ----
function setupQuizKeyboard() {
  const form = document.getElementById('quizForm');
  if (!form) return;

  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select')) return;

    // 1-4: select option
    if (e.key >= '1' && e.key <= '4') {
      const currentQ = document.querySelector('.question.is-current') || document.querySelector('.question');
      if (currentQ) {
        const options = currentQ.querySelectorAll('input[type="radio"]');
        const idx = Number(e.key) - 1;
        if (options[idx]) {
          options[idx].checked = true;
          options[idx].dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
    }

    // F: toggle flag
    if (e.key === 'f' || e.key === 'F') {
      const currentQ = document.querySelector('.question.is-current') || document.querySelector('.question');
      const flagBtn = currentQ?.querySelector('.flag-btn');
      if (flagBtn) flagBtn.click();
    }

    // Arrow keys: navigate
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      navigateQuestion(1);
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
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
    questions[current]?.classList.remove('is-current');
    questions[next].classList.add('is-current');
    questions[next].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ---- FIX 1: Quiz timer ----
function setupQuizTimer() {
  const timer = document.getElementById('quizTimer');
  if (!timer) return;
  const minutes = Number(timer.dataset.minutes) || 0;
  if (!minutes) return;

  let remaining = minutes * 60;
  const interval = setInterval(() => {
    remaining--;
    if (remaining <= 0) {
      clearInterval(interval);
      timer.textContent = '00:00';
      timer.classList.add('is-warning');
      return;
    }
    const m = String(Math.floor(remaining / 60)).padStart(2, '0');
    const s = String(remaining % 60).padStart(2, '0');
    timer.textContent = `${m}:${s}`;
    if (remaining < 300) timer.classList.add('is-warning');
  }, 1000);
}

// ---- FIX 2: Onboarding ----
function setupOnboarding() {
  const search = document.getElementById('onboardingSearch');
  if (!search) return;
  const items = document.querySelectorAll('.onboarding-exam-item');
  if (!items.length) return;

  search.addEventListener('input', () => {
    const query = search.value.toLowerCase();
    items.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(query) ? '' : 'none';
    });
  });
}

// ---- FIX 6: Catalog search, vendor filter and layout toggle ----
function setupCatalog() {
  const search = document.getElementById('catalogSearch');
  // /catalog has one grid; /vendors has several lists inside one view wrapper.
  const grid = document.getElementById('catalogGrid') || document.getElementById('catalogView');
  if (!search || !grid) return;
  const rows = Array.from(grid.querySelectorAll('.crow'));
  if (!rows.length) return;

  const chips = Array.from(document.querySelectorAll('.catalog-tools .chip[data-vendor]'));
  const viewButtons = Array.from(document.querySelectorAll('.catalog-view button[data-view]'));
  const view = document.getElementById('catalogView');

  let vendor = 'all';
  let query = '';

  // A learner types "SC - 300", "sc 300", "sc300" or "SAA C03" and expects the
  // same course to come back. So the search text is reduced to letters and
  // digits on both sides before comparing: "SC-300" and "SC - 300" become the
  // same string, and a query matches a course whose code, title or topic
  // contains it. The server also puts a normalised copy on every row
  // (data-search) so the work is done once, not on every keystroke.
  const normalise = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const rowSearch = (row) => row.dataset.search || normalise(row.textContent);

  // Filtering is a pure function of (query, vendor), so the two controls can never
  // fight each other — the old code let a search result and a chip result disagree.
  const apply = () => {
    const q = normalise(query);
    let shown = 0;
    for (const row of rows) {
      const matchesVendor = vendor === 'all' || row.dataset.vendor === vendor;
      const matchesQuery = !q || rowSearch(row).includes(q);
      row.hidden = !(matchesVendor && matchesQuery);
      if (!row.hidden) shown += 1;
    }
    // Never leave the learner staring at an empty list with no explanation.
    const empty = document.getElementById('catalogEmpty');
    if (empty) {
      empty.hidden = shown !== 0;
      if (shown === 0) {
        const what = vendor === 'all' ? '' : ' in this vendor';
        empty.textContent = 'No course matches that search' + what + '. Try the exam code without spaces, e.g. SC-300.';
      }
    }
    return shown;
  };

  let debounceTimer;
  search.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => { query = search.value; apply(); }, 160);
  });

  for (const chip of chips) {
    chip.addEventListener('click', () => {
      const wanted = chip.dataset.vendor || 'all';
      // A chip that no row belongs to must not wipe the list. Fall back to
      // showing everything rather than an empty page with no reason.
      vendor = (wanted === 'all' || rows.some((r) => r.dataset.vendor === wanted)) ? wanted : 'all';
      for (const c of chips) {
        const on = c === chip && vendor === wanted;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
      apply();
    });
  }

  for (const btn of viewButtons) {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.view === 'cards' ? 'cards' : 'list';
      if (view) view.dataset.view = mode;
      for (const b of viewButtons) {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });
  }
}

// ---- FIX 7: Lesson notes auto-save ----
function setupLessonNotes() {
  const textarea = document.getElementById('lessonNotes');
  if (!textarea) return;
  const status = document.getElementById('notesStatus');
  const form = document.getElementById('notesForm');
  if (!form) return;

  let debounceTimer;
  textarea.addEventListener('input', () => {
    if (status) status.textContent = 'Saving...';
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(async () => {
      const url = form.action;
      const formData = new FormData(form);
      await fetch(url, { method: 'POST', body: formData });
      if (status) status.textContent = 'Saved';
      setTimeout(() => { if (status) status.textContent = ''; }, 2000);
    }, 800);
  });
}

// ---- FIX 9: Widget toggles ----
function setupWidgetToggles() {
  const toggles = document.querySelectorAll('.widget-toggle');
  if (!toggles.length) return;

  toggles.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const widget = btn.dataset.widget;
      const isOff = btn.classList.toggle('is-off');
      btn.setAttribute('aria-pressed', String(!isOff));

      // Hide/show widget
      const widgetEl = document.getElementById(`widget-${widget}`);
      if (widgetEl) widgetEl.classList.toggle('widget-hidden', isOff);

      // Save preference
      await postJson('/settings/widgets', { [widget]: !isOff });
    });
  });
}

// ---- referral code: mint on first use, copy after that ----
function setupReferral() {
  const btn = document.getElementById('referral-generate');
  const input = document.getElementById('referral-code');
  if (!btn || !input) return;
  const note = document.getElementById('referral-note');

  btn.addEventListener('click', async () => {
    // A code already on screen means the useful action is to copy it.
    if (input.value) {
      try {
        await navigator.clipboard.writeText(input.value);
        toast('Referral code copied.');
      } catch {
        input.select();
        toast('Press Ctrl+C to copy your code.');
      }
      return;
    }

    btn.disabled = true;
    const data = await postJson('/settings/referral', {});
    btn.disabled = false;
    if (data.ok && data.code) {
      input.value = data.code;
      btn.textContent = 'Copy code';
      if (note) note.textContent = '0 uses so far.';
      toast('Your referral code is ready.');
    } else {
      toast(data.error || 'Could not create a code.');
    }
  });
}

// ---- FIX 9: Session countdown ----
function setupSessionCountdown() {
  const el = document.getElementById('sessionCountdown');
  if (!el) return;
  const target = new Date(el.dataset.target);
  if (isNaN(target.getTime())) return;

  const interval = setInterval(() => {
    const diff = Math.max(0, target.getTime() - Date.now());
    const hours = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    el.textContent = `${hours}h ${mins}m`;
    if (diff <= 0) clearInterval(interval);
  }, 60000);
}

// ---- FIX 5: Swipe gestures ----
function setupSwipeGestures() {
  // Flashcard swipe
  const flashcards = document.querySelectorAll('.flashcard');
  flashcards.forEach((card) => {
    let startX = 0;
    let startY = 0;

    card.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    card.addEventListener('touchend', (e) => {
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const diffX = endX - startX;
      const diffY = endY - startY;

      if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
        // Horizontal swipe - flip card
        const face = card.querySelector('.flashcard-face');
        if (face) face.click();
      }
    }, { passive: true });
  });

  // Quiz swipe navigation
  const quizForm = document.getElementById('quizForm');
  if (!quizForm) return;
  let quizStartX = 0;

  quizForm.addEventListener('touchstart', (e) => {
    quizStartX = e.touches[0].clientX;
  }, { passive: true });

  quizForm.addEventListener('touchend', (e) => {
    const diffX = e.changedTouches[0].clientX - quizStartX;
    if (Math.abs(diffX) > 80) {
      navigateQuestion(diffX < 0 ? 1 : -1);
    }
  }, { passive: true });
}
