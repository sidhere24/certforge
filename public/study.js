// Study surfaces: Recall, habits, the focus timer, question of the day, plans and catalog.
//
// Loaded as an ordered classic script before boot.js: the functions stay
// global, so the page behaves exactly as it did when this was one file.


// ---- question of the day: answer once per day via AJAX ----
function setupQOD() {
  const form = document.getElementById('qodForm');
  if (!form) return;
  const btn = document.getElementById('qodBtn');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!btn) return;
    const selected = form.querySelector('input[name="option"]:checked');
    if (!selected) return;
    btn.disabled = true;
    btn.classList.add('qod-btn-loading');
    btn.textContent = 'Answering…';
    const body = new URLSearchParams();
    body.set('day', form.querySelector('input[name="day"]').value);
    body.set('question_id', form.querySelector('input[name="question_id"]').value);
    body.set('option', selected.value);
    body.set('correct', selected.value === form.dataset.correct ? '1' : '0');
    // The correct index is carried on the form when rendered answered; for the
    // initial state we compare against the rendered correct option.
    try {
      const res = await fetch('/qod/answer', {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded', 'x-csrf-token': csrfToken() },
        body,
      });
      const html = await res.text();
      const panel = document.getElementById('qod');
      if (panel && res.ok) {
        panel.innerHTML = html;
        // Re-hook the new form if it is still unanswered.
        setupQOD();
      }
    } catch (err) {
      btn.disabled = false;
      btn.classList.remove('qod-btn-loading');
      btn.textContent = 'Answer';
    }
  });
}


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


// ---- FIX 2: Onboarding ----
function setupOnboarding() {
  const search = document.getElementById('onboardingSearch');
  if (!search) return;
  // The list is split across a cap and a disclosure, so both halves are
  // searched - otherwise a learner typing the name of an exam in the hidden
  // half is told it does not exist.
  const remainder = document.getElementById('onboardingRemainder');
  const more = document.getElementById('onboardingMore');
  const items = Array.from(document.querySelectorAll('.onboarding-exam-item'))
    .concat(remainder ? Array.from(remainder.querySelectorAll('.onboarding-exam-item')) : []);
  if (!items.length) return;

  search.addEventListener('input', () => {
    const query = search.value.toLowerCase();
    let shown = 0;
    items.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(query) ? '' : 'none';
      if (item.style.display !== 'none') shown += 1;
    });
    if (more) {
      const inRemainder = remainder
        ? Array.from(remainder.querySelectorAll('.onboarding-exam-item'))
          .some((i) => i.style.display !== 'none')
        : false;
      more.hidden = shown === 0;
      if (inRemainder) more.open = true;
      const count = more.querySelector('.list-count');
      if (count) count.textContent = `${shown} shown`;
    }
  });
}


// ---- the practice picker's search ----
function setupPracticeSearch() {
  const search = document.getElementById('practiceSearch');
  if (!search) return;
  const remainder = document.getElementById('practiceRemainder');
  const more = document.getElementById('practiceMore');
  const cards = Array.from(document.querySelectorAll('#practiceGrid .course-card'))
    .concat(remainder ? Array.from(remainder.querySelectorAll('.course-card')) : []);
  if (!cards.length) return;

  const normalise = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  search.addEventListener('input', () => {
    const q = normalise(search.value);
    let shown = 0;
    for (const card of cards) {
      const key = card.dataset.search || normalise(card.textContent);
      card.hidden = Boolean(q) && !key.includes(q);
      if (!card.hidden) shown += 1;
    }
    if (more) {
      const inRemainder = remainder
        ? Array.from(remainder.querySelectorAll('.course-card')).some((c) => !c.hidden)
        : false;
      more.hidden = shown === 0;
      if (inRemainder) more.open = true;
      const count = more.querySelector('.list-count');
      if (count) count.textContent = `${shown} shown`;
    }
  });
}


// ---- the booking desk's filter ---------------------------------------------
// The server renders every bookable exam inside a vendor accordion. The input
// filters that already-rendered list without a round trip: a learner who types
// "sc-300" should see the row before they finish typing. The form still
// submits without JavaScript, so the page works either way.
function setupBookingDesk() {
  const search = document.getElementById('book-q');
  if (!search) return;
  const rows = Array.from(document.querySelectorAll('.book-row[data-search]'));
  const groups = Array.from(document.querySelectorAll('.book-group'));
  const counter = document.getElementById('bookResultCount');
  if (!rows.length || !groups.length) return;

  const normalise = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const apply = () => {
    const q = normalise(search.value);
    let shown = 0;
    for (const row of rows) {
      row.hidden = Boolean(q) && !row.dataset.search.includes(q);
      if (!row.hidden) shown += 1;
    }
    for (const group of groups) {
      const visible = Array.from(group.querySelectorAll('.book-row[data-search]')).some((row) => !row.hidden);
      group.hidden = !visible;
      if (q && visible) group.open = true;
    }
    if (counter) {
      const total = counter.dataset.total || rows.length;
      counter.textContent = q
        ? `${shown} of ${total} bookable exams for “${search.value.trim()}”.`
        : `${total} bookable exams. Search by code, name or vendor.`;
    }
  };

  counter?.setAttribute('data-total', String(rows.length));
  let timer;
  search.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(apply, 120);
  });
  search.addEventListener('keydown', (event) => {
    // The live filter is useful, but Enter should still submit the form so a
    // shared URL carries the search. Let the browser do it.
    if (event.key === 'Escape') {
      search.value = '';
      apply();
    }
  });
  // An initial query was filtered on the server; keep the counter honest.
  if (search.value.trim()) apply();
}


// ---- FIX 6: Catalog search, vendor filter and layout toggle ----
function setupCatalog() {
  const search = document.getElementById('catalogSearch');
  // /catalog has one grid; /vendors has several lists inside one view wrapper.
  // The catalogue splits its rows across a cap and a disclosure, so the rows
  // are collected from both.
  const grid = document.getElementById('catalogGrid') || document.getElementById('catalogView');
  if (!search || !grid) return;
  const more = document.getElementById('catalogMore');
  const remainder = document.getElementById('catalogRemainder');
  const rows = Array.from(grid.querySelectorAll('.crow'))
    .concat(remainder ? Array.from(remainder.querySelectorAll('.crow')) : []);
  if (!rows.length) return;

  const chips = Array.from(document.querySelectorAll('.catalog-tools .chip[data-vendor]'));
  const vendorSelect = document.getElementById('catalogVendor');
  const sortSelect = document.getElementById('catalogSort');
  const viewButtons = Array.from(document.querySelectorAll('.catalog-view button[data-view]'));
  const view = document.getElementById('catalogView');
  const status = document.getElementById('catalogStatus');
  const reset = document.getElementById('catalogReset');
  const empty = document.getElementById('catalogEmpty');
  const firstPageCount = grid.querySelectorAll('.crow').length;
  const originalRows = rows.slice();
  let autoOpenedMore = false;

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

  const vendorLabel = () => {
    const option = vendorSelect?.selectedOptions?.[0];
    if (vendor === 'all') return '';
    return option ? option.textContent.replace(/\s*\(\d+\)\s*$/, '') : '';
  };

  const setVendor = (next) => {
    // A vendor that no row belongs to must not wipe the list. Fall back to
    // showing everything rather than an empty page with no reason.
    vendor = (next === 'all' || rows.some((r) => r.dataset.vendor === next)) ? next : 'all';
    for (const c of chips) {
      const on = c.dataset.vendor === vendor;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (vendorSelect && vendorSelect.value !== vendor) vendorSelect.value = vendor;
  };

  // Filtering is a pure function of (query, vendor), so the two controls can never
  // fight each other — the old code let a search result and a chip result disagree.
  const apply = () => {
    const q = normalise(query);
    const filtered = Boolean(q) || vendor !== 'all';
    let shown = 0;
    for (const row of rows) {
      const matchesVendor = vendor === 'all' || row.dataset.vendor === vendor;
      const matchesQuery = !q || rowSearch(row).includes(q);
      row.hidden = !(matchesVendor && matchesQuery);
      if (!row.hidden) shown += 1;
    }

    // A search that matches rows in the hidden half has to open the
    // disclosure, or the learner is told there is nothing when there is. When
    // every match is already on the first page, the disclosure has nothing
    // left to reveal and is hidden instead of offering a dead control.
    //
    // Clearing the filters has to undo both moves: the disclosure reappears
    // and closes again, otherwise it stayed hidden for the rest of the visit
    // and the page claimed to show 211 exams while showing 20.
    if (more) {
      const remainderMatches = remainder
        ? Array.from(remainder.querySelectorAll('.crow')).filter((r) => !r.hidden).length
        : 0;
      if (filtered) {
        more.hidden = shown === 0 || remainderMatches === 0;
        if (remainderMatches > 0) {
          more.open = true;
          autoOpenedMore = true;
        }
      } else {
        more.hidden = false;
        if (autoOpenedMore) {
          more.open = false;
          autoOpenedMore = false;
        }
      }
      const count = more.querySelector('.list-count');
      if (count) {
        count.textContent = filtered ? `${remainderMatches} more match${remainderMatches === 1 ? '' : 'es'}` : `${rows.length - firstPageCount} more`;
      }
    }

    // The count is the accessible version of "did my search work?". It is a
    // live region, so a screen-reader user hears the result change without
    // having to go looking for the empty-state paragraph.
    if (status) {
      status.textContent = rows.length === 0
        ? 'No exams available'
        : filtered
          ? shown === 0
            ? 'No exams match'
            : shown === 1
              ? '1 matching exam'
              : `${shown} matching exams`
          : `Showing ${Math.min(firstPageCount, rows.length)} of ${rows.length} exams`;
    }
    if (reset) reset.hidden = !filtered;

    // Never leave the learner staring at an empty list with no explanation.
    if (empty) {
      empty.hidden = shown !== 0;
      if (shown === 0) {
        const what = vendor === 'all' ? '' : ` in ${vendorLabel()}`;
        empty.textContent = `No exam matches that search${what}. Try the code without spaces, e.g. SC-300, or clear the filters.`;
      }
    }
    return shown;
  };

  let debounceTimer;
  search.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      query = search.value;
      const shown = apply();
      // One event per committed query, not one per keystroke. The normalised
      // text is short and shaped like an exam code; the count tells us whether
      // learners find anything without reading their raw input.
      const q = normalise(query);
      if (q.length >= 2) trackEvent('catalog_search', { q, n: shown });
    }, 160);
  });

  for (const chip of chips) {
    chip.addEventListener('click', () => {
      const before = vendor;
      setVendor(chip.dataset.vendor || 'all');
      apply();
      if (vendor !== before) trackEvent('catalog_vendor', { vendor });
    });
  }

  vendorSelect?.addEventListener('change', () => {
    const before = vendor;
    setVendor(vendorSelect.value || 'all');
    apply();
    if (vendor !== before) trackEvent('catalog_vendor', { vendor });
  });

  if (reset) {
    reset.addEventListener('click', () => {
      query = '';
      search.value = '';
      setVendor('all');
      apply();
      trackEvent('catalog_reset');
      search.focus();
    });
  }

  // Opening "Show all" reveals every row, so the count has to say so rather
  // than keep claiming only the first page is on screen.
  more?.addEventListener('toggle', () => {
    if (!status || normalise(query) || vendor !== 'all') return;
    if (more.open) trackEvent('catalog_show_all');
    status.textContent = more.open
      ? `Showing all ${rows.length} exams`
      : `Showing ${Math.min(firstPageCount, rows.length)} of ${rows.length} exams`;
  });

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

  // Sorting reorders the rows the server already rendered — it does not fetch
  // a new page, so search and vendor selection stay intact. The cap stays the
  // same: the first N sorted rows are on screen, the rest in the disclosure.
  const titleOf = (row) => (row.dataset.title || row.textContent || '').trim().toLocaleLowerCase();
  const comparators = {
    default: null,
    shortest: (a, b) => (Number(a.dataset.hours) || 0) - (Number(b.dataset.hours) || 0) || titleOf(a).localeCompare(titleOf(b)),
    questions: (a, b) => (Number(b.dataset.questions) || 0) - (Number(a.dataset.questions) || 0) || titleOf(a).localeCompare(titleOf(b)),
    az: (a, b) => titleOf(a).localeCompare(titleOf(b)),
  };
  sortSelect?.addEventListener('change', () => {
    const cmp = comparators[sortSelect.value] || comparators.default;
    const ordered = (cmp ? originalRows.slice().sort(cmp) : originalRows.slice());
    const first = document.createDocumentFragment();
    for (const row of ordered.slice(0, firstPageCount)) first.appendChild(row);
    grid.appendChild(first);
    if (remainder) {
      const rest = document.createDocumentFragment();
      for (const row of ordered.slice(firstPageCount)) rest.appendChild(row);
      remainder.appendChild(rest);
    }
    apply();
    trackEvent('catalog_sort', { sort: sortSelect.value });
  });

  // A search that arrives in the URL — from the landing page's "find your
  // exam" box, or a shared link — has to filter the list, not sit in the box
  // doing nothing. The box is filled as well, so the learner can edit it.
  const initial = new URLSearchParams(window.location.search).get('q');
  if (initial) {
    search.value = initial;
    query = initial;
    apply();
  }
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
