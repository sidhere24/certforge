import fs from 'node:fs';
import { scoutVideoForLesson } from './scout_engine.mjs';

const itilLessons = [
  '1.1 Services, service management and the people around them',
  '1.2 Creating value with services: cost, value, outcome, output and risk',
  '1.3 Service relationships, service offerings and service consumption',
  '2.1 The seven guiding principles and how they interact',
  '2.2 Focus on value, start where you are, and progress iteratively with feedback',
  '2.3 Collaborate, think holistically, keep it simple, optimize and automate',
  '3.1 Organisations and people',
  '3.2 Partners and suppliers',
  '3.3 Information and technology, and value streams and processes',
  '4.1 What the service value system is and what it is made of',
  '4.2 Opportunity, demand, value and governance in the system',
  '4.3 Using the system: from the practices to the customer',
  '5.1 The service value chain and how the activities interconnect',
  '5.2 Plan, improve and engage',
  '5.3 Design and transition, obtain/build, and deliver and support',
  '6.1 The purposes of the practices, part one',
  '6.2 The purposes of the practices, part two',
  '6.3 The seven key terms and the distinctions between them',
  '7.1 Continual improvement and change enablement',
  '7.2 Incident management and problem management',
  '7.3 Service request management, the service desk and service level management'
];

console.log(`Scouting ${itilLessons.length} ITIL 4 Foundation lessons...`);

const itilResults = [];
for (const l of itilLessons) {
  const vid = await scoutVideoForLesson(l, 'ITIL', 'ITIL-4-FOUNDATION');
  if (vid) {
    console.log(`[ITIL] "${l.slice(0, 35)}" -> "${vid.title.slice(0, 45)}" (${vid.channel}, ${Math.round(vid.duration/60)}m)`);
    itilResults.push({ lesson: l, video: vid });
  } else {
    console.log(`[ITIL] "${l.slice(0, 35)}" -> NO MATCH`);
  }
}

fs.writeFileSync('scratch/itil4_video_results.json', JSON.stringify(itilResults, null, 2));
console.log(`\nFinished ITIL: ${itilResults.length}/${itilLessons.length} matched.`);
