import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const CATALOG_PATH = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const COURSES_DIR = path.join(ROOT, 'seed', 'courses');

const cat = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
const existingIds = new Set(cat.map((e) => e.id));

const batch1Exams = [
  {
    id: 'NCLEX-RN',
    code: 'NCLEX-RN',
    shortCode: 'NCLEX-RN',
    name: 'NCLEX-RN: National Council Licensure Examination for Registered Nurses',
    vendor: 'NCSBN',
    level: 'Professional Licensure',
    workloadHours: 140,
    passingScore: null,
    description: 'The NCSBN NCLEX-RN examination: Safe and Effective Care Environment, Health Promotion and Maintenance, Psychosocial Integrity, and Physiological Integrity.',
    domains: [
      { name: 'Management of Care', weight: '20%' },
      { name: 'Safety and Infection Control', weight: '12%' },
      { name: 'Health Promotion and Maintenance', weight: '9%' },
      { name: 'Psychosocial Integrity', weight: '9%' },
      { name: 'Basic Care and Comfort', weight: '9%' },
      { name: 'Pharmacological and Parenteral Therapies', weight: '15%' },
      { name: 'Reduction of Risk Potential', weight: '12%' },
      { name: 'Physiological Adaptation', weight: '14%' }
    ],
    status: 'current'
  },
  {
    id: 'NCLEX-PN',
    code: 'NCLEX-PN',
    shortCode: 'NCLEX-PN',
    name: 'NCLEX-PN: National Council Licensure Examination for Practical Nurses',
    vendor: 'NCSBN',
    level: 'Vocational Licensure',
    workloadHours: 120,
    passingScore: null,
    description: 'The NCSBN NCLEX-PN examination: Coordinated Care, Safety and Infection Control, Health Promotion, Psychosocial, and Physiological Integrity for LPN/LVN practice.',
    domains: [
      { name: 'Coordinated Care', weight: '21%' },
      { name: 'Safety and Infection Control', weight: '13%' },
      { name: 'Health Promotion and Maintenance', weight: '10%' },
      { name: 'Psychosocial Integrity', weight: '11%' },
      { name: 'Physiological Integrity', weight: '45%' }
    ],
    status: 'current'
  },
  {
    id: 'USMLE-STEP1',
    code: 'USMLE-STEP1',
    shortCode: 'STEP-1',
    name: 'USMLE Step 1: Basic Medical Sciences Licensing Examination',
    vendor: 'FSMB / NBME',
    level: 'Medical Licensure',
    workloadHours: 250,
    passingScore: 196,
    description: 'The USMLE Step 1 examination assesses foundational medical sciences: Anatomy, Behavioral Sciences, Biochemistry, Microbiology, Pathology, Pharmacology, and Physiology.',
    domains: [
      { name: 'Pathology & Disease Mechanisms', weight: '50%' },
      { name: 'Physiology & Organ Systems', weight: '30%' },
      { name: 'Pharmacology & Therapeutics', weight: '20%' }
    ],
    status: 'current'
  },
  {
    id: 'MCAT',
    code: 'MCAT',
    shortCode: 'MCAT',
    name: 'MCAT: Medical College Admission Test',
    vendor: 'AAMC',
    level: 'Medical Admissions',
    workloadHours: 200,
    passingScore: 500,
    description: 'The AAMC Medical College Admission Test: Biological and Biochemical Foundations, Chemical and Physical Foundations, Psychological, Social, and Biological Foundations, and Critical Analysis.',
    domains: [
      { name: 'Chemical and Physical Foundations of Biological Systems', weight: '25%' },
      { name: 'Critical Analysis and Reasoning Skills (CARS)', weight: '25%' },
      { name: 'Biological and Biochemical Foundations of Living Systems', weight: '25%' },
      { name: 'Psychological, Social, and Biological Foundations of Behavior', weight: '25%' }
    ],
    status: 'current'
  },
  {
    id: 'NEET-UG',
    code: 'NEET-UG',
    shortCode: 'NEET',
    name: 'NEET-UG: National Eligibility cum Entrance Test for Medicine',
    vendor: 'National Testing Agency',
    level: 'Undergraduate Medical',
    workloadHours: 180,
    passingScore: 137,
    description: 'The NTA NEET-UG examination for MBBS/BDS admissions: Physics, Chemistry, Botany, and Zoology.',
    domains: [
      { name: 'Physics: Mechanics, Optics, Modern Physics', weight: '25%' },
      { name: 'Chemistry: Organic, Inorganic, Physical', weight: '25%' },
      { name: 'Botany: Plant Physiology, Diversity, Ecology', weight: '25%' },
      { name: 'Zoology: Human Physiology, Reproduction, Genetics', weight: '25%' }
    ],
    status: 'current'
  },
  {
    id: 'TEAS',
    code: 'TEAS',
    shortCode: 'TEAS',
    name: 'ATI TEAS: Test of Essential Academic Skills for Nursing',
    vendor: 'ATI Nursing Education',
    level: 'Nursing Admissions',
    workloadHours: 80,
    passingScore: null,
    description: 'The ATI TEAS exam for entry into nursing and allied health programs: Reading, Mathematics, Science, and English and Language Usage.',
    domains: [
      { name: 'Reading: Key Ideas and Craft', weight: '31%' },
      { name: 'Mathematics: Numbers and Algebra', weight: '22%' },
      { name: 'Science: Human Anatomy, Biology, Chemistry', weight: '31%' },
      { name: 'English: Conventions and Vocabulary', weight: '16%' }
    ],
    status: 'current'
  },
  {
    id: 'CPC',
    code: 'CPC',
    shortCode: 'CPC',
    name: 'CPC: Certified Professional Coder',
    vendor: 'AAPC',
    level: 'Professional Healthcare',
    workloadHours: 100,
    passingScore: 70,
    description: 'The AAPC Certified Professional Coder examination: CPT coding, ICD-10-CM diagnostic coding, HCPCS Level II, medical terminology, and healthcare compliance guidelines.',
    domains: [
      { name: 'ICD-10-CM Coding & Guidelines', weight: '25%' },
      { name: 'CPT Surgical & Evaluation/Management', weight: '45%' },
      { name: 'HCPCS Level II & Medical Terminology', weight: '15%' },
      { name: 'Compliance & Regulatory Rules', weight: '15%' }
    ],
    status: 'current'
  }
];

// Add exams to catalog
let addedExams = 0;
for (const ex of batch1Exams) {
  if (!existingIds.has(ex.id)) {
    cat.push(ex);
    existingIds.add(ex.id);
    addedExams += 1;
  }
}
fs.writeFileSync(CATALOG_PATH, JSON.stringify(cat, null, 2) + '\n');
console.log(`Updated catalog with ${addedExams} new healthcare exams.`);

// Define course content
const batch1Courses = [
  {
    slug: 'nclex-rn',
    exam: 'NCLEX-RN',
    title: 'NCLEX-RN: Registered Nurse Licensure Preparation',
    summary: 'Clinical judgment, prioritization, pharmacology, physiological adaptation, and patient safety for the NCLEX-RN.',
    description: 'A comprehensive, objective-aligned clinical preparation curriculum for nursing candidates preparing for the National Council Licensure Examination for Registered Nurses (NCLEX-RN). Covers clinical judgment measurement model (CJMM), triage protocols, safe medication administration, fluid/electrolyte management, and ethical care delivery.',
    modules: [
      {
        title: 'Management of Care, Safety, and Clinical Judgment',
        summary: 'Prioritization frameworks, delegation rules, informed consent, and infection control.',
        lessons: [
          {
            title: 'Clinical Prioritization and Nursing Delegation',
            overview: 'Maslow hierarchy, ABCs (Airway, Breathing, Circulation), unstable vs stable acuity, and the 5 Rights of Delegation.',
            content: 'Clinical prioritization on the NCLEX-RN requires structured decision frameworks. The ABCs (Airway, Breathing, Circulation) precede all other physical concerns, followed by acute changes over chronic baseline conditions. Under the Clinical Judgment Measurement Model (CJMM), nurses must recognize cues, analyze cues, form hypotheses, generate solutions, take actions, and evaluate outcomes. When delegating to Licensed Practical Nurses (LPNs) and Unlicensed Assistive Personnel (UAP), registered nurses retain accountability. The 5 Rights of Delegation are: Right Task, Right Circumstance, Right Person, Right Direction/Communication, and Right Supervision/Evaluation. UAPs perform routine, standardized tasks on stable clients (vital signs, ambulation, hygiene); LPNs administer scheduled medications (excluding IV push in most jurisdictions) and perform sterile dressing changes; the RN exclusively handles initial assessments, clinical education, nursing diagnoses, and unstable care plans.',
            est_minutes: 30,
            tasks: [
              'Apply ABC and acute-over-chronic frameworks to triage 4 simultaneous patient admissions',
              'Delineate appropriate task delegation boundaries between RN, LPN, and UAP staff',
              'Identify immediate nursing interventions for acute changes in level of consciousness'
            ],
            questions: [
              {
                prompt: 'A medical-surgical registered nurse receives report on four clients. Which client requires immediate priority assessment?',
                options: [
                  'A client with pneumonia who has developed acute restlessness and an oxygen saturation of 88%',
                  'A client with chronic kidney disease whose morning serum creatinine is 3.2 mg/dL',
                  'A post-operative appendectomy client requesting oral pain medication for a surgical incision rated 6/10',
                  'A client with type 2 diabetes mellitus whose morning fasting capillary blood glucose is 185 mg/dL'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Acute restlessness and hypoxia (SpO2 88%) are cardinal early signs of acute respiratory compromise (Airway/Breathing), requiring immediate priority intervention before stable chronic or expected post-op findings.',
                reasons: [
                  'Correct: Acute hypoxia and new-onset restlessness indicate acute respiratory deterioration (ABCs), making this client the immediate priority.',
                  'Incorrect: Elevated creatinine reflects chronic baseline renal dysfunction in CKD, not an acute life-threatening emergency.',
                  'Incorrect: Incisional pain 6/10 is expected post-operatively and requires analgesia, but respiratory compromise takes precedence.',
                  'Incorrect: Glucose 185 mg/dL is elevated but stable and non-critical compared to acute hypoxemia.'
                ]
              }
            ]
          }
        ]
      },
      {
        title: 'Pharmacological Therapies and Physiological Adaptation',
        summary: 'High-alert medications, therapeutic drug monitoring, electrolyte balances, and cardiac emergencies.',
        lessons: [
          {
            title: 'High-Alert Medications and Cardiovascular Pharmacology',
            overview: 'Anticoagulants, cardiac glycosides, antiarrhythmics, insulin regimens, and emergency drug monitoring.',
            content: 'Safe medication administration requires understanding therapeutic ranges, critical adverse reactions, and specific antidotes. Heparin therapy is monitored via activated partial thromboplastin time (aPTT; therapeutic target 1.5 to 2.5 times control); the reversal agent is protamine sulfate. Warfarin therapy is monitored via International Normalized Ratio (INR; target 2.0 to 3.0 for DVT/atrial fibrillation); the reversal agent is Vitamin K. Digoxin strengthens cardiac contractility while slowing AV conduction; therapeutic level is 0.5 to 0.9 ng/mL, with hypokalemia dramatically increasing the risk of lethal digoxin toxicity (manifesting as bradycardia, visual yellow-green halos, and nausea). Beta-blockers require assessing apical pulse and blood pressure prior to administration, withholding if heart rate is below 60 beats/min.',
            est_minutes: 30,
            tasks: [
              'Evaluate therapeutic lab ranges for heparin (aPTT), warfarin (INR), and digoxin',
              'Identify clinical manifestations and emergency treatment protocols for digoxin toxicity',
              'Calculate intravenous medication flow rates and titration protocols for vasoactive infusions'
            ],
            questions: [
              {
                prompt: 'A client taking oral digoxin 0.25 mg daily reports new-onset nausea, anorexia, and seeing blurred yellow-green halos around lights. What is the nurse\'s immediate action?',
                options: [
                  'Check the apical pulse, hold the scheduled dose, and immediately request a serum digoxin and potassium level',
                  'Administer a prescribed antiemetic and reassure the client that visual alterations are expected side effects',
                  'Advise the client to take the medication with a high-potassium fruit juice to accelerate drug absorption',
                  'Increase the daily oral fluid intake to 3 liters to dilute circulating cardiovascular drug metabolites'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Gastrointestinal distress and visual xanthopsia (yellow-green halos) are classic symptoms of digoxin toxicity. The nurse must check the apical pulse, withhold the drug, and check serum digoxin and potassium levels.',
                reasons: [
                  'Correct: Xanthopsia and gastrointestinal distress indicate acute digoxin toxicity, requiring holding the drug and urgent serum electrolyte/digoxin testing.',
                  'Incorrect: Masking toxicity symptoms with an antiemetic while continuing the medication can cause fatal cardiac arrhythmias.',
                  'Incorrect: Potassium alters digoxin binding, but dietary juice cannot resolve acute toxic levels without clinical lab guidance.',
                  'Incorrect: Fluid dilution does not treat cardiac glycoside toxicity and may precipitate fluid overload in heart failure.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'nclex-pn',
    exam: 'NCLEX-PN',
    title: 'NCLEX-PN: Practical Nurse Licensure Preparation',
    summary: 'Focused nursing care, medication administration, vital monitoring, and collaborative clinical practice for LPN/LVN.',
    description: 'An objective-aligned preparation track for the National Council Licensure Examination for Practical Nurses (NCLEX-PN). Focuses on practical nursing interventions, safe medication delivery, infection control, and vital patient monitoring under RN supervision.',
    modules: [
      {
        title: 'Coordinated Care, Safety, and Infection Control',
        summary: 'Practical nurse scope of practice, standard and transmission-based precautions, and clinical documentation.',
        lessons: [
          {
            title: 'Scope of Practical Nursing and Infection Control Guidelines',
            overview: 'Differentiating RN vs LPN scopes, standard, contact, droplet, and airborne isolation precautions.',
            content: 'The Licensed Practical Nurse / Licensed Vocational Nurse (LPN/LVN) operates under the supervision of a Registered Nurse, physician, or other licensed independent practitioner. LPNs focus on collecting client data, monitoring ongoing conditions, contributing to care planning, administering ordered medications (in accordance with state nurse practice acts), and reinforcing patient education initially delivered by the RN. Infection control requires strict adherence to transmission precautions: Standard precautions apply to all blood and bodily fluids. Contact precautions (gown and gloves) are required for MRSA, VRE, and C. difficile (requiring soap and water handwashing because alcohol rubs do not kill spores). Droplet precautions (surgical mask within 3-6 feet) apply to influenza and pertussis. Airborne precautions (negative pressure room, N95 respirator) are mandatory for tuberculosis, measles, and varicella.',
            est_minutes: 25,
            tasks: [
              'Identify appropriate personal protective equipment (PPE) donning and doffing sequences',
              'Differentiate clinical tasks permitted within LPN scope versus tasks requiring RN execution',
              'Implement proper environmental sanitation and hand hygiene for Clostridioides difficile'
            ],
            questions: [
              {
                prompt: 'Which transmission-based precaution and specific hand hygiene method is mandatory when caring for a client hospitalized with Clostridioides difficile infection?',
                options: [
                  'Contact precautions with gown and gloves, washing hands thoroughly with soap and water',
                  'Airborne precautions requiring an N95 respirator and alcohol-based antiseptic foam rub',
                  'Droplet precautions with a surgical mask and sterile glove application upon entering',
                  'Standard precautions alone, cleaning hands exclusively with chlorhexidine disinfectant wipes'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'C. difficile forms resilient bacterial spores that are resistant to alcohol-based hand sanitizers. Mechanical hand friction using soap and water is mandatory, alongside Contact Precautions (gown and gloves).',
                reasons: [
                  'Correct: Contact precautions protect against enteric transmission, and mechanical soap and water friction physically rinses away alcohol-resistant spores.',
                  'Incorrect: C. difficile is an enteric contact pathogen, not an airborne respiratory pathogen requiring N95 masks.',
                  'Incorrect: Droplet precautions protect against respiratory droplets, not enteric fecal-oral pathogens.',
                  'Incorrect: Standard precautions alone are insufficient, and alcohol rubs are ineffective against spores.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'usmle-step-1',
    exam: 'USMLE-STEP1',
    title: 'USMLE Step 1: Fundamental Medical Sciences',
    summary: 'High-yield pathology, pharmacology, physiology, biochemistry, and microbiology for medical licensing.',
    description: 'A rigorous basic sciences curriculum designed for medical students preparing for the United States Medical Licensing Examination (USMLE Step 1). Focuses on systemic pathology, molecular mechanisms, pharmacodynamics, and clinical vignette deduction.',
    modules: [
      {
        title: 'Pathology, Immunology, and Microbiology',
        summary: 'Cellular injury, hypersensitivity reactions, antimicrobial pharmacology, and bacterial pathogenesis.',
        lessons: [
          {
            title: 'Cellular Adaptations, Necrosis, and Hypersensitivity Mechanisms',
            overview: 'Coagulative vs liquefactive necrosis, apoptosis pathways, and Type I through Type IV immune hypersensitivities.',
            content: 'Cellular adaptation encompasses hypertrophy (increased cell size), hyperplasia (increased cell number), atrophy, and metaplasia (reversible replacement of one adult cell type by another, as in Barrett esophagus). Irreversible cellular injury causes necrosis or apoptosis. Coagulative necrosis is typical of ischemic infarction in solid organs (excluding the brain, which undergoes liquefactive necrosis due to abundant hydrolytic enzymes). Caseous necrosis characterizes tuberculosis granulomas. Apoptosis is regulated programmed cell death involving the intrinsic (mitochondrial release of cytochrome c activating caspase-9) and extrinsic (FasL/TNF-alpha binding death receptors activating caspase-8) pathways. Hypersensitivity reactions are categorized by Coombs and Gell: Type I (IgE-mediated mast cell degranulation, anaphylaxis), Type II (antibody-mediated cytotoxic, e.g. Goodpasture syndrome), Type III (antigen-antibody immune complex deposition, e.g. systemic lupus erythematosus, serum sickness), and Type IV (T-cell-mediated delayed, e.g. contact dermatitis, PPD skin test).',
            est_minutes: 35,
            tasks: [
              'Differentiate microscopic histological features of coagulative, liquefactive, and caseous necrosis',
              'Map the molecular activation cascade of initiator and executioner caspases in apoptosis',
              'Classify clinical immune syndromes into Type I, II, III, and IV hypersensitivity mechanisms'
            ],
            questions: [
              {
                prompt: 'A 28-year-old male develops an intensely pruritic, erythematous, vesicular rash on his forearms 48 hours after hiking through dense woods. Which immunologic mechanism mediates this presentation?',
                options: [
                  'Type IV delayed-type hypersensitivity mediated by sensitized T lymphocytes and cytokines',
                  'Type I immediate hypersensitivity mediated by cross-linking of surface IgE on tissue mast cells',
                  'Type II antibody-dependent cytotoxicity mediated by IgG autoantibodies targeting desmoglein',
                  'Type III immune complex deposition causing complement activation and microvascular vasculitis'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Poison ivy contact dermatitis is a classic Type IV hypersensitivity reaction caused by urushiol haptenation. Sensitized CD4+ and CD8+ T cells recruit macrophages, producing skin inflammation 24-72 hours post-exposure.',
                reasons: [
                  'Correct: Contact dermatitis (poison ivy) is a classic cell-mediated Type IV delayed-type hypersensitivity reaction.',
                  'Incorrect: Type I reactions occur within minutes of exposure (e.g. hives, anaphylaxis), not 48 hours later.',
                  'Incorrect: Type II anti-desmoglein antibodies mediate pemphigus vulgaris, not allergic contact dermatitis.',
                  'Incorrect: Type III immune complex deposition mediates conditions like serum sickness or post-streptococcal glomerulonephritis.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'mcat',
    exam: 'MCAT',
    title: 'MCAT: Medical College Admission Test Comprehensive Prep',
    summary: 'Biological and Biochemical Foundations, Chemical and Physical Systems, Psychological Principles, and CARS.',
    description: 'A comprehensive study path designed for pre-medical students preparing for the Medical College Admission Test (MCAT). Covers metabolic biochemistry, organ physiology, organic/general chemistry, fluid physics, and critical analysis skills.',
    modules: [
      {
        title: 'Biological and Biochemical Foundations of Living Systems',
        summary: 'Enzyme kinetics, bioenergetics, metabolic pathways (glycolysis, Krebs cycle, oxidative phosphorylation), and genetics.',
        lessons: [
          {
            title: 'Cellular Metabolism, Glycolysis, and Oxidative Phosphorylation',
            overview: 'Glucose oxidation, regulation of phosphofructokinase-1, mitochondrial electron transport, and proton-motive force.',
            content: 'Cellular respiration extracts biochemical energy from glucose through glycolysis, pyruvate oxidation, the citric acid cycle (Krebs), and oxidative phosphorylation. Glycolysis takes place in the cytosol, yielding 2 pyruvate, 2 net ATP (via substrate-level phosphorylation), and 2 NADH. The committed rate-limiting step is catalyzed by Phosphofructokinase-1 (PFK-1), allosterically inhibited by high ATP and citrate, and activated by AMP and fructose-2,6-bisphosphate (synthesized by PFK-2 under insulin stimulation). Under aerobic conditions, pyruvate enters the mitochondrial matrix, undergoing decarboxylation by pyruvate dehydrogenase into acetyl-CoA. The citric acid cycle generates 3 NADH, 1 FADH2, and 1 GTP per acetyl-CoA. In the inner mitochondrial membrane, complexes I, III, and IV of the electron transport chain pump protons into the intermembrane space, generating an electrochemical proton gradient (proton-motive force) that drives ATP synthase (chemiosmosis).',
            est_minutes: 30,
            tasks: [
              'Calculate net ATP yield per glucose molecule under aerobic versus anaerobic conditions',
              'Trace allosteric regulation of PFK-1 and FBPase-1 by fructose-2,6-bisphosphate',
              'Analyze the thermodynamic effects of electron transport uncouplers (e.g. 2,4-DNP) on oxygen consumption'
            ],
            questions: [
              {
                prompt: 'What happens to oxygen consumption and ATP synthesis in isolated mitochondria when the chemical uncoupler 2,4-dinitrophenol (DNP) is added?',
                options: [
                  'Oxygen consumption continues or increases, while ATP synthesis drops sharply to zero',
                  'Both oxygen consumption and ATP synthesis cease entirely due to complex IV inhibition',
                  'ATP synthesis accelerates exponentially while oxygen consumption drops to baseline',
                  'The electrochemical proton gradient across the inner mitochondrial membrane increases significantly'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'DNP is a hydrophobic proton carrier that shuttles protons across the inner mitochondrial membrane, dissipating the proton gradient without passing through ATP synthase. Respiration (O2 consumption) continues uninhibited, but ATP synthesis uncouples and energy is lost as heat.',
                reasons: [
                  'Correct: Uncouplers dissipate the proton gradient, collapsing ATP synthesis while allowing the electron transport chain to continue consuming O2.',
                  'Incorrect: Complex IV is not inhibited by DNP (cyanide or CO would inhibit complex IV); oxygen consumption continues.',
                  'Incorrect: ATP synthesis collapses because the electrochemical proton motive force driving ATP synthase is destroyed.',
                  'Incorrect: The proton gradient is dissipated (destroyed), not increased.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'neet-ug',
    exam: 'NEET-UG',
    title: 'NEET-UG: National Eligibility cum Entrance Test (Medical)',
    summary: 'Core Physics, Chemistry, Botany, and Zoology preparation aligned with the NTA NEET-UG syllabus.',
    description: 'A focused, high-yield preparation track for the National Eligibility cum Entrance Test for Undergraduate Medical Programs (NEET-UG). Covers human physiology, genetics, plant ecology, organic reaction pathways, and physical mechanics.',
    modules: [
      {
        title: 'Biology: Human Physiology, Genetics, and Ecology',
        summary: 'Endocrine coordination, cardiovascular dynamics, Mendelian inheritance, and molecular basis of inheritance.',
        lessons: [
          {
            title: 'Endocrine System and Hormonal Regulation',
            overview: 'Hypothalamic-pituitary axis, feedback mechanisms, peptide versus steroid hormone action.',
            content: 'The endocrine system coordinates physiological processes through chemical messengers released directly into the bloodstream. The hypothalamus produces releasing and inhibiting hormones (TRH, GnRH, CRH, somatostatin) that regulate the anterior pituitary (adenohypophysis), which secretes tropic hormones (TSH, ACTH, FSH, LH, GH, prolactin). The posterior pituitary (neurohypophysis) stores and releases oxytocin and vasopressin (antidiuretic hormone, ADH) synthesized by hypothalamic nuclei. Hormones act via two major mechanisms: 1) Water-soluble peptide and catecholamine hormones bind membrane receptors, activating intracellular second messenger cascades (cAMP, IP3/DAG, Ca2+). 2) Lipid-soluble steroid hormones (cortisol, aldosterone, testosterone, estrogen) and thyroid hormones diffuse across cell membranes to bind intracellular/nuclear receptors, regulating gene transcription.',
            est_minutes: 30,
            tasks: [
              'Map negative feedback control loops for thyroid hormone and cortisol regulation',
              'Compare signal transduction pathways of peptide hormones versus steroid hormones',
              'Analyze endocrine pathophysiology of Diabetes Mellitus and Diabetes Insipidus'
            ],
            questions: [
              {
                prompt: 'Which hormone binds to intracellular nuclear receptors to directly regulate gene transcription rather than utilizing membrane-bound second messenger cascades?',
                options: [
                  'Thyroxine (T4) and steroid hormones like cortisol',
                  'Insulin and glucagon produced by pancreatic islets',
                  'Epinephrine released from the adrenal medulla',
                  'Growth hormone and prolactin from the anterior pituitary'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Steroid hormones (derived from cholesterol) and thyroid hormones are lipophilic, allowing them to cross the plasma membrane and bind intracellular receptors that act as transcription factors.',
                reasons: [
                  'Correct: Lipid-soluble steroid and thyroid hormones cross membranes and bind intracellular receptors to alter gene expression.',
                  'Incorrect: Insulin binds a receptor tyrosine kinase on the cell surface.',
                  'Incorrect: Epinephrine binds membrane G-protein coupled adrenergic receptors activating cAMP.',
                  'Incorrect: Growth hormone and prolactin bind cell-surface cytokine/JAK-STAT receptors.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'teas',
    exam: 'TEAS',
    title: 'ATI TEAS: Nursing and Allied Health Admissions',
    summary: 'Essential academic skills: Human Anatomy & Physiology, Mathematics, Reading Comprehension, and English Conventions.',
    description: 'A comprehensive study curriculum for pre-nursing students preparing for the ATI Test of Essential Academic Skills (TEAS Version 7). Focuses on cardiovascular, respiratory, and renal anatomy, algebraic conversions, metric math, and grammatical syntax.',
    modules: [
      {
        title: 'Human Anatomy and Physiology for Nursing',
        summary: 'Cardiovascular circulation, respiratory gas exchange, neuromuscular control, and renal filtration.',
        lessons: [
          {
            title: 'Cardiovascular Circulation and Cardiac Cycle Dynamics',
            overview: 'Systemic versus pulmonary circulation, heart valve mechanics, cardiac conduction, and blood pressure regulation.',
            content: 'The cardiovascular system circulates oxygenated blood and nutrients while removing metabolic waste products. Deoxygenated blood enters the right atrium via the superior and inferior vena cavae, flows through the tricuspid valve into the right ventricle, and is pumped through the pulmonary semilunar valve into pulmonary arteries for oxygenation in lung alveolar capillary beds. Oxygenated blood returns through pulmonary veins into the left atrium, passes through the bicuspid (mitral) valve into the thick-walled left ventricle, and is ejected through the aortic valve into systemic circulation. The intrinsic cardiac conduction system initiates rhythmic contraction: the sinoatrial (SA) node (the primary cardiac pacemaker in the right atrium) fires at 60-100 bpm, conducting through internodal pathways to the atrioventricular (AV) node, the bundle of His, left and right bundle branches, and terminal Purkinje fibers in ventricular myocardium.',
            est_minutes: 25,
            tasks: [
              'Trace blood flow sequence through all 4 cardiac chambers and heart valves',
              'Identify the electrical pathway on normal ECG waveforms (P wave, QRS complex, T wave)',
              'Calculate cardiac output using the equation CO = Heart Rate * Stroke Volume'
            ],
            questions: [
              {
                prompt: 'What is the correct sequence of blood flow through the heart valves starting from deoxygenated venous return?',
                options: [
                  'Tricuspid valve -> Pulmonary valve -> Bicuspid (mitral) valve -> Aortic valve',
                  'Mitral valve -> Aortic valve -> Tricuspid valve -> Pulmonary valve',
                  'Pulmonary valve -> Tricuspid valve -> Aortic valve -> Mitral valve',
                  'Aortic valve -> Bicuspid valve -> Pulmonary valve -> Tricuspid valve'
                ],
                correct: 0,
                difficulty: 1,
                explanation: 'Deoxygenated blood passes through the tricuspid valve into the right ventricle, exits via the pulmonary valve to the lungs, returns to the left side through the mitral (bicuspid) valve, and exits via the aortic valve.',
                reasons: [
                  'Correct: Blood flows through the right heart (Tricuspid, Pulmonary) to the lungs, then left heart (Mitral, Aortic) to the body.',
                  'Incorrect: Starts on the left side (mitral/aortic) instead of right heart venous entry.',
                  'Incorrect: Reverses the sequence of atrioventricular and semilunar valves.',
                  'Incorrect: Inverts systemic and pulmonary circulations.'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'cpc-medical-coding',
    exam: 'CPC',
    title: 'CPC: Certified Professional Coder Examination Preparation',
    summary: 'Master CPT, ICD-10-CM, HCPCS Level II coding conventions, modifiers, and healthcare reimbursement rules.',
    description: 'A comprehensive medical coding curriculum designed for healthcare professionals preparing for the AAPC Certified Professional Coder (CPC) credential. Covers official ICD-10-CM coding guidelines, CPT surgical section sequencing, Evaluation and Management (E/M) leveling, and compliance.',
    modules: [
      {
        title: 'Diagnostic (ICD-10-CM) and Procedural (CPT) Coding Conventions',
        summary: 'ICD-10-CM coding rules, CPT surgical packages, modifiers (25, 59, 51), and E/M documentation.',
        lessons: [
          {
            title: 'CPT Surgical Packages and Key Coding Modifiers',
            overview: 'Global surgical package concepts, separate procedures, unbundling prohibitions, and modifier utilization.',
            content: 'The American Medical Association (AMA) Current Procedural Terminology (CPT) code set standardizes reporting of medical procedures and services. The CPT surgical package (global surgery) includes the pre-operative evaluation, the operation itself, routine local anesthesia, and standard uncomplicated post-operative care within designated global periods (minor: 0 or 10 days; major: 90 days). Modifiers supply critical additional information without altering the definition of the base code: Modifier 25 identifies a significant, separately identifiable Evaluation and Management (E/M) service provided by the same physician on the same day as a minor procedure. Modifier 59 (or X{EPSU} modifiers) signifies a distinct procedural service not normally reported together, overcoming National Correct Coding Initiative (NCCI) edit pairs when clinically justified. Modifier 51 indicates multiple procedures performed during the same operative session.',
            est_minutes: 25,
            tasks: [
              'Determine whether an E/M service qualifies for Modifier 25 reporting on a procedure day',
              'Check National Correct Coding Initiative (NCCI) edit tables for unbundling restrictions',
              'Differentiate post-operative global period coverage across 0-day, 10-day, and 90-day classifications'
            ],
            questions: [
              {
                prompt: 'Under CPT coding guidelines, when is it appropriate to append Modifier 25 to an Evaluation and Management (E/M) service code?',
                options: [
                  'When a significant, separately identifiable E/M service is provided by the same physician on the same day as a minor surgical procedure',
                  'When a surgical procedure is discontinued prior to the administration of general anesthesia',
                  'When multiple unrelated surgical procedures are performed during different operative sessions in a hospital',
                  'When an emergency surgical procedure is performed without prior patient informed consent'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Modifier 25 is used to report a significant, separately identifiable E/M service performed by the same physician or other qualified healthcare professional on the same day as a minor procedure (0 or 10 global days).',
                reasons: [
                  'Correct: Modifier 25 specifically designates a significant, separately identifiable E/M service provided on the day of a minor procedure.',
                  'Incorrect: Discontinued procedures are reported with Modifier 53 (physician) or 73/74 (hospital), not 25.',
                  'Incorrect: Multiple procedures in different sessions require staging/repeat modifiers like 58 or 79, not 25.',
                  'Incorrect: Emergency consent status is not designated by CPT modifier 25.'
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
for (const c of batch1Courses) {
  const filePath = path.join(COURSES_DIR, `${c.slug}.json`);
  fs.writeFileSync(filePath, JSON.stringify(c, null, 2) + '\n');
  createdCourses += 1;
}
console.log(`Generated ${createdCourses} course files for Batch 1 (Healthcare).`);
