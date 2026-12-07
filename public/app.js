// Progressive enhancement only — every action here also works without JS where it matters.

let toastTimer = null;

function reducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function scrollBehavior() {
  return reducedMotion() ? 'auto' : 'smooth';
}
// Pause any SMIL-driven diagram pulses for learners who prefer reduced
// motion; the diagrams still render, just without the travelling pulse.
function setupConceptDiagrams() {
  if (!reducedMotion()) return;
  document.querySelectorAll('.concept-diagram').forEach((svg) => {
    if (typeof svg.pauseAnimations === 'function') svg.pauseAnimations();
  });
}

function toast(message, undoLabel, undoAction) {
  const el = document.getElementById('undoToast') || (() => {
    const t = document.createElement('div');
    t.id = 'undoToast';
    t.className = 'toast';
    t.setAttribute('role', 'status');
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

// Keep Tab inside a modal dialog (WCAG 2.4.3). Returns true if the keydown
// was handled. There is no focus trap elsewhere on the site by design.
function trapDialogTab(event, dialog) {
  if (event.key !== 'Tab') return false;
  const focusables = dialog.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])');
  if (!focusables.length) return false;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
    return true;
  }
  if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
    return true;
  }
  return false;
}

async function postJson(url, payload) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-csrf-token': csrfToken() },
    body: JSON.stringify(payload),
  });
  return res.json().catch(() => ({ ok: res.ok }));
}

// Page errors go to the same first-party events endpoint the funnel uses: a
// dead button is worth knowing about, and one learner's screenshot is not a
// bug report. Best effort - a failed report must never affect the page.
function reportClientError(kind, detail) {
  try {
    void postJson('/api/events', {
      type: 'client_error',
      message: `${kind}: ${String(detail || 'unknown').slice(0, 160)}`,
      path: window.location.pathname.slice(0, 80),
    }).catch(() => {});
  } catch { /* nothing to do about a failed report */ }
}
window.addEventListener('error', (e) => reportClientError('error', e.message));
window.addEventListener('unhandledrejection', (e) => reportClientError('rejection', e.reason?.message || e.reason));

// A quiet placeholder while a fetched panel is on its way: the page keeps its
// shape instead of jumping when the content lands.
function skeletonHtml(label) {
  return `<div class="skeleton" role="status" aria-live="polite">
    <span class="sr-only">${label}</span>
    <div class="skeleton-line"></div><div class="skeleton-line is-short"></div><div class="skeleton-line"></div>
  </div>`;
}

// First-party, best-effort funnel events. The server allowlists the type and
// scrubs the fields, so this is only a courier: no PII, no free-form strings
// beyond a short query, and a failure here must never affect the learner.
function trackEvent(type, meta = {}) {
  try { void postJson('/api/events', { type, ...meta }).catch(() => {}); } catch { /* metrics are not the product */ }
}

// Lab practice sandbox: a self-contained terminal that recognises the commands
// in the lesson's lab playbook and shows the expected output. It runs nothing
// and connects nowhere — it exists so a learner can rehearse the rhythm of a
// command line before touching a real tenant. The command/output transcript is
// embedded by the server in data-sandbox on .lab-sandbox.
function parseLabCommands(code) {
  const lines = String(code || '').split('\n');
  const commands = [];
  let buf = '';
  let quote = null;
  let heredoc = null;
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (heredoc) {
      if (line.trim() === heredoc) heredoc = null;
      else if (buf) buf += '\n' + raw;
      continue;
    }
    if (!buf && /^\s*#/.test(line)) continue;
    if (!buf && !line.trim()) continue;
    buf = buf ? buf + '\n' + line.trim() : line.trim();
    // count quotes to catch line continuations
    const sansComments = buf.replace(/'[^']*'/g, '').replace(/"[^"]*"/g, '');
    const singles = (sansComments.match(/'/g) || []).length;
    const doubles = (sansComments.match(/"/g) || []).length;
    quote = singles % 2 === 1 ? "'" : (doubles % 2 === 1 ? '"' : null);
    const hd = buf.match(/<<-?['"]?([A-Za-z_][A-Za-z0-9_]*)['"]?/);
    if (hd && !quote) {
      heredoc = hd[1];
      buf = buf.replace(/<<-?['"]?[A-Za-z_][A-Za-z0-9_]*['"]?/, '').trimEnd();
      if (!buf) { buf = ''; continue; }
    }
    if (quote) continue;
    commands.push(buf.trim());
    buf = '';
  }
  if (buf.trim()) commands.push(buf.trim());
  return commands.filter((c) => c.length > 1);
}

function setupLabSandbox() {
  document.querySelectorAll('.lab-sandbox').forEach((root) => {
    const data = root.getAttribute('data-sandbox');
    if (!data) return;
    let spec;
    try { spec = JSON.parse(data); } catch { return; }
    const commands = parseLabCommands(spec.code);
    if (!commands.length) return;
    const chunks = String(spec.output || '').split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
    const screen = root.querySelector('.sandbox-screen');
    const input = root.querySelector('.sandbox-input');
    if (!screen || !input) return;
    let history = [];
    let hIndex = -1;
    let transcript = [];
    let matched = 0;

    const print = (text, cls = '') => {
      const div = document.createElement('div');
      if (cls) div.className = cls;
      div.textContent = text;
      screen.appendChild(div);
      screen.scrollTop = screen.scrollHeight;
    };
    const prompt = () => print('admin@certforge:~$ ', 'sandbox-prompt');
    const chunkFor = (i) => (chunks.length > 1 && chunks[i] != null ? chunks[i] : (chunks[0] || ''));

    const run = () => {
      const raw = input.value.trim();
      input.value = '';
      if (!raw) return;
      print('admin@certforge:~$ ' + raw, 'sandbox-echo');
      history.push(raw);
      hIndex = history.length;
      const norm = raw.replace(/\s+/g, ' ');
      const exact = commands.find((c) => c.replace(/\s+/g, ' ') === norm);
      const partial = exact || commands.find((c) => {
        const a = c.replace(/\s+/g, ' ').split(' ');
        const b = norm.split(' ');
        return a.length > 1 && a.slice(0, Math.min(a.length, b.length)).join(' ') === b.join(' ');
      });
      if (!partial) {
        print(`sandbox: I don't recognise "${raw}". Type a command from the playbook above — for example: ${commands[0].split('\n')[0]}`, 'sandbox-unknown');
        return;
      }
      matched += 1;
      print(chunkFor(Math.min(matched - 1, chunks.length - 1)), 'sandbox-output');
      transcript.push({ command: raw, output: chunkFor(Math.min(matched - 1, chunks.length - 1)) });
    };

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); run(); return; }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (hIndex > 0) { hIndex -= 1; input.value = history[hIndex] || ''; }
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (hIndex < history.length - 1) { hIndex += 1; input.value = history[hIndex] || ''; }
        else { hIndex = history.length; input.value = ''; }
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        const v = input.value.trim();
        if (!v) { input.value = commands[0].split('\n')[0]; return; }
        const hit = commands.find((c) => c.toLowerCase().startsWith(v.toLowerCase()));
        if (hit) input.value = hit.split('\n')[0];
      }
    });
    const form = input.closest('form');
    if (form) form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
    print('Practice sandbox — type a command from the playbook, or press Tab for the first one.', 'sandbox-welcome');
    prompt();
  });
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
  setupVideoCard();
  setupVideoDock();
  setupVideoTheater();
  setupLessonOutline();
  setupConceptDiagrams();
  setupLabSandbox();
  setupVendorIndex();
  setupLazyPanels();
  setupHabits();
  setupFocusTimer();
  setupSettingsPreview();
  setupQuizPalette();
  setupQuizFlags();
  setupQuizKeyboard();
  setupQuizTimer();
  setupQuizAutosave();
  setupOnboarding();
  setupCatalog();
  setupBookingDesk();
  setupPracticeSearch();
  setupLessonNotes();
  setupWidgetToggles();
  setupReferral();
  setupSessionCountdown();
  setupSwipeGestures();
  setupInstallPrompt();
  setupStickyLandingCta();
  setupPlanCompare();
  setupQOD();
  setupOptionStrikethrough();
  setupMistakeReflection();
  setupConfidenceCalibration();
  setupInlineFeedback();
  setupMockLangToggle();
  setupOfflineBanner();
  setupCbtShortcutsModal();
  setupCommandPalette();
  setupOptionSelectionHighlight();
  setupUserFlyoutMenu();
  setupAvatarStudioPreview();
});

// ---- installable app -------------------------------------------------------
// The service worker is what makes the app installable and the last-read
// lesson available with no signal. Registration is deliberately late and
// silent: it must never delay the first screen or break an older browser.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  const button = document.getElementById('installApp');
  if (button) button.hidden = false;
});

function setupInstallPrompt() {
  const button = document.getElementById('installApp');
  if (!button) return;
  button.addEventListener('click', async () => {
    if (!deferredInstallPrompt) {
      toast('Use your browser menu: “Add to Home Screen” or “Install app”.');
      return;
    }
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    button.hidden = true;
  });
  // iOS has no beforeinstallprompt event. The button is still useful there:
  // it explains the two taps instead of doing nothing.
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIos && !window.navigator.standalone) button.hidden = false;
}

// ---- landing: sticky CTA that appears once the hero scrolls away ----
function setupStickyLandingCta() {
  const hero = document.querySelector('.landing-hero');
  const bar = document.getElementById('landingStickyCta');
  if (!hero || !bar) return;
  // Desktop keeps the full hero in view, so the bar is never needed there.
  if (window.matchMedia('(min-width: 901px)').matches) return;
  const io = new IntersectionObserver((entries) => {
    const [e] = entries;
    // Hide while any of the hero is in view; show once it has scrolled past.
    bar.hidden = e.isIntersecting;
  }, { root: null, threshold: 0 });
  io.observe(hero);
}

// ---- pricing: collapse the plan comparison on a phone ----
// It stacks into ~1,500px of labelled cards on a narrow screen, so it starts
// collapsed and the learner opens it when they want to compare.
function setupPlanCompare() {
  const el = document.getElementById('planCompare');
  if (!el) return;
  if (window.matchMedia('(max-width: 640px)').matches) el.removeAttribute('open');
}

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
// ---- the walkthrough card: click the thumbnail, the player loads ----
function setupVideoCard() {
  for (const thumb of document.querySelectorAll('.video-thumb')) {
    if (thumb.tagName !== 'BUTTON' && thumb.tagName !== 'A') {
      thumb.setAttribute('tabindex', '0');
      thumb.setAttribute('role', 'button');
      if (!thumb.getAttribute('aria-label')) thumb.setAttribute('aria-label', 'Play lesson walkthrough');
    }
    const play = () => {
      const embed = thumb.dataset.embed;
      if (!embed) { window.open(thumb.closest('.video-card')?.querySelector('a[target="_blank"]')?.href || '#', '_blank'); return; }
      const frame = document.createElement('div');
      frame.className = 'video-frame';
      frame.innerHTML = `<iframe src="${embed}" title="Lesson walkthrough" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      thumb.replaceWith(frame);
    };
    thumb.addEventListener('click', play);
    thumb.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); }
    });
  }
}

// ---- the walkthrough follows the reader, and the outline follows too ----
//
// The video is the lesson's media. While the learner reads, it moves into the
// sidebar and stays there, so the walkthrough is never scrolled away from;
// scrolling back up puts it back where it started.
//
// The outline in the sidebar shows which section the reader is in, because
// "where am I" should never be a guess.
function setupVideoDock() {
  const slot = document.getElementById('videoSlot');
  const dock = document.getElementById('videoDock');
  const card = document.getElementById('videoCard');
  if (!slot || !dock || !card) return;

  let docked = false;
  let lastY = window.scrollY;
  let queued = false;

  // The card is NOT moved in the document. Moving it would re-create the
  // iframe, and the video would start again from zero every time the reader
  // scrolled. Instead the card is pinned with CSS, so the player keeps
  // playing and keeps its position.
  const pinToSidebar = () => {
    const side = dock.parentElement;
    if (!side) return;
    const r = side.getBoundingClientRect();
    const gap = Math.max(12, Math.round(window.innerWidth - r.right));
    document.documentElement.style.setProperty('--dock-right', `${gap}px`);
    // The docked video occupies the full width of the sidebar column cleanly
    const width = Math.round(r.width);
    document.documentElement.style.setProperty('--dock-width', `${width}px`);
    // The sidebar's own panels move down so the pinned video does not cover
    // them.
    const h = Math.round(card.getBoundingClientRect().height);
    side.style.setProperty('--dock-h', `${h + 16}px`);
  };

  const tick = () => {
    if (document.querySelector('.lesson-layout')?.classList.contains('is-theater')) {
      if (docked) {
        card.classList.remove('is-docked');
        slot.classList.remove('is-docked');
        dock.classList.remove('is-active');
        dock.parentElement?.classList.remove('has-dock');
        docked = false;
        document.body.dataset.dockState = 'theater';
      }
      return;
    }

    const y = window.scrollY;
    const goingDown = y > lastY + 6;
    const goingUp = y < lastY - 6;
    lastY = y;
    const slotTop = slot.getBoundingClientRect().top;
    // On a narrow screen the sidebar sits BELOW the lesson, so pinning the
    // video there would take it out of sight. It only pins when the sidebar
    // is actually beside the text - the same breakpoint the stylesheet uses.
    const beside = window.matchMedia('(min-width: 900px)').matches;
    if (!docked && goingDown && slotTop < 72 && beside) {
      pinToSidebar();
      card.classList.add('is-docked');
      slot.classList.add('is-docked');
      dock.classList.add('is-active');
      dock.parentElement?.classList.add('has-dock');
      docked = true;
    } else if (docked && goingUp && slotTop > -24) {
      // The slot is back in view, so the video goes home.
      card.classList.remove('is-docked');
      slot.classList.remove('is-docked');
      dock.classList.remove('is-active');
      dock.parentElement?.classList.remove('has-dock');
      docked = false;
    }
    document.body.dataset.dockState = docked ? 'docked' : 'in-flow';
  };

  // The scroll event is the fast path; the interval is the safety net, so
  // the video still pins when the page is scrolled by the keyboard, by a
  // find-in-page jump, or by a container that does not bubble the event.
  let lastSeen = -1;
  const watch = () => {
    if (window.scrollY === lastSeen) return;
    lastSeen = window.scrollY;
    tick();
  };
  window.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; watch(); });
  }, { passive: true });
  document.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; watch(); });
  }, { passive: true });
  window.addEventListener('resize', () => { if (docked) pinToSidebar(); });
  setInterval(watch, 500);
  watch();
}

// ---- video theater mode (cinematic full-width toggle) ----
function setupVideoTheater() {
  const theaterBtn = document.getElementById('videoTheaterBtn');
  const layout = document.querySelector('.lesson-layout');
  const card = document.getElementById('videoCard');
  const slot = document.getElementById('videoSlot');
  if (!theaterBtn || !layout || !card) return;

  theaterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const isTheater = layout.classList.toggle('is-theater');
    const label = theaterBtn.querySelector('.theater-btn-text');
    if (label) label.textContent = isTheater ? 'Dock' : 'Theater';
    theaterBtn.classList.toggle('is-active', isTheater);

    if (isTheater) {
      if (card.classList.contains('is-docked')) {
        card.classList.remove('is-docked');
        if (slot) slot.classList.remove('is-docked');
        const dock = document.getElementById('videoDock');
        if (dock) {
          dock.classList.remove('is-active');
          dock.parentElement?.classList.remove('has-dock');
        }
      }
      card.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
    }
  });
}

// Which section is the reader in?
function setupLessonOutline() {
  const links = [...document.querySelectorAll('[data-outline]')];
  if (!links.length) return;
  const sections = links
    .map((a) => document.getElementById(a.dataset.outline))
    .filter(Boolean);
  if (!sections.length) return;

  let current = null;
  const update = () => {
    const mark = window.scrollY + Math.round(window.innerHeight * 0.25);
    let active = sections[0];
    for (const s of sections) {
      if (s.getBoundingClientRect().top + window.scrollY <= mark) active = s;
    }
    if (active === current) return;
    current = active;
    for (const a of links) {
      const on = a.dataset.outline === active.id;
      a.classList.toggle('is-current', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  };

  let queued = false;
  let lastSeen = -1;
  const watch = () => {
    if (window.scrollY === lastSeen) return;
    lastSeen = window.scrollY;
    update();
  };
  window.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; watch(); });
  }, { passive: true });
  document.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; watch(); });
  }, { passive: true });
  setInterval(watch, 500);
  update();
}

// ---- the vendor index: jump to a vendor and open it -------------------
function setupVendorIndex() {
  const index = document.querySelector('.vendor-index');
  if (!index) return;
  const openTarget = () => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const group = document.getElementById(hash);
    if (!group) return;
    if (group.tagName === 'DETAILS') group.open = true;
    group.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  };
  index.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    e.preventDefault();
    history.replaceState(null, '', link.getAttribute('href'));
    openTarget();
  });
  window.addEventListener('hashchange', openTarget);
  if (window.location.hash) openTarget();
}

// ---- load the heavy parts of the Insights page when they are wanted ----
function setupLazyPanels() {
  // A course's module table, when the learner opens that course.
  for (const details of document.querySelectorAll('.course-progress[data-course]')) {
    details.addEventListener('toggle', async () => {
      if (!details.open) return;
      const body = details.querySelector('.course-progress-body');
      if (!body || body.dataset.loaded === '1') return;
      body.dataset.loaded = '1';
      body.innerHTML = skeletonHtml('Loading this course…');
      try {
        const res = await fetch(`/insights/course/${details.dataset.course}`, { headers: { Accept: 'text/html' } });
        if (res.ok) {
          body.innerHTML = await res.text();
        } else {
          body.dataset.loaded = '0';
          body.innerHTML = '<p class="muted small">Could not load this course. Reload the page to try again.</p>';
        }
      } catch {
        body.dataset.loaded = '0';
        body.innerHTML = '<p class="muted small">Could not load this course. Reload the page to try again.</p>';
      }
    });
  }

  // The rest of the domain list.
  const btn = document.getElementById('load-domains');
  if (btn) {
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      btn.textContent = 'Loading...';
      try {
        const res = await fetch(btn.dataset.url, { headers: { Accept: 'text/html' } });
        if (res.ok) {
          const holder = document.createElement('div');
          holder.innerHTML = await res.text();
          btn.replaceWith(holder);
        } else {
          btn.textContent = 'Could not load them';
          btn.disabled = false;
        }
      } catch {
        btn.textContent = 'Could not load them';
        btn.disabled = false;
      }
    });
  }
}

function setupWatchSlider() {
  // The "watched" marker is a self-report, not a measurement: nobody
  // self-reports a video percentage accurately, and a fake number on the
  // page is worse than no number. So it is one honest click.
  const btn = document.getElementById('watchBtn');
  if (!btn || !btn.dataset.url) return;
  btn.addEventListener('click', async () => {
    const already = Number(btn.dataset.pct) >= 100;
    await postJson(btn.dataset.url, { pct: already ? 0 : 100 });
    btn.dataset.pct = already ? '0' : '100';
    btn.textContent = already ? 'I watched the walkthrough' : 'Watched';
    btn.classList.toggle('is-done', !already);
    const card = document.getElementById('videoCard');
    if (card) card.classList.toggle('is-watched', !already);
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
  const designInputs = document.querySelectorAll('input[name="design"]');
  const avatarInputs = document.querySelectorAll('input[name="avatar_id"]');
  if (!themeInputs.length && !accentInputs.length && !designInputs.length) return;

  const select = (input) => {
    const group = input.closest('.skin-grid, .design-grid, .theme-grid');
    if (group) for (const opt of group.querySelectorAll('.skin-option, .design-card')) opt.classList.remove('is-selected');
    input.closest('.skin-option, .design-card')?.classList.add('is-selected');
  };

  // The design is a whole stylesheet, so the live preview loads it the same
  // way the server will - the learner sees exactly what they are about to
  // save, not an approximation of it.
  const applyDesign = (id) => {
    document.documentElement.dataset.design = id;
    let link = document.getElementById('liveDesignSheet');
    if (id === 'studio') { if (link) link.remove(); return; }
    if (!link) {
      link = document.createElement('link');
      link.id = 'liveDesignSheet';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    link.href = `/assets/designs/${encodeURIComponent(id)}.css`;
  };

  const markChanged = () => {
    const bar = document.getElementById('settingsSaveBar');
    if (bar) {
      bar.classList.add('is-visible');
      document.body.classList.add('has-save-bar');
    }
  };

  for (const input of themeInputs) {
    input.addEventListener('change', () => {
      document.documentElement.dataset.theme = input.value;
      select(input);
      markChanged();
    });
  }
  for (const input of accentInputs) {
    input.addEventListener('change', () => {
      document.documentElement.dataset.accent = input.value;
      select(input);
      markChanged();
    });
  }
  for (const input of designInputs) {
    input.addEventListener('change', () => {
      applyDesign(input.value);
      select(input);
      // A design carries its own palette and accent, so they are selected
      // with it - visibly, here, where the learner can see the whole result
      // before saving.
      const card = input.closest('.design-card');
      const theme = card?.dataset.designTheme;
      const accent = card?.dataset.designAccent;
      if (theme) {
        document.documentElement.dataset.theme = theme;
        const t = document.querySelector(`input[name="theme"][value="${theme}"]`);
        if (t) { t.checked = true; select(t); }
      }
      if (accent) {
        document.documentElement.dataset.accent = accent;
        const a = document.querySelector(`input[name="accent"][value="${accent}"]`);
        if (a) { a.checked = true; select(a); }
      }
      markChanged();
    });
  }
  for (const input of avatarInputs) {
    input.addEventListener('change', () => { select(input); markChanged(); });
  }

  // The save bar: the old button sat at the bottom of a long page, so the
  // learner had to scroll past everything to keep a change they could see
  // already applied.
  const bar = document.getElementById('settingsSaveBar');
  if (bar) {
    bar.querySelector('[data-settings-discard]')?.addEventListener('click', () => {
      // Put the page back to what is saved, then leave.
      window.location.reload();
    });
    bar.querySelector('[data-settings-save]')?.addEventListener('click', () => {
      const form = document.getElementById('settingsForm');
      if (form) form.submit();
    });
  }
}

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

// ARIA Live region announcer for screen readers & WCAG 2.2 accessibility
function announceAria(message) {
  const el = document.getElementById('ariaLiveRegion');
  if (el) {
    el.textContent = '';
    setTimeout(() => { el.textContent = message; }, 50);
  }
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

// Distractor Elimination Tool: Cross out options you know are wrong
function setupOptionStrikethrough() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.opt-strike-btn');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const optLabel = btn.closest('.option');
    if (!optLabel) return;
    const isEliminated = optLabel.classList.toggle('is-eliminated');
    btn.setAttribute('aria-pressed', isEliminated ? 'true' : 'false');
    btn.setAttribute('title', isEliminated ? 'Restore option' : 'Eliminate option (Strikethrough)');
    if (isEliminated) {
      const input = optLabel.querySelector('input[type="radio"], input[type="checkbox"]');
      if (input && input.checked) {
        input.checked = false;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  });

  // Pearson VUE test center convention: right-click on an option label toggles strikethrough
  document.addEventListener('contextmenu', (e) => {
    const optLabel = e.target.closest('.option');
    if (!optLabel || !optLabel.closest('#quizForm, .exam-form')) return;
    if (e.target.matches('input, button')) return;
    e.preventDefault();
    const isEliminated = optLabel.classList.toggle('is-eliminated');
    const strikeBtn = optLabel.querySelector('.opt-strike-btn');
    if (strikeBtn) {
      strikeBtn.setAttribute('aria-pressed', isEliminated ? 'true' : 'false');
      strikeBtn.setAttribute('title', isEliminated ? 'Restore option' : 'Eliminate option (Strikethrough)');
    }
    if (isEliminated) {
      const input = optLabel.querySelector('input[type="radio"], input[type="checkbox"]');
      if (input && input.checked) {
        input.checked = false;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  });
}

// Metacognitive Mistake Reflection: Tag reasons for missed questions
function setupMistakeReflection() {
  const blocks = document.querySelectorAll('.mistake-reflection');
  if (!blocks.length) return;

  blocks.forEach((block) => {
    const qId = block.dataset.questionId;
    if (!qId) return;
    const saved = localStorage.getItem(`certforge_reflect_${qId}`);
    if (saved) {
      const activeBtn = block.querySelector(`.pill-btn[data-reason="${saved}"]`);
      if (activeBtn) activeBtn.classList.add('is-active');
    }

    block.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill-btn');
      if (!btn) return;
      const reason = btn.dataset.reason;
      const alreadyActive = btn.classList.contains('is-active');
      block.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('is-active'));
      if (!alreadyActive) {
        btn.classList.add('is-active');
        localStorage.setItem(`certforge_reflect_${qId}`, reason);
        toast('Reflection saved. Identifying error patterns builds exam resilience.');
      } else {
        localStorage.removeItem(`certforge_reflect_${qId}`);
      }
    });
  });
}

// Metacognitive Confidence Calibration (Confidence-Based Marking / CBM)
function setupConfidenceCalibration() {
  const blocks = document.querySelectorAll('.confidence-calibration');
  if (!blocks.length) return;

  blocks.forEach((block) => {
    const qId = block.dataset.questionId;
    if (!qId) return;
    const saved = localStorage.getItem(`certforge_conf_${qId}`);
    if (saved) {
      const activeBtn = block.querySelector(`.pill-btn[data-confidence="${saved}"]`);
      if (activeBtn) activeBtn.classList.add('is-active');
    }

    block.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill-btn');
      if (!btn) return;
      const conf = btn.dataset.confidence;
      const alreadyActive = btn.classList.contains('is-active');
      block.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('is-active'));
      if (!alreadyActive) {
        btn.classList.add('is-active');
        localStorage.setItem(`certforge_conf_${qId}`, conf);
        toast('Confidence calibrated. Metacognitive calibration prevents illusion of competence.');
      } else {
        localStorage.removeItem(`certforge_conf_${qId}`);
      }
    });
  });
}

// Inline per-option "why" feedback (Feature 1).
//
// The learning happens at the moment of feedback, not at the end of the run
// (Cavanagh 2020, D=0.6 on far transfer). On an UNTIMED run the server marks
// each fieldset that carries per-option reasons with data-inline-feedback; this
// reveals the note under every option the instant the learner commits an
// answer, and tags the right answer and their own pick. A timed mock never
// carries the attribute, so nothing here runs on exam day.
function setupInlineFeedback() {
  const questions = document.querySelectorAll('.question[data-inline-feedback]');
  if (!questions.length) return;

  const reveal = (fieldset) => {
    let data;
    try { data = JSON.parse(fieldset.getAttribute('data-inline-feedback')); } catch { return; }
    if (!data || !Array.isArray(data.reasons)) return;
    const correct = Array.isArray(data.correct) ? data.correct : [];
    const labels = fieldset.querySelectorAll('.option');
    labels.forEach((label, oi) => {
      if (label.querySelector('.option-why')) return; // reveal once
      const reason = data.reasons[oi];
      if (!reason) return;
      const why = document.createElement('div');
      why.className = 'option-why';
      why.textContent = reason;
      label.appendChild(why);
      if (correct.includes(oi)) label.classList.add('is-answer');
    });
    // Mark the learner's own pick after the reasons are in place.
    labels.forEach((label) => {
      const input = label.querySelector('input[type="radio"], input[type="checkbox"]');
      if (input && input.checked && !correct.includes(Number(input.value))) {
        label.classList.add('is-chosen');
      }
    });
    fieldset.classList.add('is-answered');
  };

  questions.forEach((fieldset) => {
    // A single-select commits on one pick; a multi-select commits as soon as
    // anything is ticked. Either way the feedback is the same.
    fieldset.addEventListener('change', (e) => {
      if (e.target.matches('input[type="radio"], input[type="checkbox"]')) reveal(fieldset);
    });
  });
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

// Real-time Offline Resilience banner
function setupOfflineBanner() {
  const updateOnlineStatus = () => {
    let banner = document.getElementById('offlineBanner');
    if (!navigator.onLine) {
      if (!banner) {
        banner = document.createElement('div');
        banner.id = 'offlineBanner';
        banner.className = 'offline-banner';
        banner.setAttribute('role', 'status');
        banner.innerHTML = '<span>⚡ Offline mode — CertForge is running from local cache. Your progress is saved locally.</span>';
        document.body.prepend(banner);
      }
      banner.style.display = 'block';
    } else if (banner) {
      banner.style.display = 'none';
    }
  };
  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);
  if (!navigator.onLine) updateOnlineStatus();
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
      // The old code posted FormData, which the server cannot parse, so every
      // save came back 403 - and the note still said "Saved". The learner's
      // notes were being thrown away, silently.
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-csrf-token': csrfToken(), accept: 'application/json' },
        body: JSON.stringify({ notes: textarea.value, json: '1' }),
      }).catch(() => null);
      if (!res || !res.ok) {
        if (status) status.textContent = 'Not saved - press save';
        return;
      }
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

// ---- Safe HTML escaping for dynamic client rendering ----
function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ---- Command Palette (Ctrl+K / Cmd+K) ----
let cmdPaletteSearchIndex = null;
let cmdPaletteActiveIndex = 0;

function setupCommandPalette() {
  const triggerBtn = document.getElementById('cmdPaletteBtn');

  function getOrBuildModal() {
    let modal = document.getElementById('cmdPaletteModal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'cmdPaletteModal';
    modal.className = 'cmd-palette-overlay hidden';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Command palette');

    modal.innerHTML = `
      <div class="cmd-palette-backdrop"></div>
      <div class="cmd-palette-card">
        <div class="cmd-palette-header">
          <svg class="cmd-palette-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="text" id="cmdPaletteInput" class="cmd-palette-input" placeholder="Type a command or search 220+ certification exams..." autocomplete="off" spellcheck="false" aria-label="Search exams and commands">
          <button type="button" class="cmd-palette-esc" aria-label="Close command palette">ESC</button>
        </div>
        <div id="cmdPaletteResults" class="cmd-palette-results" role="listbox"></div>
        <div class="cmd-palette-footer">
          <div class="cmd-palette-hints">
            <span><kbd class="cmd-key">↑</kbd><kbd class="cmd-key">↓</kbd> navigate</span>
            <span><kbd class="cmd-key">↵</kbd> open</span>
            <span><kbd class="cmd-key">esc</kbd> close</span>
          </div>
          <span class="cmd-palette-badge">CertForge Fast Nav</span>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const input = modal.querySelector('#cmdPaletteInput');
    const backdrop = modal.querySelector('.cmd-palette-backdrop');
    const escBtn = modal.querySelector('.cmd-palette-esc');

    backdrop.addEventListener('click', closeCommandPalette);
    escBtn.addEventListener('click', closeCommandPalette);

    input.addEventListener('input', () => {
      cmdPaletteActiveIndex = 0;
      renderCommandPaletteResults(input.value.trim());
    });

    input.addEventListener('keydown', (e) => {
      const resultsEl = modal.querySelector('#cmdPaletteResults');
      const items = resultsEl.querySelectorAll('.cmd-palette-item');
      if (items.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdPaletteActiveIndex = (cmdPaletteActiveIndex + 1) % items.length;
        updateActiveItem(items);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdPaletteActiveIndex = (cmdPaletteActiveIndex - 1 + items.length) % items.length;
        updateActiveItem(items);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const active = items[cmdPaletteActiveIndex];
        if (active) {
          active.click();
        }
      } else if (e.key === 'Escape') {
        closeCommandPalette();
      }
    });

    modal.addEventListener('keydown', (e) => {
      trapDialogTab(e, modal);
    });

    return modal;
  }

  function updateActiveItem(items) {
    items.forEach((it, idx) => {
      const isSel = idx === cmdPaletteActiveIndex;
      it.classList.toggle('is-active', isSel);
      it.setAttribute('aria-selected', String(isSel));
      if (isSel) it.scrollIntoView({ block: 'nearest' });
    });
  }

  async function loadSearchIndex() {
    if (cmdPaletteSearchIndex) return cmdPaletteSearchIndex;
    try {
      const res = await fetch('/api/quick-search');
      if (res.ok) {
        cmdPaletteSearchIndex = await res.json();
      } else {
        cmdPaletteSearchIndex = [];
      }
    } catch {
      cmdPaletteSearchIndex = [];
    }
    return cmdPaletteSearchIndex;
  }

  const QUICK_COMMANDS = [
    { title: 'Today / Learning Dashboard', category: 'Navigation', icon: '⚡', url: '/' },
    { title: 'Certification Catalog (All Exams)', category: 'Navigation', icon: '📚', url: '/catalog' },
    { title: 'Vendors (AWS, Microsoft, CompTIA, Cisco)', category: 'Navigation', icon: '🏢', url: '/vendors' },
    { title: 'Exam Simulator (Timed CBT Mocks)', category: 'Practice', icon: '⏱️', url: '/exam' },
    { title: 'Active Recall Spaced Flashcards', category: 'Practice', icon: '🧠', url: '/flashcards' },
    { title: 'Insights & Domain Readiness Score', category: 'Progress', icon: '📊', url: '/progress' },
    { title: 'Settings & Appearance Preferences', category: 'Account', icon: '⚙️', url: '/settings' },
    { title: 'Theme: Switch to Studio Dark', category: 'Theme', icon: '🌙', action: () => switchTheme('studio-dark') },
    { title: 'Theme: Switch to Studio Light', category: 'Theme', icon: '☀️', action: () => switchTheme('studio-light') },
      { title: 'Theme: Switch to Circadian (day/night)', category: 'Theme', icon: 'â¤ï¸', action: () => 
switchTheme('circadian') },
    { title: 'Theme: Switch to Pro (Enterprise)', category: 'Theme', icon: '💼', action: () => switchTheme('pro') },
    { title: 'Theme: Switch to Campus (Warm Lilac)', category: 'Theme', icon: '🎓', action: () => switchTheme('campus') },
    { title: 'Theme: Switch to Arcade (Cyber Dark)', category: 'Theme', icon: '👾', action: () => switchTheme('arcade') },
    { title: 'Theme: Switch to Zen (Distraction Free)', category: 'Theme', icon: '🌿', action: () => switchTheme('zen') },
  ];

  function switchTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.cookie = `lms_theme=${theme};path=/;max-age=31536000;SameSite=Lax`;
    toast(`Theme changed to ${theme}`);
    closeCommandPalette();
  }

  function renderCommandPaletteResults(query) {
    const modal = document.getElementById('cmdPaletteModal');
    if (!modal) return;
    const resultsEl = modal.querySelector('#cmdPaletteResults');
    const q = query.toLowerCase();

    let matchedCommands = [];
    let matchedCourses = [];

    if (!q) {
      matchedCommands = QUICK_COMMANDS.slice(0, 7);
      if (cmdPaletteSearchIndex) {
        matchedCourses = cmdPaletteSearchIndex.slice(0, 6);
      }
    } else {
      matchedCommands = QUICK_COMMANDS.filter((cmd) =>
        cmd.title.toLowerCase().includes(q) || cmd.category.toLowerCase().includes(q)
      );
      if (cmdPaletteSearchIndex) {
        matchedCourses = cmdPaletteSearchIndex.filter((c) =>
          c.code.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.vendor.toLowerCase().includes(q)
        ).slice(0, 10);
      }
    }

    resultsEl.innerHTML = '';

    if (matchedCommands.length === 0 && matchedCourses.length === 0) {
      resultsEl.innerHTML = `
        <div class="cmd-palette-empty">
          <p>No matches found for "<strong>${escapeHtml(query)}</strong>"</p>
          <span class="muted small">Try searching for AZ-900, AWS, CompTIA, or "Theme"</span>
        </div>
      `;
      return;
    }

    let globalItemIdx = 0;

    if (matchedCommands.length > 0) {
      const groupHeader = document.createElement('div');
      groupHeader.className = 'cmd-palette-group-title';
      groupHeader.textContent = q ? 'Actions & Commands' : 'Quick Actions';
      resultsEl.appendChild(groupHeader);

      matchedCommands.forEach((cmd) => {
        const item = document.createElement('div');
        item.className = 'cmd-palette-item' + (globalItemIdx === cmdPaletteActiveIndex ? ' is-active' : '');
        item.setAttribute('role', 'option');
        item.setAttribute('data-idx', String(globalItemIdx));
        item.setAttribute('aria-selected', String(globalItemIdx === cmdPaletteActiveIndex));

        item.innerHTML = `
          <div class="cmd-item-icon">${cmd.icon || '⚡'}</div>
          <div class="cmd-item-body">
            <span class="cmd-item-title">${escapeHtml(cmd.title)}</span>
            <span class="cmd-item-cat">${escapeHtml(cmd.category)}</span>
          </div>
          <span class="cmd-item-hint">Jump</span>
        `;

        item.addEventListener('click', () => {
          if (cmd.action) {
            cmd.action();
          } else if (cmd.url) {
            window.location.href = cmd.url;
          }
        });

        resultsEl.appendChild(item);
        globalItemIdx++;
      });
    }

    if (matchedCourses.length > 0) {
      const groupHeader = document.createElement('div');
      groupHeader.className = 'cmd-palette-group-title';
      groupHeader.textContent = q ? 'Matched Certification Exams' : 'Featured Track Exams';
      resultsEl.appendChild(groupHeader);

      matchedCourses.forEach((course) => {
        const item = document.createElement('div');
        item.className = 'cmd-palette-item' + (globalItemIdx === cmdPaletteActiveIndex ? ' is-active' : '');
        item.setAttribute('role', 'option');
        item.setAttribute('data-idx', String(globalItemIdx));
        item.setAttribute('aria-selected', String(globalItemIdx === cmdPaletteActiveIndex));

        item.innerHTML = `
          <div class="cmd-item-code">${escapeHtml(course.code || 'CERT')}</div>
          <div class="cmd-item-body">
            <span class="cmd-item-title">${escapeHtml(course.title)}</span>
            <span class="cmd-item-cat">${escapeHtml(course.vendor)} · ${course.questions} questions · ${course.lessons} lessons</span>
          </div>
          <span class="cmd-item-badge">Study</span>
        `;

        item.addEventListener('click', () => {
          window.location.href = `/courses/${course.slug}`;
        });

        resultsEl.appendChild(item);
        globalItemIdx++;
      });
    }
  }

  async function openCommandPalette() {
    const modal = getOrBuildModal();
    lastPaletteInvoker = document.activeElement;
    modal.classList.remove('hidden');
    cmdPaletteActiveIndex = 0;
    const input = modal.querySelector('#cmdPaletteInput');
    input.value = '';
    renderCommandPaletteResults('');
    input.focus();
    await loadSearchIndex();
    renderCommandPaletteResults(input.value.trim());
  }

  let lastPaletteInvoker = null;

  function closeCommandPalette() {
    const modal = document.getElementById('cmdPaletteModal');
    if (modal) {
      modal.classList.add('hidden');
      if (lastPaletteInvoker && document.contains(lastPaletteInvoker)) lastPaletteInvoker.focus();
    }
  }

  if (triggerBtn) {
    triggerBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openCommandPalette();
    });
  }

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      const modal = document.getElementById('cmdPaletteModal');
      if (modal && !modal.classList.contains('hidden')) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
    }
  });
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

// ---- User Profile Flyout Menu ----
function setupUserFlyoutMenu() {
  const trigger = document.getElementById('navUserMenuTrigger');
  const menu = document.getElementById('userFlyoutMenu');
  if (!trigger || !menu) return;

  function toggleMenu(show) {
    const isHidden = menu.classList.contains('hidden');
    const nextShow = typeof show === 'boolean' ? show : isHidden;
    menu.classList.toggle('hidden', !nextShow);
    trigger.setAttribute('aria-expanded', String(nextShow));
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    e.preventDefault();
    toggleMenu();
  });

  document.addEventListener('click', (e) => {
    if (!menu.classList.contains('hidden') && !menu.contains(e.target) && e.target !== trigger) {
      toggleMenu(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
      toggleMenu(false);
    }
  });
}

// ---- Avatar Studio Live Preview in Settings ----
function setupAvatarStudioPreview() {
  const previewContainer = document.getElementById('activeAvatarPreview');
  const nameBadge = document.getElementById('activeAvatarName');
  const form = document.getElementById('settingsForm');
  if (!previewContainer || !form) return;

  form.addEventListener('change', (e) => {
    if (e.target && e.target.name === 'avatar_id') {
      const selectedRadio = e.target;
      const card = selectedRadio.closest('.avatar-option');
      if (!card) return;

      document.querySelectorAll('.avatar-option').forEach((opt) => {
        opt.classList.toggle('is-selected', opt === card);
      });

      const cardPreview = card.querySelector('.avatar');
      const label = card.querySelector('.avatar-card-label');
      if (cardPreview) {
        previewContainer.innerHTML = cardPreview.outerHTML;
        const bigAvatar = previewContainer.querySelector('.avatar');
        if (bigAvatar) {
          bigAvatar.className = 'avatar avatar-xl' + (cardPreview.classList.contains('avatar-illustrated') ? ' avatar-illustrated' : '');
        }
      }
      if (nameBadge && label) {
        nameBadge.textContent = label.textContent.trim();
      }
    }
  });
}
