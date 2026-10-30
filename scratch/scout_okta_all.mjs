import fs from 'node:fs';
import { scoutVideoForLesson } from './scout_engine.mjs';

const oktaLessons = [
  'Creating users, custom attributes and user types',
  'Groups and group rules',
  'Administrator roles, custom roles and resource sets',
  'Assigning people to groups and reading account states',
  'Adding an application from the Okta Integration Network',
  'Provisioning users into an application',
  'Assigning groups to applications and verifying the result',
  'Mapping Okta attributes to application attributes',
  'Expressions and custom attributes in mappings',
  'Deactivating a user and checking the access has gone',
  'Authenticators and Okta Verify',
  'Authenticator enrollment policies and rules',
  'Authentication policies and the global session policy',
  'Password policies, self-service recovery and network zones',
  'Why a user cannot sign in to the organisation',
  'Expiring a password and clearing a user\'s sessions',
  'Application access from the dashboard and group assignment',
  'Finding an event in the System Log',
  'The reports that answer a question',
  'Getting help, status and community answers'
];

console.log(`Scouting ${oktaLessons.length} Okta OCP lessons...`);

const oktaResults = [];
for (const l of oktaLessons) {
  const vid = await scoutVideoForLesson(l, 'Okta', 'OKTA-OCP');
  if (vid) {
    console.log(`[OKTA] "${l.slice(0, 35)}" -> "${vid.title.slice(0, 45)}" (${vid.channel}, ${Math.round(vid.duration/60)}m)`);
    oktaResults.push({ lesson: l, video: vid });
  } else {
    console.log(`[OKTA] "${l.slice(0, 35)}" -> NO MATCH`);
  }
}

fs.writeFileSync('scratch/okta_video_results.json', JSON.stringify(oktaResults, null, 2));
console.log(`\nFinished Okta: ${oktaResults.length}/${oktaLessons.length} matched.`);
