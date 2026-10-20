// Append the navigation round to the ledger.
import fs from 'node:fs';

const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
const before = t.length;

t += `
## The navigation round (four more things the reader asked for)

1. "The video is moving to the left, but the continuity in the playback is
   missing." The walkthrough used to be MOVED in the document when it docked,
   which re-created the iframe and restarted the video. It is now pinned with
   CSS instead - the same element, the same player, so the playback continues
   and keeps its position. The sidebar's own panels move down to make room.
2. "The course title highlighting is not happening; we do not need to brand
   twice in a single page." The CertForge brand was in the top bar AND in
   the sidebar. The top bar's brand is now hidden whenever the sidebar is
   there (the signed-out landing page keeps it, because it has no sidebar).
   The outline in the lesson sidebar marks the section being read.
3. "Let the main menu collapse into icons and expand when the cursor moves
   into the area." On a lesson the sidebar folds to a 74px icon rail and
   opens on hover, over the content, without moving the page.
4. "Let the course modules and the subtopics come as menus, for the easier
   navigation and jump between topics." The lesson sidebar now carries a
   Course contents panel: every module of the course, every lesson under it,
   with the lesson being read marked. One click jumps to any topic.
`;

fs.writeFileSync(f, t);
console.log(`ledger updated (+${t.length - before} characters)`);
