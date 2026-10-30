import fs from 'node:fs';

// 1. Conflicts
const conflicts = JSON.parse(fs.readFileSync('scratch/conflict_replacements.json', 'utf8'));

// 2. Okta
const oktaRaw = JSON.parse(fs.readFileSync('scratch/okta_video_results.json', 'utf8'));
const oktaCurated = oktaRaw.map(item => {
  if (item.lesson === 'Assigning people to groups and reading account states') {
    return {
      lesson: item.lesson,
      video: {
        id: 'zeZFvnpIQ3E',
        title: 'Assign Users to Multiple Groups Using a Group Rule | Okta Support',
        channel: 'Okta',
        duration: 138,
        url: 'https://www.youtube.com/watch?v=zeZFvnpIQ3E',
        topic: item.lesson,
        vendor: 'Okta'
      }
    };
  }
  if (item.lesson === 'Mapping Okta attributes to application attributes') {
    return {
      lesson: item.lesson,
      video: {
        id: 'o2iULGlN7lA',
        title: 'Add Application Attributes in Profile Editor | Okta Support',
        channel: 'Okta',
        duration: 101,
        url: 'https://www.youtube.com/watch?v=o2iULGlN7lA',
        topic: item.lesson,
        vendor: 'Okta'
      }
    };
  }
  if (item.lesson === 'Why a user cannot sign in to the organisation') {
    return {
      lesson: item.lesson,
      video: {
        id: '3u43OJYjupc',
        title: 'Okta Self-Service Account Unlock Process | Okta Support',
        channel: 'Okta',
        duration: 90,
        url: 'https://www.youtube.com/watch?v=3u43OJYjupc',
        topic: item.lesson,
        vendor: 'Okta'
      }
    };
  }
  if (item.lesson === "Expiring a password and clearing a user's sessions") {
    return {
      lesson: item.lesson,
      video: {
        id: 'MwrdxOhpUgQ',
        title: 'How to Clear User Session | Okta Support',
        channel: 'Okta',
        duration: 85,
        url: 'https://www.youtube.com/watch?v=MwrdxOhpUgQ',
        topic: item.lesson,
        vendor: 'Okta'
      }
    };
  }
  return item;
});

// 3. ITIL 4
const itil4Raw = JSON.parse(fs.readFileSync('scratch/itil4_video_results.json', 'utf8'));
const itil4Curated = itil4Raw.map(item => {
  if (item.lesson === '3.1 Organisations and people') {
    return {
      lesson: item.lesson,
      video: {
        id: 'wYQD2gO8HgE',
        title: 'ITIL 4 & IT Service Management Basics - Dimension #1: Organizations and People',
        channel: 'TeachMeIT',
        duration: 175,
        url: 'https://www.youtube.com/watch?v=wYQD2gO8HgE',
        topic: item.lesson,
        vendor: 'ITIL'
      }
    };
  }
  if (item.lesson === '4.3 Using the system: from the practices to the customer') {
    return {
      lesson: item.lesson,
      video: {
        id: 'HrXh2P721SI',
        title: 'ITIL 4 Foundation: The Service Value System Components Explained',
        channel: 'CCS Learning Academy',
        duration: 679,
        url: 'https://www.youtube.com/watch?v=HrXh2P721SI',
        topic: item.lesson,
        vendor: 'ITIL'
      }
    };
  }
  if (item.lesson === '5.2 Plan, improve and engage' || item.lesson === '5.3 Design and transition, obtain/build, and deliver and support') {
    return {
      lesson: item.lesson,
      video: {
        id: 's2zugvHkQNo',
        title: 'ITIL 4 Service Value Chain: 6 Activities Explained (P.I.E. D.O.D.)',
        channel: 'ACETHECERT.ONLINE',
        duration: 428,
        url: 'https://www.youtube.com/watch?v=s2zugvHkQNo',
        topic: item.lesson,
        vendor: 'ITIL'
      }
    };
  }
  if (item.lesson === '6.1 The purposes of the practices, part one' || item.lesson === '6.2 The purposes of the practices, part two') {
    return {
      lesson: item.lesson,
      video: {
        id: 'Pc9kC-oiG0s',
        title: 'Tutorial 30 | ITIL 4 Management Practices (34) | ITIL ® 4',
        channel: 'Technophilia',
        duration: 388,
        url: 'https://www.youtube.com/watch?v=Pc9kC-oiG0s',
        topic: item.lesson,
        vendor: 'ITIL'
      }
    };
  }
  return item;
});

fs.writeFileSync('scratch/okta_curated.json', JSON.stringify(oktaCurated, null, 2));
fs.writeFileSync('scratch/itil4_curated.json', JSON.stringify(itil4Curated, null, 2));
console.log('Curated Okta (20) and ITIL 4 (21) saved.');
