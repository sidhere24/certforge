// The exemplar: a lesson written by hand to the teaching contract.
//
// This is the lesson a learner met on the SC-300 page and found wanting:
// "Microsoft Entra ID is the identity plane for Microsoft cloud. A tenant is
// isolated with its own default .onmicrosoft.com domain; custom domains are
// added and verified via TXT/MX DNS records..." - three sentences, four terms
// used and never defined.
//
// The rewrite below is the standard every other lesson is measured against,
// and it is the example the automated rewriter is given.
//
// Usage: node tools/write-exemplar-lesson.mjs
import fs from 'node:fs';
import path from 'node:path';

const FILE = path.join('seed', 'courses', 'sc-300.json');
const def = JSON.parse(fs.readFileSync(FILE, 'utf8'));

const content = `## What this is
Microsoft Entra tenant configuration is the administrative layer of one organisation's cloud identity. It decides who may do what, which names people sign in with, and the defaults every user, group and device obeys.

## What you will be able to do
- Explain what a tenant is, what it owns, and why two organisations never share one
- Add a custom domain to a tenant and verify it with the right DNS records
- Choose between a built-in role, a custom role, and an eligible assignment that needs activation
- Scope delegation with an administrative unit instead of granting global rights
- Tell a security group apart from a Microsoft 365 group, and know which one a scenario is asking for

## The key ideas
**Roles decide who may act.** A role is a named bundle of permissions - read all audit logs, reset a user's password, add members to a group. Entra ships with built-in roles such as Global Administrator, User Administrator and Security Reader, which cover most organisations out of the box. A custom role is for when the built-ins are too broad (the built-in does more than the job needs) or too narrow (the job needs a permission no built-in bundles together). The rule that catches people out: a custom role can only combine permissions that already exist inside some built-in role. You cannot invent a new permission.

**Scope decides where the role applies.** Every role assignment carries a scope. The widest is the tenant itself, which is why Global Administrator is dangerous. Narrower scopes are one application, one administrative unit, one resource. Scope is the point of least privilege: a support engineer who resets passwords for one department should hold a role scoped to exactly those people.

**Eligibility makes privilege temporary.** A permanent Global Administrator assignment means that account can do anything, forever, with no trace of intent. Privileged Identity Management (PIM) changes that: the assignment is *eligible*, and the administrator *activates* it for a set number of minutes, usually with multifactor authentication and a stated reason. It expires on its own, and the activation lands in the audit log.

**Names come from domains.** Every tenant has a default domain ending in .onmicrosoft.com, created for it automatically. It works, but nobody signs in with it. A custom domain - contoso.com - is what users actually type. Verifying it means proving you control it, and the proof is a DNS record: the **TXT record** holds a string only you and Microsoft can see, and the **MX record** points the domain's mail at a mail exchanger. Verified domains can be made the primary sign-in domain, which changes what users see on the sign-in page. The default domain stays, because accounts created with it keep working with it.

**Administrative units let you delegate.** An administrative unit is a container inside the tenant holding users, groups or devices - one kind per unit, not a mixture. You assign a role to the unit, and the administrator manages only what is inside it. A regional support team gets a unit for its own users and a role scoped to that unit, without ever seeing the rest of the directory.

**Settings are the tenant's defaults.** The user, group and device settings pages set what is possible by default across the whole tenant: who may register applications, who may create groups, who may join devices, whether multifactor authentication is required to join a device, how many devices one user may register, who may use the admin portal. These are tenant-wide. There is no per-user override for "users can register applications" - it is on for the tenant or off for the tenant.

## Key terms
- **Microsoft Entra ID** - the cloud directory holding one organisation's users, groups, applications and devices, and the service that decides who may sign in to what.
- **Tenant** - the isolated container for one organisation's directory, with its own default .onmicrosoft.com domain and its own copy of every identity. Two tenants never share an identity.
- **TXT record** - a DNS record holding a text value. Microsoft uses it as proof of ownership: you publish the exact string it gives you, and Microsoft reads it back.
- **DNS (domain name system)** - the naming system that turns a domain name into the addresses services are reached at. The records below live in the zone file that DNS is read from.
- **MX record** - a DNS record pointing a domain's mail at a mail exchanger. Entra asks for one when a custom domain will also carry email, because sending mail for a domain with no mail route fails.
- **Security group** - a group whose only purpose is access control: members and permissions assigned to it, and nothing else. No shared mailbox, no calendar, no library, no conversation. Use it when the question is "who may do this".
- **Microsoft 365 group** - a group that adds shared services to the membership: a shared mailbox and calendar, a document library and a conversation, each member needing a Microsoft 365 licence. Use it when people work together on the same content. Dynamic membership rules and group-based licensing (licences handed out automatically from group membership) live here too.
- **Dynamic group** - a group whose membership is calculated by a rule (every member of the finance department) rather than assigned by hand, and updates itself as the directory changes.
- **Administrative unit** - a container inside a tenant holding users, groups or devices - one kind only - so a role can be delegated over just that population.
- **PIM (Privileged Identity Management)** - the feature that makes a privileged assignment time-limited: the administrator is *eligible* for the role and activates it, with multifactor authentication and a reason, for a limited time.
- **App registration** - the directory object representing an application, its sign-in settings and its permissions; what a developer creates and what an administrator grants consent to.
- **Least privilege** - giving a person or workload only the permissions the job needs. In Entra: narrow roles, narrow scopes, and eligible rather than permanent assignments.

## In practice
**Adding a custom domain, end to end.**
1. Sign in to the Microsoft Entra admin center as a Global Administrator and open **Identity > Domains**.
2. Choose **Add custom domain**, type the name (for example *contoso.com*), and Microsoft generates a TXT record for you - a name and a long random value. It also asks for MX records when the domain will carry mail.
3. Open the DNS zone for contoso.com at whoever hosts your DNS and add a **TXT** record with exactly that name and value. A slightly different value, or the right value in the wrong zone, does not count.
4. Wait for the record to propagate - minutes or hours, depending on the TTL you set - then return and choose **Verify domain**.
5. Once verified, set the domain as the **primary** domain if users should sign in with contoso.com. The .onmicrosoft.com default stays, because accounts created with it keep working with it.

**What the verifier is checking.** The TXT record proves control: only someone who can edit that zone could publish the value, and the value changes for every attempt, so a stale copy will not do. The MX records prove the domain is meant to carry mail, and point it at Exchange Online.

**A delegation that stays inside its lane.** A support team for the retail business should not reset passwords for engineering. The fix: create an administrative unit containing the retail users, assign User Administrator scoped to that unit, and make the assignment eligible in PIM. The administrator can act on the people in the unit, cannot reach the rest of the tenant, and every activation is logged with the reason given.

## Common mistakes
- **Verifying before the DNS change has propagated.** The verifier reads public DNS, so a just-added record can fail even when it is correct.
- **Adding a domain that belongs to another tenant.** A domain can be verified in one tenant only.
- **Expecting a custom role to grant a permission no built-in role has.** Custom roles assemble from the existing set; they cannot widen it.
- **Putting users and groups in one administrative unit.** A unit holds users, or groups, or devices.
- **Using a security group where people expect a shared mailbox.** That is a Microsoft 365 group, and it needs a licence per member.
- **Leaving privileged roles permanent.** An eligible assignment with activation, multifactor authentication and a reason is auditable; a permanent one is not.

## Where to read more
- Microsoft Learn, "Add or verify a custom domain in Microsoft Entra ID" - the exact DNS values Microsoft asks for, and what each record is for.
- Microsoft Learn, "Understand Microsoft Entra ID roles" - the built-in role list and what each one can do.
- Microsoft Learn, "Plan and implement privileged access" - eligible assignments, activation settings and approval workflows.`;

const tasks = [
  'Open Identity > Overview in the Microsoft Entra admin center and write down the tenant\'s default .onmicrosoft.com domain',
  'Open Identity > Groups > New group, create a group named "Contoso Support" as a security group, and note which tab adds members',
  'Open Identity > Roles > Custom roles and read the create screen, noting where the list of assignable actions comes from',
  'Open Identity > Domains > Add custom domain, type contoso.com, and copy the TXT name and value Microsoft asks for into your notes',
  'In a DNS zone you control, create a TXT record with that name and value, then return to the admin center and choose Verify domain',
  'Read Identity > Users > Settings and list the three switches a tenant administrator can change for every user at once',
];

const overview = 'How one organisation\'s cloud identity is administered: which roles exist, how their scope is narrowed, how a custom domain is proved with DNS, and the tenant-wide settings that apply to every user, group and device.';

let touched = 0;
for (const m of def.modules || []) {
  for (const l of m.lessons || []) {
    if (/^1\.1\s+Configure and manage a Microsoft Entra tenant/.test(l.title)) {
      l.content = content;
      l.tasks = tasks;
      l.overview = overview;
      l.est_minutes = Math.max(3, Math.round(content.length / 350) + (l.questions || []).length);
      touched += 1;
    }
  }
}
if (!touched) { console.error('the exemplar lesson was not found - check the title in the file'); process.exit(1); }
fs.writeFileSync(FILE, JSON.stringify(def, null, 2) + '\n');
console.log(`exemplar written: ${content.length}c of content, ${tasks.length} checklist items -> ${FILE}`);
