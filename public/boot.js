// The boot file: what runs when the page loads.
//
// It is last on purpose. Every feature file above defines plain global
// functions, and this is the only place that calls them. Each call is guarded
// separately: before this, one broken feature threw and silently stopped every
// feature after it, which is exactly how a dead button becomes a dead page.


if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

function runFeature(name, fn) {
  try {
    fn();
  } catch (error) {
    if (typeof reportClientError === 'function') {
      reportClientError('setup', `${name}: ${error && error.message ? error.message : error}`);
    }
    if (window.console) console.error(`[${name}]`, error);
  }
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

  runFeature('setupFlashcards', setupFlashcards);
  runFeature('setupTasks', setupTasks);
  runFeature('setupWatchSlider', setupWatchSlider);
  runFeature('setupVideoCard', setupVideoCard);
  runFeature('setupVideoDock', setupVideoDock);
  runFeature('setupVideoTheater', setupVideoTheater);
  runFeature('setupLessonOutline', setupLessonOutline);
  runFeature('setupConceptDiagrams', setupConceptDiagrams);
  runFeature('setupLabSandbox', setupLabSandbox);
  runFeature('setupVendorIndex', setupVendorIndex);
  runFeature('setupLazyPanels', setupLazyPanels);
  runFeature('setupHabits', setupHabits);
  runFeature('setupFocusTimer', setupFocusTimer);
  runFeature('setupSettingsPreview', setupSettingsPreview);
  runFeature('setupQuizPalette', setupQuizPalette);
  runFeature('setupQuizFlags', setupQuizFlags);
  runFeature('setupQuizKeyboard', setupQuizKeyboard);
  runFeature('setupQuizTimer', setupQuizTimer);
  runFeature('setupQuizAutosave', setupQuizAutosave);
  runFeature('setupOnboarding', setupOnboarding);
  runFeature('setupCatalog', setupCatalog);
  runFeature('setupBookingDesk', setupBookingDesk);
  runFeature('setupPracticeSearch', setupPracticeSearch);
  runFeature('setupLessonNotes', setupLessonNotes);
  runFeature('setupWidgetToggles', setupWidgetToggles);
  runFeature('setupReferral', setupReferral);
  runFeature('setupSessionCountdown', setupSessionCountdown);
  runFeature('setupSwipeGestures', setupSwipeGestures);
  runFeature('setupInstallPrompt', setupInstallPrompt);
  runFeature('setupStickyLandingCta', setupStickyLandingCta);
  runFeature('setupPlanCompare', setupPlanCompare);
  runFeature('setupQOD', setupQOD);
  runFeature('setupOptionStrikethrough', setupOptionStrikethrough);
  runFeature('setupMistakeReflection', setupMistakeReflection);
  runFeature('setupConfidenceCalibration', setupConfidenceCalibration);
  runFeature('setupInlineFeedback', setupInlineFeedback);
  runFeature('setupMockLangToggle', setupMockLangToggle);
  runFeature('setupOfflineBanner', setupOfflineBanner);
  runFeature('setupCbtShortcutsModal', setupCbtShortcutsModal);
  runFeature('setupCommandPalette', setupCommandPalette);
  runFeature('setupOptionSelectionHighlight', setupOptionSelectionHighlight);
  runFeature('setupUserFlyoutMenu', setupUserFlyoutMenu);
  runFeature('setupPageTransitions', setupPageTransitions);
  runFeature('setupScrollReveal', setupScrollReveal);
  runFeature('setupAvatarStudioPreview', setupAvatarStudioPreview);
});

