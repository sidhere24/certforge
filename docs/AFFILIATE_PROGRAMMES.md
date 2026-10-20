# The exam-booking referral programme

*What CertForge earns when a learner books their certification exam, what it
costs, and the rules that come with the money.*

## The short version

A "Book your exam" button on every exam page is worth building even if it
never earns a penny. Today a learner who finishes a course here has nowhere to
go: the site has no link to the exam provider, so the learner goes and searches
for it, and the site loses the only moment where they are ready to act.

With the button in place, the click can also earn. The realistic numbers:

| Where the money comes from | What it pays | Realistic per referral |
|---|---|---|
| Pearson IT Certification affiliate programme | 8% of the sale | $8–24 on a $100–300 exam |
| Testing centres and voucher resellers | up to 15% per exam registration | $15–45 |
| Training platforms (Udemy, Coursera) | 15–45% of a course sale | much larger, but it is someone else's course |
| The certification vendors themselves | **nothing** | — |

At 30 registrations a month that is $450–1,350. It is a real line, and it is
a *traffic-dependent* line: it scales with visitors, not with the product.

## Why the vendors do not pay

The certification vendors run partner programmes for resellers and training
providers, not public affiliate programmes for exam registrations. Microsoft's
vouchers go through partners and resellers; AWS's Certification Program
Agreement defines a "Coordinator" as "your employer, AWS Partner, educational
institution or exam voucher provider" — the exam is sold through them. So the
partners to apply to are the ones who actually take the money for a
registration:

- **Pearson IT Certification affiliates** — 8% on Pearson's catalogue, with a
  60-day cookie. Pearson delivers a large share of the vendor exams.
- **Testing centres and voucher resellers** — several advertise a per-
  registration commission of up to 15%. These are the organisations that sit
  the exam, so they are the ones taking the registration money.
- **Training platforms** — a much larger payment per sale, and it does not
  require the learner to spend anything on an exam. Worth carrying a small set
  of deep links from each exam page to the vendor's own course and to the
  best-priced practice courses.

## The rules that come with the money

### 1. The content has to be provably original

Every vendor's candidate agreement forbids exam-content reproduction.
CompTIA's names it directly: *"Seeking and/or obtaining unauthorized access to
examination materials (this includes using brain dump material and/or any
unauthorized publication of Exam [content])"*. Microsoft requires exam content
to be kept confidential. The Open Group says dumps and other unauthorised
content are *"considered as cheating and will lead to exams [being
invalidated]"*. Oracle, Salesforce, ASQ and Crowdstrike all carry revocation
clauses.

An audit of this library found **two banks imported from a third party's
document**:

- `az-104` ("az104-pdf-import") — 300 questions
- `az-500` ("az500-study-guide-import") — 152 questions

Both are now gone: AZ-104 has been rebuilt from Microsoft's own documentation
and AZ-500 has been removed, with a notice on its page pointing at its
replacement, SC-500. Every remaining bank carries a per-question `source`
naming the vendor page the facts came from, and that field is the evidence
that the questions were written rather than copied. It is also what the
content audit reads, so it has to stay true.

**The rule:** taking a commission on exam registrations means the questions
must be defensible. A dump-derived question in a product that earns money by
sending people to the real exam is the one combination that cannot be defended.

### 2. The link has to be disclosed where it is

"affiliate" is a material connection. The FTC's Endorsement Guides (16 CFR
Part 255) require a disclosure that is *clear and conspicuous* — easily
noticeable and easily understandable — and the EU's Digital Services Act
(Article 27) requires ads and affiliate content to be labelled. A
`rel="sponsored"` attribute is a signal to a crawler; it is not a substitute
for a sentence a person can read.

Every booking link on the site therefore sits next to:

> We may earn a commission if you book through these links. It costs you
> nothing extra, and it keeps this site free.

### 3. No brand bidding in paid search

Most affiliate programmes now forbid bidding on the advertiser's own
trademark. The organic pages are fine — naming the exam on that exam's own
page is nominative use, not brand bidding — but a paid campaign needs
negative keywords on "AZ-104 exam", "AWS SAA practice" and the rest.

Some programmes also require the affiliate to be a training or education
provider, and some exclude sites that use exam dumps. Read the terms of the
programme before applying, not after.

### 4. The trademark is not the site's

We can name an exam on that exam's page. We must not call ourselves
"official", imply endorsement, or use a vendor's logo to suggest a
relationship that does not exist.

## What is built

| Piece | Where |
|---|---|
| The vendor's booking and voucher links | `src/booking.js` |
| The panel, with the disclosure | `src/booking.js` → `bookExamPanel()` |
| The tracked redirect | `src/routes/links.js` → `/go/:examId`, `/go/:examId/voucher` |
| The affiliate slots | the `exam_links` table (`affiliate_url`, `network`, `affiliate_id`) |
| The seeder | `tools/seed-exam-links.mjs` |
| The click record | the `exam_link_clicks` table |

The panel works with no affiliate relationship at all: the button goes to the
vendor's own booking page and the disclosure is still true, because there is
nothing to earn yet. When an affiliate account exists, the affiliate URL
takes its place and the disclosure becomes material. A retired exam gets no
panel at all, because there is nothing to book.

## How to turn the money on

1. Apply to the Pearson IT Certification affiliate programme and to two or
   three testing centres or voucher resellers that pay per registration.
2. Put the affiliate URL and id into `seed/raw/EXAM_AFFILIATES.json` and run
   `node tools/seed-exam-links.mjs`. The seeder never overwrites an
   affiliate setting that is already there.
3. Read the clicks: `SELECT exam_id, kind, via, COUNT(*) FROM
   exam_link_clicks GROUP BY exam_id, kind, via;`
4. Keep every question's `source` field true. That is the condition of the
   programme, and of the licence to operate at all.

## And the bigger prize

The panel is worth $10–45 a referral. The readiness product — a
blueprint-weighted timed mock scored against the vendor's own pass mark, with
a verdict at the end — is what a learner will pay $29 for, and a learner who
passes books their exam through the button above without being asked.

The referral is the by-product of trust. The verdict is the product.
