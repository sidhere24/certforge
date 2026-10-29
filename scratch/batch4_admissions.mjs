import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CATALOG_PATH = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const COURSES_DIR = path.join(ROOT, 'seed', 'courses');

const cat = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
const existingIds = new Set(cat.map((e) => e.id));

const batch4Exams = [
  {
    id: 'AP-CALC-BC',
    code: 'AP-CALC-BC',
    shortCode: 'AP-CALC-BC',
    name: 'AP Calculus BC: Advanced Placement Calculus',
    vendor: 'College Board',
    level: 'Advanced Placement',
    workloadHours: 120,
    passingScore: 3,
    description: 'The College Board AP Calculus BC examination: Differential and Integral Calculus, Parametric, Polar, and Vector Functions, and Infinite Sequences and Series.',
    domains: [
      { name: 'Limits and Continuity', weight: '7%' },
      { name: 'Differentiation: Definition and Fundamental Properties', weight: '12%' },
      { name: 'Differentiation: Composite, Implicit, and Inverse Functions', weight: '12%' },
      { name: 'Contextual Applications of Differentiation', weight: '11%' },
      { name: 'Analytical Applications of Differentiation', weight: '11%' },
      { name: 'Integration and Accumulation of Change', weight: '20%' },
      { name: 'Differential Equations', weight: '9%' },
      { name: 'Applications of Integration', weight: '11%' },
      { name: 'Parametric Equations, Polar Coordinates, and Vector-Valued Functions', weight: '12%' },
      { name: 'Infinite Sequences and Series', weight: '18%' }
    ],
    status: 'current'
  },
  {
    id: 'AP-PHYS-1',
    code: 'AP-PHYS-1',
    shortCode: 'AP-PHYS-1',
    name: 'AP Physics 1: Algebra-Based',
    vendor: 'College Board',
    level: 'Advanced Placement',
    workloadHours: 100,
    passingScore: 3,
    description: 'The College Board AP Physics 1 examination: Kinematics, Dynamics, Circular Motion and Gravitation, Energy, Momentum, Simple Harmonic Motion, Torque, and Rotational Motion.',
    domains: [
      { name: 'Kinematics', weight: '15%' },
      { name: 'Force and Translational Dynamics', weight: '20%' },
      { name: 'Work, Energy, and Power', weight: '22%' },
      { name: 'Linear Momentum', weight: '15%' },
      { name: 'Torque and Rotational Dynamics', weight: '16%' },
      { name: 'Energy and Momentum of Rotating Systems', weight: '12%' }
    ],
    status: 'current'
  },
  {
    id: 'AP-BIO',
    code: 'AP-BIO',
    shortCode: 'AP-BIO',
    name: 'AP Biology: Advanced Placement Biology',
    vendor: 'College Board',
    level: 'Advanced Placement',
    workloadHours: 120,
    passingScore: 3,
    description: 'The College Board AP Biology examination: Chemistry of Life, Cell Structure and Function, Cellular Energetics, Cell Communication and Cell Cycle, Heredity, Gene Expression and Regulation, Natural Selection, and Ecology.',
    domains: [
      { name: 'Chemistry of Life & Cell Structure', weight: '18%' },
      { name: 'Cellular Energetics & Communication', weight: '24%' },
      { name: 'Heredity & Gene Expression', weight: '28%' },
      { name: 'Natural Selection & Ecology', weight: '30%' }
    ],
    status: 'current'
  },
  {
    id: 'AP-CHEM',
    code: 'AP-CHEM',
    shortCode: 'AP-CHEM',
    name: 'AP Chemistry: Advanced Placement Chemistry',
    vendor: 'College Board',
    level: 'Advanced Placement',
    workloadHours: 120,
    passingScore: 3,
    description: 'The College Board AP Chemistry examination: Atomic Structure and Properties, Molecular and Ionic Compound Structure and Properties, Intermolecular Forces and Properties, Chemical Reactions, Kinetics, Thermodynamics, Equilibrium, Acids and Bases, and Applications of Thermodynamics.',
    domains: [
      { name: 'Atomic Structure & Chemical Bonding', weight: '20%' },
      { name: 'Intermolecular Forces & Reactions', weight: '22%' },
      { name: 'Kinetics & Thermodynamics', weight: '25%' },
      { name: 'Equilibrium, Acids and Bases', weight: '33%' }
    ],
    status: 'current'
  },
  {
    id: 'AP-CSA',
    code: 'AP-CSA',
    shortCode: 'AP-CSA',
    name: 'AP Computer Science A: Java Programming',
    vendor: 'College Board',
    level: 'Advanced Placement',
    workloadHours: 100,
    passingScore: 3,
    description: 'The College Board AP Computer Science A examination: Primitive Types, Using Objects, Boolean Expressions and if Statements, Iteration, Writing Classes, Array, ArrayList, 2D Array, Inheritance, and Recursion.',
    domains: [
      { name: 'Primitive Types & Objects', weight: '15%' },
      { name: 'Conditionals & Iteration', weight: '25%' },
      { name: 'Writing Classes & Object-Oriented Design', weight: '15%' },
      { name: 'Arrays & ArrayLists', weight: '25%' },
      { name: 'Inheritance & Recursion', weight: '20%' }
    ],
    status: 'current'
  },
  {
    id: 'AP-MACRO',
    code: 'AP-MACRO',
    shortCode: 'AP-MACRO',
    name: 'AP Macroeconomics: Advanced Placement Macroeconomics',
    vendor: 'College Board',
    level: 'Advanced Placement',
    workloadHours: 90,
    passingScore: 3,
    description: 'The College Board AP Macroeconomics examination: Basic Economic Concepts, Economic Indicators and the Business Cycle, National Income and Price Determination, Financial Sector, Long-Run Consequences of Stabilization Policies, and Open Economy-International Trade and Finance.',
    domains: [
      { name: 'Basic Economic Concepts & Indicators', weight: '22%' },
      { name: 'National Income & Price Determination (AD-AS)', weight: '25%' },
      { name: 'Financial Sector & Monetary Policy', weight: '25%' },
      { name: 'Stabilization Policies & Open Economy', weight: '28%' }
    ],
    status: 'current'
  },
  {
    id: 'ACT',
    code: 'ACT',
    shortCode: 'ACT',
    name: 'ACT: American College Testing',
    vendor: 'ACT Inc.',
    level: 'College Admissions',
    workloadHours: 100,
    passingScore: 21,
    description: 'The ACT examination: English (usage/mechanics and rhetorical skills), Mathematics (algebra, geometry, trigonometry), Reading (critical comprehension), and Science (data representation, research summaries, conflicting viewpoints).',
    domains: [
      { name: 'English: Conventions and Rhetoric', weight: '25%' },
      { name: 'Mathematics: Algebra, Geometry, Stats', weight: '25%' },
      { name: 'Reading: Key Ideas and Craft', weight: '25%' },
      { name: 'Science: Scientific Investigation & Models', weight: '25%' }
    ],
    status: 'current'
  },
  {
    id: 'TOEFL-IBT',
    code: 'TOEFL-IBT',
    shortCode: 'TOEFL',
    name: 'TOEFL iBT: Test of English as a Foreign Language',
    vendor: 'ETS',
    level: 'Language Proficiency',
    workloadHours: 80,
    passingScore: 80,
    description: 'The ETS TOEFL iBT examination measures university-level English language proficiency across four communicative sections: Reading, Listening, Speaking, and Writing.',
    domains: [
      { name: 'Reading: Academic Text Comprehension', weight: '25%' },
      { name: 'Listening: Lectures and Conversations', weight: '25%' },
      { name: 'Speaking: Integrated and Independent Tasks', weight: '25%' },
      { name: 'Writing: Academic Discussion & Integrated Analysis', weight: '25%' }
    ],
    status: 'current'
  },
  {
    id: 'IELTS-ACAD',
    code: 'IELTS-ACAD',
    shortCode: 'IELTS',
    name: 'IELTS Academic: International English Language Testing System',
    vendor: 'British Council',
    level: 'Language Proficiency',
    workloadHours: 80,
    passingScore: 6.5,
    description: 'The IELTS Academic examination assesses language proficiency for higher education admissions and professional registration across four components: Listening, Academic Reading, Academic Writing, and Speaking.',
    domains: [
      { name: 'Listening: Four Recorded Monologues & Conversations', weight: '25%' },
      { name: 'Academic Reading: Descriptive, Factual, Analytical Texts', weight: '25%' },
      { name: 'Academic Writing: Data Description & Discursive Essay', weight: '25%' },
      { name: 'Speaking: Face-to-Face Oral Interview', weight: '25%' }
    ],
    status: 'current'
  }
];

let addedExams = 0;
for (const ex of batch4Exams) {
  if (!existingIds.has(ex.id)) {
    cat.push(ex);
    existingIds.add(ex.id);
    addedExams += 1;
  }
}
fs.writeFileSync(CATALOG_PATH, JSON.stringify(cat, null, 2) + '\n');
console.log(`Updated catalog with ${addedExams} new admissions & AP exams.`);

const batch4Courses = [
  {
    slug: 'ap-calculus-bc',
    exam: 'AP-CALC-BC',
    title: 'AP Calculus BC: Advanced Placement Mathematics',
    summary: 'Taylor and Maclaurin series, parametric & polar calculus, vector functions, and improper integrals.',
    description: 'A comprehensive AP course curriculum aligned with the College Board AP Calculus BC course and exam description. Covers advanced integration techniques, logistic differential equations, arc length in polar coordinates, and infinite series convergence tests.',
    modules: [
      {
        title: 'Infinite Sequences, Series, and Taylor Polynomials',
        summary: 'Convergence tests (ratio, root, integral, alternating), radius of convergence, and Taylor series error bounds.',
        lessons: [
          {
            title: 'Taylor Series, Maclaurin Series, and Lagrange Error Bound',
            overview: 'Constructing Taylor polynomials, Maclaurin series for e^x, sin(x), cos(x), and bounding truncation error.',
            content: 'Taylor series represent infinitely differentiable functions as infinite power series expanded about x = c: f(x) = Σ [f^(n)(c) / n!] * (x - c)^n. When centered at c = 0, it is called a Maclaurin series. Fundamental Maclaurin series include e^x = Σ x^n / n!, sin(x) = Σ (-1)^n * x^(2n+1) / (2n+1)!, and cos(x) = Σ (-1)^n * x^(2n) / (2n)!, all having infinite radius of convergence (R = ∞). The geometric series 1 / (1 - x) = Σ x^n converges strictly for |x| < 1. When approximating a function with an nth-degree Taylor polynomial P_n(x), the truncation error is bounded by Taylor\'s Theorem (Lagrange Error Bound): |R_n(x)| <= [M / (n + 1)!] * |x - c|^(n + 1), where M is the maximum value of |f^(n+1)(t)| on the interval between c and x.',
            est_minutes: 30,
            tasks: [
              'Derive Maclaurin series for composite functions by algebraic substitution into base series',
              'Determine interval and radius of convergence using the Ratio Test: lim |a_{n+1} / a_n| < 1',
              'Calculate maximum truncation error using the Lagrange Error Bound formula'
            ],
            questions: [
              {
                prompt: 'What is the third-degree Taylor polynomial P_3(x) for f(x) = e^(2x) centered at x = 0 (Maclaurin series)?',
                options: [
                  '1 + 2x + 2x^2 + (4/3)x^3',
                  '1 + x + (1/2)x^2 + (1/6)x^3',
                  '2 + 4x + 8x^2 + 16x^3',
                  '1 + 2x + 4x^2 + 8x^3'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Using e^u = 1 + u + u^2/2! + u^3/3! with u = 2x: e^(2x) = 1 + (2x) + (2x)^2/2 + (2x)^3/6 = 1 + 2x + 4x^2/2 + 8x^3/6 = 1 + 2x + 2x^2 + (4/3)x^3.',
                reasons: [
                  'Correct: Substituting u = 2x into the standard series yields 1 + 2x + 2x^2 + (4/3)x^3.',
                  'Incorrect: 1 + x + x^2/2 + x^3/6 is the series for e^x, omitting the 2x substitution.',
                  'Incorrect: The leading term must be f(0) = e^0 = 1, not 2.',
                  'Incorrect: Forgets to divide by the factorial terms (2! = 2 and 3! = 6).'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'ap-physics-1',
    exam: 'AP-PHYS-1',
    title: 'AP Physics 1: Algebra-Based Mechanics',
    summary: 'Kinematics, Newton\'s laws, work and energy, linear momentum, simple harmonic motion, and rotational dynamics.',
    description: 'An inquiry-based curriculum aligned with the College Board AP Physics 1 course framework. Focuses on free-body diagrams, conservation of mechanical energy and momentum, rotational inertia, and experimental design.',
    modules: [
      {
        title: 'Work, Energy, and Conservation Laws',
        summary: 'Work-energy theorem, conservative forces, potential energy curves, and elastic/inelastic collisions.',
        lessons: [
          {
            title: 'Conservation of Mechanical Energy and Linear Momentum',
            overview: 'Distinguishing elastic, inelastic, and completely inelastic collisions, and mechanical energy conservation.',
            content: 'In isolated physical systems without non-conservative external forces (such as friction or air resistance), total mechanical energy is conserved: E_initial = E_final, where E = K + U_g + U_s = (1/2)mv^2 + mgh + (1/2)kx^2. Total linear momentum p = mv is strictly conserved in all isolated collisions because internal collision forces occur in equal and opposite action-reaction pairs (Σ F_ext = 0). Collisions are categorized by kinetic energy retention: 1) Perfectly Elastic collisions conserve both total momentum and total kinetic energy. 2) Inelastic collisions conserve momentum, but kinetic energy is partially converted into thermal energy, sound, or permanent deformation. 3) Completely Inelastic collisions occur when colliding bodies stick together, maximizing kinetic energy loss while conserving total linear momentum.',
            est_minutes: 25,
            tasks: [
              'Construct energy bar charts (LOL diagrams) for oscillating mass-spring systems',
              'Calculate final velocity and kinetic energy loss for completely inelastic collisions',
              'Analyze speed and mechanical energy conservation on frictionless vertical roller coaster loops'
            ],
            questions: [
              {
                prompt: 'Two carts of equal mass m travel toward each other on a frictionless horizontal track at equal speed v. They collide and stick together. What is their final combined velocity and the total kinetic energy after the collision?',
                options: [
                  'Final velocity is 0 m/s; total final kinetic energy is 0 J (all kinetic energy is dissipated)',
                  'Final velocity is v m/s; total final kinetic energy is m*v^2 (energy is completely conserved)',
                  'Final velocity is 2v m/s; total final kinetic energy doubles due to constructive interference',
                  'Final velocity is (1/2)v m/s; total final kinetic energy is (1/2)m*v^2'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Initial momentum is p_initial = m*v + m*(-v) = 0. Because they stick together, (2m)*v_final = 0, so v_final = 0. All initial kinetic energy (2 * (1/2)mv^2 = mv^2) is converted into internal thermal/deformation energy.',
                reasons: [
                  'Correct: Equal and opposite momenta sum to zero, bringing the combined carts to a complete stop with zero final kinetic energy.',
                  'Incorrect: Carts travelling in opposite directions cancel momentum; they cannot continue moving at speed v.',
                  'Incorrect: Velocity cannot double in an inelastic collision; momentum would be violated.',
                  'Incorrect: Momentum conservation requires a net momentum of zero, not (1/2)v.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'ap-biology',
    exam: 'AP-BIO',
    title: 'AP Biology: Molecular, Cellular, and Ecological Systems',
    summary: 'Cellular energetics, signal transduction, Mendelian genetics, molecular biotechnology, and natural selection.',
    description: 'A comprehensive curriculum aligned with the College Board AP Biology framework. Covers cellular respiration, photosynthesis, cell signaling cascades, DNA replication and protein synthesis, and ecological population dynamics.',
    modules: [
      {
        title: 'Cellular Energetics and Molecular Genetics',
        summary: 'Photosynthesis light reactions and Calvin cycle, DNA replication, transcription, and translation.',
        lessons: [
          {
            title: 'Photosynthesis: Photophosphorylation and Carbon Fixation',
            overview: 'Thylakoid light-dependent reactions, photosystems II and I, NADPH generation, and the stroma Calvin cycle.',
            content: 'Photosynthesis converts radiant solar energy into stable chemical bonds. In the thylakoid membranes, light-dependent reactions capture photons via Photosystem II (P680) and Photosystem I (P700). Photolysis of water at PSII (2H2O -> 4H+ + 4e- + O2) releases oxygen and supplies replacement electrons. As excited electrons pass through the cytochrome b6f electron transport chain, protons are pumped into the thylakoid lumen. Chemiosmosis drives ATP synthesis as protons flow through ATP synthase back into the stroma. Non-cyclic electron flow reduces NADP+ to NADPH via ferredoxin-NADP+ reductase. In the chloroplast stroma, the Calvin cycle fixes CO2 into glyceraldehyde-3-phosphate (G3P) using RuBisCO, requiring 9 ATP and 6 NADPH per synthesized G3P molecule.',
            est_minutes: 30,
            tasks: [
              'Map electron flow through PSII, plastoquinone, cytochrome b6f, plastocyanin, and PSI',
              'Compare non-cyclic photophosphorylation with cyclic photophosphorylation in chloroplasts',
              'Calculate ATP and NADPH requirements for synthesizing one hexose glucose molecule in the Calvin cycle'
            ],
            questions: [
              {
                prompt: 'What is the immediate source of the electrons that replenish Photosystem II (P680) reaction centers during non-cyclic photophosphorylation?',
                options: [
                  'The photolysis of water molecules (H2O) in the thylakoid lumen',
                  'The oxidation of NADPH in the stroma by the Calvin cycle',
                  'Cyclic electron transfer from ferredoxin back into cytochrome b6f',
                  'Carbon dioxide (CO2) gas absorbed through leaf stomatal pores'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Photolysis of water at the oxygen-evolving complex of Photosystem II splits water into protons, molecular oxygen (O2), and electrons. These electrons replenish the oxidized P680+ reaction center.',
                reasons: [
                  'Correct: Water photolysis (2 H2O -> 4 H+ + 4 e- + O2) donates electrons directly to P680+ in PSII.',
                  'Incorrect: NADPH is an electron acceptor produced at the end of the light reactions, not an electron donor to PSII.',
                  'Incorrect: Cyclic electron flow cycles electrons through PSI, bypassing PSII entirely.',
                  'Incorrect: CO2 is an inorganic carbon source fixed in the dark reactions; it does not donate electrons to PSII.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'ap-chemistry',
    exam: 'AP-CHEM',
    title: 'AP Chemistry: Chemical Principles and Equilibrium',
    summary: 'Thermodynamics, chemical equilibrium (K_p, K_c), acid-base buffers, kinetics, and electrochemistry.',
    description: 'An advanced chemistry curriculum aligned with the College Board AP Chemistry course framework. Covers rate laws, reaction quotients, Le Chatelier\'s principle, Henderson-Hasselbalch buffer calculations, and galvanic cell potentials.',
    modules: [
      {
        title: 'Chemical Equilibrium and Acid-Base Systems',
        summary: 'Equilibrium expressions, Le Chatelier shifts, solubility product (K_sp), and buffer solution pH calculations.',
        lessons: [
          {
            title: 'Equilibrium Dynamics, Le Chatelier\'s Principle, and Buffer Chemistry',
            overview: 'Dynamic equilibrium, reaction quotient Q vs equilibrium constant K, common ion effect, and buffer capacity.',
            content: 'Chemical equilibrium is dynamic: forward and reverse reaction rates are equal, and reactant/product concentrations remain constant. The reaction quotient Q indicates reaction direction relative to K: if Q < K, the forward reaction proceeds to form products; if Q > K, the reverse reaction proceeds to form reactants. Le Chatelier\'s Principle predicts response to stress: increasing pressure shifts gaseous equilibrium toward the side with fewer gas moles; adding heat shifts endothermic reactions forward and exothermic reactions in reverse. A buffer solution resists pH changes upon addition of small amounts of strong acid or base, consisting of a weak acid and its conjugate base. Buffer pH is calculated via the Henderson-Hasselbalch equation: pH = pK_a + log([A-] / [HA]). Buffer capacity is maximized when [A-] = [HA], at which point pH = pK_a.',
            est_minutes: 30,
            tasks: [
              'Predict equilibrium shifts for exothermic synthesis reactions under pressure and temperature changes',
              'Calculate pH of an acetic acid / sodium acetate buffer before and after adding strong base',
              'Determine molar solubility of sparingly soluble salts in the presence of a common ion'
            ],
            questions: [
              {
                prompt: 'For the exothermic Haber process reaction: N2(g) + 3H2(g) <=> 2NH3(g) with ΔH = -92 kJ/mol, what combination of conditions shifts the equilibrium position to maximize the yield of ammonia (NH3)?',
                options: [
                  'High pressure and low temperature',
                  'Low pressure and high temperature',
                  'Low pressure and low temperature',
                  'High pressure and high temperature'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'The reaction converts 4 moles of gas into 2 moles of gas. Increasing pressure shifts equilibrium toward fewer gas moles (forward). Because the reaction is exothermic, lowering temperature shifts equilibrium in the forward direction.',
                reasons: [
                  'Correct: High pressure favors the side with fewer gas moles (2 vs 4), and low temperature favors the exothermic forward reaction.',
                  'Incorrect: Low pressure shifts toward reactants (4 gas moles), reducing ammonia yield.',
                  'Incorrect: High temperature shifts exothermic reactions in reverse toward reactants.',
                  'Incorrect: High temperature reduces equilibrium conversion of exothermic reactions, even though it speeds kinetics.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'ap-computer-science-a',
    exam: 'AP-CSA',
    title: 'AP Computer Science A: Java Programming & Object-Oriented Design',
    summary: 'Java syntax, object-oriented programming, class design, ArrayLists, 2D arrays, inheritance, and polymorphism.',
    description: 'A complete programming curriculum aligned with the College Board AP Computer Science A syllabus. Focuses on object-oriented software design in Java, encapsulation, inheritance hierarchies, polymorphic method dispatch, and recursion.',
    modules: [
      {
        title: 'Object-Oriented Design, Inheritance, and Data Structures',
        summary: 'Writing classes, constructor chaining with super(), overriding methods, ArrayList operations, and recursion.',
        lessons: [
          {
            title: 'Inheritance, Polymorphism, and Dynamic Method Binding',
            overview: 'Superclass and subclass relationships, method overriding vs overloading, polymorphic method calls, and abstract classes.',
            content: 'In Java object-oriented programming, inheritance enables code reuse via the extends keyword. A subclass inherits public and protected members of its superclass, and can override superclass methods to provide specialized behavior. The first line of a subclass constructor must invoke a superclass constructor via super(...) either explicitly or implicitly (defaulting to super()). Polymorphism permits a superclass reference variable to refer to a subclass object: Animal myDog = new Dog(). When an overridden method is called, Java uses dynamic method binding at runtime: the actual method executed is determined by the object\'s instantiated runtime type (Dog), not the declared reference type (Animal). Overloading occurs when methods in the same class share a name but have different parameter lists (resolved at compile time).',
            est_minutes: 30,
            tasks: [
              'Trace polymorphic method execution in multi-level Java inheritance hierarchies',
              'Implement constructor chaining with explicit super(...) arguments',
              'Trace base cases and recursive call stacks for binary search and merge sort algorithms'
            ],
            questions: [
              {
                prompt: 'Given: class SuperClass { public void show() { System.out.print("A"); } } and class SubClass extends SuperClass { public void show() { System.out.print("B"); } }. What is printed by: SuperClass obj = new SubClass(); obj.show();?',
                options: [
                  'B, because Java uses dynamic method binding at runtime based on the instantiated object type',
                  'A, because the declared compile-time reference type of obj is SuperClass',
                  'AB, because both superclass and subclass methods execute automatically in sequence',
                  'A compilation error occurs because a SuperClass variable cannot reference a SubClass instance'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'In Java, non-static method calls are resolved at runtime based on the actual object type (SubClass), not the reference variable type (SuperClass). This is polymorphic dynamic method dispatch.',
                reasons: [
                  'Correct: Dynamic method dispatch invokes the overridden SubClass implementation at runtime, printing "B".',
                  'Incorrect: Compile-time reference types govern visibility, but runtime dynamic dispatch selects the subclass method.',
                  'Incorrect: Superclass methods do not execute unless explicitly called via super.show().',
                  'Incorrect: Polymorphic assignment (SuperClass obj = new SubClass()) is valid and standard in Java.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'ap-macroeconomics',
    exam: 'AP-MACRO',
    title: 'AP Macroeconomics: Principles and Policy Analysis',
    summary: 'National income accounting, aggregate demand/supply (AD-AS), fiscal policy, monetary policy, and exchange rates.',
    description: 'A comprehensive economics curriculum aligned with the College Board AP Macroeconomics framework. Covers GDP components, inflation indices, fiscal multipliers, central bank monetary policy tools, and balance of payments.',
    modules: [
      {
        title: 'National Income Determination and Stabilization Policies',
        summary: 'Aggregate Demand and Supply (AD-AS), spending and tax multipliers, fiscal policy, and monetary policy.',
        lessons: [
          {
            title: 'Aggregate Demand, Fiscal Multipliers, and Central Bank Policy',
            overview: 'Marginal Propensity to Consume (MPC), spending multiplier, open market operations, and interest rates.',
            content: 'Macroeconomics evaluates national economic output, unemployment, and price stability. The Aggregate Demand (AD = C + I + G + X_n) curve slopes downward due to the wealth effect, interest rate effect, and foreign trade effect. In the Short-Run Aggregate Supply (SRAS), wages and prices are sticky; in the Long-Run Aggregate Supply (LRAS), the economy operates at full employment output (Y_f). Fiscal policy influences AD via government spending and taxes: the spending multiplier is 1 / (1 - MPC) = 1 / MPS, while the tax multiplier is -MPC / MPS. Monetary policy is conducted by the central bank: to combat recession, the central bank implements expansionary monetary policy (lowering administered policy rates, purchasing government securities in open market operations, or reducing reserve requirements), expanding bank reserves, lowering nominal interest rates, and stimulating investment and aggregate demand.',
            est_minutes: 25,
            tasks: [
              'Calculate total output change using spending multiplier: ΔGDP = Spending Multiplier * ΔG',
              'Graph short-run recessionary and inflationary gaps using the AD-AS economic model',
              'Trace the transmission mechanism of central bank open market purchases on bond prices and interest rates'
            ],
            questions: [
              {
                prompt: 'If the Marginal Propensity to Consume (MPC) in an economy is 0.80, what is the total change in real GDP resulting from an increase in autonomous government spending of $50 billion?',
                options: [
                  'Increase of $250 billion (spending multiplier = 5)',
                  'Increase of $50 billion (no multiplier effect in the short run)',
                  'Increase of $40 billion (calculated as 0.80 * $50 billion)',
                  'Decrease of $200 billion due to crowding out of private investment'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'The spending multiplier is 1 / (1 - MPC) = 1 / (1 - 0.80) = 1 / 0.20 = 5. Total change in GDP = Multiplier * ΔG = 5 * $50 billion = $250 billion.',
                reasons: [
                  'Correct: Spending Multiplier = 1 / (1 - 0.8) = 5. 5 * $50 billion = $250 billion expansion in GDP.',
                  'Incorrect: $50 billion assumes a multiplier of 1, ignoring the continuous re-spending of income.',
                  'Incorrect: $40 billion is just the initial consumption change (0.8 * $50B), not total multiplied output.',
                  'Incorrect: Government spending stimulates, rather than contracts, aggregate demand.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'act-exam',
    exam: 'ACT',
    title: 'ACT: American College Testing Comprehensive Prep',
    summary: 'English conventions, college algebra & trigonometry, reading comprehension, and scientific data reasoning.',
    description: 'A comprehensive study path designed for high school students preparing for the ACT examination. Covers punctuation and rhetorical strategies in English, geometry and algebra in Math, prose and humanities Reading, and data analysis in Science.',
    modules: [
      {
        title: 'Science and English Reasoning in the ACT',
        summary: 'Scientific data representation, conflicting viewpoints, grammar conventions, and rhetorical analysis.',
        lessons: [
          {
            title: 'ACT Science: Data Interpretation and Experimental Analysis',
            overview: 'Reading scientific charts and graphs, identifying control variables, and synthesizing conflicting scientific hypotheses.',
            content: 'The ACT Science section does not test rote recall of advanced scientific facts; it assesses critical reasoning, scientific literacy, and data interpretation (40 questions in 35 minutes). Questions fall into three formats: 1) Data Representation (analyzing trends in scatter plots, tables, and multi-variable charts), 2) Research Summaries (evaluating experimental design, identifying independent variables manipulated by researchers, dependent variables measured, and controlled variables), and 3) Conflicting Viewpoints (comparing two or more competing scientific hypotheses or theories). Pacing is critical: students should read axes labels, units, and keys before reading dense introductory text, using trends (direct, inverse, logarithmic) to extrapolate data points.',
            est_minutes: 25,
            tasks: [
              'Extract values and extrapolate linear trends from multi-axis scientific graphs under 45 seconds',
              'Identify the independent and controlled variables across multi-trial laboratory experiments',
              'Compare underlying assumptions in conflicting scientific theories regarding planetary formation'
            ],
            questions: [
              {
                prompt: 'In an ACT Science experiment testing enzyme activity across varying temperatures, researchers maintain pH at 7.4 and substrate concentration at 10 mM while varying temperature from 10°C to 60°C. What role do pH and substrate concentration play in this experiment?',
                options: [
                  'Controlled variables, held constant to ensure observed changes in reaction rate are due solely to temperature',
                  'Independent variables, deliberately manipulated to observe their effects on enzyme structure',
                  'Dependent variables, measured to calculate the thermodynamic activation energy of the reaction',
                  'Hypothetical variables, assumed to have zero physical interaction with the enzyme system'
                ],
                correct: 0,
                difficulty: 1,
                explanation: 'Controlled variables are parameters intentionally kept invariant across all experimental trials so that the relationship between the independent variable (temperature) and dependent variable (reaction rate) is isolated.',
                reasons: [
                  'Correct: Factors kept constant across all trials are controlled variables, isolating the independent variable.',
                  'Incorrect: The independent variable is the one being altered (temperature).',
                  'Incorrect: Dependent variables are the measured outcomes (enzyme reaction rate).',
                  'Incorrect: Physical parameters in laboratory experiments are real, controlled experimental conditions.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'toefl-ibt',
    exam: 'TOEFL-IBT',
    title: 'TOEFL iBT: Test of English as a Foreign Language',
    summary: 'Academic Reading, Listening, Speaking, and Writing for international university admissions.',
    description: 'A comprehensive study curriculum for non-native English speakers preparing for the ETS TOEFL iBT examination. Focuses on academic reading comprehension, note-taking in university lectures, integrated speaking responses, and writing for academic discussions.',
    modules: [
      {
        title: 'Academic Reading and Integrated Writing',
        summary: 'Reading question types (factual, negative factual, vocabulary, inference), and integrated essay synthesis.',
        lessons: [
          {
            title: 'Integrated Writing and Academic Reading Strategies',
            overview: 'Synthesizing lecture counterarguments against reading passages, vocabulary in context, and text structure.',
            content: 'The TOEFL iBT evaluates English language proficiency in an academic university context. In the Reading section, passages are excerpts from university-level textbooks. Key question types include: Factual Information, Negative Factual Information ("Which of the following is NOT mentioned"), Vocabulary in Context (determining meaning as used in the passage), and Inference. The Integrated Writing task requires reading a 250-word academic passage for 3 minutes, listening to a 2-minute professor lecture on the same topic (which almost universally refutes, challenges, or casts doubt on the three specific points raised in the reading), and writing a 150-225 word essay explaining how the lecture points cast doubt on the reading. Test-takers must never express personal opinions in the Integrated task; objectivity and accurate synthesis of lecture points are rewarded.',
            est_minutes: 25,
            tasks: [
              'Take structured two-column notes mapping reading claims against lecture rebuttals',
              'Identify negative factual distractors in academic reading comprehension passages',
              'Draft an integrated essay response with clear attribution phrases ("The lecturer points out that...")'
            ],
            questions: [
              {
                prompt: 'In the TOEFL iBT Integrated Writing task, what is the primary structural relationship between the reading passage and the listening lecture?',
                options: [
                  'The listening lecture directly challenges, casts doubt on, or refutes the specific claims made in the reading passage',
                  'The listening lecture provides a personal narrative that completely agrees with the reading without adding new details',
                  'The listening lecture is completely unrelated to the topic introduced in the reading passage',
                  'The student must choose which source is correct and argue their own personal opinion in favor of that source'
                ],
                correct: 0,
                difficulty: 1,
                explanation: 'The TOEFL Integrated Writing task standard format presents a reading passage with three claims, followed by a lecture where the professor systematically refutes or casts doubt on each claim.',
                reasons: [
                  'Correct: The lecture almost universally challenges and refutes the specific claims presented in the reading passage.',
                  'Incorrect: The lecture introduces distinct counterarguments rather than merely repeating agreement.',
                  'Incorrect: The two sources address the exact same academic topic with opposing views.',
                  'Incorrect: The task explicitly forbids introducing personal opinions; it is an objective synthesis of the two sources.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'ielts-academic',
    exam: 'IELTS-ACAD',
    title: 'IELTS Academic: Higher Education English Proficiency',
    summary: 'Academic Reading, Listening, Task 1 visual report writing, Task 2 argumentative essays, and oral interview.',
    description: 'A comprehensive study path designed for students preparing for the IELTS Academic examination for university admissions and professional licensing abroad. Covers True/False/Not Given reading strategies, graph/chart reporting in Task 1, and cohesive essay writing in Task 2.',
    modules: [
      {
        title: 'Academic Reading and Writing Task Mastery',
        summary: 'True/False/Not Given logic, Task 1 visual data reports, and Task 2 four-paragraph argumentative essay structures.',
        lessons: [
          {
            title: 'True / False / Not Given Logic and Academic Writing Task 1',
            overview: 'Rigorous textual evaluation, describing trends and comparisons in charts/tables, and lexical resource.',
            content: 'The IELTS Academic Reading section tests analytical reading skills across three lengthy academic texts. In "True / False / Not Given" questions: "True" means the statement agrees with the information in the passage; "False" means the statement contradicts the information; "Not Given" means there is no information on this in the passage (the author may mention the topic, but does not confirm or deny the specific claim). In Writing Task 1, candidates must write at least 150 words in 20 minutes describing visual information (line graphs, bar charts, pie charts, tables, maps, or processes). High-scoring Task 1 responses feature: 1) An introductory paraphrase of the prompt, 2) An "Overview" paragraph highlighting major overall trends, highest/lowest points, or key comparisons without quoting individual data points, and 3) Detailed body paragraphs reporting accurate data with varied cohesive devices and lexical resource.',
            est_minutes: 25,
            tasks: [
              'Evaluate 5 claims as True, False, or Not Given based strictly on academic text excerpts',
              'Draft an introductory paraphrase and overall trend summary for a multi-line economic graph',
              'Apply academic reporting verbs (soared, plunged, plateaued, fluctuated) to data descriptions'
            ],
            questions: [
              {
                prompt: 'In IELTS Academic Writing Task 1, which element is essential in the "Overview" paragraph to achieve a high score for Task Achievement (Band 7+)?',
                options: [
                  'A clear summary of the main trends, significant differences, or overall stages without listing specific numbers',
                  'An exhaustive listing of every single numerical data point presented in the graph table',
                  'A personal opinion explaining why the economic trend occurred in that specific country',
                  'A recommendation proposing government policy interventions to reverse the trend'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'The IELTS band descriptors for Task Achievement require a clear overview identifying main trends, differences, or stages. Specific data figures belong in the detailed body paragraphs, not the overview.',
                reasons: [
                  'Correct: Band 7+ requires a clear overview summarizing the main trends or features without getting bogged down in individual figures.',
                  'Incorrect: Listing every number without synthesizing overall trends limits Task Achievement to lower bands.',
                  'Incorrect: Personal opinions are strictly penalized in Task 1; it is an objective factual report.',
                  'Incorrect: Policy recommendations belong to Task 2 opinion essays, not Task 1 visual reports.'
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
for (const c of batch4Courses) {
  const filePath = path.join(COURSES_DIR, `${c.slug}.json`);
  fs.writeFileSync(filePath, JSON.stringify(c, null, 2) + '\n');
  createdCourses += 1;
}
console.log(`Generated ${createdCourses} course files for Batch 4 (AP & Admissions).`);
