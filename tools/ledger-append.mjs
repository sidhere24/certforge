import fs from 'node:fs';
const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
t += [
  '',
  '- UI FIX 1 (the invisible tab label): the SELECTED chip was white-on-white. Cause: ".chip.is-active { background: var(--accent) }" and ".catalog-tools .chip { background: var(--bg-elev) }" have the SAME specificity (0,2,0) and the later rule won, so the active chip got the page background while keeping color: var(--on-accent) (white). Fixed with a scoped ".catalog-tools .chip.is-active" rule. The violet ring the user saw was the border, which the later rule did not touch.',
  '- UI FIX 2 (colour science): the selected chip count was drawn at 80-85% opacity, and two accents failed WCAG AA for white text (cobalt #0a84ff at 3.65:1, violet #a855f7 at 3.96:1). Cobalt darkened to #0060df, violet to #9333ea, count drawn at full --on-accent. Audited all 13 themes x 6 accents = 78 combinations: 0 failures, every selected chip now clears 4.5:1 for both label and count.',
  '- UI FIX 3 (stale pages): the running server rendered the old value for the new design preference. Two bugs, both found by measuring rather than guessing: (a) the session user object built in src/auth.js did not include the design column even though the SQL selected it; (b) the design stylesheet was scoped to body[data-design] while the attribute is set on <html>. Also added ETag + must-revalidate on assets and versioned asset URLs.',
  '- FEATURE (user request, the 6 options): the six design directions from preview/styles (Pro, Campus, Arcade, Balance, Zen, Studio) were previously reduced to colour themes. Now they are real, selectable designs: tools/port-designs.mjs ports each preview page own token system (surfaces, ink, radius, type stack, density) into public/designs/<id>.css, the Settings page offers all six with live previews plus their "Best for / Watch out" notes, the choice is saved to the profile (user_prefs.design) and applied on every page and device. Choosing a design also picks the accent that goes with it; the accent picker can still override afterwards. Tests: tools/test-design-picker.mjs (19) and tools/test-design-apply.mjs (18), plus smoke 106/106 and catalogue-search 24/24.',
  '- gcp-pcmle polished to GOLD (182 Q, 226c prompts, 255c explanations, 112c reasons, ratio 1.02) and published; scope check PASS.',
  '- Free-model rate limits hit hard mid-session: five agents died at once. The polish lines resume from the lessons already written to disk (the save-after-every-lesson rule), and the OpenRouter runner keeps waiting out its quota.',
  '',
].join('\n');
fs.writeFileSync(f, t);
console.log('ledger updated');
