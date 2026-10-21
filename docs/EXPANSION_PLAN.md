# CertForge — the expansion plan

*Written on 22 October 2026 from five research briefs run on the cheap
models (the entrance-exam landscape, the medical and service-desk verticals,
the study-material-and-ads analysis, the SEO plan for the new verticals, and
an honest read of our own edge). The reports are in
`docs/audits/panel3/`.*

---

## 1. What the panel concluded

**The entrance examinations are a real business, but only four of them.**
The market splits into examinations whose body publishes a detailed, stable
blueprint (where our engine works exactly as it does for CompTIA) and
examinations whose content is clinical, clinical-judgement or entirely
proprietary (where our engine does not apply at all).

**Shortlist:** `SAT` · `GRE` · `GMAT Focus` · `GATE CS/IT` · (and `CAT`, `UGC NET CS`, `CSIR NET`, `CUET`, `NEET`, `JEE` as the second wave).
**Refuse:** the US clinical examinations (USMLE Step 1, NCLEX) and the discontinued SAT Subject Tests. Clinical-vignette writing is a different discipline, the liability is different, and none of it reuses what we have.

**For the certifications we cannot write questions for, the study material is
the product, not the fallback.** The page for a certification we do not own
carries the published syllabus with its weights, the format, the glossary, the
flashcards, a dated study plan and the link to where the real exam is booked.
That page is indexable, it is what a searcher wants, and it is the surface
that any advertising or affiliate revenue eventually sits on.

**Advertising is not the business. It is the last layer, not the first.**
At the traffic we have, display ads would pay a few tens of dollars a month
and cost page weight, a cookie banner and trust. The panel's advice, which
we agree with: build the pages, capture the email list, monetise through the
referral engine, and add ads only when the traffic justifies it.

**The fatal weakness is that the content is AI-written and nobody has checked
it against a human expert.** The automated gates catch structural faults —
a wrong answer key, a reason attached to the wrong option, a duplicate, a
term used without being defined — and they catch them well. They cannot
catch a confident, well-written, factually wrong statement. That is the one
thing that would end the product's reputation, and the fix is a review
protocol plus the reporting loop we already built.

---

## 2. The two new surfaces

### 2.1 An examination we write questions for — the existing machinery, a new blueprint

Nothing new is built. A contract, a catalogue entry, a queue entry and a
builder, exactly like CompTIA. The contract carries what the examining body
publishes: the sections, the time, the item counts, the scoring, the content
outline, and the pass mark where the body publishes one.

The first four:

| code | examination | body | what the body publishes |
|---|---|---|---|
| `SAT` | SAT | College Board | section structure, timing, item counts, the full test blueprint by domain |
| `GRE` | GRE General Test | ETS | Quantitative and Verbal sections, timing, item counts, the topic areas each section measures |
| `GMAT-FOCUS` | GMAT Focus | GMAC | the three sections, timing, item counts, the topic list for each |
| `GATE-CS` | GATE Computer Science | IITs | the engineering mathematics, computer organisation, programming, algorithms, theory of computation, databases and operating-systems outline with the weight of each |

Two rules on top of the usual ones:

1. **The honesty line, on every practice page, verbatim:**

   > CertForge practice questions are original, unofficial study materials written to the published syllabus; they are not endorsed by, affiliated with, or approved by the relevant examining body, and no question is an actual exam question or a prediction of the live exam.

2. **No logos, and none of these words:** official, real, actual, exam dump, brain dump, predicted questions.

### 2.2 A certification we do not own — the study-material page

A new page type, `/certifications/<slug>`, carrying:

1. What the certification is, who issues it, and what it leads to.
2. The published blueprint, domain by domain, with the vendor's own weights.
3. The format: the number of items, the time, the item types, the scoring, the pass mark, and the resit rules.
4. A glossary of the terms the exam assumes.
5. The flashcards for those terms.
6. A dated study plan, built from the learner's own exam date.
7. **The honest line for a page about somebody else's exam:**

   > This page is CertForge's own study material. It is not produced, endorsed or approved by the certification body, and it is not an exam dump. Where the body publishes a syllabus, we have used its own wording; everything else here is ours, and the real exam is booked with the body through the link below.

8. Where to book the real exam, with the disclosure if there is ever a commission.
9. The referral block: the reader's code, what a friend gets, what the reader gets.

**This page is what the advertising sits on, eventually. It is also a product in its own right**, and it is the only surface we can build for the hundreds of certifications where writing practice questions would be wrong.

---

## 3. The money, in the order it makes sense

| layer | what it is | when |
|---|---|---|
| **The Sprint Pack** | `$29` / `₹499` / `₹399` for one exam: unlimited timed mocks, the verdict, the domain breakdown, the certificate | now |
| **The referral** | 20% off a friend's first Sprint Pack, an extra mock for them, a credit for the sharer, free Sprint Pack at ten paid referrals, a free year at twenty-five | now |
| **The email list** | the study plan, the daily question, the exam-date reminder — and the only asset that survives a bad week | now, with the study-material pages |
| **Affiliate and booking revenue** | a commission on a real exam booking, where one exists — today, none | when a programme is applied for |
| **Display advertising** | Ezoic or AdSense | only above 50,000 page views a month |
| **Direct sponsorship** | a training provider paying for a named slot | only above 200,000 |
| **The self-hosted licence** | the whole system for an organisation | as it comes |

The order is the point. Every layer below the display ads is something we own.

---

## 4. The trust work, which comes before the new verticals

The gates are good, and they are not enough. Before a new vertical ships:

1. **A sampling review.** Five per cent of every course, read by someone who
   knows the subject, with a log of what was found. The report form already
   exists on every question; the queue is already in the admin console.
2. **A disclosure**, on every course page, of how the content is made and
   what the gates check.
3. **The reporting loop, in the first week of a new vertical, not the third
   month.** A single wrong generation loop across 170 questions is a
   poisoning event; the first users are the ones who will find it.

---

## 5. The build wave

**Wave 1 — now.** The four entrance-examination contracts and their banks.
The honesty line on every practice page. The study-material page type and
the first six pages into it: AAPC CPC (medical coding), medical service
desk, medical assistant, ITIL 4 Foundation, CompTIA Security+ V8, and
Microsoft SC-900. The email capture on the study plan.

**Wave 2 — the next quarter.** CAT, UGC NET CS, CSIR NET, CUET, NEET, JEE.
The glossary site: two thousand topic pages, each linking into the
examination pages and into each other.

**Wave 3 — the year.** The premium tier, the sponsorship slots, the
entrance exams for the professional certifications we do not own.

---

## 6. What the panel said we would get wrong

- **The free tier gives away the bank.** That is deliberate and it is the
  engine, but it means there is no baseline revenue protection if the
  referral and the Sprint Pack do not convert.
- **The brand is unknown.** Every new vertical starts at zero and has to
  win search on the strength of being accurate.
- **Depth per examination.** A hundred and thirty-two courses is a wide
  library and a shallow one in places. A learner on the exam they care about
  will find out exactly how shallow.
- **The content is written by a model and has not been read by an expert.**
  This is the one that is fatal, and it is the one we can fix.

---

## 7. The honest sentence on the new pages

The single line that appears on every practice page, in every vertical:

> CertForge practice questions are original, unofficial study materials written
> to the published syllabus; they are not endorsed by, affiliated with, or
> approved by the relevant examining body, and no question is an actual exam
> question or a prediction of the live exam.
