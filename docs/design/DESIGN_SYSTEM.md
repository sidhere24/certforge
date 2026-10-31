# CertForge Design System (UI/UX Pro Max Edition)

## 1. Spatial Grid & Spacing Tokens
| Token | Value | Primary Usage |
| :--- | :--- | :--- |
| `--space-1` | `4px` | Micro spacing, icon-to-text gap, badge padding |
| `--space-2` | `8px` | Tag padding, compact card gaps, icon button margins |
| `--space-3` | `12px` | Input vertical padding, list item gaps |
| `--space-4` | `16px` | Standard button padding, container mobile padding |
| `--space-5` | `24px` | Standard card internal padding, grid column gaps |
| `--space-6` | `32px` | Major section header margins, modal padding |
| `--space-8` | `48px` | Section margins on marketing and dashboard views |
| `--space-12` | `64px` | Hero container spacing and grand breathing room |

## 2. Corner Radii Hierarchy
| Token | Value | Component Usage |
| :--- | :--- | :--- |
| `--radius-xs` | `4px` | Keyboard shortcuts (`<kbd>`), micro tags |
| `--radius-sm` | `8px` | Inputs, dropdown menus, secondary buttons |
| `--radius-md` | `12px` | Primary cards, panels, video players |
| `--radius-lg` | `16px` | Modals, flyout dialogs, hero callouts |
| `--radius-full` | `9999px` | Badges, status pills, avatar containers |

## 3. Elevation & Depth (Shadows)
- **Subtle Layering (`--shadow-sm`)**: `0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)`
- **Interactive Card (`--shadow-md`)**: `0 4px 14px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)`
- **Hover Lift (`--shadow-lg`)**: `0 10px 28px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.05)`
- **Modal / Floating Dock (`--shadow-xl`)**: `0 20px 48px rgba(0,0,0,0.16), 0 0 0 1px var(--border)`

## 4. Typography Scale & Tracking
- **H1 / Display**: `2.25rem` / `line-height: 1.2` / `letter-spacing: -0.025em` / `font-weight: 750`
- **H2 / Section**: `1.5rem` / `line-height: 1.25` / `letter-spacing: -0.02em` / `font-weight: 700`
- **H3 / Subsection**: `1.2rem` / `line-height: 1.35` / `letter-spacing: -0.015em` / `font-weight: 650`
- **Body Regular**: `0.95rem` (15.2px) / `line-height: 1.6` / `letter-spacing: 0` / `font-weight: 400`
- **Metadata**: `0.82rem` (13px) / `line-height: 1.4` / `color: var(--text-muted)`
- **Pills / Status**: `0.72rem` (11.5px) / `letter-spacing: +0.05em` / `font-weight: 650` / uppercase

## 5. Interaction State Matrix
- **Hover**: `transform: translateY(-1px)`, smooth elevation increase, subtle border highlight.
- **Active / Press**: `transform: scale(0.98)` for immediate tactile feedback.
- **Focus-Visible**: `outline: 2px solid var(--accent); outline-offset: 2px;`
- **Disabled**: `opacity: 0.55; cursor: not-allowed;`
