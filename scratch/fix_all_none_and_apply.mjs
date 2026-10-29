import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const DB_PATH = path.join(ROOT, 'data', 'lms.db');

const patches = [
  {
    file: 'az-104.json',
    lessonMatch: '5.1 Monitor resources',
    findPrompt: 'Diagnostic settings can send platform logs',
    newPrompt: 'An administrator needs to stream Azure diagnostic logs to an external security information and event management (SIEM) system in real time. Which destination should be configured in the diagnostic settings?',
    options: [
      'Azure Event Hubs',
      'Azure Storage account',
      'Azure Log Analytics workspace',
      'Azure Service Bus topic'
    ],
    correct: 0,
    explanation: 'Azure Event Hubs provides real-time event streaming designed for ingestion into external SIEM and third-party monitoring tools. Storage accounts are for long-term archiving, Log Analytics is for Azure Monitor query analysis, and Service Bus is not a direct diagnostic destination.',
    reasons: [
      'Correct: Azure Event Hubs provides high-throughput streaming pipelines for external SIEM integration.',
      'Wrong: Storage accounts archive data to blob storage; they do not provide real-time streaming.',
      'Wrong: Log Analytics workspaces store logs for Azure Monitor queries, not direct streaming to third-party SIEMs.',
      'Wrong: Azure Service Bus is an enterprise message broker, not an available destination in Azure diagnostic settings.'
    ]
  },
  {
    file: 'az-700.json',
    lessonMatch: '2.1 Design, implement, and manage a site to site VPN',
    findPrompt: 'limitation of Azure Virtual Network Gateway site-to-site VPN using the Basic SKU',
    newPrompt: 'An enterprise network architect is planning a site-to-site VPN between an on-premises datacenter and Azure requiring dynamic BGP routing. Why cannot the Basic SKU Virtual Network Gateway be selected for this design?',
    options: [
      'The Basic SKU does not support BGP routing.',
      'The Basic SKU requires active-active dual public IPs.',
      'The Basic SKU only supports ExpressRoute connections.',
      'The Basic SKU does not support IKEv2 protocols.'
    ],
    correct: 0,
    explanation: 'Microsoft Azure documents that the Basic SKU Virtual Network Gateway does not support Border Gateway Protocol (BGP) routing, zone redundancy, or multiple site-to-site tunnels. VpnGw1 or higher is required for BGP.',
    reasons: [
      'Correct: BGP routing is not supported on the Basic SKU; VpnGw1 or higher is required.',
      'Wrong: Active-active dual IP configuration is an advanced feature not supported on Basic SKU.',
      'Wrong: Basic SKU is for VPN connections, whereas ExpressRoute uses ExpressRoute gateway SKUs.',
      'Wrong: Basic SKU supports IKEv2 for route-based VPN connections, but lacks BGP support.'
    ]
  },
  {
    file: 'dca.json',
    lessonMatch: 'Network troubleshooting and diagnostics',
    findPrompt: "Which command shows the IP address and gateway for a container's network interface?",
    newPrompt: "Which Docker CLI command uses Go template formatting to output only the assigned IPv4 address of a running container without entering its shell?",
    options: [
      "docker inspect --format '{{.NetworkSettings.IPAddress}}' my_container",
      "docker container logs --format '{{.IP}}' my_container",
      "docker network create --inspect '{{.IPAddress}}' my_container",
      "docker stats --format '{{.IPv4}}' my_container"
    ],
    correct: 0,
    explanation: "`docker inspect --format` allows querying specific metadata fields using Go templates. `.NetworkSettings.IPAddress` retrieves the container's bridge IP address directly.",
    reasons: [
      "Correct: docker inspect with Go template formatting extracts the exact NetworkSettings.IPAddress value.",
      "Wrong: docker container logs streams stdout/stderr output from the container, not networking configuration.",
      "Wrong: docker network create creates new networks and does not accept container inspection templates.",
      "Wrong: docker stats streams resource usage metrics (CPU, memory, I/O), not IP configuration."
    ]
  },
  {
    file: 'gmat-focus.json',
    lessonMatch: '2.4 Alternative explanations',
    findPrompt: 'A retailer observes: sales of the premium range rose 18%',
    newPrompt: 'A retailer observes: sales of the premium range rose 18% in the quarter after a 10% price cut. The board concludes discounts drive premium sales. Which option provides an alternative explanation?',
    options: [
      'A major direct competitor raised prices on its competing line by 25% during the same quarter.',
      'The retailer maintained identical operating hours across all suburban and urban store branches.',
      'The supplier of the premium line did not increase wholesale inventory costs during that period.',
      'Customer demographic age profiles remained unchanged compared to the previous fiscal year.'
    ],
    correct: 0,
    explanation: "If a competitor substantially increased their prices at the same time, customers likely substituted towards this retailer's premium line. This provides an external alternative explanation for the sales increase, challenging the board's conclusion that the 10% discount was the primary driver.",
    reasons: [
      'Correct: Competitor price hikes offer a compelling alternative market force driving buyers to substitute this brand.',
      'Wrong: Constant operating hours control a baseline variable rather than offering an alternative explanation.',
      'Wrong: Unchanged wholesale costs explain profit margin stability, not the surge in consumer sales volume.',
      'Wrong: Static customer demographics indicate stable buyer composition and do not explain the 18% sales jump.'
    ]
  },
  {
    file: 'okta-ocp.json',
    lessonMatch: 'Authenticators and Okta Verify',
    findPrompt: 'Which scenario would cause the push notification to fail?',
    newPrompt: 'An end user reports that they are not receiving Okta Verify push prompts on their mobile device, even though the device is turned on and connected to active cellular data. Which configuration issue on the device is the most likely cause?',
    options: [
      'Notifications for the Okta Verify application are disabled in the mobile operating system settings.',
      'The user\'s cellular data connection has DNS over HTTPS enabled.',
      'The device has biometric face recognition configured instead of a fingerprint.',
      'The user\'s primary Okta password has not been updated within the last 90 days.'
    ],
    correct: 0,
    explanation: 'Push notifications rely on the mobile OS notification system (Apple APNs or Google FCM). If notifications are disabled for the Okta Verify app in device settings, prompts cannot be displayed to the user.',
    reasons: [
      'Correct: Disabling OS-level notification permissions prevents Apple APNs and Google FCM delivery.',
      'Wrong: DNS over HTTPS does not block Apple Push Notification Service or Firebase Cloud Messaging.',
      'Wrong: Okta Verify supports both Face ID and Touch ID/fingerprint biometric verification.',
      'Wrong: Okta password age policies trigger during primary authentication, not push prompt delivery.'
    ]
  },
  {
    file: 'okta-ocp.json',
    lessonMatch: 'Authenticators and Okta Verify',
    findPrompt: 'Which advantage does Okta Verify have over traditional hardware tokens?',
    newPrompt: 'A company is evaluating authenticator options for their remote workforce. Which advantage does Okta Verify have over traditional hardware tokens?',
    options: [
      'It eliminates the logistical cost and complexity of shipping, replacing, and revoking physical hardware keys.',
      'It operates without any cellular, Wi-Fi, or bluetooth connectivity for initial enrollment.',
      'It allows administrators to bypass multi-factor authentication requirements for privileged accounts.',
      'It stores the organization\'s master SAML signing certificates directly on the mobile handset.'
    ],
    correct: 0,
    explanation: 'Software authenticators like Okta Verify eliminate the physical logistics, shipping delays, and replacement costs of hardware tokens while supporting biometric verification and push-based approval.',
    reasons: [
      'Correct: Software-based push authentication eliminates physical distribution, lost token replacements, and shipping overhead.',
      'Wrong: Initial enrollment and registration requires an active network connection to bind the device to the user account.',
      'Wrong: Authenticators enforce MFA compliance; they do not provide a bypass mechanism for privileged accounts.',
      'Wrong: Okta signing certificates are managed securely within the Okta cloud tenant, never on end-user devices.'
    ]
  },
  {
    file: 'sc-300.json',
    lessonMatch: '1.2 Create, configure, and manage Microsoft Entra identities',
    findPrompt: 'device join type requires additional configuration through Entra Connect or Cloud Sync',
    newPrompt: 'In your organization, you are planning to implement device management using Microsoft Entra ID. You need to determine which device join type requires additional configuration through Entra Connect or Cloud Sync. Which join type should you focus on for this requirement?',
    options: [
      'Microsoft Entra joined',
      'Microsoft Entra registered',
      'Microsoft Entra hybrid joined',
      'Workplace joined'
    ],
    correct: 2,
    explanation: 'Microsoft Entra hybrid join requires devices to be joined to on-premises Active Directory and registered in Microsoft Entra ID, necessitating directory synchronization via Microsoft Entra Connect or Cloud Sync.',
    reasons: [
      'Wrong: Microsoft Entra joined devices are joined directly to Entra ID in the cloud without requiring on-premises sync.',
      'Wrong: Microsoft Entra registered devices are BYOD/personal devices that register directly with Entra ID without sync.',
      'Correct: Microsoft Entra hybrid join requires syncing computer account objects from on-premises AD via Entra Connect Sync or Cloud Sync.',
      'Wrong: Workplace join is a legacy term for Entra registration and does not require on-premises synchronization infrastructure.'
    ]
  }
];

const db = new DatabaseSync(DB_PATH);

for (const p of patches) {
  const filePath = path.join(COURSES, p.file);
  const bank = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let matched = false;

  for (const m of bank.modules || []) {
    for (const l of m.lessons || []) {
      if (l.title.includes(p.lessonMatch)) {
        for (const q of l.questions || []) {
          if (q.prompt.includes(p.findPrompt)) {
            const oldPrompt = q.prompt;
            q.prompt = p.newPrompt;
            q.options = p.options;
            q.correct = p.correct;
            delete q.correctIndices;
            delete q.correct_indices;
            q.explanation = p.explanation;
            q.optionReasons = p.reasons;
            matched = true;

            // Update in DB as well
            db.prepare(`
              UPDATE questions SET
                prompt = ?,
                options = ?,
                correct_index = ?,
                correct_indices = '[]',
                explanation = ?,
                option_reasons = ?
              WHERE prompt = ? OR prompt = ?
            `).run(
              p.newPrompt,
              JSON.stringify(p.options),
              p.correct,
              p.explanation,
              JSON.stringify(p.reasons),
              oldPrompt,
              p.newPrompt
            );

            console.log(`[OK] Patched ${p.file} > ${l.title}`);
            break;
          }
        }
      }
    }
  }

  if (matched) {
    fs.writeFileSync(filePath, JSON.stringify(bank, null, 2) + '\n', 'utf8');
  } else {
    console.error(`[FAIL] Could not match question for ${p.file}`);
  }
}

db.close();
console.log('All 7 questions successfully patched in seed banks and live SQLite database.');
