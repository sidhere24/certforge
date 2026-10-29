import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CATALOG_PATH = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const COURSES_DIR = path.join(ROOT, 'seed', 'courses');

const cat = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
const existingIds = new Set(cat.map((e) => e.id));

const batch2Exams = [
  {
    id: 'CFA-L1',
    code: 'CFA-L1',
    shortCode: 'CFA-L1',
    name: 'CFA Level 1: Chartered Financial Analyst',
    vendor: 'CFA Institute',
    level: 'Chartered Professional',
    workloadHours: 300,
    passingScore: null,
    description: 'The CFA Institute Level 1 examination: Ethical and Professional Standards, Quantitative Methods, Economics, Financial Statement Analysis, Corporate Issuers, Equity, Fixed Income, Derivatives, Alternative Investments, and Portfolio Management.',
    domains: [
      { name: 'Ethical and Professional Standards', weight: '15%' },
      { name: 'Financial Statement Analysis', weight: '13%' },
      { name: 'Equity Investments', weight: '11%' },
      { name: 'Fixed Income', weight: '11%' },
      { name: 'Quantitative Methods', weight: '8%' },
      { name: 'Economics', weight: '8%' },
      { name: 'Corporate Issuers', weight: '8%' },
      { name: 'Portfolio Management', weight: '8%' },
      { name: 'Derivatives', weight: '5%' },
      { name: 'Alternative Investments', weight: '5%' }
    ],
    status: 'current'
  },
  {
    id: 'CPA-FAR',
    code: 'CPA-FAR',
    shortCode: 'FAR',
    name: 'CPA: Financial Accounting and Reporting',
    vendor: 'AICPA',
    level: 'Professional Licensure',
    workloadHours: 160,
    passingScore: 75,
    description: 'The Uniform CPA Examination Financial Accounting and Reporting (FAR) section: Conceptual Framework, Standard-Setting, Financial Statement Accounts, Transactions, and Local/State Government Accounting.',
    domains: [
      { name: 'Conceptual Framework & Financial Reporting', weight: '25%' },
      { name: 'Select Financial Statement Accounts', weight: '35%' },
      { name: 'Select Transactions', weight: '25%' },
      { name: 'State and Local Governments', weight: '15%' }
    ],
    status: 'current'
  },
  {
    id: 'CPA-AUD',
    code: 'CPA-AUD',
    shortCode: 'AUD',
    name: 'CPA: Auditing and Attestation',
    vendor: 'AICPA',
    level: 'Professional Licensure',
    workloadHours: 140,
    passingScore: 75,
    description: 'The Uniform CPA Examination Auditing and Attestation (AUD) section: Ethics, Professional Responsibilities, Assessing Risk, Performing Procedures, and Forming Conclusions.',
    domains: [
      { name: 'Ethics, Responsibilities, and General Principles', weight: '20%' },
      { name: 'Assessing Risk and Developing a Planned Response', weight: '30%' },
      { name: 'Performing Further Procedures & Obtaining Evidence', weight: '35%' },
      { name: 'Forming Conclusions and Reporting', weight: '15%' }
    ],
    status: 'current'
  },
  {
    id: 'CPA-REG',
    code: 'CPA-REG',
    shortCode: 'REG',
    name: 'CPA: Taxation and Regulation',
    vendor: 'AICPA',
    level: 'Professional Licensure',
    workloadHours: 140,
    passingScore: 75,
    description: 'The Uniform CPA Examination Regulation (REG) section: Ethics, Professional Responsibilities, Business Law, and Federal Taxation for Individuals and Entities.',
    domains: [
      { name: 'Ethics, Professional Responsibilities & Federal Tax Procedures', weight: '15%' },
      { name: 'Business Law', weight: '15%' },
      { name: 'Federal Taxation of Property Transactions', weight: '20%' },
      { name: 'Federal Taxation of Individuals', weight: '25%' },
      { name: 'Federal Taxation of Entities', weight: '25%' }
    ],
    status: 'current'
  },
  {
    id: 'FINRA-SIE',
    code: 'FINRA-SIE',
    shortCode: 'SIE',
    name: 'FINRA SIE: Securities Industry Essentials',
    vendor: 'FINRA',
    level: 'Securities Licensure',
    workloadHours: 60,
    passingScore: 70,
    description: 'The FINRA Securities Industry Essentials (SIE) examination: Capital Markets, Products and Their Risks, Trading, Customer Accounts, and Regulatory Framework.',
    domains: [
      { name: 'Knowledge of Capital Markets', weight: '16%' },
      { name: 'Understanding Products and Their Risks', weight: '44%' },
      { name: 'Understanding Trading, Customer Accounts and Prohibited Activities', weight: '31%' },
      { name: 'Overview of the Regulatory Framework', weight: '9%' }
    ],
    status: 'current'
  },
  {
    id: 'FRM-P1',
    code: 'FRM-P1',
    shortCode: 'FRM-P1',
    name: 'FRM Part 1: Financial Risk Manager',
    vendor: 'GARP',
    level: 'Risk Professional',
    workloadHours: 240,
    passingScore: null,
    description: 'The Global Association of Risk Professionals (GARP) FRM Part 1 examination: Foundations of Risk Management, Quantitative Analysis, Financial Markets and Products, and Valuation/Risk Models.',
    domains: [
      { name: 'Foundations of Risk Management', weight: '20%' },
      { name: 'Quantitative Analysis', weight: '20%' },
      { name: 'Financial Markets and Products', weight: '30%' },
      { name: 'Valuation and Risk Models', weight: '30%' }
    ],
    status: 'current'
  },
  {
    id: 'CMA-P1',
    code: 'CMA-P1',
    shortCode: 'CMA-P1',
    name: 'CMA Part 1: Financial Planning, Performance, and Analytics',
    vendor: 'IMA',
    level: 'Management Accounting',
    workloadHours: 150,
    passingScore: 360,
    description: 'The Institute of Management Accountants (IMA) CMA Part 1 examination: External Financial Reporting Decisions, Planning, Budgeting, Forecasting, Performance Management, Cost Management, Internal Controls, and Technology/Analytics.',
    domains: [
      { name: 'External Financial Reporting Decisions', weight: '15%' },
      { name: 'Planning, Budgeting, and Forecasting', weight: '20%' },
      { name: 'Performance Management', weight: '20%' },
      { name: 'Cost Management', weight: '15%' },
      { name: 'Internal Controls', weight: '15%' },
      { name: 'Technology and Analytics', weight: '15%' }
    ],
    status: 'current'
  }
];

let addedExams = 0;
for (const ex of batch2Exams) {
  if (!existingIds.has(ex.id)) {
    cat.push(ex);
    existingIds.add(ex.id);
    addedExams += 1;
  }
}
fs.writeFileSync(CATALOG_PATH, JSON.stringify(cat, null, 2) + '\n');
console.log(`Updated catalog with ${addedExams} new finance & accounting exams.`);

const batch2Courses = [
  {
    slug: 'cfa-level-1',
    exam: 'CFA-L1',
    title: 'CFA Level 1: Chartered Financial Analyst Preparation',
    summary: 'Ethical standards, financial statement analysis, equity, fixed income, and quantitative valuation.',
    description: 'A comprehensive study curriculum aligned with the CFA Institute Level 1 candidate body of knowledge. Focuses on ethical code of conduct, revenue recognition, bond valuation, DuPont analysis, and capital asset pricing models.',
    modules: [
      {
        title: 'Ethics, Financial Reporting, and Equity Analysis',
        summary: 'Global Investment Performance Standards (GIPS), DuPont framework, and discounted cash flow models.',
        lessons: [
          {
            title: 'Financial Statement Analysis and the DuPont Decomposition',
            overview: 'Three-step and five-step DuPont return on equity (ROE) analysis, earnings quality, and cash flow reconciliation.',
            content: 'Financial statement analysis provides the foundation for corporate valuation and equity research under IFRS and US GAAP. The DuPont model decomposes Return on Equity (ROE = Net Income / Equity) to identify drivers of profitability, operating efficiency, and financial leverage. In the classic three-step DuPont: ROE = Net Profit Margin * Asset Turnover * Leverage Ratio = (Net Income / Revenue) * (Revenue / Assets) * (Assets / Equity). The five-step DuPont provides deeper decomposition into tax burden, interest burden, EBIT margin, asset turnover, and leverage: ROE = (Net Income / EBT) * (EBT / EBIT) * (EBIT / Revenue) * (Revenue / Assets) * (Assets / Equity). Analysts evaluate revenue recognition policies (e.g. percentage-of-completion vs point-in-time) and working capital accruals to detect aggressive earnings management.',
            est_minutes: 30,
            tasks: [
              'Deconstruct corporate financial statements using the 5-step DuPont framework',
              'Reconcile cash flow from operations (CFO) under direct and indirect reporting formats',
              'Calculate intrinsic share value using the Gordon constant growth dividend discount model'
            ],
            questions: [
              {
                prompt: 'Under the 5-step DuPont decomposition of Return on Equity (ROE), what does the ratio (EBT / EBIT) measure?',
                options: [
                  'The interest burden, reflecting the percentage of operating earnings retained after financing costs',
                  'The tax burden, measuring the proportion of pre-tax income remaining after tax expense',
                  'The operating margin, reflecting operating profitability before interest and taxes',
                  'The financial leverage multiplier, measuring total assets per unit of equity'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'In the 5-step DuPont model, (EBT / EBIT) is the interest burden ratio. A higher ratio indicates that interest expenses consume a smaller proportion of operating earnings.',
                reasons: [
                  'Correct: (EBT / EBIT) reflects the drag of interest expense on operating profits (the interest burden).',
                  'Incorrect: Tax burden is measured by (Net Income / EBT).',
                  'Incorrect: Operating margin is measured by (EBIT / Revenue).',
                  'Incorrect: Financial leverage is measured by (Total Assets / Total Equity).'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'cpa-far',
    exam: 'CPA-FAR',
    title: 'CPA FAR: Financial Accounting and Reporting',
    summary: 'Master US GAAP standards, balance sheet accounts, revenue recognition (ASC 606), leases (ASC 842), and governmental accounting.',
    description: 'A comprehensive study path designed for candidates sitting the Financial Accounting and Reporting (FAR) section of the Uniform CPA Exam. Covers standard-setting under FASB, complex asset valuations, consolidation, and GASB governmental fund accounting.',
    modules: [
      {
        title: 'US GAAP Standards and Financial Transactions',
        summary: 'Revenue recognition (ASC 606), lease accounting (ASC 842), and governmental fund accounting.',
        lessons: [
          {
            title: 'Lease Accounting (ASC 842) and Lessee Classification',
            overview: 'Finance vs operating lease criteria for lessees, right-of-use (ROU) asset amortization, and lease liabilities.',
            content: 'Under FASB ASC 842, lessees must recognize a Right-of-Use (ROU) asset and a corresponding lease liability on the balance sheet for virtually all leases with terms exceeding 12 months. A lease is classified as a Finance Lease if it meets any of the five "OWNES" criteria: 1) Ownership transfers to lessee at end of term, 2) Written option to purchase that lessee is reasonably certain to exercise, 3) Net present value of lease payments equals or exceeds substantially all (>= 90%) of fair value, 4) Economic life: lease term represents major part (>= 75%) of asset remaining life, or 5) Specialized asset with no alternative use to lessor. Otherwise, it is an Operating Lease. On the income statement, Finance leases recognize front-loaded amortization and interest expense, while Operating leases report a single straight-line lease expense.',
            est_minutes: 30,
            tasks: [
              'Evaluate a 5-year equipment lease against the ASC 842 OWNES classification criteria',
              'Calculate initial lease liability using the lessee\'s incremental borrowing rate',
              'Record journal entries for operating lease ROU asset amortization and payment'
            ],
            questions: [
              {
                prompt: 'Under FASB ASC 842, how does a lessee recognize expenses on the income statement for an Operating Lease?',
                options: [
                  'As a single, straight-line lease cost combining amortization and interest across the lease term',
                  'As separate, front-loaded interest expense and straight-line ROU asset amortization',
                  'Exclusively as a cash outflow recorded when the final balloon lease payment occurs',
                  'As an immediate one-time impairment charge recognized at lease commencement'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Under ASC 842, operating leases recognize a single total lease cost allocated over the lease term on a straight-line basis, whereas finance leases report separate interest and amortization.',
                reasons: [
                  'Correct: Operating leases reflect a single, straight-line total lease expense on the income statement.',
                  'Incorrect: Separate front-loaded interest and amortization is the required treatment for Finance leases, not Operating leases.',
                  'Incorrect: Accrual accounting requires continuous expense recognition over the lease term.',
                  'Incorrect: Impairment charges apply only if the carrying amount is non-recoverable, not at normal commencement.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'cpa-aud',
    exam: 'CPA-AUD',
    title: 'CPA AUD: Auditing and Attestation',
    summary: 'Auditing standards (AICPA GAAS / PCAOB), risk assessment, internal controls, audit sampling, and opinion formulation.',
    description: 'A comprehensive study curriculum for the Auditing and Attestation (AUD) section of the Uniform CPA Examination. Covers engagement acceptance, evaluating internal controls under COSO, substantive testing, and issuing audit reports.',
    modules: [
      {
        title: 'Audit Planning, Risk Assessment, and Audit Reports',
        summary: 'The audit risk model, control risk, substantive testing, and unmodified vs modified audit opinions.',
        lessons: [
          {
            title: 'The Audit Risk Model and Substantive Procedures',
            overview: 'Inherent risk, control risk, detection risk, materiality thresholds, and forming the auditor\'s report.',
            content: 'The Audit Risk model guides the planning and execution of financial statement audits: Audit Risk (AR) = Inherent Risk (IR) * Control Risk (CR) * Detection Risk (DR). The combination of IR and CR is the Risk of Material Misstatement (RMM), which exists independently of the audit. Auditors assess RMM and adjust Detection Risk (DR)—the only risk component within the auditor\'s direct control. To achieve an acceptably low overall audit risk when RMM is high, the auditor must set a lower acceptable detection risk, requiring more persuasive, extensive, and year-end substantive testing. When forming conclusions, auditors issue: 1) Unmodified/Clean opinion (financial statements present fairly), 2) Qualified opinion ("except for" material misstatement or scope limitation), 3) Adverse opinion (pervasive material misstatement), or 4) Disclaimer of opinion (pervasive inability to obtain sufficient appropriate audit evidence).',
            est_minutes: 30,
            tasks: [
              'Calculate acceptable detection risk given specific inherent and control risk assessments',
              'Design substantive tests of details responding to identified revenue recognition risks',
              'Select appropriate audit report wording (Unmodified, Qualified, Adverse, Disclaimer) for audit caselets'
            ],
            questions: [
              {
                prompt: 'If an auditor assesses the Risk of Material Misstatement (RMM = IR * CR) as high for inventory valuation, how must the auditor adjust Detection Risk and audit procedures?',
                options: [
                  'Set acceptable Detection Risk lower, requiring more extensive substantive procedures performed near year-end',
                  'Set acceptable Detection Risk higher, reducing the sample size of physical inventory counts',
                  'Rely entirely on management inquiry and eliminate substantive testing of inventory pricing',
                  'Issue an immediate adverse audit opinion without performing further audit procedures'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Because Audit Risk = RMM * Detection Risk, when RMM is high, the auditor must lower acceptable Detection Risk to maintain low overall audit risk. Lower detection risk demands more extensive, year-end substantive procedures.',
                reasons: [
                  'Correct: High RMM requires setting a low detection risk, driving more rigorous and extensive substantive testing.',
                  'Incorrect: Raising detection risk would increase overall audit risk to unacceptably high levels.',
                  'Incorrect: Management inquiry alone never provides sufficient appropriate evidence for high-risk accounts.',
                  'Incorrect: An opinion can only be formed after gathering evidence; high risk requires testing, not immediate adverse opinions.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'cpa-reg',
    exam: 'CPA-REG',
    title: 'CPA REG: Taxation and Regulation',
    summary: 'Federal individual taxation, corporate and partnership tax, property transactions, business law, and circular 230 ethics.',
    description: 'A dedicated preparation curriculum for the Regulation (REG) section of the Uniform CPA Exam. Covers gross income inclusions/exclusions, tax basis in property exchanges (Section 1031), C-Corp vs S-Corp taxation, and professional ethics.',
    modules: [
      {
        title: 'Federal Income Taxation of Property and Business Entities',
        summary: 'Section 1031 like-kind exchanges, corporate formation (Section 351), partnership basis, and tax calculations.',
        lessons: [
          {
            title: 'Property Transactions, Basis, and Like-Kind Exchanges',
            overview: 'Realized vs recognized gain/loss, Section 1031 rules, boot received, and basis calculation in acquired property.',
            content: 'In federal income taxation, gain or loss realized equals Amount Realized (cash + FMV of property received + liabilities assumed by buyer) minus Adjusted Basis. Realized gain is recognized unless a specific non-recognition code section applies. Under Internal Revenue Code Section 1031, no gain or loss is recognized on the exchange of real property held for productive use in a trade or business or for investment, provided it is exchanged solely for like-kind real property. When "boot" (non-like-kind property such as cash or net debt relief) is received, realized gain is recognized up to the lesser of realized gain or boot received. The basis in the newly acquired property is calculated as: Basis of Old Property + Gain Recognized + Boot Given - Boot Received.',
            est_minutes: 30,
            tasks: [
              'Calculate realized gain and recognized gain in a Section 1031 real estate exchange with cash boot',
              'Determine adjusted tax basis of newly acquired replacement real estate',
              'Differentiate tax implications of non-recourse versus recourse debt allocations in partnership basis'
            ],
            questions: [
              {
                prompt: 'A taxpayer exchanges real estate with an adjusted basis of $150,000 and FMV of $220,000 for like-kind real estate with FMV of $190,000 plus $30,000 cash. What is the recognized gain on the exchange?',
                options: [
                  '$30,000 (gain is recognized to the extent of boot received)',
                  '$70,000 (the entire realized gain is immediately recognized)',
                  'Zero (Section 1031 defers all gains on real estate exchanges)',
                  '$40,000 (the difference between new FMV and old basis)'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Realized gain = Amount Realized ($190,000 + $30,000) - Basis ($150,000) = $220,000 - $150,000 = $70,000. Under Section 1031, gain recognized is the lesser of realized gain ($70,000) or boot received ($30,000). Thus, recognized gain is $30,000.',
                reasons: [
                  'Correct: Recognized gain in a like-kind exchange is capped at the lesser of realized gain ($70,000) or boot received ($30,000).',
                  'Incorrect: The entire realized gain is not recognized because Section 1031 provides partial non-recognition.',
                  'Incorrect: Cash received represents boot, preventing complete non-recognition.',
                  'Incorrect: $40,000 represents the deferred gain ($70,000 - $30,000), not the recognized gain.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'finra-sie',
    exam: 'FINRA-SIE',
    title: 'FINRA SIE: Securities Industry Essentials',
    summary: 'Equity, debt, options, mutual funds, capital markets, trading violations, and FINRA regulatory frameworks.',
    description: 'A comprehensive study path for aspiring finance professionals preparing for the FINRA Securities Industry Essentials (SIE) exam. Covers primary and secondary securities markets, investment risks, insider trading rules, and customer account maintenance.',
    modules: [
      {
        title: 'Securities Products, Risks, and Prohibited Activities',
        summary: 'Common vs preferred stock, municipal and corporate debt, options fundamentals, and FINRA conduct rules.',
        lessons: [
          {
            title: 'Debt Securities, Bond Pricing, and Yield Relationships',
            overview: 'Coupon rate, current yield, yield to maturity (YTM), duration, interest rate risk, and call provisions.',
            content: 'Bonds represent debt obligations issued by corporations, municipalities, and the federal government. A bond\'s price is inversely related to market interest rates: when prevailing interest rates rise, existing bond market prices fall. For a bond trading at a discount (price below par $1,000): Coupon Yield < Current Yield < Yield to Maturity (YTM) < Yield to Call (YTC). Conversely, for a premium bond: Coupon Yield > Current Yield > YTM > YTC. Duration measures a bond\'s price sensitivity to interest rate fluctuations: longer maturity and lower coupon rates increase duration and interest rate risk. Municipal bonds pay interest exempt from federal income tax. Call provisions permit the issuer to redeem bonds prior to maturity, typically exercised when interest rates decline.',
            est_minutes: 25,
            tasks: [
              'Order yields (Coupon, Current, YTM, YTC) for discount and premium debt instruments',
              'Calculate tax-equivalent yield for municipal bonds: Tax-Equivalent Yield = Municipal Yield / (1 - Tax Rate)',
              'Identify prohibited market activities including front-running, churning, and wash sales'
            ],
            questions: [
              {
                prompt: 'When prevailing market interest rates increase, what happens to the market price of existing fixed-rate bonds, and which bonds experience the greatest price sensitivity?',
                options: [
                  'Bond prices decrease; bonds with long maturities and low coupon rates experience the greatest price decline',
                  'Bond prices increase; short-term zero-coupon bonds experience the greatest price increase',
                  'Bond prices remain constant because the coupon interest rate is fixed at issuance',
                  'Bond prices decrease; short-term high-coupon bonds decline faster than long-term zero-coupon bonds'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Bond prices and interest rates are inversely related. Long-term bonds with low coupon payments have higher duration, making them most sensitive to interest rate fluctuations.',
                reasons: [
                  'Correct: Inversely related; longer duration (longer maturity and lower coupon) produces greater price volatility when rates rise.',
                  'Incorrect: Bond prices fall when rates rise; they do not increase.',
                  'Incorrect: While the coupon rate is fixed, the secondary market price adjusts continuously to match prevailing yields.',
                  'Incorrect: Long-term bonds have greater price sensitivity than short-term bonds.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'frm-part-1',
    exam: 'FRM-P1',
    title: 'FRM Part 1: Financial Risk Manager Preparation',
    summary: 'Quantitative analysis, linear regression, Value at Risk (VaR), option pricing (Black-Scholes), and market risk.',
    description: 'A rigorous mathematical curriculum for quantitative finance professionals preparing for the GARP Financial Risk Manager (FRM Part 1) examination. Covers probability distributions, Monte Carlo simulation, derivative pricing, and stress testing.',
    modules: [
      {
        title: 'Quantitative Risk Analysis and Market Valuation Models',
        summary: 'Value at Risk (VaR), Black-Scholes-Merton model, volatility modeling (GARCH), and fixed income risk.',
        lessons: [
          {
            title: 'Value at Risk (VaR) and Expected Shortfall',
            overview: 'Parametric (Delta-Normal), Historical Simulation, Monte Carlo VaR, and coherent risk measures.',
            content: 'Value at Risk (VaR) quantifies the maximum expected loss of a financial portfolio over a specific time horizon T at a given confidence level (1 - α): P(Loss > VaR) <= α. Under the parametric Delta-Normal approach assuming normally distributed returns: VaR = Portfolio Value * [z_alpha * σ * √T - μ * T], where z_alpha is the critical z-score (e.g. 1.645 for 95%, 2.326 for 99%). A fundamental limitation of VaR is that it violates the subadditivity axiom of coherent risk measures (VaR(A + B) can exceed VaR(A) + VaR(B) in non-normal tail distributions), failing to measure tail risk beyond the threshold. Expected Shortfall (ES or Conditional VaR) is a coherent risk measure that computes the conditional expectation of losses exceeding VaR.',
            est_minutes: 30,
            tasks: [
              'Calculate 1-day 99% parametric VaR for a multi-asset portfolio with correlation matrix',
              'Differentiate subadditivity properties between Value at Risk and Expected Shortfall',
              'Backtest historical VaR models using the Kupiec proportion of failures test'
            ],
            questions: [
              {
                prompt: 'Why is Expected Shortfall (CVaR) considered a coherent risk measure, whereas Value at Risk (VaR) is not?',
                options: [
                  'Expected Shortfall always satisfies the subadditivity axiom, whereas VaR can violate subadditivity for non-normal distributions',
                  'Expected Shortfall is strictly non-negative, whereas VaR can take negative values for leveraged positions',
                  'Expected Shortfall ignores extreme tail events, whereas VaR samples the entire distribution',
                  'Expected Shortfall depends solely on historical simulation and requires no statistical assumptions'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'A coherent risk measure must satisfy monotonicity, subadditivity, positive homogeneity, and translational invariance. VaR fails subadditivity for non-elliptical or fat-tailed distributions, whereas Expected Shortfall satisfies all four axioms.',
                reasons: [
                  'Correct: Subadditivity (risk of combined portfolio <= sum of individual risks) is guaranteed by Expected Shortfall, but can be violated by VaR.',
                  'Incorrect: Coherency is defined by mathematical axioms (especially subadditivity), not sign restrictions alone.',
                  'Incorrect: Expected Shortfall specifically averages the extreme tail losses beyond the VaR cutoff.',
                  'Incorrect: Expected Shortfall can be computed using parametric, historical, or Monte Carlo techniques.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'cma-part-1',
    exam: 'CMA-P1',
    title: 'CMA Part 1: Financial Planning, Performance, and Analytics',
    summary: 'Cost accounting, variance analysis, budgeting frameworks, internal controls, and corporate data analytics.',
    description: 'A focused managerial accounting curriculum designed for finance professionals preparing for the IMA Certified Management Accountant (CMA Part 1) examination. Covers standard costing, flex budgets, Absorption vs Variable costing, and internal control frameworks.',
    modules: [
      {
        title: 'Cost Management and Performance Measurement',
        summary: 'Variance analysis (price/efficiency), absorption vs variable costing, and activity-based costing (ABC).',
        lessons: [
          {
            title: 'Standard Costing and Manufacturing Variance Analysis',
            overview: 'Direct materials price and quantity variances, direct labor rate and efficiency variances, and overhead analysis.',
            content: 'Management accounting evaluates operational performance by comparing actual costs against standard costs using flexible budgets. Direct Material Price Variance = Actual Quantity * (Actual Price - Standard Price), typically isolated at the point of purchase. Direct Material Quantity (Usage) Variance = Standard Price * (Actual Quantity Used - Standard Quantity Allowed), evaluated by production managers. Direct Labor Rate Variance = Actual Hours * (Actual Rate - Standard Rate), and Direct Labor Efficiency Variance = Standard Rate * (Actual Hours - Standard Hours Allowed). In inventory costing, Absorption Costing treats fixed manufacturing overhead as a product cost (inventoriable), whereas Variable Costing treats fixed manufacturing overhead as a period expense; when production exceeds sales, absorption costing reports higher operating income due to deferred overhead in inventory.',
            est_minutes: 30,
            tasks: [
              'Calculate material price and efficiency variances from raw manufacturing batch data',
              'Reconcile operating income differences between absorption costing and variable costing',
              'Implement Activity-Based Costing (ABC) pools and cost-driver consumption rates'
            ],
            questions: [
              {
                prompt: 'During an accounting period, a manufacturing firm produces 10,000 units but sells only 8,000 units. How does operating income under Absorption Costing compare to Variable Costing?',
                options: [
                  'Absorption Costing income is higher because a portion of fixed manufacturing overhead is capitalized in ending inventory',
                  'Variable Costing income is higher because fixed manufacturing overhead is deducted over multiple accounting periods',
                  'Both methods report identical operating income because total units produced were standard',
                  'Absorption Costing income drops to zero because unsold units cannot be recognized as assets'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'When production exceeds sales (Inventory increases), Absorption Costing defers some fixed manufacturing overhead in ending inventory on the balance sheet, reducing COGS and resulting in higher operating income than Variable Costing.',
                reasons: [
                  'Correct: Fixed manufacturing overhead attached to the 2,000 unsold units is capitalized into inventory under absorption costing, reducing period expense.',
                  'Incorrect: Variable costing expenses all fixed manufacturing overhead in the current period, producing lower income when inventory expands.',
                  'Incorrect: The methods only produce identical income when production exactly equals sales.',
                  'Incorrect: Unsold units are valid assets (finished goods inventory) on the balance sheet.'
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
for (const c of batch2Courses) {
  const filePath = path.join(COURSES_DIR, `${c.slug}.json`);
  fs.writeFileSync(filePath, JSON.stringify(c, null, 2) + '\n');
  createdCourses += 1;
}
console.log(`Generated ${createdCourses} course files for Batch 2 (Finance & Accounting).`);
