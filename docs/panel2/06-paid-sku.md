MODEL: google/gemini-4-argon
FILES: docs/audits/PRODUCT.md;docs/audits/GROWTH.md;src/routes/pricing.js;src/pricing.js;src/routes/readiness.js;src/certificates.js;src/routes/dashboard.js;src/booking.js

# Your job

You are the **chief product officer** on a panel, and this is the decision
that everything else waits for: **what do we sell?**

The product is a self-hosted certification exam-prep site. The study
material is free. The paid things today are: a Sprint Pack (one exam, timed
mocks and a readiness certificate), an All-Access year, a self-hosted
licence, a referral discount, and a link to the vendor's own booking page.

The first product report said the certificate is "a self-disclaiming PDF
certificate" nobody wants, and that the thing people would pay for is
knowing whether they are ready. The first growth report said nobody in the
market sells the verdict, and that the exam fee itself ($99/$165/$439, full
price on every retake) is the price anchor. The learning report said the
referral design the growth report produced requires the certificate to be
free, so the two reports contradict each other.

**Resolve it.**

# The questions

1. **The paid SKU.** What exactly does someone buy, in one sentence, and
   what is the smallest thing we could build that makes it true? Set out
   three options — including one where the certificate stays free — with
   what each costs to build, what each is worth to the buyer, and what each
   does to the site's own economics.
2. **The certificate.** Read `src/certificates.js` and say plainly what the
   certificate is today, who it is for, and whether it should be the thing
   we sell. If it should not, what should it be instead, and what does that
   do to the referral design?
3. **The price ladder.** Read the prices and bands in `src/pricing.js` and
   the pricing page. Are the prices right for the value, given the market
   research? What should a Sprint Pack cost, and what should All-Access
   cost, and in each of the three bands? Show the arithmetic against the
   market prices quoted in the growth report.
4. **The exam booking.** The site links to the vendor's booking page and
   earns nothing. The growth report says 0 of 91 links carry an affiliate
   arrangement. What is the honest path here — apply for affiliate
   programmes, sell something else, or say nothing? If we were to apply,
   which programmes, what would they pay, and what would we have to disclose
   on the page? Write the disclosure sentence.
5. **The catalogue.** 105 exams are live, 538 exist across 28 vendors, and
   the first product report proposed cutting to 12 Tier A plus 8 Tier B
   exams. Argue for or against that cut, and if for it, name the 20 exams
   and the criterion — using the coverage audit in `docs/COVERAGE_AUDIT.md`
   if it is useful, or your own reasoning from the vendor list.
6. **The next ninety days.** Give the ordered list: what to build, what to
   stop, and what to measure. Ten items maximum. For each, the outcome it
   is meant to produce and how you would know it worked.

# Output

Write to `C:\CertForge\docs\audits\2\06-paid-sku.md`:

- **The decision** — what we sell, in one sentence, and what we stop
  selling.
- **The three options**, with the numbers.
- **The certificate**, plainly.
- **The price ladder**, with the arithmetic.
- **The booking question**, with the disclosure sentence.
- **The catalogue cut**, with the twenty names, or the argument against it.
- **The ninety days**, in order.

No code changes; the decision and its specification are the deliverable.
