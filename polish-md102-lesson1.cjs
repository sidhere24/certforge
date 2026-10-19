const fs = require('fs');
const path = 'C:/CertForge/seed/courses/md-102.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));
const lessonIdx = data.modules[0].lessons.findIndex(l => l.title === '1.1 Add devices to Microsoft Entra ID');
const qs = data.modules[0].lessons[lessonIdx].questions;

function l(s) { return s.length; }

const polished = [
  {
    prompt: "Your healthcare consulting firm hires a contractor who brings a personally owned tablet for light email access. The device only needs a directory identity for Conditional Access checks - your team will not manage it through Intune. Which join method fits this BYOD device?",
    options: [
      "Microsoft Entra registration identifies personal hardware without giving Intune management control over it.",
      "Microsoft Entra join places corporate devices under full cloud identity and single sign-on management.",
      "Microsoft Entra hybrid join creates both an on-premises AD account and a cloud identity at once.",
      "Local domain join to AD DS requires on-premises infrastructure and full device management."
    ],
    correct: 0,
    difficulty: 2,
    explanation: "Registration identifies personally owned hardware in Entra ID while leaving it under user control. Join and hybrid join are intended for organization-owned devices, and domain join requires on-premises AD DS infrastructure and management.",
    optionReasons: [
      "Correct: registration identifies personally owned hardware in Entra ID while leaving it under user control.",
      "Wrong: Entra join manages corporate devices and grants organizational control that BYOD users do not want.",
      "Wrong: Hybrid join is for domain-joined corporate devices that retain on-premises AD membership.",
      "Wrong: Domain join to AD DS requires on-premises infrastructure and management of the personal device."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "Your company plans to join its corporate Windows 11 laptop fleet directly to Microsoft Entra ID before rollout. The security team wants to confirm the exact prerequisites before any devices are joined. Which two conditions must be satisfied before Entra join can succeed?",
    options: [
      "A hybrid agent installed plus domain administrator credentials on every device.",
      "Minimum operating system version plus appropriate user permissions to perform the join.",
      "An Intune licence assigned to each user and a valid Windows upgrade key.",
      "Network line of sight to a writable on-premises domain controller."
    ],
    correct: 1,
    difficulty: 1,
    explanation: "Entra join requires the device to meet minimum OS version requirements and the user performing the join to have appropriate permissions in Entra ID. It does not require a hybrid agent, domain controller connectivity, upgrade keys, or specific licences beyond standard Entra access.",
    optionReasons: [
      "Wrong: A hybrid agent and domain admin rights belong to hybrid join, not cloud-only Entra join.",
      "Correct: Entra join requires the minimum supported OS version plus permission for the user to join.",
      "Wrong: Intune licences and Windows upgrade keys are not stated prerequisites for the join operation itself.",
      "Wrong: Domain controller line-of-sight is an on-premises AD DS requirement, not an Entra join dependency."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "Your staff bring personal phones and tablets to the office and want them to appear in the company directory so that email and apps work on them. The IT team does not intend to control these personal devices. Which identity option do you recommend for this bring-your-own-device fleet?",
    options: [
      "Microsoft Entra join for each personal device.",
      "Microsoft Entra hybrid join for each personal phone.",
      "Microsoft Entra registration for each personal device.",
      "Local domain join to your on-premises AD DS for each device."
    ],
    correct: 2,
    difficulty: 1,
    explanation: "Registration identifies a device in Entra ID while leaving it under the user's ownership and control, which fits personal BYOD hardware. Join and hybrid join are intended for organization-owned devices, and domain join requires on-premises AD DS.",
    optionReasons: [
      "Wrong: Entra join manages corporate devices and grants organisational control, which BYOD users do not want.",
      "Wrong: Hybrid join suits domain-joined corporate devices and is not the fit for personal hardware.",
      "Correct: Microsoft Entra registration identifies a personal device in the directory without taking control of it.",
      "Wrong: Domain join to AD DS requires on-premises infrastructure and management of the personal device."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "You are planning identities for three fleets: corporate cloud-first kiosk terminals, consultants' personal phones that need identifying only, and branch office devices that must retain on-premises Active Directory membership. Which assignment correctly matches each fleet to its join type?",
    options: [
      "Phones join, servers register, kiosks hybrid.",
      "Kiosks register, servers join, phones hybrid.",
      "Phones hybrid, kiosks register, servers join.",
      "Kiosks join, phones register, servers hybrid."
    ],
    correct: 3,
    difficulty: 4,
    explanation: "Corporate cloud-first kiosks require Microsoft Entra join for full cloud identity and management. Consultants' personal smartphones needing only directory recognition use Microsoft Entra registration. Branch devices that must retain on-premises AD membership require Microsoft Entra hybrid join to maintain both identities simultaneously.",
    optionReasons: [
      "Wrong: Personal phones do not join and servers are not the described fleet; all three assignments are incorrect.",
      "Wrong: Kiosks are corporate devices, not personal-registration candidates, and domain-bound devices need hybrid join.",
      "Wrong: Personal phones needing identification should register, and kiosks should join for full management.",
      "Correct: kiosks join, personal phones register, domain-bound devices use hybrid join."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An organisation still operates on-premises Active Directory Domain Services and needs to integrate their devices with Microsoft Entra ID. The devices must keep domain membership while also getting a cloud identity. Which practice should they use?",
    options: [
      "Microsoft Entra hybrid join for every device.",
      "Microsoft Entra registration for every device.",
      "Microsoft Entra join for every device.",
      "Microsoft Entra external ID for device identities."
    ],
    correct: 0,
    difficulty: 1,
    explanation: "Microsoft Entra hybrid join is the appropriate practice when an organisation still operates on-premises Active Directory Domain Services and needs to integrate their devices with Microsoft Entra ID. The hybrid join process joins the device to on-premises AD and simultaneously registers it in Microsoft Entra ID, enabling single sign-on and conditional access policies that work across both environments.",
    optionReasons: [
      "Wrong: Microsoft Entra registration is the personal device path and does not address on-premises AD membership.",
      "Wrong: Microsoft Entra join without hybrid join integration does not synchronise with on-premises AD.",
      "Wrong: Microsoft Entra external ID is for external user identities, not device join operations.",
      "Correct: hybrid join covers devices that join on-premises AD and register in Entra ID simultaneously."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "You are piloting hybrid join on branch devices that must remain in the on-premises domain for legacy applications. The device joins on-premises Active Directory Domain Services. What occurs simultaneously in Microsoft Entra ID as part of the same join operation?",
    options: [
      "Enrollment of the device in Windows Autopilot deployment service.",
      "Registration of the device identity in Microsoft Entra ID.",
      "Compliance evaluation of the device by Microsoft Intune.",
      "A password reset for the device account in Entra ID."
    ],
    correct: 1,
    difficulty: 2,
    explanation: "Hybrid join performs the traditional AD DS domain join and the Entra ID registration together, so the device ends up with both identities. Autopilot enrollment, Intune compliance evaluation and an Entra password reset are separate steps that do not accompany the join.",
    optionReasons: [
      "Wrong: Windows Autopilot enrollment is a separate deployment step and does not occur with the domain join.",
      "Correct: Hybrid join registers the device in Entra ID at the same time as the AD DS domain join.",
      "Wrong: Intune compliance evaluation happens after the device is enrolled and managed, not during joining.",
      "Wrong: A password reset in Entra ID is a user action and is not part of the hybrid join process."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "Your team needs to know which devices are managed by Intune so it can target a compliance policy at them. Which dynamic membership attribute reports the management state of a device object in Microsoft Entra ID?",
    options: [
      "The deviceOSType attribute identifying the operating system family.",
      "The deviceOwnership attribute separating Company from Personal devices.",
      "The deviceManagement attribute showing whether Intune manages the device.",
      "The deviceManufacturer attribute naming the hardware vendor."
    ],
    correct: 2,
    difficulty: 1,
    explanation: "deviceManagement shows whether a device is managed by MDM or by Defender for Endpoint, which you need to target compliance. deviceOSType identifies the platform, deviceOwnership separates Company from Personal, and deviceManufacturer names the vendor.",
    optionReasons: [
      "Wrong: deviceOSType identifies the operating system family, not whether Intune manages the device.",
      "Wrong: deviceOwnership separates Company from Personal devices, not managed from unmanaged ones.",
      "Correct: deviceManagement shows whether Intune or Defender for Endpoint manages the device object.",
      "Wrong: deviceManufacturer names the hardware vendor and carries no information about management state."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "Your staff want their own phones to show up in the company directory so that email and apps work on them. Who normally completes the Microsoft Entra registration for a personal BYOD device?",
    options: [
      "A Global Administrator working remotely from the admin center.",
      "Intune automatically, with no user action required.",
      "The helpdesk technician from the admin center on behalf of the user.",
      "The device owner, from the device they own."
    ],
    correct: 3,
    difficulty: 2,
    explanation: "Personal devices are registered by the owner signing in from the device, typically through the Microsoft Entra registration workflow in Settings. Administrators can support the process, but Intune does not register the device automatically and the helpdesk is not the actor.",
    optionReasons: [
      "Wrong: A Global Administrator can assist, but the device owner normally performs the registration.",
      "Wrong: Intune does not register personal devices on its own; the user signs in to complete it.",
      "Wrong: The helpdesk often supports users, but the owner registers the personal device from it.",
      "Correct: The device owner completes the Microsoft Entra registration from the personal device."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An IT team uses Microsoft Entra device groups to scope Intune compliance, configuration, and application policies to specific endpoint collections. What is the primary purpose of these device groups in the directory?",
    options: [
      "Target policies and applications to device collections.",
      "Replace user groups for product licensing assignments.",
      "Store and protect BitLocker recovery keys.",
      "Restrict which users are permitted to register devices."
    ],
    correct: 0,
    difficulty: 1,
    explanation: "Microsoft Entra device groups organize devices so that Intune can target policies, applications, and configuration settings to specific endpoint collections. They operate alongside user groups rather than replacing them, do not handle BitLocker key escrow, and do not control user registration eligibility.",
    optionReasons: [
      "Correct: Entra device groups exist to organize endpoints for Intune policy, app, and configuration targeting.",
      "Wrong: Device groups complement user groups for device-scoped assignments; they do not replace licensing groups.",
      "Wrong: BitLocker recovery key storage is a separate Intune capability, not a function of device groups.",
      "Wrong: Registration permissions are governed by device enrollment settings, not by device group membership."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An admin is preparing to join new corporate Windows 11 laptops directly to Microsoft Entra ID. According to the documented requirements, what two conditions must be satisfied before the join can succeed?",
    options: [
      "A hybrid agent installed and domain administrator credentials.",
      "Minimum operating system version and appropriate user permissions.",
      "An Intune license assigned and a valid Windows upgrade key.",
      "Network connectivity to a writable domain controller."
    ],
    correct: 1,
    difficulty: 1,
    explanation: "Microsoft Entra join requires the device to meet the organization's minimum operating system requirements and the user performing the join to have the necessary permissions in Microsoft Entra ID. It does not require a hybrid agent, domain controller connectivity, or specific license keys beyond standard Entra ID access.",
    optionReasons: [
      "Wrong: A hybrid agent is part of Microsoft Entra hybrid join, not cloud-only Entra join.",
      "Correct: the device must meet OS minimums and the user must have join permissions in Entra ID.",
      "Wrong: Intune licenses and Windows upgrade keys are not stated prerequisites for the join operation itself.",
      "Wrong: Domain controller line-of-sight is an on-premises AD DS requirement, not an Entra join dependency."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "A dynamic device group rule needs to separate Windows endpoints from iOS and Android devices. Which device attribute provides the operating system platform identifier for this filtering?",
    options: [
      "The deviceOwnership attribute distinguishing Company from Personal devices.",
      "The enrollmentProfileName attribute recording the enrollment profile used.",
      "The deviceOSType attribute identifying the operating system platform.",
      "The deviceOSVersion attribute providing the specific build number."
    ],
    correct: 2,
    difficulty: 1,
    explanation: "The deviceOSType attribute identifies the operating system platform—such as Windows, iOS, or Android—allowing dynamic rules to group devices by platform family. This differs from deviceOSVersion, which provides the specific build number within a platform.",
    optionReasons: [
      "Wrong: deviceOwnership distinguishes Company from Personal devices, not the operating system platform.",
      "Wrong: enrollmentProfileName records the enrollment profile used, not the device platform.",
      "Correct: deviceOSType carries the operating system identity used for platform-based grouping.",
      "Wrong: deviceOSVersion provides the build number, which refines rather than identifies the OS platform."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An admin reviews the deviceOwnership attribute values in Microsoft Entra ID to understand how device ownership is recorded. Which pair of values does this attribute actually store?",
    options: [
      "Internal or External.",
      "Corporate or BYOD.",
      "Managed or Unmanaged.",
      "Company or Personal."
    ],
    correct: 3,
    difficulty: 1,
    explanation: "The deviceOwnership attribute in Microsoft Entra ID uses the literal values Company and Personal to record device ownership. These are the exact stored values that dynamic membership rules and reports reference, distinct from descriptive terms like Corporate/BYOD or management state labels.",
    optionReasons: [
      "Wrong: Internal or External is not the value pair used by the deviceOwnership attribute.",
      "Wrong: Corporate or BYOD describes ownership conceptually but does not match the stored attribute values.",
      "Wrong: Managed or Unmanaged reflects management state, not the ownership classification.",
      "Correct: the attribute stores Company and Personal as the definitive ownership values."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "A user signs in to a Microsoft Entra joined Windows 11 laptop with their work or school account. What primary benefit does this sign-in provide for accessing organizational resources?",
    options: [
      "Single sign-on to cloud and on-premises resources.",
      "Local administrator rights on the device.",
      "Automatic push of enrollment profiles.",
      "Passwordless sign-in without any credentials."
    ],
    correct: 0,
    difficulty: 2,
    explanation: "When a device is Microsoft Entra joined and the user signs in with their work or school account, the device receives an Entra identity and the user gains single sign-on access to both cloud applications and on-premises resources through Kerberos or seamless SSO. This is the core productivity benefit of the Entra join model.",
    optionReasons: [
      "Correct: Entra join with work account sign-in enables SSO to cloud and on-premises resources.",
      "Wrong: Local administrator rights are not granted by the work account sign-in itself.",
      "Wrong: Enrollment profiles are an Intune provisioning mechanism, not a direct benefit of the sign-in.",
      "Wrong: The benefit is single sign-on convenience, not the elimination of all password prompts."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "During a Microsoft Entra hybrid join deployment, a device joins the on-premises Active Directory Domain Services. What occurs simultaneously in Microsoft Entra ID as part of the same join operation?",
    options: [
      "Enrollment in Windows Autopilot deployment service.",
      "Registration of the device identity in Microsoft Entra ID.",
      "Compliance evaluation by Microsoft Intune.",
      "A password reset for the user account in Entra ID."
    ],
    correct: 1,
    difficulty: 2,
    explanation: "Hybrid join is defined as the device joining on-premises Active Directory Domain Services and registering in Microsoft Entra ID at the same time. This dual action creates both an on-premises computer account and a cloud device identity in a single operation, enabling both Group Policy management and cloud-based Conditional Access.",
    optionReasons: [
      "Wrong: Autopilot enrollment is a separate provisioning flow, not an automatic part of hybrid join.",
      "Correct: registration in Microsoft Entra ID occurs simultaneously with the on-premises AD join.",
      "Wrong: Compliance evaluation is an Intune assessment that happens after enrollment, not during the join.",
      "Wrong: A password reset is a user account operation unrelated to the device join process."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An admin creates a dynamic device group using the deviceManagement attribute, but the group remains empty days after creation while a deviceOSType-based group populates normally. What is the most likely reason the deviceManagement group has no members?",
    options: [
      "deviceOSType is a built-in attribute available immediately.",
      "deviceOwnership evaluates without Intune enrollment.",
      "deviceManagement is populated only after Intune enrollment.",
      "deviceOSVersion is available before any management occurs."
    ],
    correct: 2,
    difficulty: 2,
    explanation: "The deviceManagement attribute is maintained by Intune and only becomes available after a device completes MDM enrollment. Until enrollment occurs, the attribute has no value, so dynamic rules referencing it cannot evaluate any devices. In contrast, deviceOSType and deviceOwnership are native device attributes present from registration.",
    optionReasons: [
      "Wrong: deviceOSType is available at registration but does not explain why deviceManagement is empty.",
      "Wrong: deviceOwnership also evaluates at registration, not the cause of the empty group.",
      "Correct: deviceManagement is an Intune-maintained attribute that only appears post-enrollment.",
      "Wrong: deviceOSVersion is available pre-enrollment but does not explain the deviceManagement behavior."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "A consultant brings their personal Android tablet to access corporate email. The organization wants the device recognized in Microsoft Entra ID for Conditional Access but does not intend to manage it through Intune. Who performs the registration action on the device?",
    options: [
      "A Global Administrator remotely via the admin center.",
      "Intune automatically during policy assignment.",
      "The helpdesk technician on behalf of the user.",
      "The device owner from the device itself."
    ],
    correct: 3,
    difficulty: 2,
    explanation: "Microsoft Entra registration is a user-driven action where the device owner adds their work or school account on the personal device, which creates a device identity in Entra ID without enrolling in Intune management. This is the standard BYOD flow where the user controls the registration from their own hardware.",
    optionReasons: [
      "Wrong: Global administrators do not remotely register personal devices for individual users.",
      "Wrong: Intune manages devices after enrollment; it does not perform the initial Entra registration.",
      "Wrong: Helpdesk technicians are not the typical actors for user-driven BYOD registration.",
      "Correct: on personally owned hardware, the user registers the device from the device itself."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An admin evaluates device identity options for a fleet of personally owned smartphones that only need to be recognized by Conditional Access policies. The devices must not be fully managed. Which scenario correctly describes when Microsoft Entra registration is the appropriate choice?",
    options: [
      "Personally owned devices requiring identification without full control.",
      "Corporate-owned devices deployed through Windows Autopilot.",
      "Domain-joined devices already compliant in Intune.",
      "Shared devices signed in by multiple students daily."
    ],
    correct: 0,
    difficulty: 2,
    explanation: "Microsoft Entra registration is designed for personally owned devices that need a directory identity for identification purposes—such as Conditional Access evaluation—without the organization imposing full management control. It is not suited for corporate-owned devices, domain-joined scenarios, or shared device models where ownership is ambiguous.",
    optionReasons: [
      "Correct: registration fits personally owned devices that only need identification, not control.",
      "Wrong: Corporate-owned Autopilot devices require Microsoft Entra join for full management.",
      "Wrong: Domain-joined devices imply hybrid join territory, not registration.",
      "Wrong: Shared multi-user devices do not align with the personal ownership criterion for registration."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An organization uses dynamic device groups in Microsoft Entra ID to automatically scope Intune policies. What device characteristics do these dynamic membership rules evaluate to determine group inclusion?",
    options: [
      "The primary user's department attribute.",
      "Device attributes such as operating system type or ownership.",
      "The geographic sign-in location of the user.",
      "A static list of device IDs maintained by administrators."
    ],
    correct: 1,
    difficulty: 2,
    explanation: "Dynamic device group membership rules in Microsoft Entra ID evaluate device-specific attributes—such as deviceOSType, deviceOwnership, and deviceManagement—to automatically include or exclude devices. They do not use user attributes like department, sign-in location, or manually maintained lists.",
    optionReasons: [
      "Wrong: User department is a user attribute, not a device attribute evaluated by dynamic device rules.",
      "Correct: dynamic rules assess device attributes like OS platform and ownership classification.",
      "Wrong: Sign-in location is a user session property, not a device attribute for group membership.",
      "Wrong: A manually maintained list contradicts the purpose of dynamic membership automation."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An admin asks whether Microsoft Entra device groups function differently from user groups when assigning Intune policies. What is the accurate comparison of their assignment behavior?",
    options: [
      "Device groups only work with Windows Autopilot deployments.",
      "Device groups require all members to be hybrid joined.",
      "Device groups operate the same way as user groups for policy targeting.",
      "Device groups can only contain macOS endpoints."
    ],
    correct: 2,
    difficulty: 2,
    explanation: "Microsoft Entra device groups function identically to user groups in terms of assignment mechanics—both are assigned policies, applications, and configuration profiles. The difference is the object type they contain (devices vs. users), not the assignment behavior. They support all platforms and join types.",
    optionReasons: [
      "Wrong: Device groups support all managed devices, not only Autopilot-deployed ones.",
      "Wrong: Hybrid join is not a prerequisite for device group membership.",
      "Correct: device groups and user groups use the same assignment model for policies and apps.",
      "Wrong: Device groups span Windows, iOS, Android, and macOS; they are not platform-restricted."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "A dynamic device group rule must target only devices running Windows 11 build 22H2 for a feature update validation ring. Which device attribute provides the specific operating system build number for this granular filtering?",
    options: [
      "The deviceManagement attribute.",
      "The deviceOwnership attribute.",
      "The enrollmentProfileName attribute.",
      "The deviceOSVersion attribute."
    ],
    correct: 3,
    difficulty: 2,
    explanation: "The deviceOSVersion attribute contains the specific operating system build number (such as 10.0.22621 for Windows 11 22H2), enabling dynamic rules to target precise OS versions. This differs from deviceOSType, which only identifies the platform family (Windows, iOS, Android).",
    optionReasons: [
      "Wrong: deviceManagement indicates MDM enrollment status, not the OS build number.",
      "Wrong: deviceOwnership classifies Company vs. Personal, not the operating system version.",
      "Wrong: enrollmentProfileName records the enrollment profile used, not the OS build.",
      "Correct: deviceOSVersion carries the detailed operating system build information."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "A consulting firm brings personally owned iPads that only need directory recognition for light policy targeting, while the organization's employees receive new corporate Windows laptops for cloud-first deployment. Which identity configuration correctly serves both fleets?",
    options: [
      "Registration for the iPads, Microsoft Entra join for the laptops.",
      "Hybrid join for both the iPads and the laptops.",
      "Microsoft Entra join for the iPads, registration for the laptops.",
      "Registration for the laptops, hybrid join for the iPads."
    ],
    correct: 0,
    difficulty: 3,
    explanation: "Microsoft Entra registration is the appropriate choice for personally owned devices that only require directory identification without full management control. Microsoft Entra join is the correct option for corporate-owned, cloud-first devices that need a complete cloud identity and single sign-on capabilities. Neither fleet requires on-premises Active Directory, making hybrid join unnecessary.",
    optionReasons: [
      "Correct: registration identifies personal devices, Entra join provides full identity for corporate cloud-first laptops.",
      "Wrong: Hybrid join requires on-premises AD DS, which is not needed for either fleet scenario.",
      "Wrong: The pairing is reversed: personal devices need registration, corporate devices need Entra join.",
      "Wrong: Corporate laptops require Entra join for full management; registration and hybrid join are mismatched."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An admin creates a dynamic device group using the enrollmentProfileName attribute, but the group shows zero members 24 hours after creation. The rule syntax validated successfully at save time. What is the most probable cause?",
    options: [
      "The rule syntax was silently rejected after save.",
      "The attribute requires Intune enrollment to populate.",
      "Dynamic groups only refresh membership on a monthly cycle.",
      "enrollmentProfileName is only populated for macOS devices."
    ],
    correct: 1,
    difficulty: 3,
    explanation: "The enrollmentProfileName attribute is maintained by Intune and only receives a value after a device completes MDM enrollment. Until devices enroll, the attribute remains unpopulated, so dynamic rules referencing it return no members. This is expected behavior, not a rule failure or platform limitation.",
    optionReasons: [
      "Wrong: A rejected rule would fail at creation time, not produce a valid but empty group.",
      "Correct: enrollmentProfileName is an Intune-maintained attribute requiring enrollment to populate.",
      "Wrong: No documented 30-day refresh cycle exists; dynamic groups evaluate continuously.",
      "Wrong: The attribute applies to all platforms, not exclusively to macOS."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An organization needs to identify which join configuration results in a device holding both an on-premises Active Directory Domain Services computer account and a Microsoft Entra ID device identity simultaneously. Which join type produces this dual membership?",
    options: [
      "Microsoft Entra registered devices.",
      "Microsoft Entra joined devices.",
      "Microsoft Entra hybrid joined devices.",
      "Local workgroup devices only."
    ],
    correct: 2,
    difficulty: 3,
    explanation: "Microsoft Entra hybrid join is the only join type that creates both an on-premises AD DS computer account and a Microsoft Entra ID device identity in a single operation. Registered devices lack AD DS membership, joined devices lack AD DS membership, and workgroup devices have neither.",
    optionReasons: [
      "Wrong: Registered devices have an Entra identity but no on-premises domain membership.",
      "Wrong: Entra joined devices have no on-premises Active Directory computer account.",
      "Correct: hybrid join establishes both memberships simultaneously by design.",
      "Wrong: Workgroup devices possess neither domain membership nor an Entra identity."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An admin must create a dynamic device group that automatically includes only company-owned Windows endpoints for a BitLocker compliance policy. Which two device attributes should the membership rule combine to achieve this precise targeting?",
    options: [
      "mail and proxyAddresses.",
      "department and jobTitle.",
      "assignedPlans and licenseDetails.",
      "deviceOwnership and deviceOSType."
    ],
    correct: 3,
    difficulty: 3,
    explanation: "A dynamic rule combining deviceOwnership equaling Company with deviceOSType identifying Windows will precisely target corporate-owned Windows endpoints. User attributes like mail, department, and license details are not device properties and cannot be used in device membership rules.",
    optionReasons: [
      "Wrong: Mail and proxyAddresses are user object attributes, not available for device membership rules.",
      "Wrong: Department and jobTitle describe users, not device objects in Entra ID.",
      "Wrong: Assigned plans and license details apply to user accounts, not device selection criteria.",
      "Correct: deviceOwnership filters Company-owned and deviceOSType filters Windows platforms."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An environment has two distinct device fleets: one consists of personally owned smartphones that require directory identification without management enforcement, the other consists of corporate laptops that need both identification and full management control. Which identity pairing satisfies both requirements?",
    options: [
      "Registration for personal devices, Microsoft Entra join for corporate devices.",
      "Microsoft Entra join for personal devices, registration for corporate devices.",
      "Hybrid join for personal devices, Entra join for corporate devices.",
      "Registration for both fleets."
    ],
    correct: 0,
    difficulty: 3,
    explanation: "Microsoft Entra registration provides directory identification for personally owned devices without imposing management control. Microsoft Entra join delivers full cloud identity and management capabilities for corporate-owned devices. Hybrid join introduces unnecessary on-premises AD DS dependencies for personal devices, and registration alone cannot provide the management control required for corporate laptops.",
    optionReasons: [
      "Correct: registration identifies personal devices, Entra join manages corporate devices.",
      "Wrong: The pairing is inverted: personal devices need registration, corporate devices need join.",
      "Wrong: Hybrid join adds AD DS dependencies that personal devices do not require.",
      "Wrong: Registration alone cannot enforce management policies on corporate endpoints."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An organization currently domain-joins all Windows devices to on-premises Active Directory but has a planned retirement of AD DS within the next year. For new corporate laptops purchased today, which join method avoids future re-join or migration efforts?",
    options: [
      "Microsoft Entra hybrid join.",
      "Microsoft Entra join.",
      "Microsoft Entra registration.",
      "Local workgroup without any join."
    ],
    correct: 1,
    difficulty: 4,
    explanation: "Microsoft Entra join establishes a cloud-native device identity directly in Microsoft Entra ID without any dependency on on-premises Active Directory Domain Services. Choosing it now for new corporate laptops eliminates the need to migrate or re-join devices when AD DS is retired. Hybrid join would create a dependency on the retiring infrastructure, registration is for personal devices, and workgroup provides no managed identity.",
    optionReasons: [
      "Wrong: Hybrid join creates an AD DS dependency that will require migration when AD DS is retired.",
      "Correct: Entra join is cloud-first and carries no dependency on the retiring AD DS infrastructure.",
      "Wrong: Registration is intended for personally owned devices and does not provide management capability.",
      "Wrong: A workgroup configuration leaves the corporate device without any directory identity."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An admin must map each Microsoft Entra join type to its typical device population for a deployment plan covering all device fleets. Which pairing correctly aligns the three join types with their standard use cases?",
    options: [
      "Registration = corporate, Join = personal, Hybrid = cloud-only.",
      "Registration = hybrid, Join = BYOD, Hybrid = personal.",
      "Registration = personal, Join = corporate, Hybrid = AD DS orgs.",
      "Registration = AD DS orgs, Join = personal, Hybrid = corporate."
    ],
    correct: 2,
    difficulty: 3,
    explanation: "Microsoft Entra registration is typically used for personally owned (BYOD) devices, Microsoft Entra join for corporate-owned cloud-first devices, and Microsoft Entra hybrid join for organizations that still maintain on-premises Active Directory Domain Services. This mapping reflects the ownership and infrastructure dependencies of each method.",
    optionReasons: [
      "Wrong: Every pairing is shifted: registration serves personal devices, join serves corporate, hybrid needs AD DS.",
      "Wrong: The pairs are scrambled; hybrid join is not a personal-device path.",
      "Correct: this matches registration for personal, join for corporate cloud-first, hybrid for AD DS organizations.",
      "Wrong: The mapping is inverted against the documented typical uses of all three join options."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An architect is designing device identities for three distinct fleets: corporate cloud-first kiosk terminals, consultants' personal smartphones needing only directory recognition, and branch office devices that must retain on-premises Active Directory membership. Which assignment correctly matches each fleet to its join type?",
    options: [
      "Phones join, servers register, kiosks hybrid.",
      "Kiosks register, servers join, phones hybrid.",
      "Phones hybrid, kiosks register, servers join.",
      "Kiosks join, phones register, servers hybrid."
    ],
    correct: 3,
    difficulty: 4,
    explanation: "Corporate cloud-first kiosks require Microsoft Entra join for full cloud identity and management. Consultants' personal smartphones needing only directory recognition use Microsoft Entra registration. Branch devices that must retain on-premises AD membership require Microsoft Entra hybrid join to maintain both identities simultaneously.",
    optionReasons: [
      "Wrong: Personal phones do not join and servers are not the described fleet; all three assignments are incorrect.",
      "Wrong: Kiosks are corporate devices, not personal-registration candidates, and domain-bound devices need hybrid join.",
      "Wrong: Personal phones needing identification should register, and kiosks should join for full management.",
      "Correct: kiosks join, personal phones register, domain-bound devices use hybrid join."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "An organization must create dynamic device groups on day one, before any devices have enrolled in Intune, and the rules must evaluate immediately. Which attribute combination can drive membership without waiting for Intune enrollment?",
    options: [
      "Rules using deviceOSType and deviceOwnership.",
      "Rules using deviceManagement and enrollmentProfileName.",
      "Rules using deviceManagement and deviceOSType.",
      "Rules using enrollmentProfileName and deviceOwnership."
    ],
    correct: 0,
    difficulty: 4,
    explanation: "The deviceOSType and deviceOwnership attributes are native device properties available in Microsoft Entra ID immediately after device registration or join, without requiring Intune enrollment. In contrast, deviceManagement and enrollmentProfileName are Intune-maintained attributes that only populate after MDM enrollment completes.",
    optionReasons: [
      "Correct: both deviceOSType and deviceOwnership exist as device attributes before Intune enrollment.",
      "Wrong: Both deviceManagement and enrollmentProfileName are unavailable until Intune enrollment occurs.",
      "Wrong: deviceManagement blocks rule evaluation until enrollment, preventing day-one operation.",
      "Wrong: enrollmentProfileName is an Intune-maintained attribute that blocks day-one evaluation."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  },
  {
    prompt: "Two dynamic device groups exist: one uses deviceManagement and enrollmentProfileName attributes, the other uses deviceOSType. The first group is missing several devices that appear in the second group. What is the most accurate conclusion about the missing devices?",
    options: [
      "Dynamic group processing has failed entirely.",
      "The missing devices have not yet enrolled in Intune.",
      "deviceOSType rules only apply to Autopilot devices.",
      "Ownership attributes are sourced from Active Directory."
    ],
    correct: 1,
    difficulty: 4,
    explanation: "The deviceManagement and enrollmentProfileName attributes are only populated after a device completes Intune enrollment. Devices that have not yet enrolled will be absent from rules referencing these attributes, while deviceOSType-driven groups populate normally because deviceOSType is available at registration. This discrepancy indicates missing enrollment, not a processing failure.",
    optionReasons: [
      "Wrong: A processing failure would affect all dynamic groups, but the deviceOSType group fills correctly.",
      "Correct: unenrolled devices lack the Intune-maintained attributes, causing the membership gap.",
      "Wrong: deviceOSType rules apply to all registered devices, not only Autopilot deployments.",
      "Wrong: deviceOwnership is an Entra device attribute and is unrelated to the missing members."
    ],
    source: "Microsoft Learn: Device identities in Microsoft Entra ID"
  }
];

// Verify correct indices match
qs.forEach((q, i) => {
  if (q.correct !== polished[i].correct) {
    throw new Error(`Question ${i+1}: correct index mismatch: original=${q.correct}, polished=${polished[i].correct}`);
  }
});

// Verify no absolute words in options
const absWords = ['always', 'never', 'all', 'every', 'must', 'only', 'just', 'solely', 'exclusively'];
polished.forEach((q, i) => {
  q.options.forEach((opt, j) => {
    const lower = opt.toLowerCase();
    absWords.forEach(w => {
      if (lower.includes(' ' + w + ' ') || lower.startsWith(w + ' ') || lower.endsWith(' ' + w)) {
        console.warn(`Q${i+1} opt${j}: possible absolute word "${w}": ${opt}`);
      }
    });
  });
});

// Report lengths
console.log('=== Lesson 1.1 Polish Report ===');
let promptTotal = 0, explTotal = 0, reasonTotal = 0;
let scenCount = 0;
polished.forEach((q, i) => {
  const pLen = q.prompt.length;
  const eLen = q.explanation.length;
  const rLens = q.optionReasons.map(r => r.length);
  const pScen = /you need|your company|your team|your staff|your org|your healthcare|an admin|an org|a consultant|a user|the org|company|fleet|devices|laptops|tablets|phones/i.test(q.prompt);
  if (pScen) scenCount++;
  promptTotal += pLen;
  explTotal += eLen;
  reasonTotal += rLens.reduce((a,b) => a+b, 0);
  console.log(`Q${i+1}: prompt=${pLen}c expl=${eLen}c reasons=[${rLens.join(',')}]c scen=${pScen}`);
});
console.log(`\nAvg prompt: ${(promptTotal/polished.length).toFixed(1)}c`);
console.log(`Avg explanation: ${(explTotal/polished.length).toFixed(1)}c`);
console.log(`Avg reason: ${(reasonTotal/(polished.length*4)).toFixed(1)}c`);
console.log(`Scenario share: ${((scenCount/polished.length)*100).toFixed(1)}%`);

// Apply polish
data.modules[0].lessons[lessonIdx].questions = polished;
fs.writeFileSync(path, JSON.stringify(data, null, 2));
console.log(`\nWrote ${polished.length} polished questions to lesson 1.1`);