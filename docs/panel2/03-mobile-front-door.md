MODEL: stepfun/step-3.7-flash
FILES: public/styles.css;src/views.js;src/routes/catalog.js;src/routes/practice.js;src/routes/study.js;docs/audits/UX.md

# Your job

You are the **lead product designer for mobile** on a panel. The first UX
audit found that the three lists a candidate has to use — the catalogue, the
practice picker and the onboarding wizard — are between 10,000 and 24,000
pixels tall on a phone, with the action they need at the very bottom. It also
found that the lesson page spent 237 pixels of an 844-pixel screen on chrome
before the lesson, and that two fixed bars fought over the bottom of the
screen.

Those first fixes are in (one line of chrome, the save bar, the links). **Your
job is the specification for what comes next** — the front door, designed for
a phone, and specified tightly enough that an engineer can build it without
asking you a question.

Read the material: the stylesheet (the layout rules, the media queries, the
grid and card classes, the sticky and fixed elements), the layout and
navigation in `src/views.js`, the catalogue page, the practice picker, the
onboarding wizard, and the first UX report (which has the measurements).

# What to specify

1. **The catalogue on a phone.** It is 122 exam tracks. The current design is
   a filter over rows that are all in the DOM. Specify the replacement: what
   the first screen shows, what the search does, how the list is chunked or
   paginated, what the filter controls are, and what a learner sees when they
   have tapped one card. Include the exact class names and the CSS to write,
   and say what the DOM looks like.
2. **The practice picker.** 116 "Start practice" buttons. Specify the
   replacement, with the same level of detail.
3. **Onboarding.** A 126-item radio list whose Continue button is at the
   bottom. Specify the replacement: how the learner finds their exam, what
   the Continue button does, and what happens to the choice afterwards.
4. **One rule for every long list.** Write the rule as a sentence, then the
   CSS and the markup that implement it, so it can be applied to every list on
   the site rather than to three pages.
5. **The reading experience on a phone.** A lesson is where the time is spent.
   Look at the lesson page's markup and the stylesheet, and specify the type
   scale, the measure, the spacing, the option boxes, the "why this answer"
   panel, the code blocks and the interview pairs at 390px. Say what is
   wrong with each, precisely.
6. **The tap targets.** Find the interactive elements under 44px in the
   stylesheet and in the markup, list them by file and selector, and give the
   fix for each.
7. **What to do first.** Order the work: the single change that would most
   improve the phone experience, then the next three, each with the effort
   and the effect.

# Output

Write to `C:\CertForge\docs\audits\2\03-mobile-front-door.md` with these
sections: the rule; the catalogue; the practice picker; onboarding; the
reading experience; the tap targets; the order of work. Include CSS and
markup. No code changes; the specification is the deliverable.
