---
name: ui-ux-pro-max
description: Comprehensive design intelligence skill for building 2x polished, accessible, and high-conversion web interfaces following modern UI/UX standards, 4pt/8pt grids, WCAG 2.1 AA/AAA compliance, and cognitive ergonomics.
---

# UI/UX Pro Max Design Intelligence

This skill equips agents with professional design standards to create human-grade, high-conversion, and accessible user interfaces.

## 1. Spatial Grid & 4pt/8pt Layout System
- All margins, paddings, gap spacings, and component heights must align to the 4pt/8pt geometric grid:
  - `4px` (`--space-1`): Micro gaps between icons and labels, tag padding.
  - `8px` (`--space-2`): Small internal element padding, chip padding, compact row gaps.
  - `12px` (`--space-3`): Medium internal padding, form input padding (vertical).
  - `16px` (`--space-4`): Standard container padding, standard button padding, card padding on mobile.
  - `24px` (`--space-5`): Standard desktop card padding, section gap between related components.
  - `32px` (`--space-6`): Major layout block separation, page header bottom margin.
  - `48px` (`--space-8`): Section separation on landing pages and dashboards.
  - `64px` (`--space-12`): Hero section spacing and grand container padding.

## 2. Visual Hierarchy & Typography Hierarchy
- Large headings must have tight line-height (`1.15 - 1.25`) and negative letter-spacing (`-0.02em` to `-0.03em`) for optical tightness.
- Body text must have generous line-height (`1.55 - 1.65`) and normal tracking for maximum readability.
- Metadata and uppercase badge pills must have positive letter-spacing (`+0.04em` to `+0.06em`) with `font-weight: 650` and uppercase casing.
- Never use more than 3 distinct font sizes within a single card. Group secondary information with opacity/color dimming rather than creating endless micro font sizes.

## 3. Affordance & Component State Matrix
Every interactive element MUST support 5 explicit states:
1. **Default**: Clear visual affordance (distinct background, border, or text weight signaling clickability).
2. **Hover**: Smooth `0.15s - 0.2s` elevation lift (`translateY(-1px)` or `translateY(-2px)`), subtle background illumination, and shadow bloom.
3. **Active / Press**: Tactile depression feedback (`transform: scale(0.98)` or `translateY(0px)`).
4. **Focus-Visible**: High-contrast, non-color-only focus ring (`outline: 2px solid var(--accent); outline-offset: 2px;`). Never set `outline: none` without an explicit `:focus-visible` replacement.
5. **Disabled**: Reduced opacity (`0.5 - 0.6`), `cursor: not-allowed`, and prevented state changes.

## 4. Priority Rules & Anti-Pattern Avoidance
- **P1: Accessibility (CRITICAL)**:
  - Minimum 4.5:1 contrast for normal text, 3:1 for large text and UI borders against background.
  - Never convey status purely through color; always pair with an icon, badge, or descriptive text.
  - Minimum touch target size of 44×44px for all interactive buttons and mobile elements.
- **P2: Cognitive Load & Scannability**:
  - Law of Proximity: Place related actions directly beside the subject they control.
  - Lead with ONE primary action button per viewport section. Subordinate secondary actions to ghost, outline, or subtle text buttons.
  - Zero Layout Shift (CLS): Explicit width/height or `aspect-ratio` on all images, videos, and dynamic slots.
- **P3: Micro-Interactions & Transitions**:
  - Use `cubic-bezier(0.16, 1, 0.3, 1)` for organic, fluid transitions that feel responsive rather than sluggish.
  - Respect `prefers-reduced-motion: reduce` by setting durations to `.001ms`.
