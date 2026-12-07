# docs/

Reference material for the build. Dates matter here: several documents are
audits of a particular day, and the code has moved since. The newest dated
report wins over an older one, and a line in an old audit that no longer
matches the code is stale, not authoritative.

## Start here

| Doc | What it is |
| --- | --- |
| `audits/ARCHITECTURE.md` | The stack, the layers and why they are what they are. |
| `audits/2X_IMPROVEMENT_PLAN.md` | The long-range product/engineering map. |
| `BUILD_GATES.md` | The gates a bank must pass before it is published. |
| `CONTENT_FORMAT.md` | The seed shape: courses, modules, lessons, questions, labs. |
| `EXAM_CONTRACTS.md` | What a contract is and which fields are vendor-sourced. |
| `TAKING_RESEARCH_REPORT.md` | The state of the "how the exam is taken" research. |
| `THREAT_MODEL.md` (repo root) | Assets, trust boundaries and abuse cases. |

## Folders

- `audit/` and `audits/` - dated audit reports (panel, marketing, UX, security,
  learning, growth, pricing). Two directories is history, not a plan: prefer
  `audits/` for new ones and treat `audit/` as older material.
- `design/` - the design directions and their notes.
- `research/` - vendor and market research.
- `probes/`, `panel2/`, `panel3/`, `inspect-2026-11-26/` - measurements and
  working notes from specific passes.
- `gemini-prompts/` - prompt archives from content generation sessions.

## Conventions

- A dated document keeps its date. Do not rewrite an old audit to match today;
  write a new one and mark the old one superseded if it matters.
- Numbers in audits are measurements from that day. Re-measure before relying
  on one.
