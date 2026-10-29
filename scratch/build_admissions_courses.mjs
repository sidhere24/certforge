import fs from 'node:fs';
import path from 'node:path';

const COURSES_DIR = path.join(process.cwd(), 'seed', 'courses');

const admissions = [
  {
    slug: 'jee-main',
    exam: 'JEE-MAIN',
    title: 'JEE Main: Comprehensive Engineering Entrance Preparation',
    summary: 'Master Core Physics, Chemistry, and Mathematics concepts aligned with the official NTA JEE Main syllabus.',
    description: 'A complete, objective-aligned curriculum designed for engineering aspirants preparing for the Joint Entrance Examination (Main). Covers fundamental concepts, mathematical derivations, chemical reaction mechanisms, and physical laws.',
    modules: [
      {
        title: 'Physics: Mechanics, Waves, and Thermodynamics',
        summary: 'Newtonian mechanics, rotational dynamics, work-energy theorem, gravitation, and thermal physics.',
        lessons: [
          {
            title: 'Kinematics and Newton\'s Laws of Motion',
            overview: 'One-dimensional and projectile motion, relative velocity, Newton\'s laws, and friction.',
            content: 'Kinematics describes the motion of points, bodies, and systems of bodies without consideration of the forces that cause them to move. In one dimension, the kinematic equations assume constant acceleration: v = u + at, s = ut + (1/2)at^2, and v^2 = u^2 + 2as. Projectile motion separates motion into horizontal (constant velocity) and vertical (constant gravitational acceleration g) components. Newton\'s First Law defines inertia, the Second Law establishes F = dp/dt (or F = ma for constant mass), and the Third Law mandates that forces always occur in equal and opposite action-reaction pairs. Friction operates tangentially to surfaces: static friction adjusts up to a maximum limit f_s(max) = μ_s * N, after which kinetic friction f_k = μ_k * N governs motion.',
            est_minutes: 25,
            tasks: [
              'Derive trajectory equation y = x*tan(θ) - (g*x^2)/(2*u^2*cos^2(θ))',
              'Calculate maximum static friction force for an inclined block',
              'Resolve action-reaction force pairs on connected pulley systems'
            ],
            questions: [
              {
                prompt: 'A projectile is launched with velocity u at angle θ to the horizontal. What is its velocity vector at the apex of its trajectory?',
                options: [
                  'u * cos(θ) purely along the horizontal axis',
                  'Zero magnitude because vertical motion has momentarily stopped',
                  'u * sin(θ) directed downward along the vertical axis',
                  'u * tan(θ) directed tangentially along the parabolic path'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'At the apex, vertical velocity v_y is momentarily zero. Horizontal velocity v_x is unaccelerated and remains u * cos(θ).',
                reasons: [
                  'Correct: The vertical component is zero at the peak, leaving only the invariant horizontal velocity u * cos(θ).',
                  'Incorrect: While vertical velocity is zero, horizontal velocity remains u * cos(θ).',
                  'Incorrect: u * sin(θ) was the initial vertical velocity, not the velocity at the apex.',
                  'Incorrect: The tangent at the apex is purely horizontal, having magnitude u * cos(θ).'
                ]
              }
            ]
          },
          {
            title: 'Rotational Motion and Moment of Inertia',
            overview: 'Torque, angular momentum, conservation laws, and parallel and perpendicular axis theorems.',
            content: 'Rotational dynamics parallels linear dynamics through rotational equivalents: mass becomes moment of inertia (I = Σ m_i * r_i^2), force becomes torque (τ = r x F), and linear momentum becomes angular momentum (L = r x p = I * ω). The parallel axis theorem states that I = I_cm + M * d^2, allowing calculation of the moment of inertia about any parallel axis displaced by distance d from the center of mass. The perpendicular axis theorem (valid only for planar laminas) states that I_z = I_x + I_y. When no net external torque acts on a system (Σ τ_ext = 0), total angular momentum is strictly conserved: I_1 * ω_1 = I_2 * ω_2. In pure rolling motion without slipping, the contact point is instantaneously at rest, giving v_cm = R * ω and total kinetic energy K = (1/2)*M*v_cm^2 + (1/2)*I_cm*ω^2.',
            est_minutes: 30,
            tasks: [
              'Apply parallel axis theorem to calculate moment of inertia of a uniform disk about a tangent',
              'Calculate angular acceleration from net torque applied to a solid cylinder',
              'Verify conservation of angular momentum during radial redistribution of mass'
            ],
            questions: [
              {
                prompt: 'A solid cylinder and a thin spherical shell of equal mass and radius roll down an incline without slipping. Which reaches the bottom first?',
                options: [
                  'The solid cylinder reaches first because its smaller moment of inertia yields higher linear acceleration',
                  'The spherical shell reaches first because mass concentrated at the radius increases rotational kinetic energy',
                  'Both reach simultaneously because gravitational acceleration is independent of object geometry',
                  'The object with higher coefficient of static friction reaches first regardless of shape'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'The solid cylinder has I = 0.5*M*R^2, while the spherical shell has I = (2/3)*M*R^2 ≈ 0.67*M*R^2. Lower rotational inertia converts more potential energy into translational velocity.',
                reasons: [
                  'Correct: Acceleration in rolling without slipping is a = g*sin(θ) / (1 + I/(M*R^2)). Smaller I yields larger linear acceleration.',
                  'Incorrect: Higher rotational inertia diverts more potential energy into rotational kinetic energy, slowing linear speed.',
                  'Incorrect: In pure rolling, geometric distribution of mass governs acceleration.',
                  'Incorrect: Friction is non-dissipative in pure rolling and does not determine acceleration as long as no slipping occurs.'
                ]
              }
            ]
          }
        ]
      },
      {
        title: 'Chemistry: Structure, Bonding, and Reactivity',
        summary: 'Atomic structure, chemical thermodynamics, chemical equilibrium, and organic reaction mechanisms.',
        lessons: [
          {
            title: 'Chemical Bonding and Molecular Geometry',
            overview: 'Valence Bond Theory, VSEPR principles, hybridization, and Molecular Orbital Theory.',
            content: 'Chemical bonding explains how atoms achieve stable electronic configurations through electron sharing, transfer, or delocalization. Valence Shell Electron Pair Repulsion (VSEPR) theory predicts geometric shapes by minimizing electron pair repulsions in the valence shell: linear (sp, 180°), trigonal planar (sp^2, 120°), tetrahedral (sp^3, 109.5°), trigonal bipyramidal (sp^3d, 90°/120°), and octahedral (sp^3d^2, 90°). Molecular Orbital (MO) Theory treats electrons as occupying delocalized orbitals formed by Linear Combination of Atomic Orbitals (LCAO). Bond order is calculated as (N_b - N_a) / 2, where N_b is bonding electrons and N_a is antibonding electrons. A non-zero positive bond order confirms molecule stability, while unpaired electrons in molecular orbitals impart paramagnetism (as observed in O_2).',
            est_minutes: 25,
            tasks: [
              'Draw Lewis structures and assign formal charges for polyatomic oxyanions',
              'Determine hybridization and spatial geometry of XeF4 and SF4',
              'Construct molecular orbital energy diagram for nitrogen and oxygen diatomics'
            ],
            questions: [
              {
                prompt: 'According to Molecular Orbital Theory, why is the oxygen molecule (O2) paramagnetic in its ground state?',
                options: [
                  'It contains two unpaired electrons residing in degenerate π* antibonding orbitals',
                  'It possesses an odd total number of valence electrons preventing complete pairing',
                  'Its bonding σ2p orbital contains a single unpaired electron due to orbital mixing',
                  'The high electronegativity of oxygen induces permanent molecular dipole moments'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'O2 has 16 electrons. The last two valence electrons occupy the degenerate π*2px and π*2py antibonding orbitals with parallel spins according to Hund\'s rule, producing paramagnetism.',
                reasons: [
                  'Correct: Hund\'s rule places one electron in each degenerate π*2p orbital with parallel spins, resulting in paramagnetism.',
                  'Incorrect: O2 has 16 total electrons (and 12 valence electrons), which is an even number.',
                  'Incorrect: The σ2p bonding orbital is completely filled with two paired electrons.',
                  'Incorrect: O2 is homonuclear and has no permanent dipole moment; paramagnetism is magnetic, not electrical.'
                ]
              }
            ]
          }
        ]
      },
      {
        title: 'Mathematics: Calculus, Algebra, and Coordinate Geometry',
        summary: 'Differential and integral calculus, complex numbers, matrices, and analytical coordinate geometry.',
        lessons: [
          {
            title: 'Differential Calculus and Applications of Derivatives',
            overview: 'Limits, continuity, differentiability, Rolle\'s and Mean Value Theorems, and optimization.',
            content: 'Differential calculus analyzes the instantaneous rate of change of mathematical functions. A function f(x) is continuous at x = a if lim(x->a) f(x) = f(a). Differentiability requires that both left-hand and right-hand derivatives exist and are equal. Rolle\'s Theorem establishes that if f is continuous on [a, b], differentiable on (a, b), and f(a) = f(b), there exists at least one c in (a, b) such that f\'(c) = 0. Lagrange\'s Mean Value Theorem generalizes this to f\'(c) = (f(b) - f(a)) / (b - a). Derivatives locate extrema: stationary points occur where f\'(x) = 0. The second derivative test classifies these points: f\'\'(x) > 0 indicates a local minimum (concave up), while f\'\'(x) < 0 indicates a local maximum (concave down). Tangents and normals to curves y = f(x) at point (x_0, y_0) have slopes m_t = f\'(x_0) and m_n = -1 / f\'(x_0) respectively.',
            est_minutes: 30,
            tasks: [
              'Evaluate indeterminate limits using L\'Hopital\'s rule and standard series expansions',
              'Locate points of inflection by solving f\'\'(x) = 0 with concavity sign change',
              'Solve constrained optimization problems using first and second derivative tests'
            ],
            questions: [
              {
                prompt: 'If f(x) is continuous on [1, 4] and differentiable on (1, 4) with f(1) = 2 and f(4) = 11, what does the Mean Value Theorem guarantee?',
                options: [
                  'There exists at least one point c in (1, 4) where f\'(c) equals 3',
                  'The derivative f\'(x) must remain strictly positive across the entire closed interval [1, 4]',
                  'The function f(x) achieves an absolute global minimum of 2 at x = 1',
                  'There is exactly one point c in (1, 4) where f\'(c) equals the average value of f(x)'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'By the Mean Value Theorem, f\'(c) = (f(4) - f(1)) / (4 - 1) = (11 - 2) / 3 = 9 / 3 = 3 for some c in (1, 4).',
                reasons: [
                  'Correct: The Mean Value Theorem mandates f\'(c) = (11 - 2)/(4 - 1) = 3 for at least one c in (1, 4).',
                  'Incorrect: The theorem guarantees an instantaneous slope equal to the secant slope, not that the derivative is everywhere positive.',
                  'Incorrect: The function could drop below 2 inside the interval before rising to 11.',
                  'Incorrect: The theorem guarantees at least one point (not necessarily exactly one), and the value is the average rate of change, not the average value of f.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'bitsat',
    exam: 'BITSAT',
    title: 'BITSAT: Birla Institute of Technology and Science Admission Test',
    summary: 'Comprehensive preparation for BITSAT: Physics, Chemistry, Mathematics, English Proficiency, and Logical Reasoning.',
    description: 'A dedicated preparation curriculum for the BITS Admission Test (BITSAT). Covers rapid numerical calculation, core engineering sciences, grammar accuracy, and analytical logic.',
    modules: [
      {
        title: 'Core Science and Mathematics Review',
        summary: 'Targeted high-speed problem solving in physical sciences and calculus.',
        lessons: [
          {
            title: 'Speed Calculations and Formula Synthesis in BITSAT',
            overview: 'Time management strategies, dimensional analysis, and rapid algebraic transformations.',
            content: 'BITSAT tests 130 questions in 180 minutes, requiring speed, precision, and broad conceptual coverage. Dimensional analysis serves as an indispensable tool for verifying formulas under strict time limits: physical equations must be dimensionally homogeneous. In electrostatics, Coulomb\'s Law and Gauss\'s Law (Φ = ∮ E · dA = Q_enclosed / ε_0) enable rapid computation of electric fields for symmetric charge geometries. In thermodynamics, the First Law ΔU = Q - W establishes energy conservation, while adiabatic processes obey P * V^γ = constant, requiring students to rapidly calculate pressure-volume work W = (P_1*V_1 - P_2*V_2) / (γ - 1).',
            est_minutes: 25,
            tasks: [
              'Solve 10 electrostatics flux problems using Gauss\'s law under 8 minutes',
              'Apply dimensional formulas to eliminate incorrect options in physics questions',
              'Calculate thermodynamic efficiency for ideal Carnot and Stirling cycles'
            ],
            questions: [
              {
                prompt: 'What is the work done by an ideal gas during an isothermal expansion from volume V to 2V at absolute temperature T?',
                options: [
                  'n * R * T * ln(2)',
                  'Zero because internal energy does not change',
                  'P * V * (γ - 1)',
                  'n * R * T * (2 - 1)'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'In an isothermal process, T is constant. Work done is W = ∫ P dV = ∫ (nRT / V) dV = n * R * T * ln(V_final / V_initial) = n * R * T * ln(2).',
                reasons: [
                  'Correct: Integration of P dV with P = nRT/V yields nRT * ln(2).',
                  'Incorrect: Internal energy change ΔU is zero, but work done is non-zero and equals heat supplied Q.',
                  'Incorrect: P * V * (γ - 1) relates to adiabatic energy formulations, not isothermal work.',
                  'Incorrect: The relationship between pressure and volume is logarithmic, not linear.'
                ]
              }
            ]
          }
        ]
      },
      {
        title: 'English Proficiency and Logical Reasoning',
        summary: 'Grammar mechanics, vocabulary in context, reading comprehension, and deductive logic.',
        lessons: [
          {
            title: 'Verbal Reasoning and Sentence Correction',
            overview: 'Subject-verb agreement, modifiers, parallelism, idioms, and syllogisms.',
            content: 'The BITSAT English Proficiency section assesses language precision through sentence completion, spotting errors, sentence improvement, and vocabulary in context. Key grammatical rules tested include: 1) Subject-verb agreement with intervening prepositional phrases, collective nouns, and correlative conjunctions (neither...nor follows the closer subject). 2) Modifiers must be placed immediately adjacent to the noun they modify to prevent dangling or misplaced modifiers. 3) Parallelism requires elements in a series or comparison to share identical grammatical structure. The Logical Reasoning section tests verbal reasoning (syllogisms, statement-assumptions) and non-verbal spatial reasoning (figure series, analogies, paper folding).',
            est_minutes: 25,
            tasks: [
              'Identify and repair dangling participial modifiers in complex sentences',
              'Solve categorical syllogisms using three-circle Venn diagram analysis',
              'Deduce pattern progressions in 5-step non-verbal abstract figure sequences'
            ],
            questions: [
              {
                prompt: 'Which sentence correctly maintains grammatical parallelism?',
                options: [
                  'The research team designed the sensor, calibrated the circuits, and verified the output signals.',
                  'The research team designed the sensor, calibrated the circuits, and verification of output signals was completed.',
                  'The research team was designing the sensor, calibrated the circuits, and to verify output signals.',
                  'The research team designed the sensor, circuit calibration, and verifying output signals.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'All three verbs ("designed", "calibrated", "verified") are in simple past tense, maintaining consistent grammatical parallelism.',
                reasons: [
                  'Correct: Consistent use of simple past tense active verbs maintains flawless parallelism.',
                  'Incorrect: Shifts from active past verbs to a passive noun clause ("verification was completed").',
                  'Incorrect: Mixes past progressive, simple past, and infinitive forms.',
                  'Incorrect: Mixes a past verb with a noun phrase and a present participle.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'cat',
    exam: 'CAT',
    title: 'CAT: Common Admission Test for IIMs',
    summary: 'Master Verbal Ability and Reading Comprehension (VARC), Data Interpretation & Logical Reasoning (DILR), and Quantitative Ability (QA).',
    description: 'A comprehensive, high-rigor prep curriculum aligned to the Indian Institutes of Management Common Admission Test (CAT). Emphasizes critical text evaluation, non-standard logic caselets, and speed arithmetic.',
    modules: [
      {
        title: 'Verbal Ability & Reading Comprehension (VARC)',
        summary: 'Dense passage deconstruction, tone analysis, paragraph summary, and para-jumbles.',
        lessons: [
          {
            title: 'Critical Reading and Argument Analysis',
            overview: 'Identifying author thesis, unstated assumptions, inference derivation, and tone identification.',
            content: 'CAT Reading Comprehension emphasizes dense academic, philosophical, historical, and sociological texts. Success depends on discerning the central thesis rather than getting bogged down in illustrative examples. An inference is a conclusion that must be logically true based strictly on the premises stated in the passage; options that extrapolate beyond the text or introduce external real-world knowledge are incorrect. Authors employ varied rhetorical tones: polemical (combative), laudatory (praising), detached/objective, sardonic (mocking), or cautious. In Para-Summary questions, the correct option captures both the core claim and its primary qualification while avoiding extreme qualifiers like "always" or "never" when unbacked by the passage.',
            est_minutes: 30,
            tasks: [
              'Deconstruct a 600-word philosophy passage into premise-argument-conclusion outline',
              'Identify logical fallacies in distorted reading comprehension distractor options',
              'Solve 5 TITA (Type-In-The-Answer) para-jumble sequences by identifying opening sentences and mandatory pairs'
            ],
            questions: [
              {
                prompt: 'In a critical reasoning passage, which of the following defines an unstated assumption?',
                options: [
                  'An implicit premise that is logically essential for the author\'s conclusion to hold true',
                  'A restatement of the primary evidence presented in the initial paragraphs of the text',
                  'A counterargument raised by opposing scholars that the author subsequently refutes',
                  'A broad generalisation that extends the conclusion to unrelated domains'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'An assumption is an unstated bridge connecting premises to the conclusion. Negating the assumption collapses the validity of the conclusion.',
                reasons: [
                  'Correct: By definition, an assumption is an unstated premise necessary for the argument\'s validity.',
                  'Incorrect: Evidence is explicitly stated; assumptions are never stated in the text.',
                  'Incorrect: A counterargument is an explicit opposing view, not an assumption supporting the author.',
                  'Incorrect: Broad extrapolation weakens an argument rather than serving as its supporting premise.'
                ]
              }
            ]
          }
        ]
      },
      {
        title: 'Data Interpretation & Logical Reasoning (DILR)',
        summary: 'Arrangements, matrix grids, games and tournaments, set theory, and scatter plots.',
        lessons: [
          {
            title: 'Matrix Grids and Multi-Variable Deduction',
            overview: 'Constraint mapping, branching cases, binary logic, and table completion.',
            content: 'CAT DILR caselets present complex relational information with hidden constraints. The primary problem-solving strategy is creating structured grids (matrices) where rows represent independent entities and columns represent dependent attributes. Direct clues are populated first, while conditional clues ("If A is selected, B cannot be placed in Slot 3") are transcribed into symbolic shorthand. When multiple valid configurations emerge, students must evaluate whether the branch collapses due to contradictory constraints. In tournament caselets, round-robin matches follow n*(n-1)/2 total contests, and point totals establish mathematical bounds for minimum and maximum possible wins.',
            est_minutes: 35,
            tasks: [
              'Model a 4-variable arrangement puzzle using an elimination matrix table',
              'Calculate points and progression pathways in a round-robin tournament structure',
              'Analyze 3-set and 4-set Venn diagram intersections using inclusion-exclusion equations'
            ],
            questions: [
              {
                prompt: 'In a single round-robin tournament featuring 8 teams where each victory earns 2 points, a tie earns 1 point, and a loss earns 0 points, what is the maximum total points awarded across all matches?',
                options: [
                  '56 points, because there are 28 matches and every match awards exactly 2 total points regardless of outcome',
                  '64 points, assuming all matches result in decisive non-tie victories',
                  '48 points, because drawn matches reduce the total points distributed across teams',
                  '112 points, because both winning and losing teams receive participation points'
                ],
                correct: 0,
                difficulty: 3,
                explanation: '8 teams play 8 * 7 / 2 = 28 matches. Each match awards either 2 points (win/loss: 2+0) or 2 points (tie: 1+1). Total points awarded is always 28 * 2 = 56.',
                reasons: [
                  'Correct: In this scoring system, every match generates exactly 2 points (2+0 or 1+1). 28 matches * 2 = 56 points.',
                  'Incorrect: There are only 28 matches, so 64 points is mathematically impossible.',
                  'Incorrect: A draw yields 1 + 1 = 2 points, identical to the 2 + 0 yielded by a win.',
                  'Incorrect: Losers receive 0 points in standard round-robin scoring.'
                ]
              }
            ]
          }
        ]
      },
      {
        title: 'Quantitative Ability (QA)',
        summary: 'Arithmetic, algebra, geometry, number systems, and modern mathematics.',
        lessons: [
          {
            title: 'Arithmetic Foundations and Modern Algebra',
            overview: 'Percentages, ratios, profit/loss, time-speed-distance, quadratic equations, and progressions.',
            content: 'Quantitative Ability tests conceptual clarity and mathematical flexibility. Arithmetic represents roughly 35-40% of the section. In Time, Speed, and Distance, relative speed for bodies moving in opposite directions is S_1 + S_2, and in the same direction is |S_1 - S_2|. Average speed over equal distances is the harmonic mean: 2*S_1*S_2 / (S_1 + S_2). In algebra, quadratic equations a*x^2 + b*x + c = 0 have roots α and β with sum α + β = -b/a and product α * β = c/a. In arithmetic progressions, the nth term is a + (n-1)*d, and the sum of n terms is (n/2)*[2a + (n-1)*d]. In geometric progressions, the sum to infinity for |r| < 1 is a / (1 - r).',
            est_minutes: 30,
            tasks: [
              'Calculate meeting points and overtaking times in circular track racing problems',
              'Find integer roots and bounds for non-linear algebraic inequalities',
              'Determine the number of trailing zeroes and factors for large factorials'
            ],
            questions: [
              {
                prompt: 'A commuter travels from City A to City B at 60 km/h and returns along the same route at 40 km/h. What is the average speed for the round trip?',
                options: [
                  '48 km/h',
                  '50 km/h',
                  '52 km/h',
                  '45 km/h'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Because distances are identical, average speed is the harmonic mean: (2 * 60 * 40) / (60 + 40) = 4800 / 100 = 48 km/h.',
                reasons: [
                  'Correct: Average speed = Total Distance / Total Time = 2D / (D/60 + D/40) = 48 km/h.',
                  'Incorrect: 50 km/h is the arithmetic mean, which fails because the commuter spends more time at the slower speed.',
                  'Incorrect: 52 km/h is an overestimation.',
                  'Incorrect: 45 km/h is inaccurate calculation.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'cuet-ug',
    exam: 'CUET-UG',
    title: 'CUET-UG: Common University Entrance Test',
    summary: 'Master Languages, Domain Specific Subjects, and the General Aptitude Test for undergraduate university admission.',
    description: 'A comprehensive curriculum aligned with the National Testing Agency Common University Entrance Test (CUET UG). Covers General Test quantitative reasoning, logical deduction, and general knowledge.',
    modules: [
      {
        title: 'Section III: General Test Preparation',
        summary: 'Quantitative reasoning, logical analysis, numerical puzzles, and general awareness.',
        lessons: [
          {
            title: 'Numerical Ability and Analytical Reasoning',
            overview: 'Arithmetic fundamentals, simple and compound interest, coding-decoding, and series completion.',
            content: 'The CUET General Test evaluates foundational numeracy, critical reasoning, and general mental ability. Core quantitative topics include percentages, averages, profit & loss, simple interest (SI = P*R*T / 100), and compound interest (A = P*(1 + R/100)^T). Logical reasoning encompasses series completion (identifying geometric, arithmetic, or difference-of-difference progressions), coding-decoding (letter-shifting patterns and numerical substitutions), and direction-sense tests (tracking cumulative displacement using the Pythagorean theorem: d = √(Δx^2 + Δy^2)). Spatial reasoning evaluates mirror images, paper folding, and Venn diagram classifications.',
            est_minutes: 25,
            tasks: [
              'Calculate compound interest compounded semi-annually over a 2-year horizon',
              'Decode alphanumeric substitution ciphers by analyzing letter distance shifts',
              'Calculate net displacement and compass bearing from a multi-stage walking route'
            ],
            questions: [
              {
                prompt: 'A person walks 12 meters North, turns East and walks 5 meters. What is their shortest straight-line distance from the starting point?',
                options: [
                  '13 meters',
                  '17 meters',
                  '7 meters',
                  '15 meters'
                ],
                correct: 0,
                difficulty: 1,
                explanation: 'The path forms a right-angled triangle with legs 12 m and 5 m. Distance = √(12^2 + 5^2) = √(144 + 25) = √169 = 13 meters.',
                reasons: [
                  'Correct: Applying the Pythagorean theorem: √(144 + 25) = 13 m.',
                  'Incorrect: 17 m is the scalar distance traveled (12 + 5), not displacement.',
                  'Incorrect: 7 m is the difference between legs (12 - 5).',
                  'Incorrect: 15 m is an incorrect calculation.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'ucat',
    exam: 'UCAT',
    title: 'UCAT: University Clinical Aptitude Test',
    summary: 'Clinical admissions prep: Verbal Reasoning, Decision Making, Quantitative Reasoning, Abstract Reasoning, and Situational Judgement.',
    description: 'A dedicated preparation curriculum for the University Clinical Aptitude Test (UCAT) utilized by medical and dental schools. Covers high-speed critical appraisal, cognitive pattern recognition, and professional healthcare ethics.',
    modules: [
      {
        title: 'Cognitive Subtests: Logic and Problem Solving',
        summary: 'Verbal reasoning, quantitative deduction, and abstract spatial pattern analysis.',
        lessons: [
          {
            title: 'Verbal Reasoning and Logical Deduction',
            overview: 'True/False/Cannot Tell evaluation, critical inference, and evaluating complex clinical texts under time pressure.',
            content: 'The UCAT Verbal Reasoning subtest assesses the ability to critically evaluate written information under intense time limits (44 questions in 21 minutes). For "True / False / Cannot Tell" questions: "True" means the statement is strictly factual and supported directly by the text; "False" means the statement contradicts the text; "Cannot Tell" means there is insufficient evidence in the passage to confirm or deny the statement without making external assumptions. Students must guard against confirmation bias and real-world general knowledge. In Decision Making, syllogistic conclusions must follow with absolute necessity: if a conclusion is merely probable or possible, it does not strictly follow.',
            est_minutes: 25,
            tasks: [
              'Classify 10 complex claims as True, False, or Cannot Tell under 60-second limits',
              'Evaluate whether probabilistic conclusions strictly follow from categorical premises',
              'Identify geometric transformations (rotation, reflection, shape substitution) in abstract matrices'
            ],
            questions: [
              {
                prompt: 'In UCAT Verbal Reasoning, when should an option be classified as "Cannot Tell"?',
                options: [
                  'When the passage does not provide enough explicit information to prove or disprove the statement',
                  'When the statement contradicts a known real-world medical or scientific fact',
                  'When the statement is plausible based on common clinical experience but not mentioned in the text',
                  'When the author of the passage expresses uncertainty regarding the statistical data'
                ],
                correct: 0,
                difficulty: 2,
                explanation: '"Cannot Tell" must be selected when the information provided in the passage is insufficient to establish whether the statement is definitely true or definitely false.',
                reasons: [
                  'Correct: "Cannot Tell" applies whenever the text lacks conclusive evidence to prove or disprove the assertion.',
                  'Incorrect: Contradiction requires marking the statement as "False", not "Cannot Tell".',
                  'Incorrect: Plausibility without textual support is a classic reason to select "Cannot Tell", but the formal definition is lack of sufficient evidence.',
                  'Incorrect: The author\'s personal tone does not dictate the truth value of specific factual propositions.'
                ]
              }
            ]
          }
        ]
      },
      {
        title: 'Situational Judgement: Medical Ethics & Professionalism',
        summary: 'GMC guidance, patient confidentiality, autonomy, beneficence, and non-maleficence.',
        lessons: [
          {
            title: 'Medical Ethics and Professional Conduct in Healthcare',
            overview: 'The four ethical pillars, patient safety, teamwork, whistleblowing, and handling clinical errors.',
            content: 'The UCAT Situational Judgement Test (SJT) assesses integrity, perspective taking, team involvement, and adherence to professional codes of conduct (such as the UK General Medical Council guidance). The four fundamental principles of medical ethics are: 1) Autonomy (respecting a competent patient\'s right to make decisions about their care), 2) Beneficence (acting in the patient\'s best interest), 3) Non-maleficence (first, do no harm), and 4) Justice (fair distribution of healthcare resources without discrimination). When a clinical mistake occurs, open disclosure (the duty of candour) requires promptly informing the patient, apologizing, rectifying harm, and reporting through proper clinical governance channels.',
            est_minutes: 30,
            tasks: [
              'Evaluate appropriateness of medical responses on the 4-point rating scale',
              'Balance patient confidentiality against public safety disclosure requirements',
              'Analyze conflict resolution strategies when working within multidisciplinary teams'
            ],
            questions: [
              {
                prompt: 'A junior doctor notices a senior colleague forgot to document an allergy in a patient\'s chart before prescribing antibiotics. What is the most appropriate immediate action?',
                options: [
                  'Politely alert the senior colleague privately and ensure the allergy is documented immediately before the medication is administered',
                  'Immediately submit a formal grievance report to the hospital executive board without informing the colleague',
                  'Ignore the omission because the pharmacy will likely catch the allergy during dispensing',
                  'Inform the patient\'s family that the senior doctor was negligent and recommend they file a complaint'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Patient safety is paramount. Alerting the colleague immediately prevents medication administration, allows immediate documentation, and handles the situation collegially and professionally.',
                reasons: [
                  'Correct: Immediate, constructive communication prevents patient harm and upholds patient safety.',
                  'Incorrect: Bypassing immediate resolution for an executive grievance delays patient protection.',
                  'Incorrect: Deflecting responsibility to the pharmacy violates individual accountability for patient safety.',
                  'Incorrect: Alarming the family inappropriately breaches professional boundaries before facts are clarified.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'gamsat',
    exam: 'GAMSAT',
    title: 'GAMSAT: Graduate Medical School Admissions Test',
    summary: 'Graduate medical admissions prep: Humanities, Written Communication, and Biological & Physical Sciences.',
    description: 'A comprehensive study curriculum for the Graduate Medical School Admissions Test (GAMSAT). Covers critical humanities appraisal, essay composition, and advanced problem-solving in organic chemistry, biology, and physics.',
    modules: [
      {
        title: 'Section I & II: Humanities and Written Communication',
        summary: 'Poetry, literary analysis, socio-cultural arguments, and persuasive essay structure.',
        lessons: [
          {
            title: 'Interpreting Complex Texts and Rhetorical Devices',
            overview: 'Subtext, irony, emotional tone, and philosophical argumentation in GAMSAT Section I.',
            content: 'Section I of the GAMSAT measures reasoning in humanities and social sciences across poetry, philosophical essays, dialogues, and visual satire. Questions do not require specialized literary knowledge; instead, they test deep reading, inference, and sensitivity to nuance. Key rhetorical strategies include recognizing irony (where intended meaning contrasts with literal expression), allegory, and tone shifts. Section II requires writing two distinct analytical essays in 65 minutes: Task A explores socio-political structures, democracy, technology, and power, while Task B explores personal, emotional, and psychological themes (such as grief, ambition, and identity). Successful essays demonstrate clear thesis articulation, cohesive paragraph transitions, and multi-perspective dialectical thinking.',
            est_minutes: 30,
            tasks: [
              'Analyze figurative language and metaphorical subtext in 20th-century poetry excerpts',
              'Outline a dialectical essay responding to competing quotes on societal surveillance',
              'Evaluate the logical consistency of philosophical arguments regarding utilitarian ethics'
            ],
            questions: [
              {
                prompt: 'In GAMSAT Section II Task A, what characterizes a high-scoring analytical essay?',
                options: [
                  'A nuanced exploration that examines underlying assumptions and balances competing perspectives around a central thesis',
                  'A purely personal narrative detailing emotional reactions without engaging with broader societal concepts',
                  'An exhaustive catalog of historical dates and trivia related to the general topic',
                  'A one-sided rhetorical argument that ignores counterarguments to project confidence'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'High-scoring essays synthesize diverse perspectives, demonstrate intellectual breadth, examine presuppositions, and construct a cohesive dialectical argument.',
                reasons: [
                  'Correct: GAMSAT examiners reward conceptual depth, critical synthesis, and balanced evaluation of competing viewpoints.',
                  'Incorrect: Personal narratives belong more appropriately in Task B, and even there require broader thematic reflection.',
                  'Incorrect: Rote factual recall is not assessed; analytical depth and quality of thought are evaluated.',
                  'Incorrect: Ignoring counterarguments produces superficial, unconvincing essays.'
                ]
              }
            ]
          }
        ]
      },
      {
        title: 'Section III: Reasoning in Biological & Physical Sciences',
        summary: 'Organic reaction mechanisms, stereochemistry, physiology, and physical laws.',
        lessons: [
          {
            title: 'Organic Chemistry Mechanisms and Stereochemistry',
            overview: 'Nucleophilic substitution, elimination, carbonyl reactions, chiral centers, and Fischer projections.',
            content: 'GAMSAT Section III evaluates scientific reasoning across Biology (40%), Chemistry (40%), and Physics (20%). In organic chemistry, reactions are governed by electron flow from nucleophile (electron donor) to electrophile (electron acceptor). SN1 reactions proceed via a two-step mechanism involving a carbocation intermediate, leading to racemization at a chiral center. SN2 reactions occur via a concerted backside attack with a pentacoordinate transition state, causing complete inversion of configuration (Walden inversion). Stereochemistry relies on the Cahn-Ingold-Prelog priority rules to designate (R) or (S) configurations based on atomic numbers assigned to the four substituents around a stereocenter. Enantiomers share identical physical properties except for the direction they rotate plane-polarized light.',
            est_minutes: 35,
            tasks: [
              'Assign (R)/(S) stereochemical configurations to multi-center chiral carbohydrates',
              'Compare reaction rates of primary vs tertiary alkyl halides in polar protic solvents',
              'Predict nucleophilic acyl substitution products for esters, anhydrides, and amides'
            ],
            questions: [
              {
                prompt: 'An optically active secondary alkyl halide undergoes an SN2 reaction with sodium cyanide. What is the stereochemical outcome of the product?',
                options: [
                  'Complete inversion of stereochemical configuration at the reactive carbon center',
                  'A racemic 50:50 mixture of enantiomers due to a planar carbocation intermediate',
                  'Complete retention of the original stereochemical configuration',
                  'Loss of optical activity through irreversible elimination into an alkene'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'SN2 reactions occur via a concerted, one-step mechanism where the nucleophile attacks from the backside directly opposite the leaving group, causing an inversion of configuration.',
                reasons: [
                  'Correct: Backside attack in a concerted SN2 pathway inverts the stereocenter.',
                  'Incorrect: Racemization occurs in an SN1 pathway with a carbocation intermediate.',
                  'Incorrect: Retention does not occur in direct SN2 displacement.',
                  'Incorrect: While E2 is a competing reaction, cyanide is a strong nucleophile and weak base favoring substitution.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'nmat',
    exam: 'NMAT',
    title: 'NMAT by GMAC: Management Aptitude Test',
    summary: 'Master Language Skills, Quantitative Skills, and Logical Reasoning for premier business school admissions.',
    description: 'A comprehensive study curriculum for the NMAT by GMAC. Designed for candidates seeking admission to leading MBA and business management programs across India, South Africa, and the Philippines.',
    modules: [
      {
        title: 'Language & Quantitative Skills',
        summary: 'Speed arithmetic, data sufficiency, reading comprehension, and vocabulary.',
        lessons: [
          {
            title: 'Data Sufficiency and Quantitative Strategy',
            overview: 'Evaluating whether statements alone or together provide sufficient data to solve problems.',
            content: 'The NMAT quantitative section features Data Sufficiency questions alongside standard problem-solving. Data Sufficiency questions do not require calculating an exact numeric answer; they test whether the provided statements contain sufficient mathematical information to determine a unique answer. The five standard choices evaluate: 1) Statement (1) ALONE is sufficient, but Statement (2) alone is not, 2) Statement (2) ALONE is sufficient, but Statement (1) alone is not, 3) BOTH statements TOGETHER are sufficient, but neither alone is sufficient, 4) EACH statement ALONE is sufficient, or 5) Statements (1) and (2) TOGETHER are NOT sufficient. Key pitfalls include assuming variables are integers or positive without explicit textual constraints.',
            est_minutes: 25,
            tasks: [
              'Evaluate 10 Data Sufficiency algebraic inequality statements using test values',
              'Apply elimination strategies for vocabulary analogy and contextual fill-in-the-blank items',
              'Calculate permutations and combinations for constrained committee selection problems'
            ],
            questions: [
              {
                prompt: 'In a Data Sufficiency question: Is x > 0? Statement (1): x^2 = 9. Statement (2): x + 3 = 0. Which choice is correct?',
                options: [
                  'Statement (2) ALONE is sufficient, but Statement (1) ALONE is not sufficient',
                  'Statement (1) ALONE is sufficient, but Statement (2) ALONE is not sufficient',
                  'BOTH statements TOGETHER are sufficient, but neither alone is sufficient',
                  'Statements (1) and (2) TOGETHER are NOT sufficient to answer the question'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Statement (1) gives x = 3 or x = -3, which does not definitively answer if x > 0. Statement (2) gives x = -3, which conclusively answers "NO, x is not > 0". A definite "NO" is sufficient.',
                reasons: [
                  'Correct: Statement (2) uniquely determines x = -3, definitively answering the question with a conclusive "No".',
                  'Incorrect: Statement (1) yields two possible values (3 and -3), leaving the answer ambiguous.',
                  'Incorrect: Statement (2) is sufficient on its own without needing Statement (1).',
                  'Incorrect: Statement (2) successfully and uniquely resolves the inquiry.'
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

let created = 0;
for (const course of admissions) {
  const filePath = path.join(COURSES_DIR, `${course.slug}.json`);
  fs.writeFileSync(filePath, JSON.stringify(course, null, 2) + '\n');
  created += 1;
  console.log(`Created course file: ${course.slug}.json`);
}
console.log(`Successfully generated ${created} admission course files.`);
