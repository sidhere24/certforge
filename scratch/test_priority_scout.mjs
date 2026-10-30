import { scoutVideoForLesson } from './scout_engine.mjs';

const tests = [
  { exam: 'MD-102', vendor: 'Microsoft', lesson: '1.3 Implement identity and compliance' },
  { exam: 'MD-102', vendor: 'Microsoft', lesson: '3.2 Manage device updates' },
  { exam: 'SC-300', vendor: 'Microsoft', lesson: '1.2 Create, configure, and manage Microsoft Entra users and groups' },
  { exam: 'ITIL5-FDN', vendor: 'PeopleCert', lesson: '1.3 Service relationships, the service journey, and experience, strategy and transformation terms' },
  { exam: 'OKTA-OCP', vendor: 'Okta', lesson: 'Creating users, custom attributes and user states' },
  { exam: 'OKTA-OCP', vendor: 'Okta', lesson: 'Groups and group rules' },
  { exam: 'ITIL-4', vendor: 'PeopleCert', lesson: 'Key concepts of service management' }
];

console.log('Testing video scouting for priority lessons...');

for (const t of tests) {
  const result = await scoutVideoForLesson(t.lesson, t.vendor, t.exam);
  console.log(`\n[${t.exam}] "${t.lesson}"`);
  if (result) {
    console.log(`  MATCH: ${result.title}`);
    console.log(`  URL  : ${result.url}`);
    console.log(`  BY   : ${result.channel} (${Math.round(result.duration/60)} min, score ${result.score})`);
  } else {
    console.log('  NO MATCH FOUND');
  }
}
