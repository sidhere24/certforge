// Chrome and navigation: settings preview, install prompt, palette, menus, lazy panels.
//
// Loaded as an ordered classic script before boot.js: the functions stay
// global, so the page behaves exactly as it did when this was one file.

let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  const button = document.getElementById('installApp');
  if (button) button.hidden = false;
});

let cmdPaletteSearchIndex = null;

let cmdPaletteActiveIndex = 0;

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

// ---- page transitions: cross-fade between pages like a native app ----
// Progressive enhancement only: browsers without the View Transitions API
// (and reduced-motion readers) navigate the ordinary way. Timed/quiz pages
// are excluded, so their state is never wrapped in a transition.
function setupPageTransitions() {
  if (!document.startViewTransition) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.querySelector('[data-timed], #quizForm')) return;
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
    let url;
    try { url = new URL(link.href, location.href); } catch { return; }
    if (url.origin !== location.origin) return;
    // Same page (including in-page anchors): keep the native smooth scroll.
    if (url.pathname === location.pathname && url.search === location.search) return;
    event.preventDefault();
    try {
      document.startViewTransition(() => { location.href = url.href; });
    } catch {
      location.href = url.href;
    }
  });
}

// ---- scroll reveal: sections and cards ease in as they enter the viewport ----
// .reveal is added here, never in server markup, so content is fully visible
// without JS and under reduced motion. The stagger delay is cleared after the
// entrance, so hover states are never delayed afterwards.
function setupScrollReveal() {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = document.querySelectorAll('.panel, .course-card, .crow, .promise-card, .vendor-pill');
  if (!targets.length) return;
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 6) * 45}ms`;
    el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
    io.observe(el);
  });
}
