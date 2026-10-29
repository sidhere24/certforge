import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const exams = db.prepare('SELECT id, short_code, vendor, name FROM exams').all();

const universalContracts = {
  // Batch 1: Healthcare & Medical
  'NCLEX-RN': {
    vendor: 'NCSBN',
    examUrl: 'https://www.ncsbn.org/exams/nclex.page',
    logistics: { items: 85, minutes: 300, passMark: 0, scale: 0, itemTypes: ['multiple choice', 'multiple response', 'case study', 'extended drag and drop'] },
    style: { scenarioShare: 80 },
    notes: 'Next Generation NCLEX-RN: CAT model, minimum 85 items (70 scored + 15 unscored) up to 150 items; 5 hours maximum.'
  },
  'NCLEX-PN': {
    vendor: 'NCSBN',
    examUrl: 'https://www.ncsbn.org/exams/nclex.page',
    logistics: { items: 85, minutes: 300, passMark: 0, scale: 0, itemTypes: ['multiple choice', 'multiple response', 'case study'] },
    style: { scenarioShare: 80 },
    notes: 'Next Generation NCLEX-PN: CAT model, 85 to 150 items; 5 hours maximum.'
  },
  'USMLE-STEP-1': {
    vendor: 'FSMB / NBME',
    examUrl: 'https://www.usmle.org/step-exams/step-1',
    logistics: { items: 280, minutes: 480, passMark: 196, scale: 300, itemTypes: ['multiple choice', 'scenario'] },
    style: { scenarioShare: 90 },
    notes: 'USMLE Step 1: 7 blocks of 40 items = 280 questions total; 8-hour test day. Pass/Fail threshold.'
  },
  'MCAT': {
    vendor: 'AAMC',
    examUrl: 'https://students-residents.aamc.org/taking-mcat-exam/taking-mcat-exam',
    logistics: { items: 230, minutes: 375, passMark: 500, scale: 528, itemTypes: ['passage-based', 'independent multiple choice'] },
    style: { scenarioShare: 85 },
    notes: 'MCAT: 4 sections (CPBS, CARS, BBLS, PSBB) totaling 230 questions in 6 hours 15 minutes testing time.'
  },
  'NEET': {
    vendor: 'National Testing Agency',
    examUrl: 'https://neet.nta.nic.in/',
    logistics: { items: 180, minutes: 200, passMark: 137, scale: 720, itemTypes: ['multiple choice'] },
    style: { scenarioShare: 50 },
    notes: 'NEET-UG: 200 items (attempt 180), Physics, Chemistry, Biology (Botany & Zoology) in 3 hours 20 minutes.'
  },
  'TEAS': {
    vendor: 'ATI Nursing Education',
    examUrl: 'https://www.atitesting.com/teas',
    logistics: { items: 170, minutes: 209, passMark: 65, scale: 100, itemTypes: ['multiple choice', 'multiple response', 'fill-in-the-blank'] },
    style: { scenarioShare: 40 },
    notes: 'ATI TEAS Version 7: 170 questions across Reading, Math, Science, and English in 209 minutes.'
  },
  'CPC': {
    vendor: 'AAPC',
    examUrl: 'https://www.aapc.com/certifications/cpc',
    logistics: { items: 100, minutes: 240, passMark: 70, scale: 100, itemTypes: ['multiple choice', 'coding case'] },
    style: { scenarioShare: 70 },
    notes: 'AAPC CPC Certified Professional Coder: 100 questions in 4 hours using CPT, ICD-10-CM, and HCPCS Level II code books.'
  },

  // Batch 2: Finance & Accounting
  'CFA-LEVEL-1': {
    vendor: 'CFA Institute',
    examUrl: 'https://www.cfainstitute.org/en/programs/cfa/curriculum/level-i',
    logistics: { items: 180, minutes: 270, passMark: 70, scale: 100, itemTypes: ['multiple choice'] },
    style: { scenarioShare: 50 },
    notes: 'CFA Level 1: Two 135-minute sessions with 90 multiple-choice questions each (180 total).'
  },
  'CPA-FAR': {
    vendor: 'AICPA',
    examUrl: 'https://www.aicpa-cima.com/resources/toolkit/cpa-exam',
    logistics: { items: 50, minutes: 240, passMark: 75, scale: 99, itemTypes: ['multiple choice', 'task-based simulation'] },
    style: { scenarioShare: 60 },
    notes: 'CPA FAR (Financial Accounting and Reporting): 50 MCQs + 7 Task-Based Simulations in 4 hours.'
  },
  'CPA-AUD': {
    vendor: 'AICPA',
    examUrl: 'https://www.aicpa-cima.com/resources/toolkit/cpa-exam',
    logistics: { items: 78, minutes: 240, passMark: 75, scale: 99, itemTypes: ['multiple choice', 'task-based simulation'] },
    style: { scenarioShare: 60 },
    notes: 'CPA AUD (Auditing and Attestation): 78 MCQs + 7 Task-Based Simulations in 4 hours.'
  },
  'CPA-REG': {
    vendor: 'AICPA',
    examUrl: 'https://www.aicpa-cima.com/resources/toolkit/cpa-exam',
    logistics: { items: 72, minutes: 240, passMark: 75, scale: 99, itemTypes: ['multiple choice', 'task-based simulation'] },
    style: { scenarioShare: 60 },
    notes: 'CPA REG (Taxation and Regulation): 72 MCQs + 8 Task-Based Simulations in 4 hours.'
  },
  'FINRA-SIE': {
    vendor: 'FINRA',
    examUrl: 'https://www.finra.org/registration-exams-ce/qualification-exams/securities-industry-essentials-exam',
    logistics: { items: 75, minutes: 105, passMark: 70, scale: 100, itemTypes: ['multiple choice'] },
    style: { scenarioShare: 45 },
    notes: 'FINRA SIE (Securities Industry Essentials): 75 scored questions + 10 unscored in 1 hour 45 minutes.'
  },
  'FRM-PART-1': {
    vendor: 'GARP',
    examUrl: 'https://www.garp.org/frm',
    logistics: { items: 100, minutes: 240, passMark: 70, scale: 100, itemTypes: ['multiple choice'] },
    style: { scenarioShare: 55 },
    notes: 'GARP FRM Part 1: 100 multiple-choice questions in 4 hours.'
  },
  'CMA-P1': {
    vendor: 'IMA',
    examUrl: 'https://www.imanet.org/cma-certification',
    logistics: { items: 100, minutes: 240, passMark: 360, scale: 500, itemTypes: ['multiple choice', 'essay'] },
    style: { scenarioShare: 50 },
    notes: 'IMA CMA Part 1 (Financial Planning, Performance, and Analytics): 100 MCQs + 2 30-minute essays in 4 hours.'
  },

  // Batch 3: Legal, Regulatory & Public Admin
  'LSAT': {
    vendor: 'LSAC',
    examUrl: 'https://www.lsac.org/lsat',
    logistics: { items: 75, minutes: 140, passMark: 155, scale: 180, itemTypes: ['multiple choice', 'logical reasoning', 'reading comprehension'] },
    style: { scenarioShare: 75 },
    notes: 'LSAT: Three 35-minute scored sections (Logical Reasoning, Reading Comprehension) + 1 unscored section.'
  },
  'CLAT': {
    vendor: 'Consortium of NLUs',
    examUrl: 'https://consortiumofnlus.ac.in/',
    logistics: { items: 120, minutes: 120, passMark: 80, scale: 120, itemTypes: ['passage-based multiple choice'] },
    style: { scenarioShare: 80 },
    notes: 'CLAT-UG: 120 passage-based MCQs across English, Current Affairs/GK, Legal Reasoning, Logical Reasoning, and Quantitative Techniques.'
  },
  'MBE': {
    vendor: 'NCBE',
    examUrl: 'https://www.ncbex.org/exams/mbe/',
    logistics: { items: 200, minutes: 360, passMark: 135, scale: 200, itemTypes: ['multiple choice'] },
    style: { scenarioShare: 85 },
    notes: 'Multistate Bar Examination (MBE): 200 multiple-choice questions administered across two 3-hour sessions.'
  },
  'CAMS': {
    vendor: 'ACAMS',
    examUrl: 'https://www.acams.org/en/certifications/cams-certification',
    logistics: { items: 120, minutes: 210, passMark: 75, scale: 120, itemTypes: ['multiple choice', 'multiple response'] },
    style: { scenarioShare: 65 },
    notes: 'ACAMS Certified Anti-Money Laundering Specialist: 120 questions in 3.5 hours.'
  },
  'UPSC-GS1': {
    vendor: 'UPSC',
    examUrl: 'https://upsc.gov.in/',
    logistics: { items: 100, minutes: 120, passMark: 90, scale: 200, itemTypes: ['multiple choice'] },
    style: { scenarioShare: 60 },
    notes: 'UPSC Civil Services Prelims Paper 1 (General Studies): 100 questions, 200 marks, 2 hours.'
  },
  'UPSC-CSAT': {
    vendor: 'UPSC',
    examUrl: 'https://upsc.gov.in/',
    logistics: { items: 80, minutes: 120, passMark: 66, scale: 200, itemTypes: ['multiple choice', 'reading comprehension', 'analytical reasoning'] },
    style: { scenarioShare: 70 },
    notes: 'UPSC Civil Services Prelims Paper 2 (CSAT): 80 questions, 200 marks, qualifying score 33% (66 marks).'
  },
  'SSC-CGL': {
    vendor: 'Staff Selection Commission',
    examUrl: 'https://ssc.nic.in/',
    logistics: { items: 100, minutes: 60, passMark: 130, scale: 200, itemTypes: ['multiple choice'] },
    style: { scenarioShare: 40 },
    notes: 'SSC-CGL Tier 1: 100 questions (25 Reasoning, 25 GA, 25 Quantitative Aptitude, 25 English) in 60 minutes.'
  },

  // Batch 4: AP & Admissions
  'AP-CALC-BC': {
    vendor: 'College Board',
    examUrl: 'https://apstudents.collegeboard.org/courses/ap-calculus-bc',
    logistics: { items: 45, minutes: 195, passMark: 3, scale: 5, itemTypes: ['multiple choice', 'free response'] },
    style: { scenarioShare: 30 },
    notes: 'AP Calculus BC: 45 multiple-choice questions (105 min) + 6 free-response questions (90 min).'
  },
  'AP-PHYSICS-1': {
    vendor: 'College Board',
    examUrl: 'https://apstudents.collegeboard.org/courses/ap-physics-1-algebra-based',
    logistics: { items: 50, minutes: 180, passMark: 3, scale: 5, itemTypes: ['multiple choice', 'free response'] },
    style: { scenarioShare: 50 },
    notes: 'AP Physics 1: 50 MCQs (90 min) + 5 free-response questions (90 min).'
  },
  'AP-BIOLOGY': {
    vendor: 'College Board',
    examUrl: 'https://apstudents.collegeboard.org/courses/ap-biology',
    logistics: { items: 60, minutes: 180, passMark: 3, scale: 5, itemTypes: ['multiple choice', 'free response'] },
    style: { scenarioShare: 65 },
    notes: 'AP Biology: 60 MCQs (90 min) + 6 free-response questions (90 min).'
  },
  'AP-CHEMISTRY': {
    vendor: 'College Board',
    examUrl: 'https://apstudents.collegeboard.org/courses/ap-chemistry',
    logistics: { items: 60, minutes: 195, passMark: 3, scale: 5, itemTypes: ['multiple choice', 'free response'] },
    style: { scenarioShare: 50 },
    notes: 'AP Chemistry: 60 MCQs (90 min) + 7 free-response questions (105 min).'
  },
  'AP-CSA': {
    vendor: 'College Board',
    examUrl: 'https://apstudents.collegeboard.org/courses/ap-computer-science-a',
    logistics: { items: 40, minutes: 180, passMark: 3, scale: 5, itemTypes: ['multiple choice', 'free response'] },
    style: { scenarioShare: 40 },
    notes: 'AP Computer Science A: 40 MCQs (90 min) + 4 Java free-response questions (90 min).'
  },
  'AP-MACRO': {
    vendor: 'College Board',
    examUrl: 'https://apstudents.collegeboard.org/courses/ap-macroeconomics',
    logistics: { items: 60, minutes: 130, passMark: 3, scale: 5, itemTypes: ['multiple choice', 'free response'] },
    style: { scenarioShare: 45 },
    notes: 'AP Macroeconomics: 60 MCQs (70 min) + 3 free-response questions (60 min).'
  },
  'ACT': {
    vendor: 'ACT Inc.',
    examUrl: 'https://www.act.org/',
    logistics: { items: 215, minutes: 175, passMark: 21, scale: 36, itemTypes: ['multiple choice'] },
    style: { scenarioShare: 60 },
    notes: 'ACT: English (75 items, 45 min), Math (60 items, 60 min), Reading (40 items, 35 min), Science (40 items, 35 min).'
  },
  'TOEFL-IBT': {
    vendor: 'ETS',
    examUrl: 'https://www.ets.org/toefl/test-takers/ibt/about.html',
    logistics: { items: 56, minutes: 120, passMark: 80, scale: 120, itemTypes: ['reading', 'listening', 'speaking', 'writing'] },
    style: { scenarioShare: 70 },
    notes: 'TOEFL iBT: ~2 hours for Reading (20 questions), Listening (28 questions), Speaking (4 tasks), Writing (2 tasks).'
  },
  'IELTS-ACADEMIC': {
    vendor: 'British Council',
    examUrl: 'https://ielts.org/',
    logistics: { items: 80, minutes: 165, passMark: 6.5, scale: 9.0, itemTypes: ['listening', 'reading', 'writing', 'speaking'] },
    style: { scenarioShare: 75 },
    notes: 'IELTS Academic: Listening (40 items, 30 min), Reading (40 items, 60 min), Writing (2 tasks, 60 min), Speaking (11-14 min).'
  },

  // Open & Unmapped Tracks
  'DCA': {
    vendor: 'Docker',
    examUrl: 'https://www.docker.com/',
    logistics: { items: 55, minutes: 90, passMark: 70, scale: 100, itemTypes: ['multiple choice', 'multiple response'] },
    style: { scenarioShare: 50 },
    notes: 'Docker Certified Associate: 55 questions in 90 minutes covering orchestration, security, networking, storage, installation.'
  },
  'NCA-GENL': {
    vendor: 'NVIDIA',
    examUrl: 'https://www.nvidia.com/en-us/training/certification/',
    logistics: { items: 50, minutes: 60, passMark: 70, scale: 100, itemTypes: ['multiple choice'] },
    style: { scenarioShare: 40 },
    notes: 'NVIDIA-Certified Associate - Generative AI LLMs: 50 questions in 60 minutes.'
  },
  'GH-300': {
    vendor: 'GitHub',
    examUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/github-copilot/',
    logistics: { items: 50, minutes: 60, passMark: 700, scale: 1000, itemTypes: ['multiple choice', 'multiple response'] },
    style: { scenarioShare: 50 },
    notes: 'Microsoft Certified: GitHub Copilot: 50 questions in 60 minutes.'
  },
  'GH-FOUNDATIONS': {
    vendor: 'GitHub',
    examUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/github-foundations/',
    logistics: { items: 60, minutes: 120, passMark: 700, scale: 1000, itemTypes: ['multiple choice'] },
    style: { scenarioShare: 40 },
    notes: 'GitHub Foundations: 60 multiple-choice questions in 120 minutes.'
  },
  'SAP-ABAP': {
    vendor: 'SAP',
    examUrl: 'https://training.sap.com/certification/',
    logistics: { items: 80, minutes: 180, passMark: 65, scale: 100, itemTypes: ['multiple choice', 'multiple response'] },
    style: { scenarioShare: 45 },
    notes: 'ABAP with SAP NetWeaver 7.5: 80 questions in 180 minutes.'
  }
};

fs.writeFileSync('seed/raw/EXAM_CONTRACTS.universal.json', JSON.stringify(universalContracts, null, 2) + '\n');
console.log('Created EXAM_CONTRACTS.universal.json with', Object.keys(universalContracts).length, 'contracts');
