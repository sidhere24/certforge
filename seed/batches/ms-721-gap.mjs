export const BATCH = {
  // ─── MS-721-d1s1 · 4.1 Plan Teams meetings ──────────────────────────
  "MS-721-d1s1": [
    {
      prompt: "A retail chain plans customer onboarding sessions where callers arrive on a schedule, the host guides them through step-by-step steps, and no open enrollment or registration is required. Which Teams event type should the administrator choose?",
      options: [
        "Webinar",
        "Standard meeting",
        "Town hall",
        "Virtual appointment"
      ],
      correct: 3,
      difficulty: 2,
      explanation: "Virtual appointments are designed for scheduled customer-service sessions with a guided host experience. The other event types assume open-access or large-broadcast characteristics that do not fit a scheduled, guided session.",
      optionReasons: [
        "Wrong: A webinar assumes managed registration and open attendee admission, which is not described here.",
        "Wrong: A standard meeting supports ad-hoc attendance without a guided scheduling constraint.",
        "Wrong: A town hall is optimised for large one-to-many broadcasts rather than scheduled, guided sessions.",
        "Correct: A virtual appointment matches the scheduled, guided, no-open-registration scenario."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/plan-meetings"
    },
    {
      prompt: "An administrator needs to restrict Microsoft 365 Copilot for all users while still keeping AI features available for selected analysts. Which policy should the administrator configure first to begin this restriction?",
      options: [
        "Set the Global meeting policy's Copilot toggle to Off",
        "Disable Copilot in the tenant-wide chat policy only",
        "Remove Copilot from the recommended product group",
        "Change the tenant default to no Copilot feature"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "Copilot availability is gated by both licensing and the meeting or chat policy controlling it. Setting the Global meeting policy's Copilot control to Off is the tenant-wide baseline that can then be overridden by custom policies for specific groups.",
      optionReasons: [
        "Correct: The Global meeting policy's Copilot toggle is the tenant-wide default that gates AI availability for everyone.",
        "Wrong: Chat policy alone does not cover meeting-scenario Copilot access for all users.",
        "Wrong: Removing from a product group targets specific users without establishing a baseline.",
        "Wrong: The tenant default cannot establish a baseline that other policies override."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/plan-meetings"
    },
    {
      prompt: "An HR department wants every automatically scheduled team meeting to run without agenda changes after the organizer publishes it. Which setting should the administrator configure to enforce immutability by default?",
      options: [
        "Disable editing permissions in the meeting settings for meetings",
        "Enable the organizer can change meeting topic and agenda policy",
        "Assign a custom meeting policy with allowAttendeesToEditTopic set to False",
        "Set the disableInviteSpeaker option to all users"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "Meeting settings apply tenant-wide and can enforce default behaviour such as immutability. Policy assignments provide per-user overrides, so configuring the appropriate meeting-settings toggle is the correct baseline approach.",
      optionReasons: [
        "Correct: The tenant-wide meeting setting disabling edit permissions enforces immutability by default for every meeting.",
        "Wrong: Enabling editing permissions is the opposite of the desired behaviour.",
        "Wrong: Custom policies are per-user and cannot act as the universal baseline configuration.",
        "Wrong: Invite-speaker restrictions affect invited-speaker behavior, not topic editing by the organizer."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/plan-meetings"
    },
    {
      prompt: "A bank's compliance officer asks how the exam tests the understanding of licensing scope for PSTN conferencing. Why is the single add-on licence often misunderstood even when the caller clearly knows the role?",
      options: [
        "Because the exam asks about dial-in numbers rather than licenses",
        "Because attendees dial into the bridge while only the organizer provisions the Audio Conferencing resource",
        "Because Teams Premium adds dial-in conferencing to all users automatically",
        "Because the add-on licence covers both organizer and attendee roles equally"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "The Audio Conferencing add-on license is needed by the organizer who provisions the dial-in bridge, while attendees simply join the bridge using their carrier. This role split is the common source of confusion.",
      optionReasons: [
        "Wrong: The question is explicitly about licensing, not dial-in numbers.",
        "Correct: The organizer provisions the bridge and holds the license; attendees join by phone without it.",
        "Wrong: Teams Premium does not automatically assign conferencing to all users.",
        "Wrong: The license does not cover both roles equally; only the organizer's bridge provision is licensed."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/plan-meetings"
    },
    {
      prompt: "Which Teams Premium capability provides encrypted access control for specific confidential meeting topics or presenters, beyond what the base meeting offers?",
      options: [
        "Customised registration forms with restricted fields",
        "Advanced meeting protection",
        "Enhanced automatic transcription language detection",
        "Conditional access on attendee devices"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "Advanced meeting protection is the Teams Premium feature that encrypts and controls access to confidential topics and presenters during meetings. The other options describe generic or device-level features.",
      optionReasons: [
        "Wrong: Customised registration forms manage attendee data, not confidential topic access.",
        "Correct: Advanced meeting protection secures restricted meeting content beyond standard capabilities.",
        "Wrong: Enhanced transcription handles audio processing, not access control.",
        "Wrong: Conditional access on attendee devices is a device-policy concept, not a meeting protection feature."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/plan-meetings"
    },
    {
      prompt: "An administrator is designing a rollout where some users receive Teams Premium for advanced meeting protection while others stay on basic capabilities. What distinguishes the correct licensing approach from broad assignment?",
      options: [
        "License only the organizers who need the protection features",
        "License all users who ever attend a meeting",
        "Use a shared Premium licence pool",
        "Default everyone to Premium and downgrade later"
      ],
      correct: 0,
      difficulty: 2,
      explanation: "The administrator should identify which event features require Premium and assign the licence to the specific organisers who need them, rather than broadly assigning Premium to unrelated users or attendees.",
      optionReasons: [
        "Correct: Licensing only the organisers who need advanced protection keeps costs contained and matches usage.",
        "Wrong: Broadly licensing all meeting attendees wastes resources without benefit.",
        "Wrong: Shared pools do not guarantee premium capability is available to those who need it.",
        "Wrong: Defaulting to Premium for everyone increases cost and does not limit scope."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/plan-meetings"
    },
    {
      prompt: "A project manager discovers that one custom meeting policy is overriding the Global policy for chat features even though the user should be subject to tenant defaults. What should the administrator review?",
      options: [
        "Whether the custom policy accidentally includes chat settings enabled while being applied as the user's only policy",
        "The tenant's meeting calendar timezone preference",
        "Whether the user changed their client to latest channel",
        "The Audio Conferencing dial-in number configuration"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "If a user has a custom policy that includes chat settings, those settings override tenant defaults. The administrator should review whether the custom policy includes unintended chat permissions.",
      optionReasons: [
        "Correct: Reviewing the custom policy's chat settings reveals why defaults are overridden.",
        "Wrong: Calendar timezones do not affect chat policy behaviour.",
        "Wrong: Client update channels affect feature availability but not policy inheritance.",
        "Wrong: Dial-in numbers are unrelated to chat policy conflicts."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/plan-meetings"
    },
    {
      prompt: "A training director is planning an annual conference attended by tens of thousands of employees. The conference requires one-to-many broadcasting, speaker and attendee separation, and zero interaction among attendees. Which event type aligns with the documented guidance?",
      options: [
        "Webinar",
        "Standard meeting",
        "Town hall",
        "Appointment"
      ],
      correct: 2,
      difficulty: 3,
      explanation: "Town halls are for very large one-to-many broadcasts where presenters and organisers are distinct from attendees. The other event types do not match the broadcast-only, large-audience model.",
      optionReasons: [
        "Wrong: A webinar supports two-way engagement and registration, which contradicts broadcast-only.",
        "Wrong: A standard meeting supports interactive participation rather than one-to-many broadcast.",
        "Correct: A town hall matches the large, broadcast, separate-roles event model.",
        "Wrong: A virtual appointment guides individual sessions, not large broadcasts."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/plan-meetings"
    }
  ],
  // ─── MS-721-d4s2 · 4.2 Manage Teams Rooms and devices ─────────────
  "MS-721-d4s2": [
    {
      prompt: "A facilities team discovers that three older Teams rooms run an outdated device firmware collection and cannot perform remote updates. Which management surface should the administrator use to push a firmware update to all affected devices at once?",
      options: [
        "Teams admin center device inventory page",
        "Teams Rooms Pro Management remote management portal",
        "Teams desktop application client settings",
        "Azure Active Directory device groups"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "Teams Rooms Pro Management provides remote management, detailed analytics, and efficient deployment across many devices. The admin center inventory also supports updates but the Pro Management portal is the recommended scaling surface.",
      optionReasons: [
        "Wrong: The Teams admin center inventory is suitable for small-scale tasks but is not the primary scaling platform for remote device management.",
        "Correct: Teams Rooms Pro Management is designed for bulk remote management, analytics, and scale.",
        "Wrong: The Teams desktop client is for end-user device software, not organizational device management.",
        "Wrong: Azure AD groups identify Azure AD objects, not managed Teams devices."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/manage-teams-rooms"
    },
    {
      prompt: "An administrator wants to group Teams rooms by floor and department for conditional-access reporting. Which attribute should be assigned to those rooms to enable this grouping?",
      options: [
        "Resource account display name prefix",
        "Teams Rooms Pro Management tag",
        "Organisation email address",
        "Microsoft 365 device naming convention"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "Tags serve as labels for grouping rooms in the management surfaces. A floor or department tag lets administrators organize rooms for reporting, conditional access, or targeted actions.",
      optionReasons: [
        "Wrong: Resource account names are used for sign-in and licence attribution, not for grouping metadata.",
        "Correct: Tags are the labelled-attribute mechanism for grouping devices in Teams Rooms management.",
        "Wrong: Email address identifies the administrative mailbox, not the device itself.",
        "Wrong: A naming convention is informal and not surfaced as a reporting attribute."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/manage-teams-rooms"
    },
    {
      prompt: "A remote site lacks credentials to provision a Teams Room display directly. Which procedure enables remote setup without sending a technician to the location?",
      options: [
        "Configure the display remotely through the Teams Rooms Pro Management portal",
        "Generate a sign-in code in the admin center and enter it manually on the device",
        "Flip the device power and accept the default profile automatically",
        "Transfer the resource account ownership to the technician's account"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "Remote provisioning uses a generated sign-in code entered at the device. This avoids needing physical credentials on site.",
      optionReasons: [
        "Wrong: The Pro Management portal requires credentials or a configured connection for remote setup.",
        "Correct: A generated sign-in code is the documented remote provisioning mechanism without credentials on site.",
        "Wrong: Default profile entries do not enable deliberate remote provisioning.",
        "Wrong: Transferring ownership changes licence attribution but does not enable remote provisioning."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/manage-teams-rooms"
    },
    {
      prompt: "Two different administrators independently assign conflicting screen-share preferences to their respective groups. What is the likely root cause and which management concept prevents it?",
      options: [
        "Different versions of the Teams client, so both settings apply incorrectly",
        "Each administrator edited the tenant-wide meeting settings, so their per-user policies inherit the conflicting settings",
        "Both administrators copied the same incorrect policy and applied it broadly",
        "Conditional Access policies enforces a central decision rather than allowing duplicate choices"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "When different meeting policies are applied to different users, inherited settings from tenant-wide meeting settings compound. The correct model is: settings are tenant-wide defaults, policies override per-user. Conflicts arise when each admin assumes their policy shadows the global setting.",
      optionReasons: [
        "Wrong: Client versions affect feature availability, not policy inheritance behaviour.",
        "Correct: Per-user meeting policies inherit tenant-wide meeting settings, so conflicting settings accumulate.",
        "Wrong: Duplicate wrong policies waste effort but do not explain inherited conflicts.",
        "Wrong: Conditional access is a separate security layer, not the mechanism that resolves meeting-setting conflicts."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/manage-teams-rooms"
    },
    {
      prompt: "An organisation holds certified Microsoft Teams Rooms systems and also deploys some standalone Team Panels for control. Which licensing tier covers both device types under the same product line?",
      options: [
        "Teams Rooms Basic, which covers only certified systems",
        "Teams Rooms Pro, which can license both certified systems and Teams Panels",
        "Teams Rooms Basic Plus, which extends to Panels",
        "Microsoft 365 E3, which includes Teams Rooms"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "Teams Rooms Pro licenses both certified Teams Rooms systems and Teams Panels, giving the organisation one licence line for mixed hardware. Basic covers only certified systems.",
      optionReasons: [
        "Wrong: Basic licenses only certified Teams Rooms systems, excluding Panels.",
        "Correct: Pro licenses both certified Teams Rooms systems and Teams Panels under one entitlement.",
        "Wrong: There is no Teams Rooms Basic Plus tier in this product line.",
        "Wrong: Microsoft 365 E3 does not include a dedicated Teams Rooms licensing tier."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan"
    },
    {
      prompt: "A CISO asks which management surface should handle device analytics and conditional access across dozens of rooms. How should the administrator respond?",
      options: [
        "The Teams admin center for inventory and diagnostics only",
        "Teams Rooms Pro Management for analytics and conditional access at scale",
        "Each room's local device manager",
        "Microsoft Intune for endpoint management"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "Teams Rooms Pro Management is specifically designed for remote management, detailed analytics, and conditional access at scale. The admin center handles basic inventory tasks.",
      optionReasons: [
        "Wrong: The admin center handles inventory and basic diagnostics, but not analytics or conditional access.",
        "Correct: Teams Rooms Pro Management is the surface for analytics, remote management, and Conditional Access at scale.",
        "Wrong: Each room's local manager is not the intended Microsoft management surface.",
        "Wrong: Intune manages endpoints generally but is not the Teams Rooms analytics surface."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/manage-teams-rooms"
    },
    {
      prompt: "An architect needs a way for external video-conferencing endpoints to join a Teams meeting without a full Teams client installed. Which interoperability option fits this requirement?",
      options: [
        "Cloud Video Interop for third-party video systems",
        "SIP Guest Join for standards-based guest joining",
        "Direct Guest Join from another meeting platform",
        "Universal Communications sign-in share"
      ],
      correct: 2,
      difficulty: 3,
      explanation: "Direct Guest Join allows guest joining from other meeting platforms without a full Teams client. The other interoperability options serve different scenarios.",
      optionReasons: [
        "Wrong: Cloud Video Interop joins third-party video systems, not external meeting platforms.",
        "Wrong: SIP Guest Join is for SIP-based guest clients, not general meeting-platform guests.",
        "Correct: Direct Guest Join lets external endpoints join without a full Teams client.",
        "Wrong: Universal Communications shares screens, not establish guest connections."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan"
    },
    {
      prompt: "A deployment lead needs to decide whether certified Teams Rooms systems or Teams Panels are the right licensing investment. Which platform choice should the administrator make based on the documented capability map?",
      options: [
        "Always choose Teams Panels because they are cheaper",
        "Choose certified Teams Rooms systems for production rooms and Teams Panels for dedicated control rooms",
        "Only licensable certified Teams Rooms systems, nothing else",
        "Mix Certified Teams Rooms with Teams Panels only when the budget allows"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "The documented plan maps certified Teams Rooms systems to production meeting spaces and Teams Panels to control rooms. Choosing based on space role rather than price avoids misallocation.",
      optionReasons: [
        "Wrong: Cost is not the primary criterion; space role and intended use matter more.",
        "Correct: Space role maps to the right device family and licence combination.",
        "Wrong: Teams Panels are a valid option, not excluded by licensing rules.",
        "Wrong: Budget flexibility does not determine the platform choice; function does."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan"
    }
  ],
  // ─── MS-721-d3s3 · 3.3 Plan and design Direct Routing ────────────────
  "MS-721-d3s3": [
    {
      prompt: "A branch office uses Direct Routing and its ISP goes down. Administrators want PSTN calls to still work through the branch intranet to the SBC. Where should the Survivable Branch Appliance be installed for this scenario?",
      options: [
        "Inside the Microsoft cloud region",
        "Inside the branch router, switch, or local network fabric",
        "On the user's personal laptop on the branch desk",
        "At the carrier POP gateway"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "The SBA runs on the branch router or switch and provides PSTN connectivity from within the branch intranet. It does not live inside Microsoft cloud, on a user device, or at the carrier gateway.",
      optionReasons: [
        "Wrong: The SBA is not located inside the Microsoft cloud region.",
        "Correct: The SBA runs on the branch network fabric so PSTN calls still route during cloud outages.",
        "Wrong: A user laptop is not a supported appliance location.",
        "Wrong: The carrier POP gateway is outside the branch and cannot maintain local PSTN service."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/direct-routing-deploy"
    },
    {
      prompt: "A consultant validates that SIP traffic between the customer's Session Border Controller and Microsoft is protected. Which protocol and certificate type does Direct Routing require for this signalling link?",
      options: [
        "UDP without certificates, relying on network isolation",
        "TLS with server certificates on both ends",
        "HTTP authentication tokens for each SIP request",
        "RTP for media with TLS for signalling but no certificates"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "Direct Routing secures SIP signalling with TLS using appropriate certificates on both the SBC and Microsoft side. UDP, HTTP, or media-only transport would not provide the required signalling protection.",
      optionReasons: [
        "Wrong: UDP provides no certificate-based signalling protection.",
        "Correct: TLS with server certificates protects the SBC-to-Microsoft signalling link.",
        "Wrong: HTTP authentication tokens are not the documented Direct Routing SIP security method.",
        "Wrong: RTP carries media, not the signalling transport used here."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/direct-routing-deploy"
    },
    {
      prompt: "An organisation is evaluating four PSTN connectivity paths for a 500-employee call centre. Which path gives the administrator the most control over the telephony infrastructure while still using Microsoft-hosted PSTN numbers?",
      options: [
        "Operator Connect through a certified operator",
        "Calling Plans managed entirely by Microsoft",
        "Direct Routing with a customer-provided Session Border Controller",
        "Teams Phone Mobile using a participating mobile operator"
      ],
      correct: 2,
      difficulty: 2,
      explanation: "Direct Routing lets the organisation own its SBC and telephony infrastructure while connecting to Microsoft's cloud. Operator Connect hands control to an operator, Calling Plans is fully Microsoft-managed, and Teams Phone Mobile relies on mobile-operator integration.",
      optionReasons: [
        "Wrong: Operator Connect transfers control to the certified operator, reducing administrator control.",
        "Wrong: Calling Plans means the administrator has no telephony control.",
        "Correct: Direct Routing grants the organisation its own SBC and infrastructure control.",
        "Wrong: Teams Phone Mobile integrates with the mobile operator, not enterprise telephony."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/direct-routing-deploy"
    },
    {
      prompt: "A voice engineer designs a Direct Routing dial plan. When should digit normalisation occur relative to route selection?",
      options: [
        "After route selection, so the correct gateway opens first",
        "Before route selection, because normalising digits first avoids routing mistakes",
        "Simultaneously with route selection, parallel processing",
        "Normalisation happens only at the SBC, independent of route selection"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "In Direct Routing, the dial plan normalises digits before route selection. If normalisation happened after route selection, wrong routes could be opened for malformed numbers.",
      optionReasons: [
        "Wrong: Normalisation before route selection prevents routing errors, not the reverse order.",
        "Correct: Digit normalisation always occurs before the voice routing policy selects the correct route and gateway.",
        "Wrong: Parallel processing does not prevent malformed number routing.",
        "Wrong: The SBC does not perform dial-plan normalisation; that happens upstream."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/direct-routing-deploy"
    },
    {
      prompt: "A backup engineer asks which component provides PSTN continuity when the branch internet link fails. The architect chooses the Survivable Branch Appliance. What does the SBA actually do during an outage?",
      options: [
        "It routes traffic through a secondary ISP to keep calls flowing",
        "It maintains PSTN connectivity locally so internal branches can still reach the SBC and place outbound calls",
        "It creates a redundant Microsoft 365 subscription for fault tolerance",
        "It generates support tickets to notify Microsoft operations"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "The SBA provides basic PSTN continuity within the branch intranet. It does not use secondary ISPs, create redundant subscriptions, or generate tickets. Its role is local voice continuity.",
      optionReasons: [
        "Wrong: The SBA maintains local PSTN continuity, not secondary ISP failover.",
        "Correct: The SBA provides basic PSTN connectivity from within the branch intranet.",
        "Wrong: Subscriptions are not created by the SBA.",
        "Wrong: Support ticket generation is not an SBA function."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/direct-routing-deploy"
    },
    {
      prompt: "A telecom integrator explains four connectivity models to a customer choosing between them. The customer asks which model requires the most responsibility from the administrator for SBC installation and maintenance?",
      options: [
        "Calling Plans, where Microsoft manages everything",
        "Operator Connect, where a certified operator manages the PSTN",
        "Direct Routing, where the customer provides and configures the SBC",
        "Teams Phone Mobile, where the mobile operator handles everything"
      ],
      correct: 2,
      difficulty: 2,
      explanation: "Direct Routing places the entire SBC ownership, configuration, and maintenance burden on the customer. The other models delegate these responsibilities to Microsoft or a certified operator.",
      optionReasons: [
        "Wrong: Calling Plans delegates SBC responsibility entirely to Microsoft.",
        "Wrong: Operator Connect delegates most telephony management to the certified operator.",
        "Correct: Direct Routing puts SBC ownership and maintenance on the customer.",
        "Wrong: Teams Phone Mobile relies on the mobile operator, not the administrator."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/direct-routing-deploy"
    },
    {
      prompt: "A network architect validates SIP TLS between the customer SBC and Microsoft. Which two roles share the certificate provisioning responsibility in a Direct Routing deployment?",
      options: [
        "Only the Microsoft edge team provisions the SBC certificate",
        "Only the customer provisions the SBC certificate, never Microsoft's",
        "The customer provisions the SBC certificate and Microsoft provisions its edge certificate",
        "Both sides provision their own certificates independently without coordination"
      ],
      correct: 2,
      difficulty: 3,
      explanation: "Both the customer's SBC and Microsoft's edge hold certificates. The customer provisions its SBC certificate while Microsoft provisions its edge certificate, and the deployment documents both responsibilities.",
      optionReasons: [
        "Wrong: Only Microsoft provisions its edge certificate, leaving the customer side unsecured.",
        "Wrong: Only the customer provisions the SBC certificate, omitting Microsoft's.",
        "Correct: Customer provisions the SBC certificate and Microsoft provisions its edge certificate.",
        "Wrong: Independent provisioning without coordination risks mismatched certificate chains."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/direct-routing-deploy"
    },
    {
      prompt: "An administrator decides which PSTN connectivity model fits a call centre that already runs Asterisk on premises and uses Grandstream phones everywhere. Which model aligns with the existing infrastructure?",
      options: [
        "Operator Connect managed by Microsoft",
        "Calling Plans fully hosted by Microsoft",
        "Direct Routing with a customer-provided SBC",
        "Teams Phone Mobile using a mobile operator"
      ],
      correct: 2,
      difficulty: 3,
      explanation: "Direct Routing reuses the existing Asterisk infrastructure and Grandstream phones by adding a customer-provided SBC. Calling Plans replaces the estate, and Teams Phone Mobile would require an operator relationship.",
      optionReasons: [
        "Wrong: Operator Connect moves PSTN management away from the existing Asterisk estate.",
        "Wrong: Calling Plans replaces rather than integrates existing telephony hardware.",
        "Correct: Direct Routing keeps the existing Asterisk phones and SBC while connecting to Teams.",
        "Wrong: Teams Phone Mobile depends on a mobile operator integration, not existing PBX."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/direct-routing-deploy"
    }
  ],
  // ─── MS-721-d3s1 · 3.1 Plan Teams Phone and PSTN connectivity ───────
  "MS-721-d3s1": [
    {
      prompt: "A call-centre operator wants callers to reach available agents by opening a phone menu and pressing a numeric key. Which component answers the incoming call and presents the menu that allows dial-key selection?",
      options: [
        "Auto attendant",
        "Call queue",
        "Phone system resource account",
        "Teams mobile client"
      ],
      correct: 0,
      difficulty: 1,
      explanation: "An auto attendant is the cloud phone-system menu that answers incoming calls and routes callers using greetings and dial-key or voice-command menus.",
      optionReasons: [
        "Correct: An auto attendant answers calls and presents the dial-key menu to route callers.",
        "Wrong: A call queue distributes calls to agents; it does not answer the caller directly.",
        "Wrong: A resource account provides identity and licensing but does not present a menu.",
        "Wrong: The Teams mobile client is the end-user app, not the answering component."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/pstn-connectivity"
    },
    {
      prompt: "Which licensing requirement attaches to both an auto attendant and a call queue when a call flow needs to answer and distribute incoming PSTN calls?",
      options: [
        "No special licensing is required; both run without a dedicated resource account",
        "Each component must have its own licensed resource account",
        "Only call queues require a resource account; auto attendants do not",
        "A single shared resource account can serve both components"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "Every auto attendant and every call queue requires its own resource account, and that resource account must be licensed appropriately before the component can handle calls.",
      optionReasons: [
        "Wrong: Neither component can answer or distribute calls without its own resource account.",
        "Correct: Each auto attendant and call queue requires its own licensed resource account.",
        "Wrong: Auto attendants also require resource accounts, not just call queues.",
        "Wrong: A shared resource account cannot adequately serve both independently."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/pstn-connectivity"
    },
    {
      prompt: "A customer is deciding between two PSTN connectivity models. One model is simplest to deploy but requires the organization to hand over all telephony infrastructure to Microsoft. Which model fits that description?",
      options: [
        "Operator Connect",
        "Calling Plans",
        "Direct Routing",
        "Teams Phone Mobile"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "Calling Plans is the simplest to deploy because Microsoft provides and manages phone numbers and PSTN connectivity. Operator Connect, Direct Routing, and Teams Phone Mobile each involve some owner involvement.",
      optionReasons: [
        "Wrong: Operator Connect delegates some control but not the entire telephony infrastructure to Microsoft.",
        "Correct: Calling Plans hands full telephony infrastructure management to Microsoft.",
        "Wrong: Direct Routing puts the SBC on the customer side.",
        "Wrong: Teams Phone Mobile requires mobile-operator integration, not full handover."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/pstn-connectivity"
    },
    {
      prompt: "An administrator defines a call-flow rule that sends unanswered calls from an auto attendant into a second, deeper menu that forwards again to voicemail. Which feature makes nesting multiple menu levels possible?",
      options: [
        "Stacked call-routing templates",
        "Nested auto attendant configuration",
        "Multi-level call forwarding rules",
        "Parallel menu routing"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "Auto attendants can be nested to build multi-level call flows. A nested auto attendant can itself contain greetings, menu options, and another auto attendant, enabling deep menu structures.",
      optionReasons: [
        "Wrong: Stacked templates are not a documented nested-menu capability.",
        "Correct: Nested auto attendant configuration supports multi-level call flows.",
        "Wrong: Multi-level forwarding refers to forwarding to extensions, not nested menus.",
        "Wrong: Parallel routing uses simultaneous menus, not hierarchical nesting."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/pstn-connectivity"
    },
    {
      prompt: "A voice engineer implements an auto attendant greeting that plays after-hours music and a different prompt during business hours. What design element controls this switching behaviour?",
      options: [
        "Business-hours and after-hours greeting configurations on the auto attendant",
        "Tenant-wide meeting settings",
        "A chat policy package",
        "An audio-conferencing add-on licence for the resource account"
      ],
      correct: 0,
      difficulty: 1,
      explanation: "Auto attendant greetings are configured with separate business-hours and after-hours variants. The design element that controls this switching is the greeting configuration itself.",
      optionReasons: [
        "Correct: Business-hours and after-hours greeting configurations control the switch behaviour.",
        "Wrong: Tenant-wide meeting settings do not define auto-attendant greetings.",
        "Wrong: Chat policies govern messaging behaviour, not phone-system greetings.",
        "Wrong: An add-on licence licenses the resource account, not greeting switching logic."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/pstn-connectivity"
    },
    {
      prompt: "A call centre needs distribution to agents using round-robin, serial, or longest idle routing methods. Which routing method best describes how a call queue hands off to the next available agent?",
      options: [
        "Serial progression sends each call to the next agent sequentially",
        "Attendant routing treats the queue like an auto attendant answering every call",
        "Longest idle routes to the agent least recently active",
        "Shortest queue routes to the first caller in the queue"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "Serial routing sends each call to the next available agent in sequence. Attendant, round robin, serial, and longest idle are all documented call-queue routing methods, but serial is the explicit sequential handing-off model.",
      optionReasons: [
        "Correct: Serial progression sends each call to the next agent sequentially.",
        "Wrong: Attendant routing mimics an auto attendant, not agent handoff.",
        "Wrong: Longest idle routes to the least recently active agent.",
        "Wrong: Shortest queue is not a documented call-queue routing method."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/pstn-connectivity"
    },
    {
      prompt: "A regulator requires that all inbound and outbound calls carrying sensitive government data be recorded by a certified solution rather than built-in meeting recording. Which capability satisfies this regulatory requirement?",
      options: [
        "Built-in meeting recording with mandatory playback",
        "Compliance recording using a certified solution",
        "Teams Premium transcription only",
        "Chat message archiving for post-event review"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "Compliance recording is a certified solution that captures communications outside built-in meeting recording. It is the documented safety net for regulatory obligations around sensitive call content.",
      optionReasons: [
        "Wrong: Built-in meeting recording does not meet the certified-solution requirement for sensitive data.",
        "Correct: Compliance recording via a certified solution captures sensitive communications outside built-in recording.",
        "Wrong: Teams Premium transcription is speech-to-text, not certified capture of non-meeting communications.",
        "Wrong: Chat archiving stores chat messages, not all call traffic."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/pstn-connectivity"
    },
    {
      prompt: "A customer service team wants calls directed dynamically to the nearest emergency dispatch centre based on the caller's location at the moment of the call. Which routing feature accomplishes this?",
      options: [
        "Scheduled routing to a fixed emergency number",
        "Dynamic emergency calling based on caller location",
        "Rule-based routing to a static queue",
        "Manual attendant escalation to a named resource account"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "Dynamic emergency calling routes calls by the caller's current location to the correct Public Safety Answering Point (PSAP). Scheduled routing and manual methods do not provide location-based dispatch.",
      optionReasons: [
        "Wrong: Scheduled routing assigns a fixed destination, not dynamic location-based dispatch.",
        "Correct: Dynamic emergency calling routes by current location to the correct PSAP.",
        "Wrong: Rule-based routing does not incorporate real-time caller location.",
        "Wrong: Manual attendant escalation assigns a specific handler, not location-based dispatch."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/pstn-connectivity"
    }
  ],
  // ─── MS-721-d3s2 · 3.2 Design call flows ────────────────────────────
  "MS-721-d3s2": [
    {
      prompt: "A front-desk team needs callers to press 1 for sales, 2 for support, and 3 for billing from a single inbound menu. Which design pattern describes this behaviour?",
      options: [
        "Auto attendant greeting with menu options for dial keys",
        "Call queue distributing each call to a gatekeeper",
        "Teams meeting recording for call logging",
        "Voice-activated navigation to a cloud resource account"
      ],
      correct: 0,
      difficulty: 1,
      explanation: "An auto attendant presents a menu with dial-key selections that route the caller. This is the defining behaviour of an auto attendant versus a call queue.",
      optionReasons: [
        "Correct: An auto attendant greeting with dial-key menu options routes callers by press choice.",
        "Wrong: A call queue distributes calls to agents without presenting a menu.",
        "Wrong: Recording logs calls, it does not route the caller.",
        "Wrong: Voice activation navigates resource accounts but does not present a business-style menu."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/create-a-phone-system-call-queue"
    },
    {
      prompt: "A call flow sends unanswered calls from an auto attendant to a call queue that distributes them to agents. After a timeout, the call follows an action that switches it to a fallback resource account. What is the documented hierarchy of these actions?",
      options: [
        "Auto attendant greeting → call queue → overflow/timeout action → fallback",
        "Call queue to longest idle agent → voicemail → deactivation",
        "Voicemail first, then auto attendant, then queue",
        "Fallback resource account before any queue distribution"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "The mental-model chain is: auto attendant handles initial routing, the call queue distributes to agents, and any unanswered call follows the queue's overflow or timeout action, optionally reaching a fallback.",
      optionReasons: [
        "Correct: Auto attendant greeting initiates, the call queue distributes, and overflow/timeout actions handle unanswered calls.",
        "Wrong: The queue distributes before overflow handling, not vice versa.",
        "Wrong: Voicemail is an auto-attendant destination, not an early queue handler.",
        "Wrong: A fallback resource account precedes queue distribution, reversing the chain."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/create-a-phone-system-call-queue"
    },
    {
      prompt: "A manager needs two separate auto attendant routes branching from a single office number. Which architectural feature allows building such multi-level branching call flows?",
      options: [
        "Parallel auto attendee instances",
        "Nested auto attendants in a multi-level call flow",
        "Single-resource-account delegation",
        "Sequential call forwarding between separate queues"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "Auto attendants can be nested to build multi-level call flows, allowing a single input to branch into multiple deeper menus before reaching a final destination.",
      optionReasons: [
        "Wrong: Parallel instances are not a documented nested-branching feature.",
        "Correct: Nested auto attendants build multi-level branching call flows.",
        "Wrong: Delegation of resource accounts does not create branching menus.",
        "Wrong: Sequential forwarding routes through queues rather than nesting menus."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/create-a-phone-system-call-queue"
    },
    {
      prompt: "A call queue has four agents. Agent A answers and takes a 15-minute callback. Which routing method best describes a next-available distribution model that reserves slots for each agent?",
      options: [
        "Round robin evenly cycles calls among all agents",
        "Longest idle assigns calls to the agent who has been waiting longest",
        "Serial progression rotates sequentially through agents",
        "Most recently busy routes to the least-busy agent"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "Longest idle routes to the agent who has been idle the longest, reserving slots effectively. Round robin distributes evenly; serial rotates sequentially; most-recently-busy is not a documented queue routing method.",
      optionReasons: [
        "Wrong: Round robin cycles evenly, not by idle reservation.",
        "Correct: Longest idle reserves agent slots by routing to the most idle agent.",
        "Wrong: Serial progression rotates in sequence without idle reservation.",
        "Wrong: Most recently busy is not a documented queue routing method."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/create-a-phone-system-call-queue"
    },
    {
      prompt: "An auto attendant's after-hours routing sends callers to a recording that plays instead of a live person. Which design component contains this recording content alongside business-hours greetings?",
      options: [
        "The auto attendant greeting configuration",
        "The call queue overflow rules",
        "The tenant meeting policy",
        "The compliance recording certified solution"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "Greetings, business-hours and after-hours variants, and recordings are all part of the auto attendant's design. After-hours recordings are configured within the greeting configuration.",
      optionReasons: [
        "Correct: The auto attendant greeting configuration contains both business-hours and after-hours content.",
        "Wrong: Overflow rules are queue behaviour, not auto-attendant greeting content.",
        "Wrong: Meeting policy does not drive auto-attendant greetings.",
        "Wrong: Compliance recording is a separate certified capture solution."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/create-a-phone-system-call-queue"
    },
    {
      prompt: "A call centre records all non-standard traffic including phone-system calls that do not enter a meeting. Which solution satisfies this requirement for capturing off-meeting communication?",
      options: [
        "Built-in Teams meeting recording",
        "Compliance recording using a certified solution",
        "Teams Premium transcription engine",
        "Chat retention policies"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "Compliance recording is the certified solution that captures communications outside built-in meeting recording, satisfying off-meeting capture requirements.",
      optionReasons: [
        "Wrong: Built-in meeting recording only captures meeting content.",
        "Correct: Compliance recording captures off-meeting phone-system communications.",
        "Wrong: Teams Premium transcription processes speech but does not certify capture of non-meeting content.",
        "Wrong: Chat retention stores chat messages, not voice or call traffic."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/create-a-phone-system-call-queue"
    },
    {
      prompt: "A tenant administrator needs to route emergency calls based on the caller's current geographic location. Which routing mechanism does this describe?",
      options: [
        "Rule-based routing to a fixed dispatch centre",
        "Dynamic emergency calling that inspects caller location to route to the correct PSAP",
        "Manual attendant escalation by a dispatcher",
        "Scheduled routing at a fixed time each day"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "Dynamic emergency calling inspects the caller's current location and routes to the correct Public Safety Answering Point. Fixed routing, manual escalation, and scheduled routing do not provide this functionality.",
      optionReasons: [
        "Wrong: Fixed routing assigns a single destination, not location-aware dispatch.",
        "Correct: Dynamic emergency calling routes by current location to the correct PSAP.",
        "Wrong: Manual attendant escalation requires a human dispatcher.",
        "Wrong: Scheduled routing assigns times, not locations."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/create-a-phone-system-call-queue"
    },
    {
      prompt: "An architect needs to distribute incoming calls to a mix of users and a Teams channel. Which routing method supports distributing calls to users and channel members together?",
      options: [
        "Attendant routing through a call queue",
        "Longest idle routing exclusively to individual users",
        "Single-agent queue without channel distribution",
        "Broadcast to all channels simultaneously"
      ],
      correct: 0,
      difficulty: 2,
      explanation: "Call queues distribute to a group of people or a channel using methods like attendant, round robin, serial, or longest idle. Attendant routing is one of these methods that leads to distribution to a group.",
      optionReasons: [
        "Correct: Attendant routing through a call queue distributes to users and channels as a group.",
        "Wrong: Longest idle exclusively routes to individual users, excluding channels.",
        "Wrong: Single-agent queues do not distribute to a group.",
        "Wrong: Broadcast is not a documented call-queue distribution method."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/create-a-phone-system-call-queue"
    }
  ],
  // ─── MS-721-d4s1 · 4.1 Plan Teams Rooms and device solutions ─────────
  "MS-721-d4s1": [
    {
      prompt: "A medium conference room with 12 seats needs HD video, room audio, and content sharing for a back-to-back hybrid meeting. Which minimum hardware configuration matches the room's footprint and usage profile?",
      options: [
        "Small huddle room configuration with a single display",
        "Medium huddle room with a 7-inch display",
        "Large conference room with dual displays",
        "Focus room with a ceiling-mounted camera"
      ],
      correct: 2,
      difficulty: 2,
      explanation: "A large conference room with dual displays fits a back-to-back meeting for roughly 12 participants. Small huddle rooms lack the screen volume; medium huddle rooms use smaller displays.",
      optionReasons: [
        "Wrong: A small huddle room config serves a handful of participants, not 12.",
        "Wrong: Medium huddle rooms suit teams of fewer than five.",
        "Correct: A large conference room with dual displays fits 12 participants.",
        "Wrong: Focus rooms are smaller and used for brief focused discussions."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan"
    },
    {
      prompt: "A licensing administrator selects the Teams Rooms Pro licence for a newly built 18-seat auditorium with dual displays and front-row video. Which Pro-specific in-room enhancement does this licence unlock?",
      options: [
        "Front row and large video galleries with intelligent audio and video",
        "Basic scheduling and joining capabilities only",
        "Remote device management and device analytics",
        "SIP guest join interoperability only"
      ],
      correct: 0,
      difficulty: 2,
      explanation: "Teams Rooms Pro adds intelligent audio and video, front row and large galleries, and dual-screen support. Front row and large galleries are the seat-positioning enhancement relevant to this auditorium.",
      optionReasons: [
        "Correct: Pro unlocks intelligent audio and video plus front row and large galleries.",
        "Wrong: Basic scheduling and joining are Teams Rooms Basic features.",
        "Wrong: Remote device management and analytics are Pro management features, not seat enhancements.",
        "Wrong: SIP guest join is an interoperability option, not a seat-positioning enhancement."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan"
    },
    {
      prompt: "A facilities team already owns certified Microsoft Teams Rooms systems on Windows. For a brand-new mixed device estate, which platform should the team choose for certified Teams Rooms hardware?",
      options: [
        "Android only, because Android devices are cheaper",
        "Windows certified Teams Rooms systems and Teams Panels",
        "Linux for maximum flexibility",
        "macOS with Teams compatibility"
      ],
      correct: 1,
      difficulty: 2,
      explanation: "Windows is the documented platform for certified Teams Rooms systems and Teams Panels. Linux and macOS are not supported certified platforms in this product line.",
      optionReasons: [
        "Wrong: Android devices are not supported certified Teams Rooms hardware.",
        "Correct: Windows certified Teams Rooms systems and Panels are the supported platform.",
        "Wrong: Linux is not a certified Teams Rooms platform.",
        "Wrong: macOS is not a supported certified Teams Rooms platform."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan"
    },
    {
      prompt: "A procurement team needs a lower-cost licensing tier for 40 meeting rooms that only require core scheduling and joining capabilities. Which Teams Rooms tier fits without additional cost?",
      options: [
        "Teams Rooms Basic, which covers core meeting experiences at no additional cost",
        "Teams Rooms Pro, which adds seat enhancements above Basic",
        "Teams Rooms Basic Plus, an additional optional tier",
        "Audio Conferencing add-on for dial-in bridges"
      ],
      correct: 0,
      difficulty: 1,
      explanation: "Teams Rooms Basic provides core meeting experiences including scheduling and joining at no additional cost with a certified Teams Rooms system.",
      optionReasons: [
        "Correct: Teams Rooms Basic provides core meeting experiences at no additional cost.",
        "Wrong: Teams Rooms Pro adds enhanced seat experiences on top of Basic.",
        "Wrong: Teams Rooms Basic Plus is not a documented tier.",
        "Wrong: Audio Conferencing add-on is unrelated to Teams Rooms licensing."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan"
    },
    {
      prompt: "An architect needs a way for external video endpoints to join a Teams meeting without installing a full Teams client. Which interoperability option is appropriate for this requirement?",
      options: [
        "CVI for third-party video system interoperability",
        "SIP Guest Join for SIP-based guest joining",
        "Direct Guest Join for cross-platform guest access",
        "Universal Communications sign-in sharing"
      ],
      correct: 2,
      difficulty: 3,
      explanation: "Direct Guest Join lets external meeting-platform endpoints join a Teams meeting without a full Teams client. The other interoperability options serve different scenarios.",
      optionReasons: [
        "Wrong: CVI joins third-party video systems, not general meeting-platform guests.",
        "Wrong: SIP Guest Join is for SIP-based guest clients.",
        "Correct: Direct Guest Join lets external endpoints join without a full Teams client.",
        "Wrong: Universal Communications shares screens, not establishes guest connections."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan"
    },
    {
      prompt: "A boardroom auditor checks whether each room's configuration can be controlled centrally rather than at each device. Which planning consideration supports central management of the room's identity and device behaviour?",
      options: [
        "Installing a unique resource account per room for signing in and holding the licence",
        "Placing all management in local device settings only",
        "Using the same shared resource account across every room",
        "Assigning each room a different tenant"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "Using a dedicated resource account per room centralises signing-in and licence attribution, making the configuration manageable from a single point rather than per-device.",
      optionReasons: [
        "Correct: A per-room resource account centralises identity, licence attribution, and device sign-in.",
        "Wrong: Local device settings cannot be managed centrally.",
        "Wrong: A shared resource account cannot distinguish or isolate rooms.",
        "Wrong: Multiple tenants would fragment the licensing environment."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan"
    },
    {
      prompt: "A facilities director must match audio and video components to a square 10-seat meeting space with a long table. Which room category is closest to the space's footprint?",
      options: [
        "Small huddle room for five seats at a table",
        "Medium huddle room for eight seats",
        "Large conference room for 12+ seats",
        "Focus room for short focused conversations"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "A medium huddle room fits ten-seat meetings around a long table. Small huddle rooms are for fewer seats, large conference rooms for 12+, and focus rooms for brief sessions.",
      optionReasons: [
        "Wrong: Small huddle rooms hold fewer than five seats.",
        "Correct: Medium huddle rooms fit a ten-seat table layout.",
        "Wrong: Large conference rooms expect 12 or more participants.",
        "Wrong: Focus rooms hold fewer than five participants in brief sessions."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan"
    },
    {
      prompt: "An administrator plans several rooms and wants one room to support dual-screen collaborative workflows on large displays. Which Pro-specific capability supports this requirement?",
      options: [
        "Intelligent audio and video with front row and large gallery",
        "Core meeting experiences only from Basic",
        "Remote device management and Conditional Access",
        "CVI for third-party video system interoperability"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "Dual-screen support is a Pro-specific enhancement listed in the documented Pro capability list. Intelligent audio and video, front row and large gallery, and dual-screen all pair with Pro.",
      optionReasons: [
        "Correct: Dual-screen support is a Pro-specific enhancement paired with intelligent audio and video.",
        "Wrong: Core meeting experiences are a Basic capability, not a Pro display feature.",
        "Wrong: Remote device management is a Pro management feature.",
        "Wrong: CVI is interoperability, not dual-screen support."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-plan"
    }
  ],
  // ─── MS-721-d2s1 · 2.1 Configure and manage meetings, webinars, town halls ────
  "MS-721-d2s1": [
    {
      prompt: "A department needs weekly company-wide training where presenters control who registers and attends the session. Which event type provides the described control over admission and registration?",
      options: [
        "Town hall",
        "Standard meeting",
        "Webinar",
        "Virtual appointment"
      ],
      correct: 2,
      difficulty: 1,
      explanation: "A webinar provides managed registration and structured presenter and attendee roles with admission control. Town halls are for large broadcasts, not controlled training.",
      optionReasons: [
        "Wrong: A town hall is a large broadcast without admission control.",
        "Wrong: A standard meeting has no managed registration.",
        "Correct: A webinar provides managed registration and controlled admission.",
        "Wrong: A virtual appointment is for scheduled guided customer-service sessions."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/set-up-webinars"
    },
    {
      prompt: "A scheduler notices the Optimize for large audience option behaves differently depending on which user creates the event. Which setting uniquely affects that behaviour?",
      options: [
        "The tenant-wide meeting settings",
        "The per-user events policy Webinars and Town halls combination",
        "The tenant's live events configuration",
        "The organizer's audio conferencing licence"
      ],
      correct: 1,
      difficulty: 3,
      explanation: "The behaviour of Optimize for large audience depends on the combination of Webinars and Town halls settings in the user's events policy, not on tenant settings or licensing.",
      optionReasons: [
        "Wrong: Tenant-wide meeting settings do not control the scheduling-form option behaviour.",
        "Correct: Per-user events policy settings Webinars and Town halls determine the option behaviour.",
        "Wrong: The tenant live events configuration does not drive this scheduling form option.",
        "Wrong: An audio conferencing licence concerns audio access, not large-audience scheduling."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/set-up-webinars"
    },
    {
      prompt: "A helpdesk analyst discovers that a single custom events policy is producing unexpected town-hall scheduling despite the policy having Town halls turned off. What should the analyst investigate first?",
      options: [
        "Whether the custom policy was applied at the tenant level rather than per-user level",
        "Whether the custom policy duplicate a conflicting global default",
        "Whether the tenant enable new scheduling for town halls",
        "Whether the user holds a different policy underneath the custom one"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "Events policies are per-user. If a custom policy with Town halls Off is somehow applied tenant-wide rather than per-user, it would produce incorrect scheduling behaviour. The analyst should verify the assignment scope first.",
      optionReasons: [
        "Correct: Applying a custom policy at tenant level instead of per-user level is the root cause of unexpected town-hall scheduling.",
        "Wrong: A duplicate default policy is not the typical documented misconfiguration.",
        "Wrong: Tenant enablement of town halls is a policy setting, not a scope issue.",
        "Wrong: An underlying different policy does not explain how the custom setting leaks tenant-wide."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/set-up-webinars"
    },
    {
      prompt: "An administrator must verify which users in the tenant are permitted to create webinars. Which PowerShell parameter should the administrator query?",
      options: [
        "-AllowWebinars",
        "-AllowTownhalls",
        "-EnableRegistration",
        "-SetBroadcastSettings"
      ],
      correct: 0,
      difficulty: 1,
      explanation: "-AllowWebinars is the documented PowerShell parameter that maps to the Webinars setting and controls whether users can create webinar events.",
      optionReasons: [
        "Correct: -AllowWebinars controls whether users can create webinar events.",
        "Wrong: -AllowTownhalls governs town-hall creation, not webinar creation.",
        "Wrong: -EnableRegistration is not the documented parameter name for webinar creation rights.",
        "Wrong: -SetBroadcastSettings is not the documented parameter for Webinars policy."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/set-up-webinars"
    },
    {
      prompt: "A webinar organiser reports that interactive engagement features are unavailable during their event. Which combination of factors most likely explains the absence?",
      options: [
        "No Teams Premium licence and event size exceeds 1,000 attendees",
        "No meeting recording enabled and insufficient meeting policies",
        "Audio Conferencing license absent and standard Teams user licence only",
        "Personal meeting room selected and web client disabled"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "Interactive engagement is a Teams Premium feature, and webinars cap at 1,000 attendees. Absence of either factor explains the missing capability.",
      optionReasons: [
        "Correct: Missing Premium licence and exceeding 1,000 attendees both block interactive engagement.",
        "Wrong: Recording and meeting policies do not affect engagement features.",
        "Wrong: Audio Conferencing license concerns audio, not engagement.",
        "Wrong: Personal meeting room and web client settings do not gate engagement."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/set-up-webinars"
    },
    {
      prompt: "A company standardizes which employee groups may create town halls. The administrator needs to restrict town-hall creation to a subset of users while letting everyone else keep the Global default. How should the restriction be implemented?",
      options: [
        "Enable town halls only in the tenant-wide meeting settings",
        "Enable town halls only in the Global events policy",
        "Assign a custom events policy with Town halls enabled to the restricted group",
        "Create a tenant-wide town hall policy package"
      ],
      correct: 2,
      difficulty: 2,
      explanation: "Events policies are per-user. Assigning a custom policy with Town halls enabled to the restricted group applies the restriction without changing the Global default for everyone else.",
      optionReasons: [
        "Wrong: Tenant-wide meeting settings cannot scope town-hall creation rights.",
        "Wrong: The Global policy affects all users, not just the restricted subset.",
        "Correct: Assigning a custom events policy to the restricted group scopes town-hall creation.",
        "Wrong: Tenant-wide town-hall policy packages are not a documented events-policy mechanism."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/set-up-webinars"
    },
    {
      prompt: "A marketing lead plans a sales presentation where the lead sells to 800 potential buyers. Which event type best balances engagement, registration, and audience capacity?",
      options: [
        "Webinar supporting up to 1,000 attendees with registration and presenter roles",
        "Town hall optimised for large audiences without registration",
        "Standard meeting limited to 1,000 participants without structure",
        "Virtual appointment for scheduled one-on-one sessions"
      ],
      correct: 0,
      difficulty: 2,
      explanation: "An 800-person sales presentation needs managed registration, presenter controls, and audience capacity up to 1,000. Webinars provide exactly these capabilities.",
      optionReasons: [
        "Correct: Webinars support up to 1,000 attendees with registration and structured roles.",
        "Wrong: Town halls lack managed registration and structured presenter roles.",
        "Wrong: Standard meetings lack managed registration and structured event roles.",
        "Wrong: Virtual appointments are for scheduled customer-service, not large presentations."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/set-up-webinars"
    },
    {
      prompt: "An administrator reviews the Global events policy and finds both Webinars and Town halls set to on. Which combination controls the Optimize for large audience option on the scheduling form?",
      options: [
        "Webinars on and Town halls on lets the option appear for any user",
        "Webinars on and Town halls off suppresses the option for everyone",
        "Only Webinars on matters; Town halls on makes no difference",
        "Only Town halls on matters; Webinars on suppresses the option"
      ],
      correct: 0,
      difficulty: 3,
      explanation: "The Webinars and Town halls settings combine in the applicable policy. When both are on, any user can create an event optimised for large audiences, which is the basis for the option appearing.",
      optionReasons: [
        "Correct: Both on lets any user select optimize for large audience.",
        "Wrong: Town halls off suppresses the option, not both on.",
        "Wrong: Both Webinars and Town halls settings matter together.",
        "Wrong: Either setting alone does not determine the option's appearance."
      ],
      source: "https://learn.microsoft.com/en-us/microsoftteams/set-up-webinars"
    }
  ]
};
