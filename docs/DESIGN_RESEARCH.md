# Design research, and the Studio synthesis

This document records what I read, what it changed, and what I deliberately
refused to act on. It exists so the design decisions can be argued with instead
of taken on trust.

Written 2026-10-17. Author: the coding agent, for Siddardha Mandava.

---

## 1. The question I was actually answering

The brief was: *"deep research on human behaviour, skim the open-source UI/UX
sources, and strike a balance."*

That contains a trap worth naming first. "Human behaviour" research is often
cited selectively to justify things the designer already wanted — infinite
scroll, streaks, artificial urgency. For an exam-prep product the correct
filter is not "what increases engagement" but **"what increases the chance the
learner passes, and does not damage them doing it."** Those two goals diverge,
and where they diverge I have followed the second one and said so.

Three of the six designs you were offered are dark (Arcade, Balance) and three
light (Pro, Campus, Zen). You picked 1, 2 and 5 — **all three light ones**. That
is the single strongest signal in this whole exercise, so Studio is light.

---

## 2. Sources read

Fetched and read directly, not recalled.

| Source | What it is | What I took from it |
|---|---|---|
| [Laws of UX](https://lawsofux.com/) | Open-source catalogue of interaction psychology | The specific named effects used below (Hick, Von Restorff, goal gradient, Doherty, Fitts, Zeigarnik) |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | The most research-tested public design system in existence | Plain language, one-thing-per-page discipline, accessibility as a baseline not a feature |
| [Fluent 2](https://fluent2.microsoft.design/) | Microsoft's own design system | Your learners already live in Microsoft UIs; calm neutral surfaces will feel familiar on a Microsoft-heavy catalogue |
| [Radix Colors — understanding the scale](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale) | 12-step colour scale with documented use-cases | The discipline that each step does exactly one job (background / border / solid / text), instead of inventing colours ad hoc |
| [Every Layout](https://every-layout.dev/) | Algorithmic CSS layout | Intrinsic layout: let the browser size things, avoid magic numbers and breakpoints |
| [Utopia](https://utopia.fyi/) | Fluid type and space scales | `clamp()` scales instead of breakpoint-specific font sizes |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) + [Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | The accessibility standard | 4.5:1 text, 3:1 large text and UI boundaries, 2.5.8 minimum 24×24px targets |
| [shadcn/ui](https://ui.shadcn.com/docs) (126k★) | The most-forked modern component approach | "Open code, not a dependency": components you own. Reinforces your zero-dependency rule rather than fighting it |
| [NN/g — 10 usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) | The baseline heuristic set | Visibility of system status, recognition over recall, error prevention |
| [Baymard — optimal line length](https://baymard.com/research-articles/line-length-readability) | Long-running readability research | 50–75 characters per line for body text, 50–60 ideal (Ruder) |
| [Roediger & Karpicke 2006, and later meta-analyses](https://pmc.ncbi.nlm.nih.gov/articles/PMC12894256/) | Retrieval practice evidence | Testing beats rereading: d≈0.55–0.88 (Phelps 2012), g≈0.50 (Rowland 2014), g≈0.61–0.70 (Adesope 2017) |
| [Distributed practice meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC12189222/) | Spacing effect | Distributing practice over time beats massing it |
| [Sweller — cognitive load theory](https://link.springer.com/article/10.1007/s11251-009-9110-0) | Instructional design theory | Minimise *extraneous* load (decoration, navigation cost) so capacity goes to learning |
| [Overjustification effect](https://en.wikipedia.org/wiki/Overjustification_effect) | Deci, Lepper et al. | Expected external rewards can *reduce* intrinsic motivation for an activity someone already enjoys |
| [Goal-gradient hypothesis](https://home.uchicago.edu/ourminsky/Goal-Gradient_Illusionary_Goal_Progress.pdf) | Kivetz et al., consumer research | Effort accelerates as a goal gets closer; also that *illusionary* progress works — which is exactly why I treat it carefully |
| [Hattie ranking](https://visible-learning.org/hattie-ranking-influences-effect-sizes-learning-achievement/) | Meta-analysis of influences on achievement | Feedback sits near the top of the table (≈0.73) |
| [Bjork — desirable difficulties](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-introducing-desirable-difficulties-into-practice-and-instruction-bjork-and-bjork.pdf) | Learning-science framework | Fluency during study is a poor predictor of retention — the "illusion of comprehension" |
| Duolingo streak critique (multiple) | Practitioner and user accounts | The cost side of streaks: anxiety, guilt, confirmshaming, loss aversion |

I also inspected the three libraries from the reference video — Origin UI,
Magic UI, Aceternity UI — as recorded earlier. All three are React + Tailwind and
cannot be installed without breaking your zero-dependency rule, so what came
across was the *design language*, not the code.

---

## 3. Findings that changed the design

Each row is a decision in Studio, with the reason it is there.

| Finding | What it means for CertForge | What Studio does |
|---|---|---|
| Retrieval practice beats rereading (moderate-to-large effect) | Quizzing is not a side feature, it is the main learning event | Recall is a top-level nav item, and "8 questions to re-check" sits above the course list |
| Spacing effect | When you practise matters as much as how much | "18 flashcards due today" is surfaced on the home surface, not buried behind a Recall click |
| Feedback ≈0.73 in Hattie's ranking, near the top | Your per-option explanations are the most valuable asset in the product | The catalogue leads with it: *"questions with all four options explained"*. This is a claim your data can now back |
| Extraneous cognitive load competes with learning | Decoration in study surfaces costs retention | One accent colour. No gradients behind text, no animation in the list, no competing highlights |
| Hick's law + choice overload | 53 courses as an undifferentiated wall is a decision-time tax | Vendor filter chips **with counts on every chip**, and the course list is grouped and scannable |
| Von Restorff (isolation effect) | If everything is emphasised, nothing is | Colour appears in exactly one place per row: a 7px vendor dot. Everything else is neutral type |
| Goal-gradient effect | Effort rises near completion | Rows within 3 lessons of finishing say *"2 lessons to go"* in accent, instead of a bare percentage |
| Zeigarnik effect | Unfinished work exerts pull | "Pick up where you left off" is the first block after the title, above filters and the list |
| Serial position (primacy) | First and last items are remembered best | The one next action is first; the honest caveat about templates is last |
| Doherty threshold (<400ms) | Waiting breaks the study flow | Zero client-side JS in the study surfaces; the server renders HTML, so there is nothing to hydrate |
| WCAG 2.2 AA | 4.5:1 text, 3:1 UI boundaries, 24×24 targets, visible focus | Measured in §5 below — not asserted |
| Radix's step-per-purpose model | Ad-hoc colours drift into unreadable combinations | Studio defines named tokens (`--line` decorative, `--line-ui` interactive, `--text`, `--dim`, `--muted`) with fixed jobs |
| Utopia fluid scales | Type should scale with the viewport, not jump at breakpoints | Headings use `clamp()`; body size is stable for readability |
| Baymard / Ruder: 50–75 chars per line | Long lesson lines slow reading | Measure is capped (≈62–64ch) on prose blocks |
| Fluent 2 and Microsoft familiarity | Your catalogue is Microsoft-heavy; learners know these surfaces | Neutral surfaces, restrained accent, no novelty for novelty's sake |

---

## 4. Findings I deliberately refused

This section matters more than the last one. These are places where the
"engagement" literature and good learning outcomes disagree, and I sided with
learning.

**XP, coins, leaderboards, rarity badges.** The overjustification effect says
expected external rewards can displace intrinsic motivation for something a
person already finds worthwhile. Passing a certification exam *is* intrinsically
worthwhile — the certificate is a real-world reward that already exists. Bolting
a second, fake reward system on top risks converting "I want to understand
subnetting" into "I want 400 XP". Arcade exists as a design so you can see what
that looks like, but Studio has none of it.

**A fragile daily streak.** The goal-gradient and loss-aversion research is real,
and Duolingo's implementation is the most-cited success. It is also the most
criticised: users describe anxiety, midnight panic, guilt notifications and
confirmshaming. "Streaks increase user commitment by 60%" appears in a Medium
post and is repeated widely — **I could not trace it to a primary study, so I
did not use it.** Studio shows *"14 days studied this month"* instead. It still
rewards consistency, it cannot be lost in a single anxious evening, and there is
no mechanism for a notification to make anyone feel bad.

**Artificial urgency in the discount engine.** Your own five rules already ban
fake countdowns. The research supports that for an additional reason: manufactured
scarcity is the mechanism behind most dark patterns, and a learner who discovers
it was fake loses trust exactly when they are deciding whether to pay.

**Fake or synthetic progress.** Kivetz et al. found that *illusionary* goal
progress increases effort. It also tells the learner they have done work they
have not done. Your auto-complete rule (all tasks done + quiz ≥80%) is the
honest version and it stays.

**Animation as polish.** Magic UI and Aceternity offer genuinely impressive
motion. For a 40-minute study session, motion is extraneous load. It also
conflicts with `prefers-reduced-motion`.

---

## 5. Accessibility: measured, not asserted

"Accessible" is a claim that has to be checkable, so every text pair in Studio is
measured from the generated file. Result: **every text pair meets WCAG AA.**

| Pair | Ratio | Required |
|---|---|---|
| Body text on app background | 15.84:1 | 4.5:1 |
| Body text on card | 16.97:1 | 4.5:1 |
| Secondary text on card | 7.08:1 | 4.5:1 |
| Metadata on card | 5.30:1 | 4.5:1 |
| Metadata on quiet background | 4.69:1 | 4.5:1 |
| Metadata on app background | 4.95:1 | 4.5:1 |
| Button text (white on accent) | 7.90:1 | 4.5:1 |
| Active nav item | 6.78:1 | 4.5:1 |
| Interactive border on card | 3.54:1 | 3:1 |
| Interactive border on quiet bg | 3.14:1 | 3:1 |
| Focus ring | 7.90:1 | 3:1 |

Two honest notes:

1. My my first pass **failed**. `--muted` measured 4.24:1 on the quiet
   background and 4.46:1 on the app background. I darkened the token and
   re-measured rather than rounding 4.46 up to 4.5.
2. Decorative separators (`--line`, 1.57:1) are intentionally light. They
   separate content; they do not identify interactive controls, which is what
   WCAG 1.4.11 covers. The borders that *do* identify controls are the
   `--line-ui` token, and those pass at 3.14:1+.

Not yet checked: screen-reader behaviour, keyboard order through the real
(server-rendered) markup, and 200% zoom reflow. Those need the live app, not a
static preview.

---

## 6. What Studio takes from each design you picked

| From | Taken | Left behind |
|---|---|---|
| **1 · Pro** | The tabular course list, tabular numerals, header row, dense-but-ordered information, neutral clarity | The 7px corners and pure-grey coldness; the 7-column table was more columns than the decision needs |
| **2 · Campus** | Warmth in the copy, generous corner radius, vendor colour identity, readable 15px base, friendly metadata | The loud gradient covers and the "Ready for your next exam win?" register |
| **5 · Zen** | Serif reserved for reading surfaces, an actual measure cap on prose, whitespace as a feature, no gamification | The icon-only rail (recognition over recall says label the nav), and 40px headings inside a working tool |

Net effect: **Pro's rigour, Campus's warmth, Zen's calm** — with the
gamification that Campus and Zen both omitted staying omitted.

---

## 7. What this research does not settle

I would rather list the gaps than imply the analysis is complete.

- **No usability testing exists.** Every claim about what learners *prefer* is
  my inference plus general principles. GOV.UK earns its authority by testing
  with real users; we have not.
- **The effect sizes are population averages.** Retrieval practice and spacing
  are among the most robust findings in the field, but they do not tell us how
  much an individual benefits, or whether CertForge's specific implementation
  works.
- **Hattie's 0.73 has been criticised** for combining heterogeneous studies, and
  for the arbitrariness of the "0.4 = one year of growth" benchmark. I use it
  directionally — feedback matters a lot — not as a precise number.
- **Colour psychology** (blue = trust, etc.) was deliberately ignored. The
  evidence is weak and culturally variable; the colour choice here is driven by
  contrast, brand-coherence with Microsoft-land, and nothing more.
- **Dark vs light mode has no settled reading advantage.** Your three picks are
  light, which is the only reason Studio is light.
- **Some of this doc is my judgement labelled as judgement** — the "best for"
  verdicts in particular.

---

## 8. Where the design should go next

1. Pick Studio, or tell me what to change in it. The preview is script-generated,
   so revision is cheap.
2. Then port it into the live app and run the existing suites — SEO (81 checks),
   smoke (101), security (14) — to prove nothing regressed.
3. The accessibility work that needs the live app: keyboard order, screen-reader
   pass, 200% zoom reflow.
4. Decide the light/dark default. Studio is light; the current app is dark and
   already ships theme presets, so a light default plus a dark option is
   available without extra work.
