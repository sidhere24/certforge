import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CATALOG_PATH = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const COURSES_DIR = path.join(ROOT, 'seed', 'courses');

const cat = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
const existingIds = new Set(cat.map((e) => e.id));

const batch3Exams = [
  {
    id: 'LSAT',
    code: 'LSAT',
    shortCode: 'LSAT',
    name: 'LSAT: Law School Admission Test',
    vendor: 'LSAC',
    level: 'Law Admissions',
    workloadHours: 150,
    passingScore: null,
    description: 'The Law School Admission Council (LSAC) LSAT examination: Logical Reasoning and Reading Comprehension.',
    domains: [
      { name: 'Logical Reasoning: Argument Structure & Flaws', weight: '50%' },
      { name: 'Reading Comprehension: Legal & Academic Analysis', weight: '50%' }
    ],
    status: 'current'
  },
  {
    id: 'CLAT-UG',
    code: 'CLAT-UG',
    shortCode: 'CLAT',
    name: 'CLAT: Common Law Admission Test for National Law Universities',
    vendor: 'Consortium of NLUs',
    level: 'Undergraduate Law',
    workloadHours: 140,
    passingScore: null,
    description: 'The Consortium of NLUs Common Law Admission Test: English Language, Current Affairs including General Knowledge, Legal Reasoning, Logical Reasoning, and Quantitative Techniques.',
    domains: [
      { name: 'Legal Reasoning', weight: '25%' },
      { name: 'Current Affairs & GK', weight: '25%' },
      { name: 'Logical Reasoning', weight: '20%' },
      { name: 'English Language', weight: '20%' },
      { name: 'Quantitative Techniques', weight: '10%' }
    ],
    status: 'current'
  },
  {
    id: 'MBE',
    code: 'MBE',
    shortCode: 'MBE',
    name: 'MBE: Multistate Bar Examination',
    vendor: 'NCBE',
    level: 'Bar Licensure',
    workloadHours: 250,
    passingScore: null,
    description: 'The National Conference of Bar Examiners (NCBE) Multistate Bar Examination (MBE): Civil Procedure, Constitutional Law, Contracts, Criminal Law and Procedure, Evidence, Real Property, and Torts.',
    domains: [
      { name: 'Civil Procedure', weight: '14%' },
      { name: 'Constitutional Law', weight: '14%' },
      { name: 'Contracts', weight: '14%' },
      { name: 'Criminal Law & Procedure', weight: '14%' },
      { name: 'Evidence', weight: '14%' },
      { name: 'Real Property', weight: '14%' },
      { name: 'Torts', weight: '16%' }
    ],
    status: 'current'
  },
  {
    id: 'ACAMS-CAMS',
    code: 'ACAMS-CAMS',
    shortCode: 'CAMS',
    name: 'CAMS: Certified Anti-Money Laundering Specialist',
    vendor: 'ACAMS',
    level: 'Compliance Specialist',
    workloadHours: 80,
    passingScore: 75,
    description: 'The ACAMS Certified Anti-Money Laundering Specialist (CAMS) examination: Risks and Methods of Money Laundering/Terrorism Financing, International AML/CFT Standards, AML Compliance Programs, and Conducting/Supporting Investigations.',
    domains: [
      { name: 'Risks and Methods of Money Laundering and Terrorism Financing', weight: '26%' },
      { name: 'Compliance Standards for Anti-Money Laundering and Combating the Financing of Terrorism', weight: '25%' },
      { name: 'Anti-Money Laundering / Combating the Financing of Terrorism Compliance Programs', weight: '28%' },
      { name: 'Conducting or Supporting the Investigation Process', weight: '21%' }
    ],
    status: 'current'
  },
  {
    id: 'UPSC-GS1',
    code: 'UPSC-GS1',
    shortCode: 'UPSC-GS1',
    name: 'UPSC Civil Services Prelims: General Studies Paper I',
    vendor: 'UPSC',
    level: 'Civil Services',
    workloadHours: 300,
    passingScore: null,
    description: 'The Union Public Service Commission (UPSC) Civil Services Examination (CSE) Prelims Paper I: History of India, Indian and World Geography, Indian Polity and Governance, Economic and Social Development, Environmental Ecology, and General Science.',
    domains: [
      { name: 'Indian Polity and Governance', weight: '20%' },
      { name: 'History of India and Indian National Movement', weight: '20%' },
      { name: 'Indian and World Geography', weight: '18%' },
      { name: 'Economic and Social Development', weight: '18%' },
      { name: 'Environmental Ecology, Biodiversity and Climate Change', weight: '14%' },
      { name: 'General Science & Current Events', weight: '10%' }
    ],
    status: 'current'
  },
  {
    id: 'UPSC-CSAT',
    code: 'UPSC-CSAT',
    shortCode: 'UPSC-CSAT',
    name: 'UPSC Civil Services Prelims: CSAT (General Studies Paper II)',
    vendor: 'UPSC',
    level: 'Civil Services',
    workloadHours: 100,
    passingScore: 33,
    description: 'The UPSC Civil Services Examination (CSE) Prelims Paper II (Civil Services Aptitude Test): Comprehension, Interpersonal skills including communication skills, Logical reasoning and analytical ability, Decision making and problem solving, General mental ability, and Basic numeracy.',
    domains: [
      { name: 'Reading Comprehension', weight: '35%' },
      { name: 'Logical Reasoning & Analytical Ability', weight: '35%' },
      { name: 'Basic Numeracy & Data Interpretation', weight: '30%' }
    ],
    status: 'current'
  },
  {
    id: 'SSC-CGL-T1',
    code: 'SSC-CGL-T1',
    shortCode: 'SSC-CGL',
    name: 'SSC CGL Tier 1: Combined Graduate Level Examination',
    vendor: 'Staff Selection Commission',
    level: 'Public Sector Recruitment',
    workloadHours: 120,
    passingScore: null,
    description: 'The Staff Selection Commission Combined Graduate Level (SSC CGL) Tier 1 Examination: General Intelligence and Reasoning, General Awareness, Quantitative Aptitude, and English Comprehension.',
    domains: [
      { name: 'General Intelligence and Reasoning', weight: '25%' },
      { name: 'General Awareness', weight: '25%' },
      { name: 'Quantitative Aptitude', weight: '25%' },
      { name: 'English Comprehension', weight: '25%' }
    ],
    status: 'current'
  }
];

let addedExams = 0;
for (const ex of batch3Exams) {
  if (!existingIds.has(ex.id)) {
    cat.push(ex);
    existingIds.add(ex.id);
    addedExams += 1;
  }
}
fs.writeFileSync(CATALOG_PATH, JSON.stringify(cat, null, 2) + '\n');
console.log(`Updated catalog with ${addedExams} new legal and public administration exams.`);

const batch3Courses = [
  {
    slug: 'lsat',
    exam: 'LSAT',
    title: 'LSAT: Law School Admission Test Preparation',
    summary: 'Master Logical Reasoning, argument deconstruction, formal flaws, and comparative Reading Comprehension.',
    description: 'A comprehensive analytical curriculum designed for law school applicants preparing for the Law School Admission Council LSAT. Focuses on premise-conclusion mapping, identifying formal and informal flaws, conditional reasoning chains, and comparative legal passage evaluation.',
    modules: [
      {
        title: 'Logical Reasoning: Argument Structure and Flaws',
        summary: 'Identifying assumptions, strengthen/weaken questions, parallel reasoning, and formal logical fallacies.',
        lessons: [
          {
            title: 'Conditional Logic, Necessary vs Sufficient Conditions, and Flaw Identification',
            overview: 'Mistaking a necessary condition for a sufficient condition, correlation vs causation, and ad hominem fallacies.',
            content: 'The LSAT Logical Reasoning section tests formal and informal deductive analysis under rigorous conditions. Conditional statements (If A, then B: A -> B) mandate that A is sufficient for B, and B is necessary for A. The only valid deductions are the Modus Ponens (A occurs, therefore B must occur) and the Contrapositive (~B occurs, therefore ~A must occur). Two classic formal fallacies are: 1) Mistaking a necessary condition for a sufficient condition (Affirming the Consequent: assuming that because B occurred, A must have occurred), and 2) Denying the Antecedent (assuming that because A did not occur, B cannot occur). In causal reasoning, correlation does not prove causation; arguments are vulnerable to reverse causality, unobserved third confounding variables, or coincidental association.',
            est_minutes: 30,
            tasks: [
              'Diagram complex conditional chains involving unless, without, and only if indicators',
              'Isolate unstated assumptions using the Assumption Negation Test',
              'Classify logical fallacies across 10 LSAT argument stimuli'
            ],
            questions: [
              {
                prompt: 'An editorial argues: "Every student who passes the bar exam must have graduated from law school. Sarah graduated from law school, so she will definitely pass the bar exam." What fundamental logical flaw does this argument commit?',
                options: [
                  'It treats a condition that is necessary for passing the bar exam as if it were a sufficient condition',
                  'It draws a general conclusion based entirely on an unrepresentative sample of law graduates',
                  'It attacks the character of Sarah rather than addressing her academic qualifications',
                  'It relies on an ambiguous definition of the term "law school" throughout the premises'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Graduating from law school is necessary (a requirement) to pass the bar exam, but not sufficient (it does not guarantee passing). The argument commits the classic error of confusing a necessary condition with a sufficient condition.',
                reasons: [
                  'Correct: Graduating from law school is necessary to sit/pass the bar, but does not guarantee passing (sufficient).',
                  'Incorrect: The argument is deductive, not a generalization based on statistical sampling.',
                  'Incorrect: There is no ad hominem personal attack.',
                  'Incorrect: The term "law school" is used with consistent meaning.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'clat-ug',
    exam: 'CLAT-UG',
    title: 'CLAT: Common Law Admission Test Preparation',
    summary: 'Legal reasoning, constitutional law, torts, contracts, and analytical comprehension for NLU admissions.',
    description: 'A comprehensive study path aligned with the Consortium of National Law Universities CLAT-UG examination. Covers principle-fact legal deduction, constitutional jurisprudence, law of torts, contract law, and critical reading.',
    modules: [
      {
        title: 'Legal Reasoning: Torts, Contracts, and Constitutional Principles',
        summary: 'Strict and absolute liability, negligence, offer and acceptance, and fundamental rights.',
        lessons: [
          {
            title: 'Law of Torts: Negligence, Duty of Care, and Strict Liability',
            overview: 'Elements of actionable negligence, the neighbor principle (Donoghue v Stevenson), and the rule in Rylands v Fletcher.',
            content: 'In the Law of Torts, an actionable tort requires a wrongful act, legal damage (injuria sine damno: infringement of an absolute legal right even without actual physical loss, as established in Ashby v White), and a legal remedy. Negligence requires proving three elements: 1) A legal duty of care owed by the defendant to the plaintiff (the Neighbor Principle), 2) Breach of that duty by failing to conform to the standard of a reasonable prudent person, and 3) Consequential damage caused directly by the breach without remote intervening causes. Strict Liability (Rylands v Fletcher) applies when a non-natural use of land involves bringing something likely to do mischief if it escapes, making the owner liable irrespective of negligence (subject to exceptions like act of God or plaintiff\'s consent). Absolute Liability (M.C. Mehta v Union of India) applies to hazardous or inherently dangerous industrial enterprises without any exceptions.',
            est_minutes: 30,
            tasks: [
              'Apply principle-fact deductive reasoning to tort scenario caselets',
              'Distinguish between injuria sine damno and damnum sine injuria in legal disputes',
              'Differentiate Strict Liability under Rylands v Fletcher from Absolute Liability under M.C. Mehta'
            ],
            questions: [
              {
                prompt: 'Principle: A defendant is liable in negligence only if they breached a recognized legal duty of care owed to the plaintiff, directly causing damage. Facts: A driver legally parks their car. A sudden unprecedented earthquake causes a telephone pole to fall onto the car, bouncing into a pedestrian. Is the driver liable in negligence?',
                options: [
                  'No, because the driver did not breach any duty of care and the damage was caused by an unforeseeable Act of God',
                  'Yes, because parking on a public street creates absolute liability for all subsequent injuries',
                  'Yes, because the pedestrian suffered physical bodily harm connected to the vehicle',
                  'No, but only if the pedestrian signed a prior waiver of liability before walking on the sidewalk'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Negligence requires a breach of duty of care. The driver parked legally and did not breach any standard of reasonable care; the harm was caused by an unprecedented natural catastrophe (Act of God / vis major).',
                reasons: [
                  'Correct: No breach of legal duty occurred; the incident resulted from an unforeseeable natural event (Act of God).',
                  'Incorrect: Legal parking does not impose absolute liability.',
                  'Incorrect: Harm alone without breach of duty (damnum sine injuria) does not constitute negligence.',
                  'Incorrect: Pedestrians on public sidewalks are not required to sign liability waivers.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'mbe-bar-exam',
    exam: 'MBE',
    title: 'MBE: Multistate Bar Examination Foundations',
    summary: 'Constitutional law, contracts (UCC Article 2 vs Common Law), criminal procedure, evidence, and torts.',
    description: 'A comprehensive bar review track covering the core multi-state subjects tested on the Multistate Bar Examination (MBE) of the Uniform Bar Exam (UBE). Focuses on black letter law, federal jurisdictional rules, and multi-state exceptions.',
    modules: [
      {
        title: 'Constitutional Law, Contracts, and Federal Evidence',
        summary: 'Equal Protection standards, Dormant Commerce Clause, consideration, and hearsay exceptions.',
        lessons: [
          {
            title: 'Constitutional Scrutiny and Fundamental Rights',
            overview: 'Rational basis, intermediate scrutiny, strict scrutiny, Equal Protection, and Substantive Due Process.',
            content: 'Constitutional Law questions on the MBE require identifying the appropriate tier of judicial review under the Due Process and Equal Protection Clauses. 1) Strict Scrutiny applies to laws that infringe on Fundamental Rights (speech, religion, voting, interstate travel, privacy) or classify by Suspect Classifications (race, national origin, alienage by states). The government must prove the law is narrowly tailored to achieve a compelling governmental interest, representing the least restrictive means. 2) Intermediate Scrutiny applies to Quasi-Suspect Classifications (gender, non-marital children). The government must prove the law is substantially related to an important governmental interest. 3) Rational Basis applies to all other laws (economic regulations, age, disability, wealth). The challenger must prove the law is not rationally related to any legitimate governmental interest.',
            est_minutes: 30,
            tasks: [
              'Classify state legislative classifications into Strict, Intermediate, or Rational Basis scrutiny',
              'Evaluate state regulations under the Dormant Commerce Clause and market participant exception',
              'Differentiate Federal Rule of Evidence 803 and 804 hearsay exceptions'
            ],
            questions: [
              {
                prompt: 'A state passes a statute establishing mandatory retirement at age 62 for all state civil service administrative personnel. If challenged under the Equal Protection Clause of the Fourteenth Amendment, what standard of review will the court apply?',
                options: [
                  'Rational basis review, with the burden on the challenger to prove the statute is not rationally related to a legitimate state interest',
                  'Strict scrutiny, requiring the state to prove the statute is narrowly tailored to achieve a compelling state interest',
                  'Intermediate scrutiny, requiring an exceedingly persuasive justification substantially related to an important government interest',
                  'Strict liability review, rendering the statute unconstitutional per se without examining state interests'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Age is not a suspect or quasi-suspect class under the Equal Protection Clause. Age-based classifications receive Rational Basis review (as held in Massachusetts Board of Retirement v. Murgia), placing the burden on the challenger.',
                reasons: [
                  'Correct: Age classifications receive rational basis review; the challenger must prove no rational relation to any legitimate interest.',
                  'Incorrect: Strict scrutiny is reserved for suspect classes (race, national origin) and fundamental rights, not age.',
                  'Incorrect: Intermediate scrutiny applies to gender and illegitimacy, not age.',
                  'Incorrect: "Strict liability review" is not a constitutional tier of scrutiny.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'cams-anti-money-laundering',
    exam: 'ACAMS-CAMS',
    title: 'CAMS: Certified Anti-Money Laundering Specialist',
    summary: 'AML/CFT compliance programs, FATF 40 recommendations, customer due diligence (CDD), and SAR investigations.',
    description: 'A comprehensive study path designed for compliance professionals preparing for the ACAMS Certified Anti-Money Laundering Specialist (CAMS) examination. Covers money laundering typologies (placement, layering, integration), sanctions screening, and regulatory risk models.',
    modules: [
      {
        title: 'AML/CFT Regulations, Typologies, and Compliance Programs',
        summary: 'Three stages of money laundering, FATF standards, politically exposed persons (PEPs), and SAR filings.',
        lessons: [
          {
            title: 'The Three Stages of Money Laundering and Compliance Programs',
            overview: 'Placement, layering, integration, the 5 pillars of AML compliance, and risk-based CDD.',
            content: 'Money laundering is the process of concealing the illicit origin of proceeds generated by criminal activity. It unfolds in three distinct stages: 1) Placement (introducing physical illegal currency into the financial system via structuring/smurfing, cash deposits, or money mules), 2) Layering (distancing illicit proceeds from their source through complex webs of wire transfers, shell companies, and international transactions), and 3) Integration (re-entering laundered funds into the legitimate economy through real estate, luxury purchases, or commercial investments). An effective AML Compliance Program requires the Five Pillars: 1) System of internal policies and procedures, 2) Designated compliance officer with executive authority, 3) Ongoing employee training program, 4) Independent audit/testing function, and 5) Risk-based Customer Due Diligence (CDD) and ongoing monitoring (including beneficial ownership identification).',
            est_minutes: 25,
            tasks: [
              'Trace illicit funds through Placement, Layering, and Integration typologies',
              'Design an Enhanced Due Diligence (EDD) framework for Politically Exposed Persons (PEPs)',
              'Establish suspicious transaction red flags triggering Suspicious Activity Reports (SARs)'
            ],
            questions: [
              {
                prompt: 'In money laundering typologies, a criminal conducts dozens of cash deposits beneath the $10,000 regulatory reporting threshold across multiple bank branches. What specific illicit technique does this describe?',
                options: [
                  'Structuring (or smurfing) during the Placement stage of money laundering',
                  'Reverse layering during the Integration stage of money laundering',
                  'Trade-based trade misinvoicing during the Extradition stage',
                  'Round-tripping during the Secondary Integration stage'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Breaking large amounts of cash into smaller deposits under regulatory cash reporting thresholds (e.g. $10,000 Currency Transaction Report in the US) is known as structuring or smurfing, a classic Placement stage method.',
                reasons: [
                  'Correct: Structuring (smurfing) introduces illegal cash into financial institutions under reporting limits during Placement.',
                  'Incorrect: Layering involves moving already-deposited funds through complex wire transactions, not initial cash structuring.',
                  'Incorrect: Trade-based misinvoicing alters invoice pricing in cross-border goods trade, not physical retail cash structuring.',
                  'Incorrect: Integration re-invests clean funds into legal commercial enterprises.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'upsc-gs1',
    exam: 'UPSC-GS1',
    title: 'UPSC CSE Prelims: General Studies Paper I',
    summary: 'Indian Polity, Constitution, Indian History, Geography, Environment, and Economic Development.',
    description: 'A comprehensive, high-rigor curriculum aligned with the UPSC Civil Services Examination (CSE) Prelims Paper I. Covers constitutional mechanisms, parliamentary procedures, biodiversity conservation, physical geography, and modern Indian history.',
    modules: [
      {
        title: 'Indian Polity, Governance, and Constitutional Framework',
        summary: 'Preamble, Fundamental Rights, Directive Principles, Parliamentary proceedings, and the Judiciary.',
        lessons: [
          {
            title: 'Constitutional Architecture, Fundamental Rights, and Judicial Review',
            overview: 'Basic Structure doctrine, Article 32 writ jurisdiction, federalism, and the amending power under Article 368.',
            content: 'The Constitution of India establishes a sovereign, socialist, secular, democratic republic with a parliamentary system. The Basic Structure doctrine (established in Kesavananda Bharati v. State of Kerala, 1973) dictates that while Parliament possesses constituent amending power under Article 368, it cannot alter or abrogate the essential features of the Constitution (supremacy of Constitution, rule of law, separation of powers, judicial review, federalism, secularism). Fundamental Rights (Part III, Articles 12-35) are enforceable against the State; Article 32 guarantees the right to move the Supreme Court directly for the enforcement of Fundamental Rights via prerogative writs: Habeas Corpus (against unlawful detention), Mandamus (compelling public duty), Prohibition (preventing inferior court excess), Certiorari (quashing illegal orders), and Quo-Warranto (challenging usurpation of public office). Directive Principles of State Policy (Part IV) guide state governance, non-justiciable in courts but fundamental in governance.',
            est_minutes: 35,
            tasks: [
              'Evaluate landmark Supreme Court rulings upholding the Basic Structure doctrine',
              'Differentiate the scopes of Article 32 (Supreme Court) and Article 226 (High Court) writ jurisdictions',
              'Analyze federal legislative distribution across Union, State, and Concurrent Lists under the Seventh Schedule'
            ],
            questions: [
              {
                prompt: 'Under the Constitution of India, which prerogative writ is issued by the Supreme Court or High Courts to compel a public official or administrative body to perform a mandatory statutory duty they have failed or refused to execute?',
                options: [
                  'Writ of Mandamus',
                  'Writ of Habeas Corpus',
                  'Writ of Quo-Warranto',
                  'Writ of Certiorari'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Mandamus (meaning "We Command") is issued to a public official, public authority, or inferior tribunal directing them to perform a specific public or statutory duty that they have refused to execute.',
                reasons: [
                  'Correct: Mandamus commands public officials or bodies to execute a mandatory statutory duty.',
                  'Incorrect: Habeas Corpus orders production of a detained individual to verify the legality of confinement.',
                  'Incorrect: Quo-Warranto inquires into the legal authority of a person holding a public office.',
                  'Incorrect: Certiorari quashes orders already passed by inferior courts acting without jurisdiction.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'upsc-csat',
    exam: 'UPSC-CSAT',
    title: 'UPSC CSE Prelims: CSAT (Paper II)',
    summary: 'Analytical Reading Comprehension, Logical Deduction, Quantitative Reasoning, and Decision Making.',
    description: 'A dedicated preparation curriculum for the UPSC Civil Services Aptitude Test (CSAT - General Studies Paper II). Focuses on philosophical and scientific reading comprehension, critical assumptions, syllogistic reasoning, and basic numeracy.',
    modules: [
      {
        title: 'Analytical Comprehension and Critical Reasoning',
        summary: 'Deconstructing passages, determining critical messages, identifying logical assumptions, and syllogisms.',
        lessons: [
          {
            title: 'Critical Inference and Crucial Assumptions in UPSC CSAT',
            overview: 'Dissecting author arguments, isolating indispensable premises, and distinguishing correlation from direct conclusion.',
            content: 'The CSAT Reading Comprehension section assesses an aspirant\'s ability to distill the "most rational and logical corollary," the "crucial assumption," or the "central message" from dense 150-300 word passages covering environmental degradation, economic policy, agriculture, and governance. A crucial assumption is an unstated proposition without which the argument collapses. Corollaries are direct logical consequences naturally flowing from the stated premises. Aspirants must avoid answers that introduce extreme normative demands ("governments must immediately ban all...") when the passage proposes measured regulatory mechanisms. In Quantitative Aptitude, topics emphasize divisibility rules, remainders, modular arithmetic, permutation/combination, and logical seating arrangements.',
            est_minutes: 25,
            tasks: [
              'Identify the "crucial assumption" in a 200-word sustainable agricultural economics passage',
              'Evaluate logical necessity in categorical syllogisms using three-set Venn diagrams',
              'Calculate remainder cycles and unit digits for large exponential numbers'
            ],
            questions: [
              {
                prompt: 'In UPSC CSAT Reading Comprehension, what is the key difference between a "logical inference" and a "crucial assumption"?',
                options: [
                  'An inference is an unstated conclusion that follows from the text, while an assumption is an unstated premise upon which the argument depends',
                  'An inference is always explicitly written in the passage, whereas an assumption is always contradicted by the author',
                  'An inference requires external historical knowledge, while an assumption is strictly mathematical',
                  'There is no difference; the terms are used interchangeably on the UPSC examination'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'An assumption is an unstated underlying premise required for the argument to hold. An inference is a conclusion that can be logically deduced from the provided facts.',
                reasons: [
                  'Correct: Assumptions precede and support the argument; inferences follow as deduced logical conclusions.',
                  'Incorrect: Inferences are deduced, not necessarily explicitly written verbatim.',
                  'Incorrect: External knowledge must never be imported into CSAT reading comprehension.',
                  'Incorrect: The terms represent distinct logical constructs tested separately in CSAT questions.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'ssc-cgl',
    exam: 'SSC-CGL-T1',
    title: 'SSC CGL Tier 1: Combined Graduate Level Examination',
    summary: 'General Intelligence & Reasoning, Quantitative Aptitude, General Awareness, and English Comprehension.',
    description: 'A comprehensive study path for candidates preparing for the Staff Selection Commission Combined Graduate Level (SSC CGL) Tier 1 exam for recruitment into central government ministries and inspectorates. Covers speed arithmetic, geometry, grammatical syntax, and general awareness.',
    modules: [
      {
        title: 'Quantitative Aptitude and General Intelligence',
        summary: 'Geometry theorems, trigonometry, algebra shortcuts, series completion, and coding-decoding.',
        lessons: [
          {
            title: 'Advanced Geometry and Trigonometric Identities in SSC CGL',
            overview: 'Circle theorems, triangle centers, trigonometric value tables, and height-and-distance problems.',
            content: 'The Quantitative Aptitude section of SSC CGL emphasizes advanced mathematics: Geometry, Mensuration, Trigonometry, and Algebra. In Geometry, circle theorems are tested extensively: 1) The angle subtended by an arc at the center is double the angle subtended by it at any point on the circle. 2) Angles in the same segment of a circle are equal. 3) In a cyclic quadrilateral, opposite angles are supplementary (sum = 180°). 4) The Tangent-Secant theorem states that if tangent PT touches a circle at T and secant PAB intersects the circle at A and B, then PT^2 = PA * PB. In Trigonometry, fundamental identities include sin^2(θ) + cos^2(θ) = 1, 1 + tan^2(θ) = sec^2(θ), and 1 + cot^2(θ) = cosec^2(θ).',
            est_minutes: 25,
            tasks: [
              'Apply the Tangent-Secant theorem (PT^2 = PA * PB) to solve circle geometry problems',
              'Calculate inradius and circumradius for equilateral and right-angled triangles',
              'Solve height and distance elevation problems using standard 30°-60°-90° angle ratios'
            ],
            questions: [
              {
                prompt: 'From an external point P, a tangent PT is drawn to a circle touching it at T, and a secant PAB is drawn intersecting the circle at A and B. If PT = 8 cm and PA = 4 cm, what is the length of secant segment AB?',
                options: [
                  '12 cm',
                  '16 cm',
                  '8 cm',
                  '10 cm'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'By the Tangent-Secant Theorem: PT^2 = PA * PB. 8^2 = 4 * PB => 64 = 4 * PB => PB = 16 cm. Since PB = PA + AB, AB = PB - PA = 16 - 4 = 12 cm.',
                reasons: [
                  'Correct: PT^2 = PA * PB => 64 = 4 * PB => PB = 16 cm. Therefore, AB = 16 - 4 = 12 cm.',
                  'Incorrect: 16 cm is the total secant length PB, not the segment AB.',
                  'Incorrect: 8 cm is the tangent length PT.',
                  'Incorrect: 10 cm is an incorrect calculation.'
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

let createdCourses = 0;
for (const c of batch3Courses) {
  const filePath = path.join(COURSES_DIR, `${c.slug}.json`);
  fs.writeFileSync(filePath, JSON.stringify(c, null, 2) + '\n');
  createdCourses += 1;
}
console.log(`Generated ${createdCourses} course files for Batch 3 (Legal & Public Administration).`);
