# The teaching contract

*How a CertForge lesson must read so that somebody who knows nothing about the
subject can learn the subject from it.*

This is the contract for **lesson content** (the prose, the checklist and the
summary line). The contract for the **quiz** is
[`EXAM_BUILD_SPEC.md`](EXAM_BUILD_SPEC.md); the contract for **rewording** an
existing bank is [`CONTENT_POLISH_SPEC.md`](CONTENT_POLISH_SPEC.md).

The evidence behind the rules is in
[`LEARNING_SCIENCE.md`](LEARNING_SCIENCE.md) (why a lesson is shaped this
way) and [`UX_RESEARCH.md`](UX_RESEARCH.md) (what the page around it does).

---

## 0. Who the learner is

A working professional, studying alone, in the evening, for a certification
they need for a job or a contract. They have:

- **no prior exposure** to this exam's subject (this is the rule that matters
  most - the previous generation of lessons assumed knowledge the learner did
  not have);
- some general IT literacy, and the vocabulary of their own job;
- a phone or a laptop, and 20 minutes, not a lab environment;
- no access to the product's console, and no budget for one.

**Write for that person.** Every term that appears must be defined before it
is used to carry weight. Every number must be a number the vendor publishes.
Every instruction must be doable.

---

## 1. The shape of a lesson

A lesson is a **teaching note**, not a summary and not marketing. It uses
markdown headings so the reader can scan it, and it always contains these
sections, in this order:

```markdown
## What this is
One or two sentences: the thing itself, in plain words, and why it exists.

## What you will be able to do
Three to five concrete outcomes, each beginning with a verb ("Explain ...",
"Choose between ...", "Read ...").

## The key ideas
The explanation. From first principles, in the order a learner needs them.
Each idea gets a short paragraph and, where it helps, a numbered list.
Plain language, the vendor's own terminology for the thing itself, and the
learner's own words for the rest.

## Key terms
**Term** - what it is, in one sentence, plus one extra clause that says what
it is FOR or how it differs from the thing next to it.
Every product name, service name, protocol, acronym and role that the lesson
uses appears here, defined.

## In practice
The part that makes it real: a worked example, the steps of a real task, or a
situation and what happens in it. Concrete names, concrete values.

## Common mistakes
Two to five things learners get wrong, each with the reason it is wrong.
This is where a mark-worthy trap is named - never the answer to a live question.

## Where to read more
The vendor's own page, with a one-line note on what it adds.
```

Sections may be merged when a lesson is small, but **"Key terms" and "In
practice" are never dropped**.

### Study notes

Every lesson ends with a **"## Study notes"** section: five to twelve
bullets, one fact each, written to be revised from. It is not a summary of
the lesson - the lesson teaches, the notes are what the exam will ask. A
reviewer of the live page asked for exactly this: the lesson covers
everything, but a learner who wants the exam-facing facts should not have to
wade through the teaching to find them.

Rules for the notes:

- one fact per line, one line per fact;
- no questions, no answers, nothing that gives away a live question;
- no filler, no "remember to...";
- the facts are already in the lesson - the notes never introduce anything new.

### Length

| | Characters | Reading time |
|---|---|---|
| Minimum | 900 | ~1.5 min |
| Target | 2,500 - 9,000 | ~4-14 min |
| Hard ceiling | 12,000 | ~18 min |

A lesson under 900 characters is a stub and is **not shippable** - this is
checked automatically. A lesson over 12,000 characters is carrying more than
one idea and must be split into two lessons. Between 9,000 and 12,000 is a
deep dive: acceptable when the topic genuinely needs it, and the next thing
to split when it does not.

---

## 2. The rules

### R1 - Define every term on first use

The single most important rule. If a lesson says "TXT/MX DNS records", the
learner must be able to read further without meeting that phrase again
unexplained.

- The definition goes **in the sentence**, not in a footnote:
  "a **TXT record** is a DNS record that holds a text value, which is how
  Microsoft asks you to prove the domain is yours".
- Then it is also listed under "Key terms" so it can be found again.
- **Acronyms are expanded on first use**: "multifactor authentication (MFA)".
  After that, the short form is fine.
- A product name is a term: "**Microsoft Entra ID** is the cloud directory
  that holds the identities, groups and apps for one organisation". The
  vendor's name is not an explanation.
- If two things are confused with each other - a security group and a
  Microsoft 365 group, a policy and a plan, a role and a permission - the
  lesson must say **how they differ**. This is the question the learner will
  be asked, so it has to be answered here.

### R2 - Explain from first principles

Start from what the reader already has: an address book, a key ring, a
building with rooms. Then move to the vendor's model. The analogy is a
bridge, not the destination - name the place where the analogy stops
("a tenant is not a physical building, but the metaphor holds for
isolation").

### R3 - One lesson, one job

If the title has an "and" in it that joins two different capabilities, the
lesson is doing two jobs. Pick the one the exam weights, teach that, and
point at the other lesson for the rest.

### R4 - Facts, not vibes

- Numbers come from the vendor: limits, weights, timeouts, default values,
  prices, counts. If the vendor does not publish it, do not invent it.
- Name the vendor's own features. If the product calls it a "workload
  identity federation", do not call it "service account linking".
- Say what is current. If a feature is in preview, retired, or replaced,
  say which.
- Never guess at a numeric limit. Write the limit the vendor documents, or
  describe the behaviour without the number.

### R5 - No leaked exam material

- Never reveal which option is correct, or the pattern of the answer key.
- "Common mistakes" may name a misconception, but never as "the exam asks
  about X, and the answer is Y".
- Do not write "remember that ..." in a way that points at a question.

### R6 - The checklist must be work

A checklist item is a small piece of work the learner can actually carry
out, on the site or with what they have. It is not a description of a
capability.

**The learner has no console.** This is the rule that gets broken most
often, and it matters more than it looks: the checklist is the one artefact
where the learner externalises a concept, so if the item is a click-path
through a tenant they cannot open, the product collapses into reading. A
learner who can define MFA, a security group and a device registration can
still fail the exam question that asks them to tell them apart.

| Not this | This |
|---|---|
| "Add and verify a custom domain" | "In the Entra admin center, open **Identity > Domains**, add contoso.com, and copy the TXT name and value Microsoft asks for" |
| "Configure MFA" | "Turn on **multifactor authentication** for one test user, then sign in as them from a private browser window to see the prompt" |
| "Create a dynamic group with the rule user.department -eq 'Sales'" | "Read the **Dynamic group membership** page for Entra ID and write down the two rules the syntax allows, and one thing a rule cannot match" |

Rules for every item:

- it starts with a verb and names the **exact place** in the product or the
  **exact page** to read;
- it fits on one line (under 200 characters);
- the learner can mark it done **and know whether they did it right**;
- **it never depends on a tenant, a subscription or a paid tier**. If the
  work really needs one, the item says what to do instead: read the vendor's
  documentation, use the vendor's own sample or sandbox, use a free trial,
  or compare two documented options;
- it is a decision or a judgement, not a click-path. "Which of these two
  documented options fits this situation, and why" beats "open the portal and
  look at the setting".

Between three and six items per lesson.

### R7 - The summary line is a promise

The `overview` shown above the lesson is one or two sentences saying what the
lesson teaches and what the learner will be able to do afterwards. It is not
a restatement of the title and not a teaser.

### R8 - Reading time must be honest

`est_minutes` is the real reading time plus the questions: roughly
`content.length / 350` minutes, plus one minute per question, rounded up,
minimum 3.

### R9 - An option reason is a sentence, not a fragment

Every option carries a note saying why it is right or why it is wrong. That
note is read on the quiz page, so it has to be a **complete sentence**.

A length target is not a reason to cut a sentence in half. Four thousand
notes were once truncated mid-clause - "Wrong: docker buildx build requires
a local Docker engine and is not an Azure CLI command. This follows official"
- because the writer was told to fit a character budget and obeyed it by
stopping mid-sentence.

- one complete sentence, ending in a full stop;
- 60 to 160 characters, and if the thought needs more than that, it needs
  two sentences or a shorter idea;
- no dangling word, no unfinished clause, no citation trailer such as
  "This follows official";
- say **why**: what would have to be true for this option to be right, and
  what is false about it here. "This is the wrong service" teaches nothing;
  "this scales out rather than up, so it costs more at peak" does.

---

## 3. What the page does with it

The lesson page renders the content with headings, the checklist as a real
checklist (it ticks and it saves), the video as a **walkthrough** next to the
text, and the questions at the end. A learner who reads the lesson and then
answers the questions should be able to say: *I know this*.

---

## 4. The checks (run automatically)

`tools/check-teaching-content.mjs` fails a lesson when:

1. the content is under 900 or over 5,000 characters;
2. a required section heading is missing;
3. a term the lesson uses from the exam's key-term list is used but never
   defined;
4. an acronym is used before it is expanded;
5. a task is empty, is longer than 140 characters, or is still the literal
   string `[object Object]`;
6. the content leaks an answer ("the correct answer is", "option B is
   correct", "the answer to this question");
7. the content is a stub of the old kind: a list of the lesson's own
   questions, or a single run-on paragraph with no headings.

`tools/validate-content.mjs --strict` runs the same checks on a course file
before it is published.

---

## 5. Rewriting existing lessons

`tools/rewrite-lesson-content.mjs` applies this contract to a lesson that
does not meet it. The rules of that tool:

- the **quiz is never touched** - only `content`, `tasks` and `overview`;
- a lesson that fails any check keeps its original text;
- every change is checked against a baseline copy, and the baseline is
  written once and never overwritten;
- a lesson is only rewritten when it actually needs it (too short, broken
  checklist, undefined key terms), so a re-run is cheap and does not churn
  good content.
