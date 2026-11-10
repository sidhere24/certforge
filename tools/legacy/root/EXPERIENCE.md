# EXPERIENCE.md — Harness² Recursive Improvement Log

This file records autonomous adaptations, operational probes, and composed enhancements to the CertForge LMS codebase following the **Harness²** framework (Google Cloud AI Research / Northwestern).

---

## Adaptation 1: 2x UI/UX Overhaul & Visual System
- **Trigger**: User request to absorb 4 expert design & agentic references (Kole Jain's UI/UX Fundamentals, Real-world Redesign Masterclass, UI/UX Pro Max Skill, Google Research Harness²).
- **Propose**:
  1. Standardize spacing, elevation, and typography across all view templates via a unified design token system (`--space-1` through `--space-12`, `--radius-xs` through `--radius-full`).
  2. Implement complete 5-state micro-interaction matrix for buttons and interactive cards (`default`, `hover`, `active:scale(0.98)`, `focus-visible`, `disabled`).
  3. Elevate authentication flow (`/login`, `/register`, `/forgot-password`) from generic flat cards to an ambient, high-converting frosted glass aesthetic with security badges and quick demo helpers.
  4. Redesign CBT practice simulator option choices with 44px+ touch targets, strike-through elimination feedback, and keyboard shortcuts (`A-D`, `1-4`, `Z` for Zen Mode).
  5. Upgrade Dashboard with Bento-grid layout, visual readiness rings, and weakness-driven 1-click study actions.
- **Probe**:
  - Run all 142 CertForge test checks (`smoke.mjs`, security suite, first-run account flow).
  - Verify WCAG 2.1 AA/AAA contrast ratios and keyboard navigation ergonomics.
  - Test zero CLS (Cumulative Layout Shift) across viewports (1920px, 1440px, 1200px, 768px, 375px).
- **Compose**:
  - Document tokens in `docs/design/DESIGN_SYSTEM.md`.
  - Install `.agents/skills/ui-ux-pro-max/SKILL.md`.
  - Ship polished CSS tokens and interactive behaviors across `public/styles.css` and `public/app.js`.
