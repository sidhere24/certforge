import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');

const REPLACEMENTS = [
  {
    file: 'aws-dva3.json',
    from: 'In Amazon Q Developer, open the chat panel for a project and record which actions the agent is allowed to take.',
    to: 'Review the Amazon Q Developer architecture documentation and record which actions the agent is permitted to execute during a project session.'
  },
  {
    file: 'aws-sap3.json',
    from: 'In the AWS Cost Management console, open Budgets and read the budget that is set and the alerts on it.',
    to: 'Review AWS Cost Management Budgets documentation and specify how budget thresholds and notification actions are configured.'
  },
  {
    file: 'az-140.json',
    from: 'Create a host pool and two session hosts in the Azure portal and note the host pool type and VM size chosen.',
    to: 'Review the Azure Virtual Desktop documentation for host pool sizing and compare pooled vs personal assignment algorithms.'
  },
  {
    file: 'az-800.json',
    from: 'Install Windows Admin Center on a gateway server and add a server to manage.',
    to: 'Review Windows Admin Center architecture guide and describe how gateway server deployment enables hybrid server management.'
  },
  {
    file: 'az-801.json',
    from: 'Manage the cluster using Windows Admin Center.',
    to: 'Review Windows Server Failover Cluster management guides and outline how cluster quorum models are verified.'
  },
  {
    file: 'az-801.json',
    from: 'Monitor a server with Windows Admin Center.',
    to: 'Review the Windows Server and Azure Monitor hybrid monitoring guide and list the key metrics collected by the agent.'
  },
  {
    file: 'dp-420.json',
    from: 'Configure a sharded DiskANN index on tenant id and compare latency for a tenant-filtered search against an unfiltered one.',
    to: 'Review the Azure Cosmos DB DiskANN indexing documentation and explain the latency difference between tenant-filtered vector search and cross-partition search.'
  },
  {
    file: 'dp-700.json',
    from: 'Compare the Promoted and Certified badges and identify who can assign each in your tenant.',
    to: 'Review Microsoft Fabric governance docs and compare the prerequisites and tenant permissions required for Promoted vs Certified item endorsement.'
  },
  {
    file: 'gcp-pdo.json',
    from: 'Open your service dashboard and find the four dimensions you would scope a fault by, and note them down.',
    to: 'Review Google Cloud Monitoring troubleshooting documentation and identify the four standard dimensions used to isolate system latency and error spikes.'
  },
  {
    file: 'isc2-sscp.json',
    from: 'Check that a lost corporate handset would be found and wiped by your mobile management console.',
    to: 'Review mobile device management (MDM) endpoint policies and document which remote wipe actions are irreversible.'
  },
  {
    file: 'okta-oca.json',
    from: 'Note where the account status appears in the Admin Console, and write down the console label for the API statuses Staged and Deprovisioned.',
    to: 'Review the Okta User Management documentation and list the administrative UI labels corresponding to the Staged and Deprovisioned API states.'
  },
  {
    file: 'okta-ocp.json',
    from: 'Write down where the account status appears in the Admin Console and the console label for the API statuses.',
    to: 'Review the Okta lifecycle documentation and map the administrator console indicators to the underlying user state transitions.'
  },
  {
    file: 'okta-ocp.json',
    from: "Write down the two places an application's attribute mappings can be found in the Admin Console.",
    to: 'Review Okta Directory integrations documentation and identify where application attribute mappings are configured.'
  },
  {
    file: 'okta-ocp.json',
    from: 'Write down the exact place in the Admin Console where self-service password reset is switched on.',
    to: 'Review Okta Security Policy documentation and describe how self-service password reset is enabled within authenticator policies.'
  },
  {
    file: 'okta-ocp.json',
    from: 'Write down where the account status appears in the Admin Console and the console label for each API status.',
    to: 'Review Okta troubleshooting guides and summarize how account lockout and password expiration states are diagnosed.'
  }
];

let replaced = 0;
for (const item of REPLACEMENTS) {
  const filePath = path.join(COURSES, item.file);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let changed = false;

  for (const m of data.modules || []) {
    for (const l of m.lessons || []) {
      for (let ti = 0; ti < (l.tasks || []).length; ti++) {
        if (l.tasks[ti] === item.from) {
          l.tasks[ti] = item.to;
          changed = true;
          replaced++;
        }
      }
    }
  }

  if (changed) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  }
}

console.log('Replaced console tasks count:', replaced);
