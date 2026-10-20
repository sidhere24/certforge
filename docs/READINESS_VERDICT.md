# The readiness verdict

*What CertForge now sells, and exactly what it is allowed to claim.*

## The problem it solves

A candidate has one question left: "am I ready to sit this, and if not, what
do I fix first?" A score out of forty does not answer it. A percentage of
questions answered correctly does not answer it either, because the number
that matters is the number the vendor scores against, and because a candidate
who is weak in one domain can fix it in an evening while a candidate who is
weak in all of them needs a different plan.

Everything else on this site is study material, and study material is what a
book would have given them. The verdict is the thing a book cannot do.

## What it is

A **mock** is:

- 40 questions (or the whole bank if it is smaller), drawn in the shape of the
  real exam - weighted to the vendor's own domain weights, one question at a
  time, with the questions already seen held back;
- 1.5 minutes a question on the clock, which is the honest number: the vendors
  allow about 1.2 to 1.5 minutes a question, and 1.5 leaves no time to rush
  and then learn that rushing is what cost the mark;
- auto-submitted when the clock reaches zero, so it cannot be paused.

The **verdict** is what comes back:

- the score, measured against the vendor's own pass mark;
- every domain of the exam, with the score in it and the gap to the pass
  mark, so the next hour of study is spent in the right place;
- one verdict - *ready to book*, *close*, or *not yet* - and one next action;
- the exam date, if the learner has set one: "10 days to your exam. At one
  mock a week, 2 more mocks fit before it."
- a readiness certificate, but only when the verdict is "ready" and the
  learner holds the Sprint Pack.

## The pass mark

The number is the vendor's, and the page says which kind it is.

| Vendor | The published mark | How it is read |
|---|---|---|
| Microsoft, AWS, Cisco, Snowflake | a scaled score out of 1000 | 825/1000 = 82.5% |
| CompTIA, Oracle, SAP, Salesforce, Databricks, PeopleCert, Red Hat, Kubernetes, ServiceNow | a percentage of the questions | used as it is |
| Google Cloud, HashiCorp | **not published** | the verdict uses a 70% reference, and says so in words on the page |

The rule is that the site never states a pass mark it has not checked. Where
the vendor does not publish one, the page says that it does not, and says
which reference the verdict is using.

## What it may claim, and what it may not

**It may claim:** that on a timed, blueprint-weighted mock, on this site, on
this date, this learner scored this percentage against this pass mark, and
this is how each domain went.

**It may not claim:** that the learner will pass. The real exam has questions
this site does not have, and the vendor decides the result.

The certificate says so in as many words: *"This certificate records a
practice mock on CertForge. It is not issued by the certification vendor and
it is not a credential."* A readiness certificate that implied a credential
would be a lie the learner carries into the exam room.

A verdict is only issued from a mock, never from a practice set and never
from a lesson quiz. A practice set is not timed and is not weighted; a lesson
quiz is twenty questions about one lesson. Neither is evidence about the exam.

## Where it lives

| Piece | Where |
|---|---|
| The pass-mark rules, the breakdown, the verdict | `src/readiness.js` |
| The mock, the verdict page, the certificate | `src/routes/readiness.js` |
| The price list, the bands, the orders, the entitlements | `src/pricing.js`, `src/routes/pricing.js` |
| The nav entry | `src/views.js` (Practice → Readiness) and the More page |
| The entry point from an exam page | the "Take a timed mock first" button on the booking panel |
| The entry point from the dashboard | the "Take a timed mock" button, and the "Your verdicts" panel |
| The data | `practice_attempts` with `kind = 'mock'`, `orders`, `entitlements` |

## What it is worth

The CEO audit's recommendation was to sell the verdict: a blueprint-weighted
timed mock scored against the vendor's pass mark, plus a readiness
certificate, at $29 an exam or $79 a year for everything. The free content
stays free - the questions are the free part, and the mock is what a learner
wants when the free part is not enough.

The pricing, the bands and the entitlements are in
`docs/PRICING_AND_ENTITLEMENTS.md`. In short: the study material is free, one
mock per exam per month is free so the verdict can be seen before anything is
bought, and the Sprint Pack ($29 for one exam, $79 a year for everything)
unlocks the unlimited mocks and the printable certificate.
