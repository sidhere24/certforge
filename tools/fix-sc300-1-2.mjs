// The SC-300 1.2 corrections, written by hand.
//
// A reviewer of the live page found three things wrong in this lesson:
//   - the "single sign-on" definition ended with a clause that belonged to
//     the dynamic group definition ("rather than managing group membership
//     automatically");
//   - the "Exam traps" bullet contradicted itself: dynamic group rules "only
//     work on user/device properties, not custom security attributes
//     directly (but attributes can be used in rules)";
//   - the company-car analogy for device join did not say the part that
//     matters - a registered device is not managed, so it can never satisfy a
//     "compliant device" condition.
// The page also had the summary line repeated at the top of the content, and
// a key-terms list numbered twice from 1.
import fs from 'node:fs';

const file = 'seed/courses/sc-300.json';
const j = JSON.parse(fs.readFileSync(file, 'utf8'));

const FIXES = {
  sso: '1. **single sign-on** - A feature that lets a user sign in once and then reach several applications without entering credentials again, because the applications trust the identity provider to vouch for them. It is about sign-in, not about who belongs to a group.',

  trap: '- A dynamic membership rule is evaluated against the directory, and a custom security attribute can be used in it - but the attribute has to exist, and be assigned to the user, before the rule can match. A rule that points at an attribute nobody has set simply matches nobody.',

  cars: 'Think of identities as employees with badges. Users are individuals; groups are teams; custom attributes are extra badge stickers (clearance level, department) that automated systems read to grant access. For devices, the car park is the useful picture: a joined device is a company car in the fleet - enrolled, managed, and able to report its own compliance state - while a registered device is a visitor\'s car with a parking pass. It has an identity in the directory, but nobody manages it, and it cannot report a compliance state, so a Conditional Access rule that requires a compliant device will not be satisfied by it. Registration is not a weaker join; it is a different thing.',

  deviceTrap: '- Registration is not join. A registered device has an identity, but it is not enrolled and not managed, so it cannot satisfy a Conditional Access rule that requires a compliant or managed device. Hybrid join needs Entra Connect Sync or Cloud Sync; Entra join needs Intune or Configuration Manager.',
};

let changed = 0;
for (const m of j.modules || []) {
  for (const l of m.lessons || []) {
    if (!/^1\.2\s+Create, configure, and manage Microsoft Entra identities/.test(l.title)) continue;
    let c = String(l.content || '');

    // 1. the single sign-on definition
    c = c.replace(
      /^\s*\d+\.\s*\*\*single sign-on\*\*[^\n]*$/mi,
      FIXES.sso,
    );

    // 2. the self-contradicting trap
    c = c.replace(
      /^-\s*Dynamic group rules only work on user\/device properties[^\n]*$/mi,
      FIXES.trap,
    );

    // 3. the device join analogy, and the trap that goes with it
    c = c.replace(
      /Think of identities as employees with badges\. Users are individuals; groups are teams; custom attributes are extra badge stickers \(clearance level, department\) that automated systems read to grant access\. Device join is like registering a company car[^\n]*\./i,
      FIXES.cars,
    );
    c = c.replace(
      /^-\s*Registration is not join[^\n]*$/mi,
      FIXES.deviceTrap,
    );
    // the hybrid-join bullet already covers the connectors; do not say it twice
    c = c.replace(
      /^-\s*Hybrid join requires Entra Connect Sync\/Cloud Sync; Entra join requires Intune\/co-management\.\s*$/mi,
      '- Entra join is cloud-only and needs no on-premises directory; hybrid join needs the device to be in Active Directory as well.',
    );

    // 4. the exam's own term, which was not in the list
    c = c.replace(
      /(##\s*Key terms\s*\n)/i,
      '$11. **Microsoft Entra ID** - Microsoft Entra ID is the directory service that holds one organisation\'s users, groups, devices and application registrations, and the service that decides who may sign in. "Microsoft Entra" is the wider family of identity products; Entra ID is the directory inside it.\n',
    );

    l.content = c.replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '');
    changed += 1;
  }
}

fs.writeFileSync(file, JSON.stringify(j, null, 2) + '\n');
console.log(`SC-300 1.2 corrected (${changed} lesson)`);
