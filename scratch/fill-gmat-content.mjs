import fs from 'node:fs';

const path = 'seed/courses/gmat-focus.json';
const j = JSON.parse(fs.readFileSync(path, 'utf8'));

const content = {
  Quantitative: `## What this is
Six Problem Solving items that each turn on one modelling move: set up a quantity you cannot see, track a value through more than one percentage change, add rates rather than times, weight an average by group size, compound a growth factor in stages, or write the equation of a line. None of them is hard arithmetic. The difficulty is choosing the representation that makes the arithmetic short.

## What you will be able to do
- Set up a mixture or balance equation from a target concentration
- Chain several percentage changes without losing the base
- Convert a "together they finish in T" statement into per-hour rates
- Weight a three-group average by the number in each group
- Compound growth in two stages with two different rates
- Find a perpendicular line and intersect it with the original

## The key ideas
**Name the unknown and write one balance equation.** A mixture problem fixes the total amount and the final concentration; the only unknown is how much of each component goes in. Write the amount of the active ingredient from each side and set them equal.

**A percentage change multiplies; it does not add.** A 30% rise followed by a 15% cut and a further 10% cut is 1.30 x 0.85 x 0.90, not 1.30 - 0.15 - 0.10. Each step uses the previous result as its base, so the order is fixed and the base moves.

**Rates add, times do not.** If two machines finish together in 4 hours their combined rate is 1/4 of the job per hour. Subtract one machine's rate to get the other, then work in fractions of the job, not in hours.

**An average is a total divided by a count.** With three groups, the overall average is the total payroll over the total headcount. Averaging the three averages is wrong whenever the groups are different sizes.

**Compounding is a product of factors.** Two years at one rate and two at another is the first factor squared times the second factor squared, applied to the starting amount.

**A perpendicular slope is the negative reciprocal.** Multiply the two slopes and you get -1. Write each line in slope-intercept form and solve the pair simultaneously.

## Key terms
- **Concentration** - the fraction of a solution that is the active ingredient
- **Base** - the quantity a percentage is measured against, which changes when you chain
- **Rate** - the fraction of a job done per unit time, the reciprocal of the time alone
- **Weighted average** - an average that counts each group in proportion to its size
- **Compounding** - applying a growth factor repeatedly, each on the previous result
- **Slope** - the rise over run of a line; perpendicular slopes multiply to -1
- **Intercept** - the point where a line crosses an axis

## In practice
**Mixture.** 120 litres at 15% from 10% and 25%. Let x be the 25% litres: 0.25x + 0.10(120 - x) = 0.15(120), so 0.15x = 6 and x = 40.

**Chained percentages.** Cost 100, marked up 30% to 130, cut 15% to 110.5, cut 10% to 99.45, which is 99.5% of cost.

**Rates.** Together 1/4 per hour, A alone 1/6, so B is 1/12. B works 2 hours to finish 1/6; the remaining 5/6 at 1/4 per hour takes 10/3 hours; total 5.33 hours.

**Weighted average.** 200 at 55k, 300 at 75k, 500 at 55k gives 61,000,000 over 1,000, or 61k.

**Compounding.** 10,000 x 1.08^2 x 1.06^2 = 13,104.67, about 13,105.

**Perpendicular intersection.** L through (2,8) and (6,0) is y = -2x + 12; M through the origin with slope 1/2 is y = x/2; solving gives x = 4.8.

## Common mistakes
- **Subtracting percentages that should multiply.** Each change uses the last result as its base.
- **Adding times instead of rates.** Convert every duration to a per-hour rate first.
- **Averaging averages.** Weight by group size or you mis-weight the big groups.
- **Dropping a compounding stage.** Apply each factor to the running total.
- **Using the wrong perpendicular slope.** It is the negative reciprocal, not the same slope.
- **Answering the wrong quantity.** A mixture asks for one component, not the total.

## Where to read more
- GMAC, "GMAT Exam - Exam Content" - the Quantitative section and the Problem Solving format.
- GMAC, "GMAT Exam - Exam Structure" - the question counts and timing for the section.`,

  Verbal: `## What this is
Six Critical Reasoning items, each built on a causal claim: something happened, and the argument says it caused something else. Your task is to find the option that offers a competing cause, exposes self-selection, or shows the evidence measures the wrong thing. The right answer is almost always an alternative explanation, not a fact that supports the conclusion.

## What you will be able to do
- Spot a causal conclusion hiding behind a correlation
- Identify an alternative cause that accounts for the result
- Recognise self-selection and selection bias
- Separate "rated highly" from "best on the specific attribute claimed"
- Judge whether an option weakens, strengthens, or is irrelevant

## The key ideas
**Correlation is not cause.** Two things moving together leaves open that a third factor moved both. The strongest weakener names that third factor and shows it could produce the whole effect.

**Self-selection is a hidden cause.** When people choose whether to join a program, the joiners often differ from the non-joiners before the program starts. Their better outcome may be the trait that made them join, not the treatment.

**Selection on the outcome backfires.** If the treated group was already the best performer, its later lead may be regression or an existing advantage, not the new system.

**A rating measures many things.** A high overall score blends comfort, design, price and brand with the one attribute the conclusion names. The gap between "rated highly" and "best sound quality" is the flaw.

**A concurrent change is a rival explanation.** A price rise, a schedule change or a new benefit introduced at the same time can account for the result on its own.

## Key terms
- **Correlation** - two quantities observed to move together
- **Causation** - a claim that one produces the other
- **Alternative explanation** - a competing cause that fits the same evidence
- **Self-selection bias** - a difference between joiners and non-joiners that predates the treatment
- **Selection bias** - choosing a treated group on a trait that already predicts the outcome
- **Confound** - a third factor that moves both the supposed cause and the effect
- **Overreach** - a conclusion broader than the evidence supports

## In practice
**Traffic light.** Accidents fell 30% after a light went in, but a nearby employer moved to a four-day week at the same time, cutting rush-hour traffic 25%. That is a rival cause for the drop.

**Wellness program.** Participants take fewer sick days, but they were more health-conscious before joining, so the trait, not the program, may explain the gap.

**Inventory system.** The 50 stores chosen were already the top performers, so their stronger growth may be an existing advantage rather than the system.

**Headphone rating.** A 4.8 average blends comfort and brand with sound, so it cannot establish "best sound quality" on its own.

**Resume service.** Users are more proactive job-seekers to begin with, which could drive the higher placement rate.

**Loyalty program.** Menu prices rose 12% at the same time, which alone could produce most of the 15% rise in spend per visit.

## Common mistakes
- **Reading a weakener as a strengthener.** The right option makes the causal claim less believable.
- **Picking a fact that supports the plan.** Concurrent improvements usually strengthen, not weaken.
- **Ignoring the base group.** A treated group that was already ahead proves little.
- **Accepting a rating as proof of the named attribute.** Overall scores are not attribute scores.
- **Missing the timing.** A change introduced alongside the treatment is the classic confound.

## Where to read more
- GMAC, "GMAT Exam - Exam Content" - the Verbal section and Critical Reasoning.
- GMAC, "GMAT Exam - Exam Structure" - the timing and question mix for the section.`,

  'Data Insights': `## What this is
Six Data Insights items in three shapes: a table with a multi-step calculation, a dual-series chart read as a ratio, and a short policy passage combined with a data table. The pattern is the same as the Table Analysis lesson - read the right cell, choose the right base, and do the arithmetic the question actually asks for.

## What you will be able to do
- Compute a derived column such as late deliveries from a rate and a total
- Compare percentage increases across categories with different starting values
- Express one series as a percentage of another, month by month
- Apply a stated threshold strictly, including "over" versus "at least"
- Combine a rule from prose with figures from a table (multi-source)

## The key ideas
**A rate turns a total into a part.** Late deliveries are packages times one minus the on-time rate. Do this per row and sum; the total is not the packages total times an average rate.

**Percentage increase depends on the base.** A category that grows from a small base can post the largest percentage rise while adding the least in absolute terms. Divide the change by the starting value, not the ending one.

**A ratio of two series is computed per period.** Marketing as a share of revenue is spend over revenue for each month; the highest share is not the month with the highest spend.

**A threshold is read literally.** "Over $40" excludes exactly $40. "More than 6,000" is exceeded only above 6,000, so a 6,100 week qualifies and a 6,000 week does not.

**Multi-source means rule plus data.** The passage supplies the condition; the table supplies the cases. Apply the condition to each row and count or compute the ones that meet it.

## Key terms
- **Derived column** - a quantity computed from other columns, such as a part from a rate
- **Base** - the starting value a percentage change is measured against
- **Ratio** - one series expressed as a fraction of another
- **Threshold** - the cut-off a rule names, read exactly as written
- **Multi-source** - an item that joins a prose rule to a data table
- **Qualify** - to meet every condition of a rule

## In practice
**Late deliveries.** 5,000 x 6% + 4,000 x 5% + 7,000 x 10% + 5,000 x 5% = 300 + 200 + 700 + 250 = 1,450.

**Largest rise.** Fiction 12.9%, Non-Fiction 14.3%, Children's 23.8%, so Children's leads.

**Highest ratio.** June at 80/580 = 13.79% beats April's 13.46% and the 12.5% months.

**Threshold.** Only the 180 orders at $50 are over $40; the $40 and $35 orders do not qualify.

**Capacity.** Ridgeway's 6,100 in Week 2 is the only week above 6,000.

**Promotion total.** A $60 order takes 25% off to $45 with free shipping, so $45.

## Common mistakes
- **Averaging a rate across rows.** Compute the part per row, then sum.
- **Using the ending value as the base.** Percentage change divides by the start.
- **Comparing levels, not ratios.** The highest spend month need not have the highest share.
- **Reading "over" as "at least".** A value equal to the threshold does not qualify.
- **Ignoring the prose rule.** Multi-source items hide the condition in the passage.

## Where to read more
- GMAC, "GMAT Exam - Exam Content" - the Data Insights section and its five question types.
- GMAC, "GMAT Exam - Exam Structure" - the timing and question count for the section.`,

  Reasoning: `## What this is
Six Reasoning items in two formats. In two-part analysis you judge a statement and, separately, whether a stated reason explains it. In data sufficiency you decide which of two statements, alone or together, pins down a single numeric answer. Both formats punish a true-but-irrelevant reason and reward a clean test of sufficiency.

## What you will be able to do
- Decide whether a statement is true from the data
- Judge whether a reason actually explains the statement or merely accompanies it
- Test each statement alone for a unique answer
- Recognise when two statements are each sufficient on their own
- Combine statements only when neither alone suffices

## The key ideas
**A true statement can have an irrelevant reason.** A reason that cites a different quantity, or the same quantity changing for unrelated reasons, does not explain the statement even when the statement is true.

**Sufficiency means one fixed answer.** A statement is sufficient alone if it forces exactly one value. A ratio with no total, or a cost with no profit, leaves infinitely many possibilities and is not sufficient.

**Either alone beats together-only.** If each statement independently yields the same single value, the answer is "either alone"; you do not need both.

**Together can succeed where each fails.** Revenue is costs plus profit. Costs alone and profit alone leave revenue open; the two together fix it.

**Watch the pair structure.** The two parts are graded independently: the statement can be true while the reason is invalid, and the option list reflects all four combinations.

## Key terms
- **Two-part analysis** - a format pairing a statement with a reason, each judged on its own
- **Data sufficiency** - a format asking which statements fix a single answer
- **Sufficient** - forcing exactly one value
- **Statement** - the claim to be judged true or false
- **Reason** - the proposed explanation, judged separately from the statement
- **Unique value** - the single answer sufficiency requires

## In practice
**Fenwick Farms.** Week 2 is $18 per crate, Week 3 is $16, so the statement is true; the 20% volume rise does not explain a price change, so the reason is invalid.

**Cobalt Labs.** Costs alone or profit alone leave revenue open; together 4.8M + 1.2M = 6.0M, so both together are sufficient.

**Ridgeway Farms.** 768 tonnes stated directly, and 240 x 3.2 = 768, so either statement alone is sufficient.

**Lumen Hotel.** Revenue rises from 108,000 to 135,000 and the reason (more room-nights at the same rate) explains it, so both parts hold.

**Cedar Books.** Returns fall from 5% to 4% and the reason states those two rates, so the statement is true and the reason valid.

**Maple Bikes.** 300 x 1,500 + 100 x 3,000 = 750,000 from Statement I alone; the ratio in Statement II has no total, so only I is sufficient.

## Common mistakes
- **Accepting a true statement with a bogus reason.** The two parts are graded apart.
- **Calling a ratio sufficient.** Without a total it fixes nothing.
- **Requiring both when either works.** Test each statement alone first.
- **Missing that together can succeed.** Add the two when neither alone is enough.
- **Misreading the option order.** The four combinations appear in a fixed but non-obvious order.

## Where to read more
- GMAC, "GMAT Exam - Exam Content" - the Data Insights section, Two-Part Analysis and Data Sufficiency.
- GMAC, "GMAT Exam - Exam Structure" - the timing and question count for the section.`,
};

const m = j.modules[3];
let changed = 0;
for (const l of m.lessons) {
  if (content[l.title] !== undefined) {
    l.content = content[l.title];
    changed++;
  }
}
fs.writeFileSync(path, JSON.stringify(j, null, 2) + '\n');
console.log('updated lessons:', changed);
console.log('titles now:', m.lessons.map((l) => `${l.title}:${l.content ? 'ok' : 'MISSING'}`).join(', '));