// Lesson-page behaviour: reading, tasks, labs, video, notes and question feedback.
//
// Loaded as an ordered classic script before boot.js: the functions stay
// global, so the page behaves exactly as it did when this was one file.

// Pause any SMIL-driven diagram pulses for learners who prefer reduced
// motion; the diagrams still render, just without the travelling pulse.
function setupConceptDiagrams() {
  if (!reducedMotion()) return;
  document.querySelectorAll('.concept-diagram').forEach((svg) => {
    if (typeof svg.pauseAnimations === 'function') svg.pauseAnimations();
  });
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
      if (line.trim() === heredoc) {
        // The command that opened the heredoc is finished here. It used to be
        // dropped, and the next command was glued onto its buffer - so a lab
        // with a heredoc typed one command and saw another one's output.
        heredoc = null;
        if (buf.trim()) out.push(buf.trim());
        buf = '';
      } else if (buf) {
        buf += '\n' + raw;
      }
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
    // One chunk per typed command, by position. When a lab has fewer chunks
    // than commands (older batches group several commands into one step), the
    // honest answer for the extra commands is that no sample output was
    // recorded - not the first or last chunk, which taught the wrong result.
    const chunkFor = (i) => {
      if (chunks.length === 1) return chunks[0];
      if (chunks[i] != null) return chunks[i];
      return '(no sample output recorded for this command)';
    };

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
      print(chunkFor(matched - 1), 'sandbox-output');
      transcript.push({ command: raw, output: chunkFor(matched - 1) });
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
