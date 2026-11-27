import fs from 'node:fs';

const raw = fs.readFileSync('C:\\CertForge\\seed\\raw\\staged\\TAKING.entrance.json');
let text;
if (raw[0] === 0xFF && raw[1] === 0xFE) {
  text = raw.toString('utf16le');
} else {
  text = raw.toString('utf8');
}
// Strip BOM if present
if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);

const oldData = JSON.parse(text);
console.log('Old keys count:', Object.keys(oldData).length);
console.log('Keys:', Object.keys(oldData).sort().join(', '));

// My new entries - I need to reconstruct them since I overwrote the file
const newEntries = {
  CLAT: {
    taking: {
      delivery: 'Offline (pen-and-paper) mode at test centers across India. Conducted once a year by the Consortium of National Law Universities.',
      session: '2:00 PM to 4:00 PM (2 hours). Entry into test centre premises from 1:00 PM onwards. Entry not permitted after 2:15 PM.',
      items: 'Multiple-choice questions across English, General Knowledge, Legal Reasoning, Logical Reasoning, and Quantitative Techniques.',
      navigation: 'Paper-based format; candidates can move within the question paper during the exam session.',
      marking: 'Negative marking applied (0.25 mark deducted for each wrong answer). One mark for each correct answer.',
      materials: 'CLAT admit card, valid photo ID proof, pen/pencil as specified.',
      proctor: 'Test centre staff conduct identity checking and security screening.',
      note: 'Reach the exam centre at least 90 minutes before reporting time.'
    },
    style: { scenarioShare: 55, promptChars: [100, 200], explanationChars: [160, 300], reasonChars: [70, 120], notes: 'CLAT items test comprehension, reasoning, and aptitude for legal education.' },
    sources: { examGuide: 'https://clat2026.consortiumofnlus.ac.in/clat-2026/', examPage: 'https://clat2026.consortiumofnlus.ac.in/clat-2026/pg-instructions.html' },
    checkedAt: '2026-11-27T00:00:00Z'
  },
  'NEET-UG': {
    taking: {
      delivery: 'Offline (pen-and-paper) mode at test centers across India and select international locations. Conducted by NTA.',
      session: 'Single session, typically 3 hours 20 minutes. Candidates must reach the exam centre at least 1-2 hours early.',
      items: '180 multiple-choice questions: Physics (45), Chemistry (45), Biology (90).',
      navigation: 'Paper-based format; candidates can move within the question booklet during the exam session.',
      marking: '+4 for each correct answer, -1 for each incorrect answer, 0 for unattempted questions.',
      materials: 'NEET admit card, valid ID proof, passport-size photographs, pen.',
      proctor: 'NTA test center staff conduct identity checking and security screening. CCTV monitoring.',
      note: 'No entry after cutoff time. Dress code: simple clothes.'
    },
    style: { scenarioShare: 60, promptChars: [90, 180], explanationChars: [150, 280], reasonChars: [60, 110], notes: 'NEET items test knowledge of Physics, Chemistry, and Biology at Class 11-12 level.' },
    sources: { examGuide: 'https://neet.nta.nic.in/', examPage: 'https://neet.nta.nic.in/' },
    checkedAt: '2026-11-27T00:00:00Z'
  },
  'TOEFL-IBT': {
    taking: {
      delivery: 'Test center (computer or paper) or at home (TOEFL iBT Home Edition). Administered by ETS.',
      session: 'Four sections: Reading, Listening, Speaking, Writing. Total testing time approximately 3 hours.',
      items: 'Reading ~20 questions (35 min). Listening ~28 questions (36 min). Speaking 4 tasks (16 min). Writing 2 tasks (29 min).',
      navigation: 'Can move within Reading and Listening sections. Speaking and Writing tasks are timed individually.',
      marking: 'Scaled score 0-120 (each section 0-30). No penalty for wrong answers.',
      materials: 'ETS-approved identification with photograph and signature. Scratch paper and pencils provided.',
      proctor: 'Test center administrator verifies ID at check-in. Home Edition: live proctor, room inspection.',
      note: 'TOEFL iBT tests four English language skills. Scores valid for 2 years.'
    },
    style: { scenarioShare: 50, promptChars: [100, 180], explanationChars: [140, 260], reasonChars: [60, 110], notes: 'TOEFL iBT items test academic English proficiency.' },
    sources: { examGuide: 'https://www.ets.org/toefl/test-takers/ibt/about/content.html', examPage: 'https://www.ets.org/toefl/test-takers/ibt' },
    checkedAt: '2026-11-27T00:00:00Z'
  },
  'IELTS-ACADEMIC': {
    taking: {
      delivery: 'Test center (paper or computer) or IELTS Online (remote). Administered by British Council, IDP, Cambridge English.',
      session: 'Duration 2 hours 45 minutes. Listening 30 min, Reading 60 min, Writing 60 min, Speaking 11-14 min.',
      items: 'Listening 40 questions, Reading 40 questions, Writing 2 tasks, Speaking 3 parts.',
      navigation: 'Can move within each section. Speaking is face-to-face or video-call interview.',
      marking: 'Band score 0-9 for each section and overall. No penalty for wrong answers.',
      materials: 'Valid identification document. Pencil and eraser for paper-based test.',
      proctor: 'Test center staff verify ID. Speaking test by certified IELTS examiner.',
      note: 'IELTS Academic is for university admission and professional registration.'
    },
    style: { scenarioShare: 40, promptChars: [80, 160], explanationChars: [120, 240], reasonChars: [50, 90], notes: 'IELTS Academic items test English language proficiency for academic contexts.' },
    sources: { examGuide: 'https://takeielts.britishcouncil.org/en-gb/ielts-academic', examPage: 'https://takeielts.britishcouncil.org/en-gb/ielts-academic' },
    checkedAt: '2026-11-27T00:00:00Z'
  }
};

// Merge
const merged = { ...oldData, ...newEntries };
console.log('Merged keys count:', Object.keys(merged).length);

// Write back as UTF-8
fs.writeFileSync('C:\\CertForge\\seed\\raw\\staged\\TAKING.entrance.json', JSON.stringify(merged, null, 2) + '\n', 'utf8');
console.log('Written successfully');
