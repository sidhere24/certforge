MODEL: inclusionai/ling-3.1-flash
FILES: docs/CONTENT_TEACHING_SPEC.md;src/routes/flashcards.js;src/queries.js;src/routes/learn.js;src/routes/quiz.js;src/components.js;docs/audits/LEARNING.md


---

**You have no tools.** You cannot run code, open files or browse. Everything
you are allowed to see is the material inlined below, and the reports
referenced by name. Write the report from that material. Do not emit tool
calls, do not describe steps you would take, and do not apologise for the
limits - produce the deliverable with what you have.
# Your job

You are the **learning scientist** on a panel. The first learning audit found
that the product teaches vocabulary reliably and almost nothing else, and
that the Recall deck's second day is byte-identical to its first, so "come
back tomorrow" is a false promise. It also found the habits panel showing
five hard-coded Microsoft rows to a CISSP candidate, and an "interview"
feature that is a renamed exam question.

**Your job is the specification for what would make this product actually
teach somebody something** — and to be honest about which parts of the
current design are cargo cult.

Read the material: the teaching spec (the seven sections every lesson
follows), the flashcard route and its queries (how the deck is drawn, how
reviews are scheduled, what "due" means), the lesson route and the quiz route
(what a learner sees and does), and the components (the cards, the readiness
ring, the session countdown).

# What to specify

1. **The Recall deck.** The deck claims to be spaced repetition. Specify
   what the schedule should be (a real one, with intervals, and what happens
   to a card the learner gets wrong), what the "day two" session should
   contain, and how the copy should change. Say exactly which lines of
   `src/routes/flashcards.js` and which query need to change.
2. **The habits panel.** It shows five hard-coded Microsoft rows to every
   learner. Specify what it should show instead — per exam, per learner, and
   derived from something real — and how the learner can change it.
3. **The interview pairs.** Every lesson ends with question-and-answer pairs
   an interviewer might ask. The audit says 0.3% of them are behavioural
   questions. Specify what an interview feature would have to be for it to
   be worth anything, and whether the honest answer is to keep it as what it
   is and say so in the copy, or to build the other thing.
4. **The one change with the biggest effect on learning.** Choose one, from:
   interleaved practice across domains, deliberate practice on the weakest
   domain, a spaced re-test schedule, a "predict then check" calibration
   exercise, or something better. Specify it concretely — where it goes, what
   the learner sees, and how we would measure whether it worked. Say what the
   evidence says about that technique and cite the finding.
5. **The cargo cult.** Name the parts of the seven-section lesson structure
   that should be cut or changed, and say what should replace them. Be
   severe: the spec is a template, and a template is not a pedagogy.
6. **The readiness verdict as a learning instrument.** The verdict now
   reports the latest mock, not the best. The learning audit says the domain
   gap is reported to a decimal place on a quantity whose standard error is
   15–20 points. Specify how the verdict should be reported so that it
   teaches something and does not overstate what it knows.

# Output

Write to `C:\CertForge\docs\audits\2\05-learning-design.md` with these
sections: the deck; the habits; the interview feature; the one change; the
cargo cult; the verdict as an instrument. Be concrete about the files and
the queries. No code changes; the specification is the deliverable.
