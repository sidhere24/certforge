MODEL: google/gemini-3.5-flash-lite

# Your job

You are the **researcher for CertForge** answering one question: what does CertForge already have that a new entrant in these verticals would have to build from scratch, and what would they have to do better to beat it?

CertForge, in one paragraph: a self-hosted learning management system for certification exam preparation. 132 published courses, 27,000 questions, 1,800 lessons. Every question bank is built against the **examining body's own published blueprint**: the domains in the vendor's own words, the weights the vendor publishes, the item count and time limit the vendor publishes, and the pass mark the vendor publishes, with the note on the page when the vendor publishes none. Every question explains why each wrong option is wrong - the "option reasons" are the product. The timed mock is drawn from the exam's own domains in the exam's own published weights, runs for the exam's own published duration, and is scored against the exam's own published pass mark. The readiness verdict breaks the score down by domain and names the weakest one. There is no subscription, no account required to read, no upsell in the middle of a lesson, and the free tier is the whole question bank.

# The questions

1. **What is genuinely hard to copy?** Name the five things in that paragraph that cost real work, and say what each would cost a competitor in build time.
2. **Where is the product weakest?** A new entrant would attack: the free tier giving away the bank, the brand being unknown, the mobile experience, the content depth per exam, the fact that the content is AI-written, the absence of a real practice-test engine, the absence of videos, the absence of a community. Rank them and say which one is fatal.
3. **The AI-written content problem.** Every bank is written by a language model from the vendor's published blueprint, then checked by automated gates (a validator that checks the answer key, the reason alignment, the duplication, the difficulty spread, and the length bands; a teaching gate that checks every term is defined, the seven sections are present, the content is the right length, and the source links resolve). Is that enough? What would a sceptical buyer or a sceptical examiner notice, and what would have to be added - a human review process, a sampling rate, a disclosure - for the product to be trustworthy?
4. **The defensible position.** In one paragraph: what is the business, who is the customer, and what is the thing that is hard to copy in a year.
5. **The three things you would do first** in the new verticals, given the product as described.

# Output

Write the report to C:/CertForge/docs/audits/3/05-our-edge.md. Be blunt about the weaknesses - the founder is relying on this. You have no tools: you cannot browse. Work from what is given to you and mark the uncertain as uncertain.