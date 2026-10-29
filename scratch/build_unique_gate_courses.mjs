import fs from 'node:fs';
import path from 'node:path';

const COURSES_DIR = path.join(process.cwd(), 'seed', 'courses');

const allGate = [
  {
    code: 'GATE-DA',
    name: 'Data Science and Artificial Intelligence',
    title: 'Machine Learning, Deep Learning, and AI Systems',
    overview: 'Supervised learning, deep neural network architectures, and statistical foundations.',
    content: 'The GATE Data Science and Artificial Intelligence paper evaluates mathematical foundations and computational intelligence. Linear Algebra and Probability form the bedrock: singular value decomposition (SVD: A = U * Σ * V^T), eigenvalue decomposition, multivariate normal distributions, and Bayes theorem. In Machine Learning, supervised algorithms encompass linear regression with L1 (Lasso) and L2 (Ridge) regularization, support vector machines (maximizing geometric margin 2/||w|| via Lagrange multipliers and kernel trick K(x, z) = φ(x)·φ(z)), decision trees, and ensemble methods (Random Forests and Gradient Boosted Trees). Deep Learning evaluates multilayer perceptrons, convolutional neural networks (convolution, pooling, receptive fields), recurrent neural networks (vanishing gradient mitigation via LSTM and GRU gates), and Transformer architectures (scaled dot-product attention: Attention(Q, K, V) = softmax(Q*K^T / √d_k) * V).',
    tasks: ['Derive Ridge regression closed-form solution (X^T * X + λ*I)^(-1) * X^T * y', 'Compute scaled dot-product self-attention weights for a multi-head sequence', 'Calculate SVD components and low-rank matrix approximations'],
    prompt: 'In Ridge regression (L2 regularization), what is the primary structural effect of adding the penalty term λ * ||w||_2^2 to the ordinary least squares objective?',
    options: [
      'It adds λ*I to X^T * X before inversion, ensuring invertibility and shrinking parameter magnitudes toward zero',
      'It forces non-essential feature weights to become exactly zero, yielding sparse parameter vectors',
      'It eliminates collinearity by projecting the input feature matrix onto orthogonal principal components',
      'It increases the variance of predictions while keeping empirical bias strictly unchanged'
    ],
    correct: 0,
    difficulty: 3,
    explanation: 'Ridge regression minimizes ||y - Xw||^2 + λ||w||^2. The normal equations become w = (X^T * X + λ*I)^(-1) * X^T * y. The λ*I term guarantees invertibility even with multicollinearity and shrinks weights.',
    reasons: [
      'Correct: Adding λ*I prevents singularity in X^T * X and smoothly shrinks weights toward zero without forcing them to absolute zero.',
      'Incorrect: Exact sparsity (zeroing out weights) is the characteristic feature of L1 Lasso regularization, not L2 Ridge.',
      'Incorrect: Ridge operates in the original feature space; PCA projection is a separate dimensionality reduction technique.',
      'Incorrect: L2 regularization intentionally decreases parameter variance at the cost of introducing slight bias.'
    ]
  },
  {
    code: 'GATE-CS',
    name: 'Computer Science and Information Technology',
    title: 'Algorithms, Data Structures, and Theory of Computation',
    overview: 'Asymptotic complexity, dynamic programming, graph algorithms, automata theory, and compiler design.',
    content: 'GATE Computer Science evaluates algorithmic rigor and formal computational theory. In Algorithms, asymptotic notations (Big-O, Big-Omega, Big-Theta) characterize upper, lower, and tight complexity bounds. Divide-and-conquer recurrences obey the Master Theorem: T(n) = a*T(n/b) + f(n). Dynamic programming resolves optimal substructure and overlapping subproblems (e.g. Floyd-Warshall all-pairs shortest paths in O(V^3), matrix chain multiplication, 0/1 knapsack). In Theory of Computation, the Chomsky hierarchy classifies languages: regular languages (accepted by DFAs/NFAs, recognized by regular expressions, closed under union, intersection, complement, concatenation, and Kleene star), context-free languages (accepted by pushdown automata), and recursively enumerable languages (Turing machines). The Halting Problem proves undecidability via Cantor\'s diagonal argument.',
    tasks: ['Apply Master Theorem to solve divide-and-conquer algorithmic recurrences', 'Convert non-deterministic finite automata (NFA) to equivalent minimal DFA', 'Construct LR(0) and LALR(1) parsing tables for context-free grammars'],
    prompt: 'Which of the following problems is provably undecidable in theoretical computer science?',
    options: [
      'Determining whether an arbitrary Turing machine halts on a given input string',
      'Determining whether an arbitrary context-free grammar generates any valid strings (Emptiness problem)',
      'Determining whether a deterministic finite automaton accepts all possible input strings',
      'Finding the shortest path between two vertices in a weighted graph with non-negative edges'
    ],
    correct: 0,
    difficulty: 3,
    explanation: 'Turing\'s Halting Problem proves that no general algorithm can determine whether an arbitrary Turing machine program halts on an arbitrary input.',
    reasons: [
      'Correct: The Halting Problem is the classic undecidable decision problem proven by Alan Turing in 1936.',
      'Incorrect: Emptiness of a Context-Free Grammar is decidable in polynomial time by identifying reachable generating non-terminals.',
      'Incorrect: DFA universality/equivalence is decidable in polynomial time.',
      'Incorrect: Shortest path in non-negative graphs is solvable in polynomial time using Dijkstra\'s algorithm.'
    ]
  },
  {
    code: 'GATE-EC',
    name: 'Electronics and Communication Engineering',
    title: 'Signals, Systems, Semiconductor Devices, and Communications',
    overview: 'Fourier analysis, sampling theorem, PN junctions, MOSFET operation, and digital modulation schemes.',
    content: 'GATE Electronics and Communication covers semiconductor physics, signal processing, and communication systems. In Semiconductor Physics, carrier transport involves drift (J_drift = q*(n*μ_n + p*μ_p)*E) and diffusion (J_diff = q*(D_n*dn/dx - D_p*dp/dx)), related by the Einstein relation D / μ = k_B * T / q. MOSFET operation is characterized by cutoff, triode/linear (I_D = μ_n*C_ox*(W/L)*[(V_GS - V_th)*V_DS - (1/2)*V_DS^2]), and saturation (I_D = (1/2)*μ_n*C_ox*(W/L)*(V_GS - V_th)^2). In Signals and Systems, linear time-invariant (LTI) systems are characterized by impulse response h(t) and convolution y(t) = x(t) * h(t). The Nyquist-Shannon sampling theorem mandates sampling rate f_s >= 2 * f_max to eliminate spectral aliasing.',
    tasks: ['Calculate built-in potential and depletion width of an abrupt PN junction', 'Evaluate convolution integrals and frequency response for continuous-time LTI filters', 'Calculate bit error rate (BER) for BPSK and QPSK in AWGN channels'],
    prompt: 'What happens to the drain current I_D of an n-channel MOSFET operating in the saturation region when drain-source voltage V_DS is increased, assuming ideal behavior without channel-length modulation?',
    options: [
      'I_D remains constant because the conductive channel is pinched off at the drain end',
      'I_D increases linearly in direct proportion to the increase in V_DS',
      'I_D drops abruptly to zero due to dielectric carrier breakdown',
      'I_D increases exponentially following Shockley\'s ideal diode equation'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'In saturation (V_DS >= V_GS - V_th), the conductive inversion layer is pinched off at the drain. In ideal MOSFET theory (λ = 0), drain current is independent of V_DS.',
    reasons: [
      'Correct: Pinch-off at the drain boundary clamps the voltage drop across the channel to V_DS(sat), keeping I_D invariant with respect to V_DS.',
      'Incorrect: Linear increase occurs in the triode region, not saturation.',
      'Incorrect: Dielectric breakdown occurs only at extreme electric field limits beyond normal operational ranges.',
      'Incorrect: Exponential dependence describes subthreshold conduction or bipolar junction transistors, not saturation MOSFETs.'
    ]
  },
  {
    code: 'GATE-EE',
    name: 'Electrical Engineering',
    title: 'Power Systems, Electrical Machines, and Control Systems',
    overview: 'Transmission line modeling, synchronous machines, induction motors, and state-space stability analysis.',
    content: 'GATE Electrical Engineering covers electric circuits, electromagnetic machinery, and power systems. Synchronous machines operate at synchronous speed N_s = 120 * f / P. Induction machines exhibit slip s = (N_s - N_r) / N_s; rotor frequency is f_r = s * f_s. In Power Systems, transmission lines are modeled as short (l < 80 km, lumped R-L), medium (80-250 km, nominal T or Pi networks), or long (l > 250 km, distributed parameters with characteristic impedance Z_c = √(z/y) and propagation constant γ = √(z*y)). The swing equation M * (d^2δ/dt^2) = P_m - P_e governs transient rotor angle stability. Equal Area Criterion provides graphical transient stability assessment following fault clearing.',
    tasks: ['Calculate ABCD transmission parameters for nominal Pi and T network configurations', 'Determine voltage regulation and efficiency for multi-MVA synchronous generators', 'Analyze closed-loop control stability using Routh-Hurwitz and Nyquist criteria'],
    prompt: 'Under the Equal Area Criterion for power system transient stability, what condition guarantees that a synchronous generator remains stable following a cleared fault?',
    options: [
      'The decelerating area A2 must be greater than or equal to the accelerating area A1',
      'The fault clearing angle must be strictly greater than the critical clearing angle',
      'The mechanical input power P_m must double immediately during the fault duration',
      'The electrical output power P_e must remain constant throughout the entire fault period'
    ],
    correct: 0,
    difficulty: 3,
    explanation: 'Equal Area Criterion states that for stability, the energy absorbed during deceleration (Area A2) must balance or exceed the kinetic energy gained during acceleration (Area A1).',
    reasons: [
      'Correct: Decelerating area A2 >= Accelerating area A1 ensures the rotor returns to synchronous speed without pulling out of synchronism.',
      'Incorrect: Clearing angle must be less than or equal to the critical clearing angle for stability.',
      'Incorrect: Mechanical input is typically assumed constant in transient stability analysis.',
      'Incorrect: Electrical power drops sharply during a fault; assuming it remains constant contradicts physical short-circuit conditions.'
    ]
  },
  {
    code: 'GATE-ME',
    name: 'Mechanical Engineering',
    title: 'Thermodynamics, Fluid Mechanics, and Manufacturing Science',
    overview: 'Carnot cycles, Navier-Stokes principles, boundary layer theory, stress tensors, and machining economics.',
    content: 'GATE Mechanical Engineering encompasses thermal-fluid sciences, solid mechanics, and manufacturing. In Thermodynamics, entropy generation S_gen >= 0 dictates irreversibility; the Clausius inequality ∮ dQ/T <= 0 characterizes cyclic processes. Fluid Mechanics applies the Navier-Stokes equations governing viscous fluid flow: ρ*(Dv/Dt) = -∇P + μ*∇^2v + ρ*g. Boundary layer theory (Prandtl) delineates viscous-dominated thin layers where shear stress τ = μ * (du/dy) governs wall skin friction; laminar boundary layer thickness grows as δ/x = 5.0 / √Re_x. In Mechanics of Materials, Mohr\'s circle calculates principal stresses σ_1, σ_2 = (σ_x + σ_y)/2 ± √[((σ_x - σ_y)/2)^2 + τ_xy^2] and maximum in-plane shear stress.',
    tasks: ['Calculate thermal efficiency and specific steam consumption for reheat Rankine cycles', 'Determine principal stresses and maximum shear strain from 2D strain rosette data', 'Calculate cutting forces and shear angle using Merchant\'s circle diagram'],
    prompt: 'In orthogonal metal cutting, if the shear angle φ increases while the rake angle α remains unchanged, what is the effect on the shear plane area and cutting power?',
    options: [
      'The shear plane area decreases, leading to lower shear forces and reduced cutting power',
      'The shear plane area increases, causing friction and power consumption to double',
      'The cutting power remains strictly constant because chip thickness is independent of shear angle',
      'The tool wear rate increases exponentially due to higher thermal concentration at the tool tip'
    ],
    correct: 0,
    difficulty: 3,
    explanation: 'Shear plane area A_s = (width * depth) / sin(φ). A larger shear angle φ increases sin(φ), reducing shear plane area, which decreases cutting force and required power.',
    reasons: [
      'Correct: Increasing φ reduces shear plane area (A_s = b*t_1 / sin(φ)), reducing required cutting force and energy.',
      'Incorrect: Higher φ decreases, not increases, shear plane area.',
      'Incorrect: Cutting power depends directly on cutting force, which decreases as shear angle rises.',
      'Incorrect: Reduced cutting forces lower thermal dissipation and mechanical stress at the cutting edge.'
    ]
  },
  {
    code: 'GATE-CE',
    name: 'Civil Engineering',
    title: 'Structural Analysis, Geotechnical, and Environmental Engineering',
    overview: 'Indeterminate structures, soil mechanics, Mohr-Coulomb failure criteria, hydrology, and concrete design.',
    content: 'GATE Civil Engineering spans structural engineering, soil mechanics, and environmental hydrology. In Structural Analysis, the degree of static indeterminacy (D_s) and kinematic indeterminacy (D_k) dictates analysis method (Force/Flexibility method vs Displacement/Stiffness method). In Geotechnical Engineering, effective stress σ\' = σ - u (Terzaghi principle) controls soil shear strength, governed by the Mohr-Coulomb criterion: τ_f = c\' + σ\' * tan(φ\'). Consolidation settlement follows Terzaghi\'s 1D consolidation theory: S_c = [C_c * H_0 / (1 + e_0)] * log10((σ\'_0 + Δσ\') / σ\'_0). In Environmental Engineering, Biochemical Oxygen Demand (BOD) kinetics obey first-order decay: BOD_t = L_0 * (1 - e^(-k*t)).',
    tasks: ['Calculate static and kinematic indeterminacy for multi-story rigid jointed frames', 'Compute primary consolidation settlement for normally consolidated clay strata', 'Design singly and doubly reinforced rectangular concrete beams using limit state methods'],
    prompt: 'According to Terzaghi\'s principle of effective stress in saturated soils, what governs the shear strength and volume change of soil skeleton?',
    options: [
      'Effective stress σ\', which equals total stress σ minus pore water pressure u',
      'Total stress σ alone, regardless of the hydrostatic pore water pressure',
      'Pore water pressure u alone, because water transmits shearing stress through friction',
      'The atmospheric overburden pressure at the ground surface'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'Terzaghi\'s principle states that all measurable effects of a change of stress, such as compression and change of shearing resistance, are exclusively due to changes in effective stress σ\' = σ - u.',
    reasons: [
      'Correct: Shear resistance is generated by intergranular contact stress, defined as σ\' = σ - u.',
      'Incorrect: Total stress includes pore pressure, which does not transmit shear forces.',
      'Incorrect: Static water cannot sustain shear stress; pore pressure acts equally in all directions.',
      'Incorrect: Surface pressure alone does not reflect internal effective stress distribution.'
    ]
  },
  {
    code: 'GATE-IN',
    name: 'Instrumentation Engineering',
    title: 'Transducers, Industrial Instrumentation, and Biomedical Signals',
    overview: 'Measurement error analysis, bridge circuits, piezoelectric sensors, and optical instrumentation.',
    content: 'GATE Instrumentation Engineering focuses on high-precision measurement, signal conditioning, and process control. Transducers convert physical quantities into measurable electrical outputs: resistive strain gauges obey gauge factor GF = (ΔR/R) / (ΔL/L) = 1 + 2ν + (Δρ/ρ)/ε. Wheatstone bridge circuits optimize sensitivity and compensate for temperature drift using half-bridge and full-bridge push-pull configurations. Piezoelectric transducers generate surface charge Q = d * F in response to dynamic force; their equivalent electrical model consists of a charge generator in parallel with capacitance C_p and leakage resistance R_p, yielding high-pass frequency response characteristics.',
    tasks: ['Calculate voltage output and temperature compensation of an active full Wheatstone bridge', 'Determine low-frequency cutoff of a piezoelectric sensor and charge amplifier circuit', 'Model open-loop frequency response of proportional-integral-derivative controllers'],
    prompt: 'Why are piezoelectric transducers inherently unsuitable for measuring static forces or non-varying pressures?',
    options: [
      'The generated electrical charge leaks away through internal and external input resistance over time',
      'The piezoelectric material melts when exposed to continuous non-alternating mechanical pressure',
      'Static mechanical stress reverses the crystalline dipole orientation and permanently demagnetizes the sensor',
      'The gauge factor drops to negative values whenever the applied strain rate becomes zero'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'Piezoelectric crystals act as charge generators with parallel resistance and capacitance. Under static conditions, the generated charge dissipates through leakage resistance, dropping output voltage to zero.',
    reasons: [
      'Correct: Leakage through the finite insulation and amplifier input resistance dissipates static charge, restricting usage to dynamic measurements.',
      'Incorrect: Static force does not generate thermal energy capable of melting piezoelectric crystals.',
      'Incorrect: Mechanical stress does not demagnetize crystals; piezoelectricity is dielectric/electrostatic, not ferromagnetic.',
      'Incorrect: The piezoelectric coefficient remains constant, but the charge leaks away.'
    ]
  },
  {
    code: 'GATE-CH',
    name: 'Chemical Engineering',
    title: 'Transport Phenomena, Thermodynamics, and Reaction Engineering',
    overview: 'Momentum, heat, and mass transfer analogies, chemical reaction equilibrium, and separation processes.',
    content: 'GATE Chemical Engineering covers transport phenomena, chemical thermodynamics, and unit operations. Mass transfer across phase boundaries is modeled via film, penetration, and surface renewal theories. The McCabe-Thiele method determines the theoretical number of equilibrium stages for binary distillation using operating lines and the feed q-line: y = (q/(q-1))*x - x_F/(q-1). In Chemical Reaction Engineering, ideal reactor performance equations relate space time τ to conversion X: for a CSTR, τ = C_A0 * X_A / (-r_A); for a PFR, τ = C_A0 * ∫ (dX_A / -r_A). Non-ideal flow is quantified via Residence Time Distribution (RTD) E(t) functions and dispersion models.',
    tasks: ['Determine minimum reflux ratio and number of theoretical stages on a McCabe-Thiele diagram', 'Calculate conversion in isothermal CSTR and PFR systems for second-order kinetics', 'Evaluate overall heat transfer coefficients with internal and external fouling resistances'],
    prompt: 'In the McCabe-Thiele method for binary distillation, what is the slope of the feed line (q-line) for a feed entering as a saturated liquid (boiling point liquid)?',
    options: [
      'The slope is infinite (a vertical line at x = x_F)',
      'The slope is zero (a horizontal line at y = x_F)',
      'The slope is strictly negative and equals -1',
      'The slope equals the operating reflux ratio R / (R + 1)'
    ],
    correct: 0,
    difficulty: 3,
    explanation: 'For a saturated liquid feed, q = 1. The slope of the q-line is q / (q - 1) = 1 / 0 = infinity, which represents a vertical line passing through x = x_F on the 45° diagonal.',
    reasons: [
      'Correct: Saturated liquid has q = 1, giving slope = q / (q - 1) = infinity (vertical line).',
      'Incorrect: A horizontal line (slope = 0) represents a saturated vapor feed where q = 0.',
      'Incorrect: Negative slope occurs for subcooled liquid feeds where q > 1.',
      'Incorrect: R / (R + 1) is the slope of the rectifying section operating line, not the feed line.'
    ]
  },
  {
    code: 'GATE-BT',
    name: 'Biotechnology',
    title: 'Bioprocess Engineering, Molecular Biology, and Recombinant DNA',
    overview: 'Enzyme kinetics, bioreactor scale-up, genetic cloning, and downstream protein purification.',
    content: 'GATE Biotechnology spans molecular genetics, microbial biochemistry, and bioprocess engineering. In Enzyme Kinetics, the Michaelis-Menten equation v = (V_max * [S]) / (K_m + [S]) models substrate reaction rates; K_m represents the substrate concentration at which velocity is half V_max. Competitive inhibition increases apparent K_m without altering V_max; non-competitive inhibition decreases V_max without changing K_m. In Bioprocess Engineering, microbial growth follows Monod kinetics: μ = μ_max * S / (K_s + S). Downstream processing evaluates cell lysis, ultrafiltration, chromatography (ion exchange, hydrophobic interaction, affinity), and crystallization.',
    tasks: ['Linearize enzyme kinetic data using Lineweaver-Burk and Eadie-Hofstee plots', 'Calculate volumetric oxygen mass transfer coefficient (k_L*a) in stirred-tank bioreactors', 'Design restriction enzyme digestion maps for plasmid cloning and expression vectors'],
    prompt: 'In enzyme kinetics, how does the addition of a reversible competitive inhibitor affect the Michaelis constant K_m and maximum reaction velocity V_max?',
    options: [
      'Apparent K_m increases while V_max remains unchanged',
      'Both apparent K_m and V_max decrease in equal proportion',
      'V_max decreases significantly while K_m remains strictly constant',
      'Apparent K_m decreases while V_max doubles'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'A competitive inhibitor competes directly with substrate for the enzyme active site. High substrate concentrations outcompete the inhibitor, so V_max is preserved, but more substrate is required to reach half V_max, increasing apparent K_m.',
    reasons: [
      'Correct: Competitive inhibitors increase apparent K_m (K_m_app = K_m * (1 + [I]/K_i)) without affecting V_max.',
      'Incorrect: Decreasing both K_m and V_max describes uncompetitive inhibition.',
      'Incorrect: Decreasing V_max while keeping K_m constant describes pure non-competitive inhibition.',
      'Incorrect: K_m never decreases in competitive inhibition.'
    ]
  },
  {
    code: 'GATE-PH',
    name: 'Physics',
    title: 'Quantum Mechanics, Electrodynamics, and Statistical Physics',
    overview: 'Schrodinger equation, perturbation theory, Maxwell equations, and Fermi-Dirac distributions.',
    content: 'GATE Physics evaluates graduate-level mathematical physics, quantum mechanics, and electrodynamics. In Quantum Mechanics, observables correspond to Hermitian operators; non-commuting operators obey the generalized uncertainty principle ΔA * ΔB >= (1/2)*|<[A, B]>|. The one-dimensional infinite potential well yields stationary states ψ_n(x) = √(2/a) * sin(n*π*x/a) with quantized energy levels E_n = (n^2*π^2*ħ^2) / (2*m*a^2). In Electrodynamics, Maxwell\'s equations in vacuum predict electromagnetic wave propagation at speed c = 1 / √(μ_0 * ε_0). In Statistical Mechanics, particles follow Maxwell-Boltzmann (distinguishable), Bose-Einstein (indistinguishable bosons with integer spin), or Fermi-Dirac (indistinguishable fermions with half-integer spin) distributions.',
    tasks: ['Calculate energy eigenvalue shifts using non-degenerate first-order perturbation theory', 'Evaluate transmission coefficients for quantum rectangular barrier tunneling', 'Determine Fermi energy and density of states for 2D and 3D electron gases'],
    prompt: 'For a particle of mass m trapped in a one-dimensional infinite square well of width a, how does the energy of the nth quantum level scale with the quantum number n and well width a?',
    options: [
      'Proportional to n^2 and inversely proportional to a^2',
      'Proportional to n and inversely proportional to a',
      'Proportional to n^2 and directly proportional to a',
      'Independent of n and inversely proportional to a^3'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'Energy eigenvalues for an infinite potential well are E_n = (n^2 * h^2) / (8 * m * a^2) = (n^2 * π^2 * ħ^2) / (2 * m * a^2). Thus E_n ∝ n^2 / a^2.',
    reasons: [
      'Correct: E_n scales directly with n^2 and inversely with a^2.',
      'Incorrect: Linear scaling with n describes the harmonic oscillator, not an infinite square well.',
      'Incorrect: Energy decreases as well width expands, so it is inversely, not directly, proportional to a.',
      'Incorrect: Energy depends quadratically on quantum number n.'
    ]
  },
  {
    code: 'GATE-MA',
    name: 'Mathematics',
    title: 'Linear Algebra, Real & Complex Analysis, and Differential Equations',
    overview: 'Banach spaces, residue calculus, contour integration, and partial differential equations.',
    content: 'GATE Mathematics covers foundational and advanced pure and applied mathematics. In Complex Analysis, holomorphic functions satisfy the Cauchy-Riemann equations: ∂u/∂x = ∂v/∂y and ∂u/∂y = -∂v/∂x. Cauchy\'s Residue Theorem states that ∮ f(z) dz = 2πi * Σ Res(f, z_k) for singularities enclosed within a simple closed contour. In Real Analysis, metric spaces assess compactness (Heine-Borel: closed and bounded in R^n) and completeness. In Functional Analysis, Banach spaces (complete normed spaces) and Hilbert spaces (complete inner product spaces) frame operator theory. In Ordinary Differential Equations, Sturm-Liouville boundary value problems generate orthogonal eigenfunctions with real eigenvalues.',
    tasks: ['Evaluate real improper integrals using contour integration and residue calculus', 'Determine convergence radii for complex power series using ratio and root tests', 'Classify second-order linear partial differential equations as elliptic, parabolic, or hyperbolic'],
    prompt: 'If f(z) = u(x, y) + i*v(x, y) is an analytic complex function in an open domain D, what differential equation must the real component u(x, y) satisfy?',
    options: [
      'Laplace\'s equation: ∂^2u/∂x^2 + ∂^2u/∂y^2 = 0 (harmonic function)',
      'Wave equation: ∂^2u/∂x^2 - ∂^2u/∂y^2 = 0',
      'Diffusion equation: ∂u/∂x = ∂^2u/∂y^2',
      'Helmholtz equation: ∂^2u/∂x^2 + ∂^2u/∂y^2 + k^2*u = 0'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'From the Cauchy-Riemann equations, differentiating ∂u/∂x = ∂v/∂y with respect to x and ∂u/∂y = -∂v/∂x with respect to y yields ∂^2u/∂x^2 + ∂^2u/∂y^2 = 0, proving u is harmonic.',
    reasons: [
      'Correct: Differentiating the Cauchy-Riemann equations confirms that both u and v satisfy Laplace\'s equation and are harmonic.',
      'Incorrect: The wave equation has a minus sign, whereas Laplace\'s equation is the sum of second partial derivatives.',
      'Incorrect: The diffusion equation involves first-order time/spatial derivatives.',
      'Incorrect: The Helmholtz equation contains a non-zero eigenvalue term k^2*u.'
    ]
  },
  {
    code: 'GATE-ST',
    name: 'Statistics',
    title: 'Probability Theory, Statistical Inference, and Stochastic Processes',
    overview: 'Maximum likelihood estimation, hypothesis testing, Neyman-Pearson lemma, and Markov chains.',
    content: 'GATE Statistics covers mathematical statistics, statistical inference, and stochastic modeling. In Probability Theory, characteristic functions uniquely determine probability distributions; the Central Limit Theorem establishes asymptotic normality for sums of i.i.d. random variables with finite variance. In Estimation Theory, Minimum Variance Unbiased Estimators (MVUE) achieve the Cramer-Rao Lower Bound: Var(T) >= 1 / I(θ), where I(θ) is Fisher Information. In Hypothesis Testing, the Neyman-Pearson Lemma constructs the Most Powerful (MP) test for simple null against simple alternative hypotheses via likelihood ratio thresholding: L(x; θ_1) / L(x; θ_0) >= k. Markov chains are analyzed via transition probability matrices, stationary distributions π = π*P, and recurrence/transience.',
    tasks: ['Compute Fisher Information and Cramer-Rao lower bounds for parametric families', 'Construct uniformly most powerful tests using monotone likelihood ratio properties', 'Determine stationary probability distributions for discrete-time Markov chains'],
    prompt: 'According to the Cramer-Rao inequality, what is the lower bound on the variance of an unbiased estimator T of a scalar parameter θ from a sample of n independent observations?',
    options: [
      'The reciprocal of the Fisher Information: 1 / [n * I(θ)]',
      'The sample variance divided by the square root of n',
      'The parameter value θ multiplied by the sample size n',
      'Zero, because an ideal unbiased estimator can have zero variance'
    ],
    correct: 0,
    difficulty: 3,
    explanation: 'The Cramer-Rao Lower Bound states that for any unbiased estimator T of θ, Var(T) >= 1 / I_n(θ) = 1 / [n * I(θ)], where I(θ) is the Fisher information in a single observation.',
    reasons: [
      'Correct: Cramer-Rao sets the theoretical lower bound as the inverse of total Fisher Information: 1 / (n * I(θ)).',
      'Incorrect: s / √n is the standard error of the mean, not the Cramer-Rao theoretical lower bound.',
      'Incorrect: Variance bounds are independent of raw parameter magnitude multiplication.',
      'Incorrect: Variance can only be zero for degenerate deterministic constants, not random variables.'
    ]
  },
  {
    code: 'GATE-AE',
    name: 'Aerospace Engineering',
    title: 'Aerodynamics, Flight Mechanics, Propulsion, and Structures',
    overview: 'Incompressible potential flow, shock waves, aircraft trim, gas turbine engines, and thin-walled structures.',
    content: 'GATE Aerospace Engineering spans aerodynamics, propulsion, aircraft structures, and flight mechanics. In Aerodynamics, thin airfoil theory yields lift coefficient C_L = 2π * (α - α_0) with aerodynamic center located at the quarter-chord (c/4). In Compressible Flow, supersonic flow past wedges generates oblique shocks governed by the θ-β-M relation; normal shocks cause discontinuous jumps in pressure and temperature while total pressure decreases due to entropy generation. In Propulsion, turbojet thrust T = m_dot * (V_exit - V_flight) + (P_exit - P_ambient)*A_exit. In Flight Mechanics, longitudinal static stability requires pitching moment derivative C_m_alpha < 0 with center of gravity located ahead of the neutral point.',
    tasks: ['Calculate pressure ratio and Mach number behind oblique and normal shock waves', 'Determine neutral point location and static margin for longitudinal aircraft stability', 'Analyze shear flow distributions in thin-walled single-cell aircraft wing boxes'],
    prompt: 'For an aircraft to possess longitudinal static stability in stick-fixed flight, what condition must be satisfied by the pitching moment derivative C_m_alpha?',
    options: [
      'C_m_alpha must be strictly negative (C_m_alpha < 0)',
      'C_m_alpha must be strictly positive (C_m_alpha > 0)',
      'C_m_alpha must be exactly equal to zero at all flight speeds',
      'C_m_alpha must equal the lift-curve slope divided by aspect ratio'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'Longitudinal static stability requires a restoring moment when disturbed in pitch. If angle of attack α increases (+Δα), pitching moment must decrease (-ΔC_m) to pitch the nose down, requiring C_m_alpha < 0.',
    reasons: [
      'Correct: Negative slope (C_m_alpha < 0) provides a restoring pitching moment opposing angular disturbances.',
      'Incorrect: Positive slope creates divergence where nose-up disturbances induce further nose-up pitch.',
      'Incorrect: Zero slope indicates neutral stability without restoring forces.',
      'Incorrect: The lift-curve slope is positive; equating C_m_alpha to it would produce an unstable aircraft.'
    ]
  },
  {
    code: 'GATE-BM',
    name: 'Biomedical Engineering',
    title: 'Bioinstrumentation, Medical Imaging, and Biomechanics',
    overview: 'Biopotential electrodes, ECG/EMG signal processing, CT/MRI physics, and prosthetic biomechanics.',
    content: 'GATE Biomedical Engineering applies engineering principles to medicine and biological systems. In Bioinstrumentation, biopotentials (ECG, EEG, EMG) originate from ionic transport across cell membranes governed by the Nernst and Goldman-Hodgkin-Katz equations. Instrumentation amplifiers feature high Common Mode Rejection Ratio (CMRR >= 100 dB) and high input impedance to eliminate 50/60 Hz power-line interference. Medical Imaging covers X-ray computed tomography (CT: Radon transform and filtered backprojection), magnetic resonance imaging (MRI: Larmor precession ω_0 = γ*B_0, RF excitation, T1 spin-lattice and T2 spin-spin relaxation), and ultrasound Doppler imaging. Biomechanics examines viscoelastic properties of bones, ligaments, and prosthetics.',
    tasks: ['Calculate Nernst equilibrium potentials for sodium, potassium, and chloride ions', 'Design multi-stage active notch filters to suppress 50 Hz powerline interference in ECG signals', 'Calculate Larmor precession frequency of hydrogen protons in 1.5T and 3.0T MRI magnetic fields'],
    prompt: 'In clinical biopotential recording (such as ECG acquisition), why is an instrumentation amplifier with an extremely high Common-Mode Rejection Ratio (CMRR) required?',
    options: [
      'To reject large 50/60 Hz power-line interference voltages present equally on both electrode leads',
      'To convert analog ionic physiological potentials directly into digital optical transmissions',
      'To accelerate the biochemical reaction rate at the skin-electrode conductive interface',
      'To eliminate the requirement for differential electrode placement across cardiac vectors'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'Electrode leads act as antennas picking up environmental 50/60 Hz electromagnetic fields as common-mode voltage. High CMRR amplifies the tiny differential cardiac voltage while rejecting the large common-mode noise.',
    reasons: [
      'Correct: High CMRR rejects common-mode interference from mains power lines while amplifying minute differential biopotentials.',
      'Incorrect: Amplifiers amplify analog signals; analog-to-digital conversion requires an ADC, not high CMRR.',
      'Incorrect: CMRR is an electrical circuit specification that does not affect interfacial chemical reactions.',
      'Incorrect: Differential placement is the physical mechanism that creates the differential signal being measured.'
    ]
  },
  {
    code: 'GATE-MN',
    name: 'Mining Engineering',
    title: 'Mine Planning, Geomechanics, and Underground Ventilation',
    overview: 'Rock mass classification, surface and underground mining methods, blast design, and ventilation networks.',
    content: 'GATE Mining Engineering addresses geomechanics, mineral extraction, and environmental safety. In Rock Mechanics, rock mass quality is quantified via RQD, Bieniawski\'s RMR, and Barton\'s Q-system. Underground openings induce stress concentrations: Kirsch equations calculate radial, tangential, and shear stresses around circular tunnels in hydrostatic stress fields (tangential stress at sidewall reaches 2*p). Mine Ventilation utilizes Atkinson\'s equation for pressure loss: P = (k * L * O * Q^2) / A^3 = R * Q^2, where k is friction factor, O is perimeter, A is area, and R is mine airway resistance. Mine fans operating in series increase pressure, while fans in parallel increase volumetric airflow.',
    tasks: ['Calculate Atkinson airway resistance and required fan pressure for split ventilation networks', 'Determine stress concentration factors around deep circular shafts using Kirsch equations', 'Design blasting burden, spacing, and powder factor for bench blasting operations'],
    prompt: 'According to Atkinson\'s equation for airflow in underground mine airways, how does airway pressure loss P scale with volumetric airflow rate Q?',
    options: [
      'Pressure loss P is directly proportional to the square of volumetric airflow (P ∝ Q^2)',
      'Pressure loss P is inversely proportional to volumetric airflow (P ∝ 1/Q)',
      'Pressure loss P varies linearly with volumetric airflow (P ∝ Q)',
      'Pressure loss P is independent of airflow velocity and depends only on airway length'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'Atkinson\'s equation states P = R * Q^2, where P is pressure drop, R is airway resistance, and Q is volumetric airflow rate. Pressure loss is quadratic with respect to airflow.',
    reasons: [
      'Correct: Atkinson\'s equation establishes P = R * Q^2, meaning pressure drop scales with the square of flow rate.',
      'Incorrect: Pressure drop increases as flow rate rises, so it cannot be inversely proportional.',
      'Incorrect: Linear dependence applies only to creeping laminar flow; turbulent mine airways exhibit quadratic resistance.',
      'Incorrect: Velocity and volumetric flow are primary drivers of turbulent friction loss.'
    ]
  },
  {
    code: 'GATE-MT',
    name: 'Metallurgical Engineering',
    title: 'Physical Metallurgy, Thermodynamics, and Extractive Metallurgy',
    overview: 'Phase diagrams, TTT/CCT curves, dislocation mechanics, ironmaking, and corrosion kinetics.',
    content: 'GATE Metallurgical Engineering encompasses physical, mechanical, and extractive metallurgy. In Physical Metallurgy, the iron-iron carbide (Fe-Fe3C) phase diagram delineates eutectic (1147°C, 4.3% C: Liquid -> Austenite + Cementite), eutectoid (727°C, 0.76% C: Austenite -> Pearlite), and peritectic (1495°C, 0.16% C) reactions. Time-Temperature-Transformation (TTT) and Continuous Cooling Transformation (CCT) diagrams map kinetic phase evolution into pearlite, bainite, and martensite (diffusionless athermal shear transformation). In Mechanical Metallurgy, strengthening mechanisms include Hall-Petch grain boundary strengthening (σ_y = σ_0 + k_y * d^(-1/2)), solid solution hardening, and precipitation hardening.',
    tasks: ['Calculate phase fractions in two-phase regions using the lever rule on binary phase diagrams', 'Determine critical cooling rates to avoid pearlite and bainite transformation in steel hardening', 'Evaluate Gibbs free energy changes and equilibrium gas compositions using Ellingham diagrams'],
    prompt: 'According to the Hall-Petch equation, how does the yield strength σ_y of a polycrystalline metallic alloy change as average grain diameter d decreases?',
    options: [
      'Yield strength increases in proportion to d^(-1/2)',
      'Yield strength decreases linearly with grain diameter d',
      'Yield strength drops to zero due to grain boundary vacancy diffusion',
      'Yield strength remains constant because slip systems are independent of grain boundaries'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'The Hall-Petch relation is σ_y = σ_0 + k_y * d^(-1/2). Smaller grain size (smaller d) increases total grain boundary area, which obstructs dislocation glide and increases yield strength.',
    reasons: [
      'Correct: Grain refinement strengthens metals according to σ_y = σ_0 + k_y * d^(-1/2).',
      'Incorrect: Yield strength increases rather than decreases as grains become smaller.',
      'Incorrect: Grain boundaries impede dislocation motion, strengthening rather than weakening the material.',
      'Incorrect: Dislocation pile-ups at grain boundaries are the primary physical mechanism of grain boundary strengthening.'
    ]
  },
  {
    code: 'GATE-PE',
    name: 'Petroleum Engineering',
    title: 'Reservoir Engineering, Drilling Engineering, and Well Logging',
    overview: 'Darcy law, material balance equation, drilling hydraulics, and well logging interpretation.',
    content: 'GATE Petroleum Engineering covers exploration, reservoir characterization, and production engineering. In Reservoir Engineering, fluid flow in porous media obeys Darcy\'s Law: q = -(k * A / μ) * (dP/dx). For steady-state radial flow of an incompressible fluid into a wellbore: q = [2π * k * h * (P_e - P_w)] / [μ * ln(r_e / r_w)]. The Material Balance Equation (Havlena-Odeh) quantifies reservoir drive mechanisms (solution gas drive, gas cap drive, water drive). In Drilling Engineering, bottom hole pressure BHP = Hydrostatic Head + Circulating Friction Loss. Well logging utilizes gamma ray (lithology identification), resistivity (hydrocarbon vs water saturation via Archie\'s equation: S_w^n = a*R_w / (φ^m * R_t)), and neutron-density crossplots.',
    tasks: ['Calculate oil recovery and initial oil in place using the Havlena-Odeh material balance equation', 'Determine formation water saturation using Archie\'s empirical saturation relation', 'Calculate hydrostatic pressure and required mud weight to balance formation pore pressure'],
    prompt: 'In Archie\'s equation for well logging interpretation, what is the effect of increasing hydrocarbon saturation (decreasing water saturation S_w) on the deep resistivity log reading R_t?',
    options: [
      'Deep resistivity R_t increases significantly because hydrocarbons are electrically non-conductive',
      'Deep resistivity R_t drops to zero because hydrocarbons conduct electrical current through ions',
      'Deep resistivity R_t remains strictly invariant because resistivity depends only on porosity',
      'Deep resistivity fluctuates randomly due to radioactive decay of carbon isotopes'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'Formation water containing dissolved salts conducts electricity, whereas hydrocarbons are electrical insulators. As hydrocarbon saturation rises (and S_w drops), true formation resistivity R_t increases.',
    reasons: [
      'Correct: Hydrocarbons are electrical insulators; displacing conductive formation brine with hydrocarbons increases formation resistivity R_t.',
      'Incorrect: Hydrocarbons do not conduct electrical current; saline formation water provides electrical conduction.',
      'Incorrect: R_t depends strongly on fluid saturation as well as porosity and water resistivity.',
      'Incorrect: Resistivity tools measure electrical impedance, not radioactive isotope decay.'
    ]
  },
  {
    code: 'GATE-CY',
    name: 'Chemistry',
    title: 'Physical, Inorganic, and Organic Chemistry',
    overview: 'Quantum chemistry, group theory, coordination chemistry, and pericyclic reactions.',
    content: 'GATE Chemistry covers advanced physical, inorganic, and organic chemistry. In Inorganic Chemistry, Crystal Field Theory explains d-orbital splitting in octahedral (Δ_o) and tetrahedral (Δ_t = 4/9 * Δ_o) complexes. High-spin vs low-spin states depend on ligand field strength (spectrochemical series: I- < Br- < Cl- < F- < H2O < NH3 < en < CN- < CO) relative to pairing energy P. In Organic Chemistry, pericyclic reactions (electrocyclic, cycloaddition, sigmatropic) obey the Woodward-Hoffmann rules based on conservation of orbital symmetry under thermal and photochemical conditions. In Physical Chemistry, chemical kinetics investigates transition state theory (Eyring equation: k = (k_B*T/h) * e^(ΔS^‡/R) * e^(-ΔH^‡/RT)) and spectroscopic selection rules.',
    tasks: ['Calculate Crystal Field Stabilization Energy (CFSE) for d^4 to d^7 transition metal complexes', 'Predict stereochemical outcomes of [4+2] Diels-Alder cycloadditions using frontier molecular orbitals', 'Determine symmetry point groups and construct character tables for small molecules'],
    prompt: 'According to the Woodward-Hoffmann rules, under what conditions is the thermal [4+2] cycloaddition (Diels-Alder reaction) symmetry-allowed?',
    options: [
      'It is thermally allowed via a suprafacial-suprafacial orbital interaction',
      'It is thermally forbidden and requires ultraviolet photochemical irradiation',
      'It is thermally allowed only via an antarafacial-antarafacial orbital interaction',
      'It is symmetry-forbidden under all thermal and photochemical conditions'
    ],
    correct: 0,
    difficulty: 3,
    explanation: 'The Diels-Alder reaction involves 4π electrons from the diene and 2π electrons from the dienophile (total (4n+2) with n=1). For (4n+2) systems, thermal reactions are symmetry-allowed with suprafacial-suprafacial orbital overlap.',
    reasons: [
      'Correct: (4n+2) thermal pericyclic cycloadditions proceed smoothly through suprafacial-suprafacial orbital symmetry matching.',
      'Incorrect: Diels-Alder is thermally allowed and does not require photochemical excitation.',
      'Incorrect: Antarafacial overlap on both components is geometrically impossible for small rings and not required.',
      'Incorrect: The reaction is one of the most widely utilized allowed transformations in synthetic organic chemistry.'
    ]
  },
  {
    code: 'GATE-PI',
    name: 'Production and Industrial Engineering',
    title: 'Manufacturing Processes, Operations Research, and Supply Chain',
    overview: 'Casting, forming, CNC machining, linear programming, inventory control, and queuing theory.',
    content: 'GATE Production and Industrial Engineering integrates manufacturing engineering with operations research. In Manufacturing, metal casting solidification time obeys Chvorinov\'s Rule: t = B * (V / A)^n, where n ≈ 2. Risers are designed to have larger solidification times than the casting (t_riser > t_casting). In Operations Research, linear programming problems are solved via the Simplex method and duality theorems. In Inventory Management, the Economic Order Quantity (EOQ) balances holding costs with ordering costs: EOQ = √[(2 * D * C_o) / C_h]. Total annual cost curve exhibits a minimum where annual ordering cost equals annual holding cost.',
    tasks: ['Calculate optimum riser dimensions using Chvorinov\'s solidification rule and modulus method', 'Formulate and solve dual linear programming models using the simplex algorithm', 'Calculate economic order quantity and reorder points with stochastic lead time demand'],
    prompt: 'In the classic Economic Order Quantity (EOQ) inventory model with constant demand, what is the relationship between total annual ordering cost and total annual holding cost at the optimal order quantity?',
    options: [
      'Total annual ordering cost is exactly equal to total annual holding cost',
      'Total annual ordering cost is double the total annual holding cost',
      'Total annual holding cost drops to zero because stock is replenished instantaneously',
      'Total annual ordering cost must be strictly greater than total annual purchasing cost'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'In the basic EOQ model, Annual Ordering Cost = (D/Q)*Co and Annual Holding Cost = (Q/2)*Ch. Setting derivatives to zero reveals that at EOQ = √(2DCo/Ch), Annual Ordering Cost = Annual Holding Cost.',
    reasons: [
      'Correct: At the economic order quantity, the ordering cost curve intersects the holding cost curve, making them equal.',
      'Incorrect: The costs are equal at optimality; one is not double the other.',
      'Incorrect: Holding cost is positive because average inventory is Q/2.',
      'Incorrect: Ordering cost is independent of unit purchasing price in the basic model.'
    ]
  },
  {
    code: 'GATE-TF',
    name: 'Textile Engineering and Fibre Science',
    title: 'Polymer & Fibre Science, Yarn Manufacture, and Fabric Formation',
    overview: 'Natural and synthetic fibers, spinning technology, weaving mechanics, and chemical wet processing.',
    content: 'GATE Textile Engineering covers fiber polymer chemistry, yarn spinning, fabric weaving/knitting, and chemical finishing. Fiber structure is evaluated by degree of polymerization, crystallinity, and orientation (measured via X-ray diffraction and birefringence). Yarn production assesses carding (drafting and fiber individualization), combing (removal of short fibers), and ring spinning (twist insertion and package winding). Twist multiplier TM = Twist per Inch / √Count dictates yarn tensile strength and handling properties. Weaving mechanics evaluates shedding, picking, and beat-up kinematics on shuttleless looms (air-jet, rapier, projectile).',
    tasks: ['Calculate yarn count conversions across direct (Tex, Denier) and indirect (Ne, Nm) systems', 'Determine twist multiplier and theoretical spinning production rates on ring frames', 'Analyze loom timing diagrams and kinematics of cam and dobby shedding mechanisms'],
    prompt: 'In direct yarn numbering systems (such as Tex and Denier), what does a higher numerical count indicate about the yarn?',
    options: [
      'The yarn is heavier and thicker (greater mass per unit length)',
      'The yarn is finer and thinner (greater length per unit mass)',
      'The yarn contains more individual twist insertions per meter',
      'The yarn is produced exclusively from synthetic polyester filaments'
    ],
    correct: 0,
    difficulty: 1,
    explanation: 'Direct yarn systems measure weight per unit length (Tex = grams/1,000m; Denier = grams/9,000m). Therefore, higher numerical values indicate heavier, coarser, and thicker yarns.',
    reasons: [
      'Correct: In direct numbering systems, count represents mass per unit length, so higher count indicates coarser/thicker yarn.',
      'Incorrect: Finer yarn corresponds to higher count in indirect systems (e.g. English cotton count Ne), not direct systems.',
      'Incorrect: Count measures linear density, not twist insertion.',
      'Incorrect: Direct systems apply equally to natural and synthetic fibers.'
    ]
  },
  {
    code: 'GATE-ES',
    name: 'Environmental Science and Engineering',
    title: 'Water & Wastewater Treatment, Air Pollution, and Environmental Chemistry',
    overview: 'Biological waste treatment, air dispersion modeling, hazardous waste remediation, and environmental impact.',
    content: 'GATE Environmental Science and Engineering covers ecological chemistry, water treatment, air quality modeling, and waste management. In Wastewater Engineering, the activated sludge process balances microbial growth and substrate utilization: solids retention time (sludge age) θ_c = V * X / (Q_w * X_r). In Air Pollution, the Gaussian Plume Model predicts ground-level pollutant concentrations downwind from elevated point sources: C(x, y, 0) = [Q / (π * u * σ_y * σ_z)] * exp[-y^2 / (2*σ_y^2)] * exp[-H^2 / (2*σ_z^2)], where H is effective stack height. Environmental Chemistry evaluates carbonate equilibrium, alkalinity, and heavy metal speciation.',
    tasks: ['Design secondary clarifier surface overflow rate and activated sludge recirculation ratios', 'Calculate downwind ground-level pollutant concentrations using Gaussian plume dispersion equations', 'Determine carbonate species distribution and total alkalinity across variable pH ranges'],
    prompt: 'In the Gaussian plume model for air pollutant dispersion, what effect does doubling the effective stack height H have on the maximum ground-level pollutant concentration?',
    options: [
      'It significantly decreases the maximum ground-level concentration because concentration scales inversely with H^2',
      'It doubles the maximum ground-level concentration due to higher thermal plume buoyancy',
      'It shifts the location of maximum concentration closer to the base of the emission stack',
      'It has no effect on ground-level concentrations because pollutants disperse horizontally only'
    ],
    correct: 0,
    difficulty: 3,
    explanation: 'In the Gaussian plume equation, the maximum ground-level concentration is inversely proportional to the square of effective stack height (C_max ∝ 1/H^2). Doubling H cuts peak concentration to roughly one-fourth.',
    reasons: [
      'Correct: Peak ground-level concentration scales inversely with H^2, so raising stack height dramatically lowers maximum ground exposure.',
      'Incorrect: Higher stacks reduce ground concentrations; they do not increase them.',
      'Incorrect: Increasing stack height pushes the peak concentration point further downwind, not closer to the base.',
      'Incorrect: Vertical dispersion is a primary mechanism in atmospheric mixing.'
    ]
  },
  {
    code: 'GATE-EY',
    name: 'Ecology and Evolution',
    title: 'Population Ecology, Evolutionary Biology, and Behavioral Ecology',
    overview: 'Natural selection, population dynamics, community interactions, and phylogenetic inference.',
    content: 'GATE Ecology and Evolution covers population dynamics, evolutionary genetics, and ecosystem ecology. In Evolutionary Biology, the Hardy-Weinberg equilibrium (p^2 + 2pq + q^2 = 1) describes non-evolving populations under conditions of random mating, infinite population size, and absence of mutation, migration, and natural selection. In Population Ecology, growth models transition from exponential (dN/dt = r*N) to logistic (dN/dt = r*N*(1 - N/K)), where K is environmental carrying capacity. Species interactions are modeled via Lotka-Volterra competition and predator-prey equations. In Community Ecology, biodiversity is evaluated using Shannon-Wiener and Simpson diversity indices.',
    tasks: ['Calculate allele and genotype frequencies from phenotypic data under Hardy-Weinberg assumptions', 'Determine equilibrium population densities in Lotka-Volterra two-species competition models', 'Construct phylogenetic trees using maximum parsimony and distance matrix methods'],
    prompt: 'Under the Hardy-Weinberg principle, if a population is in genetic equilibrium and the frequency of a recessive allele a is 0.3, what is the expected frequency of heterozygous carriers (Aa) in the population?',
    options: [
      '0.42 (or 42%)',
      '0.09 (or 9%)',
      '0.49 (or 49%)',
      '0.21 (or 21%)'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'Given q = 0.3, the dominant allele frequency p = 1 - q = 1 - 0.3 = 0.7. The frequency of heterozygous carriers is 2 * p * q = 2 * 0.7 * 0.3 = 0.42.',
    reasons: [
      'Correct: Heterozygote frequency = 2*p*q = 2 * (1 - 0.3) * 0.3 = 2 * 0.7 * 0.3 = 0.42.',
      'Incorrect: 0.09 is the homozygous recessive frequency (q^2 = 0.3^2).',
      'Incorrect: 0.49 is the homozygous dominant frequency (p^2 = 0.7^2).',
      'Incorrect: 0.21 is p * q, omitting the factor of 2.'
    ]
  },
  {
    code: 'GATE-GE',
    name: 'Geomatics Engineering',
    title: 'Geodesy, Remote Sensing, GNSS, and GIS',
    overview: 'Coordinate systems, photogrammetry, satellite positioning, raster/vector spatial analysis.',
    content: 'GATE Geomatics Engineering encompasses spatial data science, satellite surveying, and remote sensing. Geodesy defines Earth reference surfaces: geoid (equipotential gravity surface), reference ellipsoid (mathematical approximation), and orthometric height H = h - N, where h is ellipsoidal height and N is geoidal undulation. In Global Navigation Satellite Systems (GNSS/GPS), positioning resolves pseudo-range equations from at least four satellites to determine 3D coordinates (X, Y, Z) and receiver clock bias (Δt). Remote Sensing evaluates spectral reflectance curves, Normalized Difference Vegetation Index (NDVI = (NIR - Red) / (NIR + Red)), and spatial/spectral/radiometric resolutions.',
    tasks: ['Calculate orthometric height from ellipsoidal height and geoid undulation data', 'Compute Normalized Difference Vegetation Index (NDVI) from multispectral satellite bands', 'Perform spatial network analysis and buffer overlay operations in vector GIS'],
    prompt: 'Why are signals from a minimum of four GNSS (GPS) satellites required to determine an unambiguous user position on Earth?',
    options: [
      'To solve for four mathematical unknowns: three spatial coordinates (X, Y, Z) and receiver clock offset (Δt)',
      'To provide backup redundancy in case two satellites experience orbital eclipse',
      'To verify satellite transmission frequency against ionospheric Doppler broadening',
      'To establish separate communication links for voice, telemetry, video, and differential data'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'Receiver clocks use inexpensive quartz oscillators that are not synchronized with atomic satellite clocks. Thus, four satellites are required to solve for four unknowns: X, Y, Z, and receiver clock bias Δt.',
    reasons: [
      'Correct: Four pseudorange equations are mathematically required to resolve three spatial dimensions (X, Y, Z) plus the receiver clock bias (Δt).',
      'Incorrect: Redundancy improves dilution of precision (DOP), but four is the absolute mathematical minimum.',
      'Incorrect: Ionospheric delay is modeled or dual-frequency corrected, but does not dictate the four-satellite geometric minimum.',
      'Incorrect: GNSS is a one-way ranging signal, not a multi-media communication channel.'
    ]
  },
  {
    code: 'GATE-GG',
    name: 'Geology and Geophysics',
    title: 'Structural Geology, Mineralogy, and Applied Geophysics',
    overview: 'Plate tectonics, petrology, seismic reflection/refraction, and gravity/magnetic exploration.',
    content: 'GATE Geology and Geophysics covers Earth interior processes, mineralogy, and exploration geophysics. In Structural Geology, rock deformation produces folds, faults (normal, reverse, strike-slip), and shear zones described by strike, dip angle, and dip direction. In Geophysics, seismic wave propagation distinguishes body waves (P-waves: compressional longitudinal, S-waves: shear transverse, cannot propagate through liquids) from surface waves (Rayleigh, Love). Snell\'s Law governs seismic refraction: sin(i) / v_1 = sin(r) / v_2; at critical incidence i_c = arcsin(v_1 / v_2), refracted waves travel along the interface as head waves. Gravity and magnetic methods evaluate subsurface density and magnetic susceptibility contrasts.',
    tasks: ['Calculate critical distance and refractor depth from seismic refraction travel-time curves', 'Determine mineral chemical formulas from electron microprobe oxide weight percentages', 'Analyze Bouguer gravity anomalies to delineate subsurface sedimentary basins and intrusions'],
    prompt: 'Why do seismic S-waves (secondary shear waves) fail to propagate through Earth\'s liquid outer core?',
    options: [
      'Liquids have zero shear modulus (rigidity μ = 0), preventing shear wave propagation',
      'The density of the outer core drops to zero, absorbing all kinetic wave energy',
      'The temperature of the outer core exceeds the Curie temperature of seismic waves',
      'S-waves are converted entirely into electromagnetic radiation at the mantle-core boundary'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'S-wave velocity is v_s = √(μ / ρ). Because liquids have zero shear modulus (rigidity μ = 0), shear waves cannot propagate through liquid media, creating the S-wave shadow zone beyond 103° from an earthquake epicenter.',
    reasons: [
      'Correct: Fluid shear modulus is zero (μ = 0), making shear wave propagation mechanically impossible.',
      'Incorrect: The outer core is dense liquid iron-nickel alloy; its density is very high (~10-12 g/cm^3).',
      'Incorrect: Curie temperature relates to ferromagnetism, not mechanical seismic wave propagation.',
      'Incorrect: Mechanical waves do not convert into electromagnetic waves at planetary interfaces.'
    ]
  },
  {
    code: 'GATE-AR',
    name: 'Architecture and Planning',
    title: 'Architectural Design, Urban Planning, and Sustainable Building',
    overview: 'History of architecture, climate-responsive design, zoning bylaws, and structural systems.',
    content: 'GATE Architecture and Planning addresses spatial design, building climatology, and urban planning theory. In Building Climatology, solar geometry (altitude, azimuth angles) informs sunpath diagrams, solar heat gain coefficients (SHGC), and passive shading devices (horizontal overhangs for south-facing facades, vertical fins for east/west facades). Building bylaws regulate development via Floor Space Index (FSI) or Floor Area Ratio (FAR = Total Built-up Area / Plot Area). In Urban Planning, theories encompass Howard\'s Garden City, Burgess\'s Concentric Zone Model, Hoyt\'s Sector Model, and transit-oriented development (TOD).',
    tasks: ['Calculate solar altitude and azimuth angles to size horizontal shading overhangs', 'Compute permissible built-up area and ground coverage from FAR and zoning regulations', 'Evaluate daylight factor and reverberation time (Sabine formula) for auditorium spaces'],
    prompt: 'In passive solar architecture in the Northern Hemisphere, which type of shading device is most effective for controlling direct solar radiation on south-facing windows during summer?',
    options: [
      'Fixed horizontal overhangs or louvers located above the window',
      'Vertical fins oriented perpendicular to the exterior wall',
      'Dark-tinted absorbent paint applied to internal window sills',
      'Solid opaque walls without any glazed fenestration openings'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'In the Northern Hemisphere, the midday summer sun on south-facing facades is high in the sky (high solar altitude). A horizontal overhang effectively blocks high-angle summer sun while allowing low-angle winter sun to enter.',
    reasons: [
      'Correct: High summer solar altitude on south facades is effectively blocked by horizontal projections.',
      'Incorrect: Vertical fins are suited for low-angle sun on east and west facades, not south facades.',
      'Incorrect: Internal absorption allows heat into the building envelope, causing internal greenhouse overheating.',
      'Incorrect: Eliminating windows destroys daylighting and natural ventilation.'
    ]
  },
  {
    code: 'GATE-AG',
    name: 'Agricultural Engineering',
    title: 'Soil & Water Conservation, Farm Machinery, and Post-Harvest Tech',
    overview: 'Hydrology, watershed management, tractor dynamics, and drying/storage processing.',
    content: 'GATE Agricultural Engineering integrates biological and physical engineering sciences. In Soil and Water Conservation, runoff estimation applies the Rational method: Q = (C * I * A) / 360, and Universal Soil Loss Equation (USLE): A = R * K * L * S * C * P. Irrigation engineering evaluates crop water requirements (evapotranspiration ET_c = K_c * ET_0) and design of pressurized drip/sprinkler systems. In Farm Machinery, tractor mechanics analyzes drawbar pull, wheel slip s = (1 - V_actual / V_theoretical) * 100, and center of gravity stability on slopes. Post-Harvest Technology addresses psychrometric grain drying, thin-layer drying kinetics, and cold chain preservation.',
    tasks: ['Estimate peak watershed runoff discharge using the Rational equation method', 'Calculate tractor wheel slip and drawbar power efficiency under heavy draft loads', 'Determine moisture content on wet and dry basis and psychrometric drying energy requirements'],
    prompt: 'In agricultural soil erosion modeling, what does the Universal Soil Loss Equation (USLE: A = R * K * L * S * C * P) calculate?',
    options: [
      'Long-term average annual soil loss per unit area caused by sheet and rill erosion',
      'The instantaneous volumetric discharge of flash flood waters from a forest watershed',
      'The depth of the groundwater water table beneath agricultural crop root zones',
      'The mechanical compaction resistance of soil beneath heavy tractor drive wheels'
    ],
    correct: 0,
    difficulty: 1,
    explanation: 'The USLE estimates long-term average annual soil loss (A) caused by sheet and rill erosion based on rainfall erosivity (R), soil erodibility (K), slope length and steepness (LS), cover management (C), and support practice (P).',
    reasons: [
      'Correct: USLE models average annual soil loss from rainfall-induced sheet and rill erosion.',
      'Incorrect: Flash flood discharge is estimated using the Rational method or hydrographs, not USLE.',
      'Incorrect: USLE evaluates surface soil erosion, not groundwater hydrology.',
      'Incorrect: Tractor compaction is evaluated using cone penetrometers and bulk density, not USLE.'
    ]
  },
  {
    code: 'GATE-NM',
    name: 'Naval Architecture and Marine Engineering',
    title: 'Ship Hydrostatics, Marine Dynamics, and Ship Structures',
    overview: 'Buoyancy, transverse stability, wave resistance, marine propulsion, and hull structural strength.',
    content: 'GATE Naval Architecture covers ship design, hydrostatics, and marine propulsion. In Ship Hydrostatics, Archimedes\' principle governs displacement (Δ = ρ * ∇). Transverse stability depends on the metacentric height GM = KB + BM - KG, where K is keel, B is center of buoyancy, G is center of gravity, and M is transverse metacenter (BM = I_T / ∇). A positive metacentric height (GM > 0) guarantees initial static stability with righting moment GZ = GM * sin(θ). Ship resistance decomposes into frictional resistance (ITTC line) and wave-making resistance (Froude number Fn = V / √(g*L)). In Marine Propulsion, propeller blade momentum theory evaluates thrust coefficient K_T and advance ratio J.',
    tasks: ['Calculate transverse metacentric height GM and righting lever GZ across heel angles', 'Determine total hull resistance and effective propulsion power using Froude scaling laws', 'Analyze longitudinal bending moments and shear forces for hogging and sagging hull conditions'],
    prompt: 'What condition guarantees that a surface vessel floating in water possesses positive initial static stability against transverse heeling moments?',
    options: [
      'The transverse metacenter M must be located vertically above the center of gravity G (GM > 0)',
      'The center of gravity G must be located at the exact longitudinal center of flotation',
      'The total hull displacement volume must exceed the weight of the displaced liquid by a factor of two',
      'The ship\'s forward operating speed must remain strictly above the critical Froude wave velocity'
    ],
    correct: 0,
    difficulty: 2,
    explanation: 'Initial stability requires a positive metacentric height (GM = KM - KG > 0). When M is above G, small angles of heel produce a righting couple that restores the vessel to the upright position.',
    reasons: [
      'Correct: A positive metacentric height (M above G, GM > 0) generates a positive restoring righting arm GZ = GM * sin(θ).',
      'Incorrect: Longitudinal center alignment controls longitudinal trim, not initial transverse stability.',
      'Incorrect: Archimedes\' principle mandates that displacement weight exactly equals displaced liquid weight.',
      'Incorrect: Static stability is an inherent hydrostatic property evaluated at zero forward speed.'
    ]
  }
];

let created = 0;
for (const b of allGate) {
  const slug = b.code.toLowerCase();
  const course = {
    slug,
    exam: b.code,
    title: `GATE ${b.name}: Complete Examination Curriculum`,
    summary: `Comprehensive objective-aligned preparation for the GATE ${b.name} examination, covering General Aptitude and core syllabus.`,
    description: `A dedicated, rigorous preparation course for the Graduate Aptitude Test in Engineering in ${b.name}. Focuses on fundamental principles, mathematical foundations, and domain problem solving.`,
    modules: [
      {
        title: 'Section I: General Aptitude',
        summary: 'Numerical computation, verbal reasoning, logical deduction, and spatial analysis.',
        lessons: [
          {
            title: `General Aptitude for GATE ${b.code}`,
            overview: `Strategic principles of analytical deduction, quantitative aptitude, and comprehension tailored for GATE ${b.name}.`,
            content: `The General Aptitude section accounts for 15 marks of the 100-mark GATE ${b.name} examination. It tests numerical reasoning (arithmetic progressions, probability, combinatorics, rate equations), verbal accuracy (vocabulary in context, grammar mechanics, passage summarization), and logical analysis (syllogisms, sequence patterns, constraint satisfaction). Because GA questions feature straightforward scoring with fewer non-linear pitfalls than technical papers, achieving near-perfect marks (13-15/15) is vital for attaining a high All India Rank.`,
            est_minutes: 25,
            tasks: [
              `Review high-yield numerical problem solving strategies for GATE ${b.code}`,
              'Practice quantitative reasoning under strict 90-second pacing constraints',
              'Analyze logical consistency in multi-premise deductive statements'
            ],
            questions: []
          }
        ]
      },
      {
        title: `Section II: ${b.title}`,
        summary: b.overview,
        lessons: [
          {
            title: `${b.name}: Core Theory and Analysis`,
            overview: b.overview,
            content: b.content,
            est_minutes: 35,
            tasks: b.tasks,
            questions: [
              {
                prompt: b.prompt,
                options: b.options,
                correct: b.correct,
                difficulty: b.difficulty,
                explanation: b.explanation,
                reasons: b.reasons
              }
            ]
          }
        ]
      }
    ]
  };

  fs.writeFileSync(path.join(COURSES_DIR, `${slug}.json`), JSON.stringify(course, null, 2) + '\n');
  created += 1;
}

console.log(`Successfully generated ${created} unique GATE course files.`);
