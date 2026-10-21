MODEL: qwen/qwen3.8-max-prime
FILES: docs/PANEL_PLAN.md;docs/COVERAGE_AUDIT.md;tools/publish-exam.mjs;tools/take-bank.mjs;tools/compose-brief.mjs;tools/build-status.mjs;deploy/update.sh;src/db.js;src/routes/learn.js;src/routes/more.js;src/routes/study.js


---

**You have no tools.** You cannot run code, open files or browse. Everything
you are allowed to see is the material inlined below, and the reports
referenced by name. Write the report from that material. Do not emit tool
calls, do not describe steps you would take, and do not apologise for the
limits - produce the deliverable with what you have.
# Your job

You are the **"what did we miss" reviewer** on a panel. Six audits have been
written about this product. **Your job is to find what all six missed** — and
to say which of the six are wrong about each other.

Read the six reports and the plan that came out of them, and the coverage
audit. Then go and look at the product itself: the code under `src/`, the
content pipeline under `tools/` and `seed/`, the deploy scripts, the
documentation.

# What to look for

1. **What nobody looked at.** The six audits covered: the interface, growth
   and marketing, the architecture, security, the learning design, and the
   product strategy. What is in this product that none of them examined? The
   content pipeline and its failure modes, the deploy and its operations, the
   data model, the editor and authoring experience, the local-install
   experience, the ways a learner actually uses the thing day to day, the
   admin console, the accessibility of the lesson reader, the flashcard
   builder, the backup and restore story, the licensing. Name what you went
   and looked at, what you found, and how serious it is.
2. **Where the reports contradict each other, and who is right.** The growth
   report wants a referral scheme that gives the friend something valuable;
   the learning report says the certificate should be free; the product
   report says to re-cut the paid product around variance reduction; the
   security report says the free tier exposes the whole bank. Resolve each
   contradiction with evidence from the code, and say which report should
   change.
3. **The content pipeline's failure modes.** Read `tools/` — the builder
   harness, the publisher, the gates, the ledger, the brief composer. When
   a builder produces a bank that is wrong, what catches it, and what does
   not? What happens to a learner's progress when a bank is rebuilt? Is
   there a scenario where a bad bank reaches the site?
4. **What the site does for a person who is not preparing for a Microsoft
   exam.** Half the catalogue is now non-Microsoft. Does the product work
   for a SailPoint candidate, a CKA candidate, a SUSE candidate? Look for
   the places where Microsoft-shaped assumptions leak into the product.
5. **The one thing that would be most embarrassing to a candidate.** The
   thing that is wrong in a way a paying learner would notice and would
   write an angry email about. Be specific.

# Output

Write to `C:\CertForge\docs\audits\2\07-what-we-missed.md`:

- **What nobody looked at** — what you examined, what you found, how serious.
- **The contradictions**, resolved, with the evidence.
- **The content pipeline's failure modes.**
- **The non-Microsoft candidate.**
- **The embarrassing thing**, and the fix.

Be specific: file, line, and what a learner would see. No code changes; the
report is the deliverable.
