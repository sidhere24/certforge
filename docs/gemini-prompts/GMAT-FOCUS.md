# GMAT-FOCUS — GMAT Focus

You are writing **original practice questions** for CertForge, an exam-preparation
site. Your work goes into a live question bank that learners are marked against, so the
standard is higher than "plausible": every question must be answerable, every distractor
must be wrong for a reason that is worth learning, and every fact must be true.

## The rules that are not negotiable

1. **Original questions only.** Write new questions to the published syllabus. Never
   reproduce, quote or reconstruct a question from a real exam, a past paper, a dump, a
   brain dump, or a memory of someone else's questions. If a question feels like you have
   seen it before, write a different one.
2. **No claim the body does not publish.** Do not invent a pass mark, an exam duration, a
   weight, or a domain. If the blueprint does not state it, it does not go in the question.
3. **Every wrong option gets a reason that says why it is wrong *for this question*.**
   "Incorrect" is not a reason. "Wrong: the appliance requires a routed subnet, and this
   design has no layer-3 interface" is a reason.
4. **The right option's reason says why it is right**, and it may add the reasoning the
   learner needs.
5. **The explanation** says why the answer is right and gives the reasoning, in two or
   three sentences. It does not repeat the question.
6. **The answer key is spread across the four options.** No option may hold more than
   about 40% of the key. If you wrote four questions in a row with the answer in the same
   place, move them.
7. **The arithmetic is checked.** For any question with numbers, work out every option by
   hand, longhand, and confirm that exactly one is right. The reason for a numeric option
   shows the working that produces it. If you cannot do a calculation reliably, write a
   different question.
8. **At least three of the questions in each lesson are multiple-response** (more than one
   correct option). Mark them with an array for "c": [0, 2]. Every option in a
   multiple-response item needs a reason, and every option that is not correct needs a
   "Wrong:" reason.
9. **The difficulty is honest.** 1 is recall, 2 is a single step, 3 is a decision, 4 needs
   two domains at once, 5 needs the scenario worked through.
10. **No filler.** A question that any reader of the subject could answer without thinking
    is not worth a learner's time. If you cannot make it harder, make it different.

## How much to write

**Write 40 questions.** That is the most that fits in one answer without being cut
off. Write more if you can keep them good — but never at the cost of the checks below.
Spread them across the lessons: every lesson in the list below should get at least one, and
the lessons with more syllabus in them should get more.

## The shape of the answer

Return **only** a JSON object, no prose before it, in exactly this shape:

```json
{
  "exam": "EXAM-ID",
  "slug": "the-course-slug",
  "questions": [
    {
      "k": "the lesson's source key, copied from the lesson list below",
      "p": "the question, as one string",
      "o": ["first option", "second option", "third option", "fourth option"],
      "c": 0,
      "d": 3,
      "e": "why the answer is right, and the reasoning behind it",
      "r": ["Correct: ...", "Wrong: ...", "Wrong: ...", "Wrong: ..."],
      "s": "the URL of the page you took the facts from"
    }
  ]
}
```

- "c" is the index of the correct option, counting from zero. Use an array like [0, 2]
  for a multiple-response question.
- "r" has one entry per option, in the same order as "o". The right option's entry
  starts with "Correct:" and the others start with "Wrong:".
- "s" is the page the facts came from, on the examining body's own site.

**Before you answer, check your own work:** every numeric option worked out longhand,
exactly one right answer in every single-response item, the key spread across the four
options, every lesson covered, and no question that repeats one of the questions already
in the bank (they are listed below, cut short — do not write the same question again).

Then, after the JSON, add two short lines: how many questions you wrote, and how many
you hand-checked the arithmetic on.

---

# This examination

- **Exam code:** GMAT-FOCUS
- **Course slug:** gmat-focus
- **Examining body:** GMAC
- **The bank has 169 questions. The floor is 300, so it needs 131 more — this round should bring 40.**

## The published blueprint

Quantitative
Verbal
Data Insights

## Where the facts come from

- the examination page: https://www.mba.com/exams-and-exam-prep/gmat-exam

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GMAT-FOCUS-d1s1 — 1.1 Arithmetic on the exam: percentages, ratios, rates and averages   (domain: Domain 1: Quantitative; 17 questions already)
- GMAT-FOCUS-d1s2 — 1.2 Algebra: equations, systems, inequalities and profit problems   (domain: Domain 1: Quantitative; 15 questions already)
- GMAT-FOCUS-d1s3 — 1.3 Geometry: triangles, circles, areas and volumes   (domain: Domain 1: Quantitative; 16 questions already)
- GMAT-FOCUS-d1s4 — 1.4 Data sufficiency: working out what you need to answer the question   (domain: Domain 1: Quantitative; 15 questions already)
- GMAT-FOCUS-d2s1 — 2.1 Reading an argument: the conclusion, the premises and the gap   (domain: Domain 2: Verbal; 14 questions already)
- GMAT-FOCUS-d2s2 — 2.2 Assumptions: the bridge the argument needs   (domain: Domain 2: Verbal; 14 questions already)
- GMAT-FOCUS-d2s3 — 2.3 Strengthening and weakening an argument   (domain: Domain 2: Verbal; 14 questions already)
- GMAT-FOCUS-d2s4 — 2.4 Alternative explanations, exceptions and evaluating a claim   (domain: Domain 2: Verbal; 15 questions already)
- GMAT-FOCUS-d3s1 — 3.1 Table analysis: reading a data table without misreading it   (domain: Domain 3: Data Insights; 14 questions already)
- GMAT-FOCUS-d3s2 — 3.2 Multi-source reasoning: a table and a passage together   (domain: Domain 3: Data Insights; 12 questions already)
- GMAT-FOCUS-d3s3 — 3.3 Graphics interpretation: reading a chart without over-reading it   (domain: Domain 3: Data Insights; 12 questions already)
- GMAT-FOCUS-d3s4 — 3.4 Two-part analysis and data sufficiency over data   (domain: Domain 3: Data Insights; 11 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GMAT-FOCUS-d1s1: Harbour Books marked a hardback at $240 in January. The shop took 10% off in February, and then took a further
- GMAT-FOCUS-d1s1: A freight company ships three classes of cargo. Class A crates weigh 3 kg each, class B crates weigh 5 kg and 
- GMAT-FOCUS-d1s1: A restaurant kitchen buys 300 units of flour at $12 each and 100 units of oil at $9 each to cover the coming m
- GMAT-FOCUS-d1s1: A pump moved 750 litres of water in 12 minutes during a test run. A second pump of the same model is rated at 
- GMAT-FOCUS-d1s1: A brewery ships 4,000 cases a month across three products. Premium lager is 55% of the cases, standard lager i
- GMAT-FOCUS-d1s1: A courier van covers 210 km on its morning run in 3 hours 30 minutes. The depot manager needs a delivery slot 
- GMAT-FOCUS-d1s1: A laboratory mixes 40 litres of a solution that is 8% acid with 60 litres of a solution that is 3% acid, and t
- GMAT-FOCUS-d1s1: A theatre company raised the price of a standard ticket from $45 to $54 for its new season, and the board want
- GMAT-FOCUS-d1s1: A savings account pays 10% interest at the end of each year, and that interest is compounded into the balance 
- GMAT-FOCUS-d1s1: In a cohort of 30 students on a placement test, 18 scored 70 and the other 12 scored 82. The programme directo
- GMAT-FOCUS-d1s1: A printing press produces 600 sheets in 4 minutes during a trial run for a large seasonal print order. A secon
- GMAT-FOCUS-d1s1: A company splits its budget across four departments, and the board wants each share on one slide. Marketing is
- GMAT-FOCUS-d1s1: A mobile plan costs $30 a month plus $0.05 for each minute of calls made, with no charge for texts. In a month
- GMAT-FOCUS-d1s1: A storage tank holds 240 litres. One pipe fills it at 20 litres a minute while a leak on the outlet empties it
- GMAT-FOCUS-d1s1: A retailer buys an item for $80, marks it up 50% on cost and then offers 20% off the marked price during a sea
- GMAT-FOCUS-d1s1: A restaurant kitchen buys 300 units of flour at $12 each and 100 units of oil at $9 each to cover the coming m
- GMAT-FOCUS-d1s1: A pump moved 750 litres of water in 12 minutes during a test run, and a second pump of the same model is rated
- GMAT-FOCUS-d1s2: A kiosk sells coffee at $4 a cup. The beans and milk cost $1.20 a cup, and the kiosk's monthly rent is $3,600.
- GMAT-FOCUS-d1s2: A print shop runs one colour press at 30 pages a minute and one black-and-white press at 20 pages a minute. A 
- GMAT-FOCUS-d1s2: The population of a small town doubles every four years. It stands at 12,500 people this year, and the council
- GMAT-FOCUS-d1s2: A conference organiser has $400 to spend on prizes. She buys 5 commemorative mugs at $12 each and spends the r
- GMAT-FOCUS-d1s2: One printer finishes a job alone in 12 minutes and a second printer finishes the same job alone in 18 minutes.
- GMAT-FOCUS-d1s2: A wall takes 6 hours to paint when two painters work on it at the same rate. The site manager brings in more l
- GMAT-FOCUS-d1s2: In a group of 40 students taking an optional sports course, three quarters of them play a sport, and half of t
- GMAT-FOCUS-d1s2: A ticket price is cut by 20% and then cut again by 10% in a single promotion. The final price the customer pay
- GMAT-FOCUS-d1s2: A workshop bills a job at a fixed $40 call-out plus $12 for each hour of labour, and then takes 10% off the to
- GMAT-FOCUS-d1s2: A training company chooses three consecutive even integers for a worksheet and adds them together. The total c
- GMAT-FOCUS-d1s2: A catering recipe for 12 people uses 300 g of rice and 3 eggs. The kitchen needs the same dish for 20 people, 
- GMAT-FOCUS-d1s2: A print shop charges $8 for each colour page and $2 for each black-and-white page. A job of 60 pages costs the
- GMAT-FOCUS-d1s2: A regional train covers 60 km in 45 minutes on its scheduled service between two towns. The timetable is being
- GMAT-FOCUS-d1s2: A firm orders 200 units at $10 each, a total of $2,000. It then doubles the order to 400 units, and the suppli
- GMAT-FOCUS-d1s2: A manufacturer sells a unit for $80, and each unit costs $50 to make. Monthly fixed costs for the plant are $4
- GMAT-FOCUS-d1s3: A workshop ladder is 13 m long and has to reach a window 5 m up a brick wall. The ground at the foot of the wa
- GMAT-FOCUS-d1s3: A metal bracket is cut from a right-angled triangle with legs of 9 cm and 12 cm, and the cut has to follow the
- GMAT-FOCUS-d1s3: A circular logo on a shop front has a radius of 7 cm, and the sign maker needs the area to price the vinyl tha
- GMAT-FOCUS-d1s3: A rectangular plot of ground measures 30 m by 40 m. A path 2 m wide is built right around the outside of it, a
- GMAT-FOCUS-d1s3: A triangular road sign has a base of 24 cm and a height of 9 cm, and the sign writer has to work out how much 
- GMAT-FOCUS-d1s3: A cylindrical drum has a radius of 3 cm and a height of 10 cm, and the lab needs the capacity to know how much
- GMAT-FOCUS-d1s3: A rectangular field measures 24 m by 18 m, and a worker has to walk from one corner to the opposite one to che
- GMAT-FOCUS-d1s3: A walking map of a district is drawn to a scale of 1 to 50,000. The road from the station to the library measu
- GMAT-FOCUS-d1s3: A trapezium has parallel sides of 12 cm and 8 cm and a height of 5 cm, and a designer has to work out how much
- GMAT-FOCUS-d1s3: A packing box measures 6 cm by 4 cm by 10 cm, and the warehouse has to work out how many of them will fit insi
- GMAT-FOCUS-d1s3: A right-angled triangle has one acute angle of 35 degrees, and a joiner is marking out the shape of a rafter b
- GMAT-FOCUS-d1s3: A cart wheel has a diameter of 70 cm, and the mechanic needs the circumference to work out how far the wheel c
- GMAT-FOCUS-d1s3: A square notice board has a perimeter of 36 cm, and the carpenter has to cut both a top rail and a diagonal br
- GMAT-FOCUS-d1s3: A retailer buys 40 items for $200 and sells all of them for $260, and the finance team wants the margin measur
- GMAT-FOCUS-d1s3: A purchasing manager has to choose the cheapest of three quotations for the same quantity of material, and nee
- GMAT-FOCUS-d1s3: A finance team models growth with 3 raised to the power x, and the spreadsheet cell for this year holds 243. I
- GMAT-FOCUS-d1s4: A manager is trying to work out the value of x in a spreadsheet formula inherited from a former colleague. Wha
- GMAT-FOCUS-d1s4: A printing shop tracks the time its staff spend on two separate jobs. How many hours did a worker spend on job
- GMAT-FOCUS-d1s4: A shopkeeper is checking a sale that has already been made. What was the selling price of the item? Statement 
- GMAT-FOCUS-d1s4: A language school has a group of 30 students. How many of the students study French? Statement I: Twelve of th
- GMAT-FOCUS-d1s4: A business manager is preparing a pricing note for the board. What was the profit per unit sold by the busines
- GMAT-FOCUS-d1s4: A workshop is cutting a bracket from a rectangular sheet of metal. What is the length of the diagonal of the r
- GMAT-FOCUS-d1s4: A surveyor is recording the shape of a client's land plot. Is the triangle acute, right-angled or obtuse? Stat
- GMAT-FOCUS-d1s4: A baker is scaling up a recipe card for a larger cake. How many litres of milk are needed for the cake? Statem
- GMAT-FOCUS-d1s4: A clothing shop is checking a jacket that was sold in its end-of-season sale. What was the original price of t
- GMAT-FOCUS-d1s4: A fleet manager is reporting on the state of the machinery. How many of the 50 machines in the fleet were defe
- GMAT-FOCUS-d1s4: A group of colleagues is sharing the cost of a trip between them. What is the cost of the trip for each worker
- GMAT-FOCUS-d1s4: An engineer is solving for a value used in a control loop on a production line, and the calculation has to be 
- GMAT-FOCUS-d1s4: A company runs three factories and two head offices, and the operations director wants a single figure for a b
- GMAT-FOCUS-d1s4: A cafe buys 3 kg of coffee beans at $18 a kilogram and sells the lot on for $66, and the owner wants to know t
- GMAT-FOCUS-d1s4: A packing team is working out the sheet size for a box whose length is three times its width. The perimeter of
- GMAT-FOCUS-d2s1: A hospital director argues: 'We should move the outpatient clinic into the new building, because the new build
- GMAT-FOCUS-d2s1: A retailer argues: 'We should extend the store's opening hours at weekends, because most of the customers who 
- GMAT-FOCUS-d2s1: An operations manager argues: 'Sales rose by 8% in the quarter after we introduced the loyalty card, so the ca
- GMAT-FOCUS-d2s1: A bank manager recommends closing its branch in a small town because fewer than 300 customers use it each day,
- GMAT-FOCUS-d2s1: A publisher argues: 'We should reprint the book with a larger print size, because customers have been returnin
- GMAT-FOCUS-d2s1: A cafe owner argues: 'The number of regular customers rose by 15% in the six months after we brought in the lo
- GMAT-FOCUS-d2s1: A depot manager argues: 'We should hire two more warehouse staff, because orders have been late every week sin
- GMAT-FOCUS-d2s1: A delivery firm argues: 'We should extend the delivery window to 10 p.m., because customer satisfaction scores
- GMAT-FOCUS-d2s1: A firm argues: 'We should buy the second-hand warehouse rather than lease a new one, because the purchase pric
- GMAT-FOCUS-d2s1: A training manager argues: 'The new training programme at the depot has cut accidents by a third, so we should
- GMAT-FOCUS-d2s1: A city council argues: 'We should install a traffic light at the junction, because a nearby junction with a li
- GMAT-FOCUS-d2s1: A software firm argues: 'The new release of our product is more secure, because it contains 30% more lines of 
- GMAT-FOCUS-d2s1: A logistics manager argues: 'We should switch the warehouse to electric forklift trucks, because the fuel bill
- GMAT-FOCUS-d2s1: A business argues: 'We should move our warehouse to the edge of town, because rent there is half of what we pa
- GMAT-FOCUS-d2s2: A consultancy argues: 'We should move our staff training from in-person to online, because an in-person sessio
- GMAT-FOCUS-d2s2: An insurer argues: 'We should raise premiums for drivers under 25, because accident claims from that age group
- GMAT-FOCUS-d2s2: A distributor argues: 'We should move our warehouse to the new site at the edge of the city, because the rent 
- GMAT-FOCUS-d2s2: A call centre argues: 'We should open in the evenings, because customer satisfaction scores are lowest among t
- GMAT-FOCUS-d2s2: A firm argues: 'We should buy the machine outright rather than pay for the service contract, because the machi
- GMAT-FOCUS-d2s2: A company argues: 'We should send our staff to the industry conference rather than run an internal seminar, be
- GMAT-FOCUS-d2s2: A marketer argues: 'We should stop advertising on social media, because our customers there are younger than 3
- GMAT-FOCUS-d2s2: A business argues: 'We should buy the second-hand forklift rather than hire one, because hiring it costs $400 
- GMAT-FOCUS-d2s2: A support manager argues: 'Customers who use our online chat are more satisfied than customers who call us, so
- GMAT-FOCUS-d2s2: A finance director argues: 'We should replace the quarterly report with a live dashboard, because managers che
- GMAT-FOCUS-d2s2: A firm argues: 'We should put our new product on sale immediately at the launch price, because early sales vol
- GMAT-FOCUS-d2s2: A hospital argues: 'We should introduce text reminders for appointments, because 30% of missed appointments we
- GMAT-FOCUS-d2s2: A firm argues: 'We should switch our delivery vans from diesel to electric, because the price of petrol has ri
- GMAT-FOCUS-d2s2: A subscription service argues: 'We should stop offering the free trial, because only 4% of trial users go on t
- GMAT-FOCUS-d2s3: A firm's director argues: 'We should pay our staff a bonus for suggesting improvements, because the ideas subm
- GMAT-FOCUS-d2s3: A retailer argues: 'We should extend our free delivery offer to customers in the outer suburbs, because a deli
- GMAT-FOCUS-d2s3: A production manager argues: 'The new shift pattern has cut our overtime costs, so it has improved productivit
- GMAT-FOCUS-d2s3: A sales director argues: 'We should give the new product line its own sales team, because customers buying the
- GMAT-FOCUS-d2s3: A bank argues: 'We should stop posting the monthly statement to customers, because 82% of customers now open t
- GMAT-FOCUS-d2s3: A marketing team argues: 'We should offer our training course free to anyone who signs up for our mailing list
- GMAT-FOCUS-d2s3: A charity argues: 'We should replace our old mailing list of 50,000 addresses with the new list of 80,000 addr
- GMAT-FOCUS-d2s3: A supermarket chain argues: 'We should install self-service checkouts, because customers spend less time queui
- GMAT-FOCUS-d2s3: A market operator argues: 'We should stop taking cash at our stalls, because handling cash costs the market ab
- GMAT-FOCUS-d2s3: A buyer argues: 'We should buy our packaging from the local supplier, because the local supplier's quote is 10
- GMAT-FOCUS-d2s3: A shop argues: 'We should open in the evenings, because a survey found that 40% of our customers would shop la
- GMAT-FOCUS-d2s3: An account director argues: 'We should give our best customers a dedicated account manager, because our top 40
- GMAT-FOCUS-d2s3: A purchasing officer argues: 'We should switch our annual supply contract to the cheaper firm, because their q
- GMAT-FOCUS-d2s3: An IT director argues: 'We should cancel our contract with the cloud provider, because we now store all of our
- GMAT-FOCUS-d2s4: A retailer observes that sales of its premium range rose 18% in the quarter after it cut the price by 10%, and
- GMAT-FOCUS-d2s4: A bank's marketing team concludes: 'Customers who order online are more profitable than customers who visit a 
- GMAT-FOCUS-d2s4: A software company claims: 'Customers who attend a training session renew their contract more often than those
- GMAT-FOCUS-d2s4: An operations analyst writes: 'Deliveries that arrive before noon are almost never returned, so moving the cou
- GMAT-FOCUS-d2s4: A hospital trust concludes: 'Patients who attend a pre-assessment clinic recover faster after surgery, so the 
- GMAT-FOCUS-d2s4: A food manufacturer says: 'Our new packaging keeps the product fresher for three days longer, so the shelf lif
- GMAT-FOCUS-d2s4: A university dean argues: 'Students who attend the evening seminar sessions earn higher grades, so the faculty
- GMAT-FOCUS-d2s4: A sports centre concludes: 'Members who take part in the coached sessions renew their memberships more often t
- GMAT-FOCUS-d2s4: A retailer explains: 'Our busiest shopping days are the ones that run promotional discounts, so discounts are 
- GMAT-FOCUS-d2s4: A charity says: 'Donations rose 22% after we started showing donors the exact cost of each programme, so telli
- GMAT-FOCUS-d2s4: An analyst concludes: 'Shops that keep their shutters down between 9 a.m. and 10 a.m. lose less stock than sho
- GMAT-FOCUS-d2s4: A business school writes: 'Graduates who take a placement year earn more within five years than those who do n
- GMAT-FOCUS-d2s4: A council officer states: 'Complaints about the new footbridge fell by a third after it opened, so residents a
- GMAT-FOCUS-d2s4: A trainer writes: 'Only 8% of the delegates who skipped the afternoon session came back the next year, so the 
- GMAT-FOCUS-d2s4: A hospital manager concludes: 'Ward rounds led by a consultant are better than those led by a nurse, so the ho
- GMAT-FOCUS-d3s1: Table (Halcyon Coffee, one quarter): units sold - Espresso 5,600, Latte 3,100, Cold Brew 4,200, Filter 2,800; 
- GMAT-FOCUS-d3s1: Table (Halcyon Coffee, one quarter): units sold - Espresso 5,600, Latte 3,100, Cold Brew 4,200, Filter 2,800; 
- GMAT-FOCUS-d3s1: Table (Halcyon Coffee, one quarter): units sold - Espresso 5,600, Latte 3,100, Cold Brew 4,200, Filter 2,800; 
- GMAT-FOCUS-d3s1: Table (Ridgeline Outfitters, revenue): Central store - Q1 $120,000, Q2 $138,000; Riverside store - Q1 $95,000,
- GMAT-FOCUS-d3s1: Table (Ridgeline Outfitters, revenue): Central store - Q1 $120,000, Q2 $138,000; Riverside store - Q1 $95,000,
- GMAT-FOCUS-d3s1: Table (Ridgeline Outfitters, revenue): Central store - Q1 $120,000, Q2 $138,000; Riverside store - Q1 $95,000,
- GMAT-FOCUS-d3s1: Table (Brightwater Books, revenue in thousands): Fiction $620, Cookery $280, Children's $210, Technical $190, 
- GMAT-FOCUS-d3s1: Table (Brightwater Books, revenue in thousands): Fiction $620, Cookery $280, Children's $210, Technical $190, 
- GMAT-FOCUS-d3s1: Table (Brightwater Books, revenue in thousands): Fiction $620, Cookery $280, Children's $210, Technical $190, 
- GMAT-FOCUS-d3s1: Table (Brightwater Books, revenue in thousands): Fiction $620, Cookery $280, Children's $210, Technical $190, 
- GMAT-FOCUS-d3s1: Table (Kestrel Rail, passengers in millions): Q1 12.4, Q2 15.8, Q3 14.1, Q4 18.2. The company wants a single f
- GMAT-FOCUS-d3s1: Table (Kestrel Rail, passengers in millions): Q1 12.4, Q2 15.8, Q3 14.1, Q4 18.2. In which quarter did the com
- GMAT-FOCUS-d3s1: Table (Kestrel Rail, passengers in millions): Q1 12.4, Q2 15.8, Q3 14.1, Q4 18.2. The board wants to know the 
- GMAT-FOCUS-d3s1: Table (Kestrel Rail, passengers in millions): Q1 12.4, Q2 15.8, Q3 14.1, Q4 18.2. A director is checking the f
- GMAT-FOCUS-d3s2: Data set (Sable Books): the Autumn promotion discounts orders over $30 by 30% and makes shipping free, and it 
- GMAT-FOCUS-d3s2: Data set (Sable Books): the Autumn promotion discounts orders over $30 by 30% and makes shipping free, and it 
- GMAT-FOCUS-d3s2: Data set (Sable Books): the Autumn promotion discounts orders over $30 by 30% and makes shipping free through 
- GMAT-FOCUS-d3s2: Data set (Sable Books): the Autumn promotion discounts orders over $30 by 30% and makes shipping free through 
- GMAT-FOCUS-d3s2: Data set (The Foundry): only the Ridgeway site uses the new alloy, and Ridgeway cannot take more than 6,000 un
- GMAT-FOCUS-d3s2: Data set (The Foundry): only the Ridgeway site uses the new alloy, and Ridgeway cannot take more than 6,000 un
- GMAT-FOCUS-d3s2: Data set (The Foundry): only the Ridgeway site uses the new alloy, and Ridgeway cannot take more than 6,000 un
- GMAT-FOCUS-d3s2: Data set (The Foundry): only the Ridgeway site uses the new alloy, and Ridgeway cannot take more than 6,000 un
- GMAT-FOCUS-d3s2: Data set (Larkfield Utilities): $18 a month standing charge plus 14 cents per unit of electricity used. Table 
- GMAT-FOCUS-d3s2: Data set (Larkfield Utilities): $18 a month standing charge plus 14 cents per unit of electricity used. Table 
- GMAT-FOCUS-d3s2: Data set (Larkfield Utilities): $18 a month standing charge plus 14 cents per unit of electricity used. Table 
- GMAT-FOCUS-d3s2: Data set (Larkfield Utilities): $18 a month standing charge plus 14 cents per unit of electricity used. Table 
- GMAT-FOCUS-d3s3: Chart (Vantage Fit, revenue by month in thousands): Jan 40, Feb 44, Mar 47, Apr 52, May 49, Jun 58. The financ
- GMAT-FOCUS-d3s3: Chart (Vantage Fit, revenue by month in thousands): Jan 40, Feb 44, Mar 47, Apr 52, May 49, Jun 58. The financ
- GMAT-FOCUS-d3s3: Chart (Vantage Fit, revenue by month in thousands): Jan 40, Feb 44, Mar 47, Apr 52, May 49, Jun 58. The direct
- GMAT-FOCUS-d3s3: Chart (Vantage Fit, revenue by month in thousands): Jan 40, Feb 44, Mar 47, Apr 52, May 49, Jun 58. The direct
- GMAT-FOCUS-d3s3: Chart (Bright Lane, weekly visitors in thousands): in-store - W1 12, W2 15, W3 14, W4 16; online - W1 18, W2 1
- GMAT-FOCUS-d3s3: Chart (Bright Lane, weekly visitors in thousands): in-store - W1 12, W2 15, W3 14, W4 16; online - W1 18, W2 1
- GMAT-FOCUS-d3s3: Chart (Bright Lane, weekly visitors in thousands): in-store - W1 12, W2 15, W3 14, W4 16; online - W1 18, W2 1
- GMAT-FOCUS-d3s3: Chart (Bright Lane, weekly visitors in thousands): in-store - W1 12, W2 15, W3 14, W4 16; online - W1 18, W2 1
- GMAT-FOCUS-d3s3: Chart (Meadowcroft Foods, share of category sales): Fresh 45%, Chilled 25%, Frozen 18%, Bakery 12%. Total cate
- GMAT-FOCUS-d3s3: Chart (Meadowcroft Foods, share of category sales): Fresh 45%, Chilled 25%, Frozen 18%, Bakery 12%. Total cate
- GMAT-FOCUS-d3s3: Chart (Meadowcroft Foods, share of category sales): Fresh 45%, Chilled 25%, Frozen 18%, Bakery 12%. Total cate
- GMAT-FOCUS-d3s3: Chart (Meadowcroft Foods, share of category sales): Fresh 45%, Chilled 25%, Frozen 18%, Bakery 12%. Total cate
- GMAT-FOCUS-d3s4: Data (Hollow Oak Cafe): Q1 - 8,000 cups sold, average price $3.50, average cost $1.50; Q2 - 8,000 cups sold, a
- GMAT-FOCUS-d3s4: Data (Beacon Books): Q1 - sales $240,000, marketing spend $30,000; Q2 - sales $200,000, marketing spend $24,00
- GMAT-FOCUS-d3s4: Data (Fenwick Farms): Week 1 - 400 crates at $18 each; Week 2 - 500 crates at $18 each; Week 3 - 600 crates at
- GMAT-FOCUS-d3s4: Data (Larchmont Motors): Q1 - 500 units sold at $20,000 each, cost per unit $16,000; Q2 - 400 units sold at $1
- GMAT-FOCUS-d3s4: Data (Ivy Lane Cafe): Q1 - 600 covers, revenue $4,200; Q2 - 500 covers, revenue $3,000. Statement: the cafe ea
- GMAT-FOCUS-d3s4: Data (Northgate Motors): Q1 - 900 cars sold at a price of $18,000 and a cost of $12,000 a car; Q2 - 900 cars s
- GMAT-FOCUS-d3s4: Data (Ashcombe Bikes): the Roadster is priced at $1,200 and the Tourer at $2,400. What was the total revenue f
- GMAT-FOCUS-d3s4: Data (Cobalt Labs): the company has 80 employees. What was the company's total revenue for the year? The board
- GMAT-FOCUS-d3s4: Data (Selby Motors): the company sold 320 cars during the year. What was the total profit for the year? The bo
- GMAT-FOCUS-d3s4: Data (Ridgeway Farms): the farm has 240 acres of land in cultivation. What was the total harvest, in tonnes? T
- GMAT-FOCUS-d3s4: Data (Kite Publishing): a hardback sells for $18 and printing costs $6 a copy. How many copies must be printed

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
