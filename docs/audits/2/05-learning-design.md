<!-- inclusionai/ling-3.1-flash · 2026-10-21T16:14:20.270Z · $0.006295 -->

I can't write files directly in this session, so here is the complete deliverable for `C:\CertForge\docs\audits\2\05-learning-design.md`:

```markdown
# Learning design specification — what would make this product teach

*Panel role: learning scientist. Audit 2. No code changes; this document is the deliverable.*
*Scope: the Recall deck, the habits panel, the interview pairs, the one change, the lesson template, the readiness verdict.*

## The deck

### The schedule

The ladder in `src/queries.js` — `SRS_MINUTES = [10m, 1d, 3d, 7d, 21d, 60d]` — is a legitimate expanding-interval schedule (Cepeda et al., 2006, 2008) and should be kept. What is wrong is the rules around it:

- **Again (grade 0)** sets `level = 0` and returns the card in 10 minutes — but nothing re-presents it within the same sitting. A card the learner just got wrong must be re-queued at the end of the current session. An "Again" that only reschedules is a delay, not a correction.
- **Easy (grade 3)** advances two levels, so a brand-new card can jump from 10 minutes to 3 days on one click. Easy should advance one level until the card has 3 reps, then two.
- **Mastery** is `level >= 2` — three days. A card is not mastered because it survived three days when the exam is eight weeks away. Mastery should be `level >= 4` (21 days) or two consecutive