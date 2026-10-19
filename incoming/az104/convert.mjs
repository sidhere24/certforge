// AZ-104 course builder.
//
// Source : the "AZ-104 Master Knowledge Base and 300Q Bank" PDF, converted to
//          text by incoming/az104/pdftext.mjs (az104.raw.txt).
// Output : seed/courses/az-104.json  - one course file in the same shape as the
//          other authored exams (az-900.json and friends).
//
// Nothing is invented that the source does not contain: the lesson bodies come
// from the PDF knowledge base, each question prompt/options/correct answer and
// the per-distractor analysis come straight from the question bank. Tasks,
// interview prep and the screenshot plan are authored for this course because
// the seed format expects them (see TASKS/INTERVIEW/SHOTS below).
import fs from 'node:fs';
import path from 'node:path';

const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const SRC = path.join(HERE, 'az104.raw.txt');
const OUT = 'C:/CertForge/seed/courses/az-104.json';

// ---------------------------------------------------------------------------
// 1. Page-stripped lines
// ---------------------------------------------------------------------------
const raw = fs.readFileSync(SRC, 'utf8');
const lines = [];
for (const page of raw.split(/^===== PAGE \d+ =====$/m).slice(1)) {
  const ls = page.split('\n');
  if (ls.length && /^\s*\d{1,3}\s*$/.test(ls[0])) ls.shift(); // page number header
  lines.push(...ls);
}

// ---------------------------------------------------------------------------
// 2. Module boundaries in the knowledge base
// ---------------------------------------------------------------------------
const DOMAIN_RE = /^Domain\s+(\d+):\s*(.+?)\s*(?:\(\d.*%\))?$/;
const MODULE_RE = /^Module\s+(\d+\.\d+):\s*(.+)$/;
const firstQuestion = lines.findIndex((l) => /^Question\s*\d*\s*Domain\s*\d+:/.test(l)
  || /^Question\s*$/.test(l));

const domains = [];
let curDomain = null;
for (let i = 0; i < firstQuestion; i++) {
  const d = DOMAIN_RE.exec(lines[i]);
  if (d) { curDomain = { num: Number(d[1]), title: d[2].trim(), modules: [] }; domains.push(curDomain); continue; }
  const mo = MODULE_RE.exec(lines[i]);
  if (mo && curDomain) curDomain.modules.push({ key: mo[1], title: mo[2].trim(), start: i });
}
// module body = lines until the next module or domain heading
const headingIdx = new Set();
for (let i = 0; i < firstQuestion; i++) if (MODULE_RE.test(lines[i]) || DOMAIN_RE.test(lines[i])) headingIdx.add(i);
const isHeading = (i) => headingIdx.has(i);
for (const dom of domains) {
  dom.modules.forEach((m, mi) => {
    const stop = mi + 1 < dom.modules.length ? dom.modules[mi + 1].start : firstQuestion;
    const body = [];
    for (let i = m.start + 1; i < stop; i++) {
      if (isHeading(i)) break;
      body.push(lines[i]);
    }
    m.lines = unwrap(body.filter((l) => l.trim()));
  });
}

// The cover page repeats the five domain names as a table of contents, with the
// titles truncated across lines. Only the domain headings that actually own
// modules are the real ones.
const realDomains = domains.filter((d) => d.modules.length > 0);

// The PDF wraps paragraphs mid-sentence: join a line back onto the previous one
// unless the previous line already ended a sentence or a label.
function unwrap(ls) {
  const out = [];
  for (const l of ls) {
    const prev = out[out.length - 1];
    if (prev && !/[.:;!?]$/.test(prev.trim()) && !/^\d+\.\s/.test(l)) out[out.length - 1] = `${prev} ${l.trim()}`;
    else out.push(l.trim());
  }
  return out;
}

// ---------------------------------------------------------------------------
// 3. The 300 question blocks
// ---------------------------------------------------------------------------
const heads = [];
for (let i = 0; i < lines.length; i++) {
  let m = /^Question\s*(\d+)\s*Domain\s*(\d+):\s*(.*)$/.exec(lines[i]);
  if (m) { heads.push({ i, n: +m[1], d: +m[2], topic: m[3].trim() }); continue; }
  if (/^Question\s*$/.test(lines[i]) && /^\d+$/.test(lines[i + 1] || '') && /^Domain\s*\d+:/.test(lines[i + 2] || '')) {
    const mm = /^Domain\s*(\d+):\s*(.*)$/.exec(lines[i + 2]);
    heads.push({ i, n: +lines[i + 1], d: +mm[1], topic: mm[2].trim() });
  }
}

// ---------------------------------------------------------------------------
// 3b. Option shaping helpers
// ---------------------------------------------------------------------------
// The PDF writes the correct option as a full explanatory sentence while the
// distractors stay short, which is exactly the "pick the longest answer" giveaway
// the validator is built to catch (correct averaged 87 chars against 35). The
// reasoning is already repeated in `explanation`, so the option itself is trimmed
// back to the length of the longest distractor, cutting on a clause boundary so
// it still reads as a short, plausible answer.
function sanitize(s) {
  return s.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
}
function trimTo(text, cap) {
  if (text.length <= cap) return text;
  const markers = [', ', '; ', ' - ', ' — ', ' (', ' which ', ' that ', ' because ', ' so that ', ' so ', ' allowing ', ' ensuring ', ' giving ', ' and '];
  let best = -1;
  for (const m of markers) {
    let idx = text.indexOf(m);
    while (idx !== -1) {
      if (idx >= 20 && idx <= cap && idx > best) best = idx;
      idx = text.indexOf(m, idx + 1);
    }
  }
  if (best >= 20) return text.slice(0, best).replace(/[\s,;:—\-]+$/, '');
  const sp = text.lastIndexOf(' ', cap);
  if (sp >= 20) return text.slice(0, sp).replace(/[\s,;:—\-]+$/, '');
  return text.slice(0, cap).trim();
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const problems = [];
const questions = [];
for (let h = 0; h < heads.length; h++) {
  const start = heads[h].i;
  const end = h + 1 < heads.length ? heads[h + 1].i : lines.length;
  const block = lines.slice(start, end);
  const headerLine = /^Question/.test(block[0]) ? block[0] : `${block[0]} ${block[1]} ${block[2]}`;
  // prompt = from after the header until the first "A. " option line
  let ai = block.findIndex((l, idx) => idx > 0 && /^A\.\s/.test(l));
  if (ai === -1) { problems.push(`Q${heads[h].n}: no options`); continue; }
  const prompt = block.slice(1, ai).map((l) => l.trim()).join(' ').trim();
  // options
  const optStart = [];
  for (let k = ai; k < block.length; k++) {
    const m = /^([A-D])\.\s+(.*)$/.exec(block[k]);
    if (m) optStart.push({ k, letter: m[1], text: m[2] });
    if (/^Correct Answer/.test(block[k])) break;
  }
  const opts = optStart.map((o, oi) => {
    const to = oi + 1 < optStart.length ? optStart[oi + 1].k : block.findIndex((l) => /^Correct Answer/.test(l));
    const seg = [o.text, ...block.slice(o.k + 1, to).map((l) => l.trim())].filter(Boolean);
    return seg.join(' ');
  });
  // correct answer
  const ci = block.findIndex((l) => /^Correct Answer\s*\(([A-D])\):/.test(l));
  if (ci === -1) { problems.push(`Q${heads[h].n}: no Correct Answer`); continue; }
  const correctLetter = /^Correct Answer\s*\(([A-D])\):/.exec(block[ci])[1];
  const di = block.findIndex((l, idx) => idx > ci && /^Analysis of Distractors/.test(l));
  const expLines = [block[ci].replace(/^Correct Answer\s*\([A-D]\):\s*/, ''), ...block.slice(ci + 1, di === -1 ? block.length : di)];
  const explanation = expLines.map((l) => l.trim()).filter(Boolean).join(' ');
  // distractor analyses
  const analysis = {};
  if (di !== -1) {
    for (let k = di + 1; k < block.length; k++) {
      const m = /^([A-D]):\s*(.*)$/.exec(block[k]);
      if (!m) continue;
      const parts = [m[2]];
      let j = k + 1;
      while (j < block.length && !/^[A-D]:\s/.test(block[j]) && !/^Question/.test(block[j])) { parts.push(block[j].trim()); j++; }
      analysis[m[1]] = parts.filter(Boolean).join(' ');
    }
  }
  const correct = LETTERS.indexOf(correctLetter);
  if (correct < 0 || correct >= opts.length) { problems.push(`Q${heads[h].n}: correct index off`); continue; }
  const clean = opts.map((o) => sanitize(o));
  const maxWrong = Math.max(...clean.filter((_, i) => i !== correct).map((o) => o.length));
  if (clean[correct].length > maxWrong) clean[correct] = trimTo(clean[correct], maxWrong);
  const optionReasons = clean.map((o, oi) => {
    if (oi === correct) return `Correct: ${sanitize(explanation)}`;
    const a = analysis[LETTERS[oi]];
    return a ? `Wrong: ${sanitize(a)}` : `Wrong: ${o} does not satisfy the requirement.`;
  });
  questions.push({
    n: heads[h].n, domain: heads[h].d, topic: heads[h].topic,
    prompt: sanitize(prompt), options: clean, correct, difficulty: difficultyOf(sanitize(prompt)),
    explanation: sanitize(explanation), optionReasons,
  });
}

// Difficulty 1..5. The bank is written as mostly mid-level admin items; a longer
// scenario with constraints reads as harder, and the interview capstones are the
// top level. Derived from wording only - it is a label for quiz selection.
function difficultyOf(prompt) {
  const p = prompt.toLowerCase();
  if (/capstone|you are interviewing/.test(p)) return 5;
  const hard = /(you need to|you must|ensure|design|minimum cost|most secure|least privilege|constraint|satisf|exactly|only if)/.test(p);
  if (prompt.length >= 300) return 4;
  if (hard && prompt.length >= 240) return 4;
  if (prompt.length >= 200) return 3;
  if (prompt.length >= 140) return 2;
  return 1;
}

// ---------------------------------------------------------------------------
// 4. Topic -> module routing (keeps each lesson's questions on-topic)
// ---------------------------------------------------------------------------
const ROUTES = {
  1: [
    [/rbac|role|managed identit/i, '1.2'],
    [/policy|cost|lock|management group|resource organization|resource tag|subscription/i, '1.3'],
    [/./, '1.1'],
  ],
  2: [
    [/blob|lifecycle/i, '2.2'],
    [/file sync|azure files|migration/i, '2.3'],
    [/./, '2.1'],
  ],
  3: [
    [/arm template|bicep|compute gallery/i, '3.1'],
    [/app service|container|kubernetes/i, '3.3'],
    [/./, '3.2'],
  ],
  4: [
    [/load balancer|application gateway|vpn gateway|expressroute|floating ip/i, '4.3'],
    [/network security|nsg|bastion|firewall|application security group|private dns|private link|service endpoint|traffic analytics/i, '4.2'],
    [/./, '4.1'],
  ],
  5: [
    [/backup|site recovery|bcdr|recovery/i, '5.2'],
    [/./, '5.1'],
  ],
};
function routeFor(q) {
  for (const [re, key] of ROUTES[q.domain] || []) if (re.test(q.topic)) return key;
  return null;
}

// ---------------------------------------------------------------------------
// 5. Authored per-lesson extras (tasks, interview, screenshots)
// ---------------------------------------------------------------------------
const LEARN = {
  1: 'https://learn.microsoft.com/en-us/training/paths/az-104-manage-identities-governance/',
  2: 'https://learn.microsoft.com/en-us/training/paths/az-104-manage-storage/',
  3: 'https://learn.microsoft.com/en-us/training/paths/az-104-manage-compute-resources/',
  4: 'https://learn.microsoft.com/en-us/training/paths/az-104-manage-virtual-networks/',
  5: 'https://learn.microsoft.com/en-us/training/paths/az-104-monitor-backup-resources/',
};
const LEARN_LABEL = {
  1: 'Microsoft Learn: Manage identities and governance in Azure',
  2: 'Microsoft Learn: Implement and manage storage in Azure',
  3: 'Microsoft Learn: Deploy and manage Azure compute resources',
  4: 'Microsoft Learn: Implement and manage virtual networking in Azure',
  5: 'Microsoft Learn: Monitor and back up Azure resources',
};

const EXTRAS = {
  '1.1': {
    tasks: [
      'Create a dynamic user group with a membership rule on department, then change a user\'s department and confirm the group updates.',
      'Create an administrative unit for a region and assign the Helpdesk Administrator role inside it only.',
      'Enable password writeback and reset a synced user\'s password from the cloud portal.',
    ],
    interview: [
      ['When would you choose Entra Cloud Sync over Connect Sync?', 'Choose Cloud Sync for simple single-forest or disconnected topologies where a lightweight agent with no SQL Server footprint is enough. Choose Connect Sync when you need multi-forest writes, complex attribute transformations, device writeback, or group writeback outside Cloud Sync\'s supported scope.'],
      ['How does an administrative unit differ from a management group?', 'An administrative unit is an Entra ID container that scopes directory role assignments across users, groups and devices. A management group is an Azure resource container that scopes RBAC and Policy across many subscriptions. One governs directory administration, the other governs Azure resources.'],
      ['What happens to group-based licensing when a user leaves the group?', 'Licences are inherited from the group, so leaving the group removes them unless another assignment still provides a licence. Assignment errors are reported per user when a licence cannot be granted, and you should confirm inherited count before removing direct assignments.'],
    ],
    shots: [
      ['Dynamic membership rule', 'The group membership rules blade with a user rule and its rule preview.'],
      ['Administrative unit scope', 'An administrative unit showing its members and a scoped role assignment.'],
    ],
  },
  '1.2': {
    tasks: [
      'Assign Virtual Machine Contributor to a group at resource-group scope and verify it is inherited by a child VM.',
      'Create a custom role from a JSON definition and assign it at subscription scope.',
      'Enable a system-assigned managed identity on an app and grant it Key Vault Secrets User.',
    ],
    interview: [
      ['How do you choose between a built-in and a custom Azure role?', 'Start with the least-privilege built-in role that covers the needed actions. Write a custom role only when no built-in role fits, keep the definition minimal, and review it when Azure adds operations so the role does not become over-permissive.'],
      ['What are deny assignments in Azure RBAC?', 'A deny assignment blocks specific actions even when a role grants them. It is created by Azure Blueprints or managed applications, cannot be edited by normal role assignments, and takes precedence over allow, so it is a guardrail rather than a grant.'],
      ['Why prefer a managed identity over a service principal with a secret?', 'A managed identity removes the secret from your code and the rotation from your process, Azure manages the credential lifecycle, and access is granted through RBAC like any other principal. A service principal with a client secret still needs storage and rotation.'],
    ],
    shots: [
      ['Role assignment wizard', 'The Add role assignment pane showing scope, role and member selection.'],
      ['Custom role definition', 'A custom role JSON with Actions, NotActions and AssignableScopes.'],
    ],
  },
  '1.3': {
    tasks: [
      'Build a management-group hierarchy and move two subscriptions under it.',
      'Assign a policy that enforces allowed locations and read the compliance result.',
      'Tag a resource group with a required tag using a policy modify effect, and add a CanNotDelete lock.',
    ],
    interview: [
      ['In what order does Azure evaluate Policy, RBAC and locks?', 'Policy is evaluated at request time and can deny or modify the request. RBAC then determines whether the principal may perform the action. Locks finally block delete or write operations regardless of RBAC until they are removed.'],
      ['How do you enforce a required tag on every new resource?', 'Assign a built-in or custom policy with the deny or modify effect for the tag, scope it to a management group or resource group, and use a remediation task to bring existing resources into compliance.'],
      ['What is the difference between a management group and a subscription?', 'A management group is a container for applying governance and RBAC uniformly across many subscriptions. A subscription is the billing, quota and resource boundary where resources actually live.'],
    ],
    shots: [
      ['Management group hierarchy', 'The management groups blade with nested groups and the subscriptions under each.'],
      ['Policy compliance', 'A policy assignment with its compliance percentage and list of non-compliant resources.'],
    ],
  },
  '2.1': {
    tasks: [
      'Create a storage account with GRS and confirm the secondary region in the replication blade.',
      'Restrict a storage account to a virtual network with a service endpoint and test access from an allowed subnet.',
      'Replace account-key SAS usage with a stored access policy and rotate the key without breaking access.',
    ],
    interview: [
      ['How do you choose a storage redundancy option?', 'LRS is the cheapest single-region option; ZRS adds synchronous resilience across zones in one region; GRS and GZRS add an asynchronous secondary region for disaster recovery; RA-GRS and RA-GZRS add read access to that secondary region for read-heavy or failover scenarios.'],
      ['When is a user delegation SAS preferred over an account SAS?', 'Use a user delegation SAS when the caller is an Entra principal and the data is in Blob storage: it is signed with Entra credentials instead of the account key, can be scoped narrowly, and does not depend on a rotatable account key.'],
      ['What does a private endpoint change about storage security?', 'It assigns the storage account a private IP inside your virtual network and lets you disable public network access, so traffic stays on the Azure backbone and access is controlled per subnet rather than by public IP firewall rules.'],
    ],
    shots: [
      ['Storage redundancy', 'The storage account redundancy choices with primary and secondary region labels.'],
      ['Storage networking', 'The storage networking blade with selected networks, service endpoints and a private endpoint.'],
    ],
  },
  '2.2': {
    tasks: [
      'Add a lifecycle rule that moves blobs to Cool after 30 days and deletes them after 365, then check the run history.',
      'Enable blob soft delete for 14 days, delete a blob, and restore it with Undelete.',
      'Apply a locked time-based retention policy to a container and confirm deletion is refused.',
    ],
    interview: [
      ['How do lifecycle rules interact with immutability?', 'Lifecycle rules can transition or delete blobs, but a locked time-based retention policy or a legal hold overrides them: while a hold is in force a blob cannot be deleted or overwritten, so the delete action in a lifecycle rule simply fails for those blobs.'],
      ['What is the difference between soft delete, versioning and snapshots?', 'Soft delete keeps a deleted blob recoverable for a retention period. Versioning automatically stores a read-only version on every overwrite or delete. Snapshots are explicit read-only copies you create. They protect against different mistakes and can be combined.'],
      ['What happens during blob rehydration from the Archive tier?', 'The blob is copied back to an online tier; standard priority can take up to 15 hours and high priority is usually under an hour for objects under 10 GB, and you pay for the rehydration operation and the new tier.'],
    ],
    shots: [
      ['Lifecycle rule', 'The lifecycle management rule editor with a tier-to-cool action and a delete action.'],
      ['Immutability policy', 'A container immutability policy showing the retention interval and the Locked state.'],
    ],
  },
  '2.3': {
    tasks: [
      'Create an Azure file share and mount it from a Windows client with an identity-based credential.',
      'Register a Windows Server with Azure File Sync and configure cloud tiering with a volume free-space policy.',
      'Estimate which Data Box variant fits a 300 TB offline migration.',
    ],
    interview: [
      ['How does cloud tiering save on-premises space?', 'It keeps frequently used files local and replaces cold files with lightweight reparse points that recall data from Azure Files on first access. A volume free-space policy or a date policy decides which files are tiered.'],
      ['What are the Storage Sync Service and sync groups?', 'The Storage Sync Service is the top-level Azure resource that registers servers. A sync group defines which cloud share and server endpoints replicate the same data set, with exactly one cloud endpoint per group.'],
      ['Which migration tool do you use for a large offline data set?', 'Use an Azure Data Box family device when the network cannot move the data in time: Data Box Disk about 40 TB, Data Box about 80 TB usable, Data Box Heavy about 800 TB usable. Use AzCopy for online, scripted transfers with resumable jobs.'],
    ],
    shots: [
      ['Sync group topology', 'A sync group diagram with one cloud endpoint and several server endpoints, one online.'],
      ['Cloud tiering policy', 'The cloud tiering settings with the volume free space percentage and date policy.'],
    ],
  },
  '3.1': {
    tasks: [
      'Deploy a Bicep file with the Azure CLI and compare it with the ARM JSON it compiles to.',
      'Redeploy the same template in incremental mode after removing a resource from the file and observe the result.',
      'Publish a customized image version to a Compute Gallery and deploy a VM from it.',
    ],
    interview: [
      ['Incremental versus complete deployment mode?', 'Incremental adds or updates the resources in the template and leaves everything else untouched. Complete deletes resources in the resource group that are not in the template, so use it only when the template is the source of truth for the whole group.'],
      ['Why is uniqueString(resourceGroup().id) used for names?', 'It produces a deterministic hash of the scope, so redeploying the same template yields the same globally unique name instead of failing on a name collision, and the name is stable across deployments in that scope.'],
      ['What belongs in a Compute Gallery rather than the template?', 'The gallery stores versioned image definitions and image versions that the template references by ID. The template declares the compute, network and configuration around that image, keeping image lifecycle separate from infrastructure lifecycle.'],
    ],
    shots: [
      ['Deployment modes', 'The deployment blade showing Incremental and Complete mode selection.'],
      ['Compute Gallery', 'A gallery with image definitions and a version list including replication regions.'],
    ],
  },
  '3.2': {
    tasks: [
      'Deploy two VMs into an availability set and a third into an availability zone, and compare the SLA each provides.',
      'Resize a VM OS disk to Premium SSD and measure the IOPS change.',
      'Enable Trusted Launch on a new VM and verify secure boot and vTPM in the portal.',
    ],
    interview: [
      ['Availability set versus availability zone?', 'An availability set spreads VMs across fault and update domains inside one datacenter to survive local hardware failure (99.95% SLA). An availability zone places them in physically separate datacenters within a region to survive a datacenter failure (99.99% SLA).'],
      ['When do you use a proximity placement group?', 'When low network latency between VMs matters more than resilience, you co-locate them in the same datacenter so they sit as close as possible, accepting a smaller failure domain.'],
      ['What does changing a data disk cache setting actually do?', 'It changes only the host-side caching behaviour for that disk and does not move data. Write caching can lose data on host failure, so use Read-only or None for data disks that manage their own durability and keep Read/Write for OS disks.'],
    ],
    shots: [
      ['Availability options', 'The VM creation availability tab showing availability set and zone choices.'],
      ['Trusted Launch', 'A VM configuration blade with secure boot and vTPM enabled.'],
    ],
  },
  '3.3': {
    tasks: [
      'Run a container in Azure Container Instances and pull its image from a private registry.',
      'Create an App Service plan and enable autoscale on a web app.',
      'Build an image in Azure Container Registry and deploy it to AKS with a Kubernetes manifest.',
    ],
    interview: [
      ['App Service versus Container Apps versus AKS?', 'App Service is a managed platform for web apps and APIs with a simple scale model. Container Apps runs containerized microservices with event-driven scaling and no cluster to manage. AKS gives full Kubernetes control when you need the Kubernetes API, custom operators or fine-grained scheduling.'],
      ['What determines the cost of an App Service plan?', 'The tier, the instance size and the number of instances you run. Scale-out adds instances and scale-up changes the SKU, and the plan is billed while it exists even if no app is deployed to it.'],
      ['How does Azure Container Instances differ from AKS?', 'ACI runs a single container or container group with no orchestration and per-second billing, ideal for short tasks. AKS is a managed Kubernetes cluster with nodes, scheduling and rolling updates, ideal for long-running microservices.'],
    ],
    shots: [
      ['App Service autoscale', 'Scale-out settings with instance count, metrics and rules.'],
      ['Container group', 'An ACI container group with its image, restart policy and public IP.'],
    ],
  },
  '4.1': {
    tasks: [
      'Design a VNet with two subnets and list the reserved addresses in each range.',
      'Create a user-defined route that forces subnet traffic to a network virtual appliance and confirm the effective routes.',
      'Peer two VNets with gateway transit and verify routing to the peered network through a VPN gateway.',
    ],
    interview: [
      ['Which addresses are reserved in every Azure subnet?', 'The first four and the last one: the network address, the default gateway, two for Azure DNS mapping, and the broadcast address. A /24 therefore provides 251 usable addresses.'],
      ['When is a user-defined route required?', 'When the default system routes do not send traffic where you need it, for example forcing internet-bound traffic through a firewall or appliance. UDRs override system routes, and the longest-prefix match wins when routes overlap.'],
      ['What is the difference between a service endpoint and a private endpoint?', 'A service endpoint keeps the service public IP but restricts access to selected subnets over the Azure backbone. A private endpoint gives the service a private IP inside your VNet via Private Link and lets you disable public access entirely.'],
    ],
    shots: [
      ['Subnet addressing', 'A subnet view showing its address range and the reserved first and last addresses.'],
      ['Effective routes', 'The effective routes list for a VM NIC with UDR and peering entries.'],
    ],
  },
  '4.2': {
    tasks: [
      'Create NSG rules for HTTP and SSH and verify connectivity with connection troubleshoot.',
      'Delegate a subnet to a private endpoint and disable public access on the target service.',
      'Publish an internal web app through Application Gateway with a WAF policy in detection mode.',
    ],
    interview: [
      ['How are NSG rules evaluated?', 'Inbound and outbound traffic are evaluated separately by priority, lowest number first, until a rule matches. A subnet NSG and a NIC NSG are both applied and traffic must be allowed by both, otherwise an explicit deny or the final default rule blocks it.'],
      ['When do you use Azure Bastion instead of a public RDP port?', 'When you want browser-based RDP or SSH to VMs without exposing public IP addresses or management ports. Bastion connects over TLS through the portal, so NSGs can remain closed to the internet.'],
      ['What does a private DNS zone do for a private endpoint?', 'It maps the service public DNS name to the private IP of the endpoint inside your VNet, so clients resolve the private address without changing their connection strings.'],
    ],
    shots: [
      ['NSG rule list', 'An NSG with inbound rules ordered by priority and their allow and deny effects.'],
      ['Bastion session', 'A browser RDP session to a VM opened through Azure Bastion.'],
    ],
  },
  '4.3': {
    tasks: [
      'Create a public Standard Load Balancer with a health probe and two backend VMs.',
      'Add path-based routing to an Application Gateway with two backend pools.',
      'Connect an on-premises network with a site-to-site VPN and verify the BGP routes learned.',
    ],
    interview: [
      ['Layer 4 versus Layer 7 load balancing?', 'A Load Balancer works at Layer 4 on IP and port, so it is protocol-agnostic and fast. Application Gateway works at Layer 7 on HTTP(S), so it can route by URL path or host header, terminate TLS, and apply a web application firewall.'],
      ['What does ExpressRoute Global Reach provide?', 'It links two ExpressRoute circuits so on-premises sites can communicate through the Microsoft backbone without routing over the public internet or through your virtual networks.'],
      ['When do you choose VPN Gateway over ExpressRoute?', 'Use VPN Gateway for a quick, lower-cost encrypted tunnel over the internet. Choose ExpressRoute when you need predictable latency, higher bandwidth, or a private connection that does not traverse the internet, and consider both for a resilient hybrid design.'],
    ],
    shots: [
      ['Backend pool', 'A Standard Load Balancer with frontend IP, health probe and backend pool members.'],
      ['Application Gateway routing', 'Listener and rule configuration showing path-based routing to two backend pools.'],
    ],
  },
  '5.1': {
    tasks: [
      'Send VM metrics and guest logs to a Log Analytics workspace with a data collection rule.',
      'Write a KQL query that counts events by hour and pin the chart to a dashboard.',
      'Create a metric alert with an action group that emails the on-call owner.',
    ],
    interview: [
      ['Metrics versus logs in Azure Monitor?', 'Metrics are numeric time-series values stored short-term and cheap to query for alerts and dashboards. Logs are rich structured records sent to a Log Analytics workspace and queried with KQL with configurable retention. Use metrics for fast threshold alerts and logs for detailed investigation.'],
      ['What is a data collection rule?', 'It defines what data the Azure Monitor agent collects, how it transforms that data, and which destination (usually a Log Analytics workspace) receives it. One rule can be associated with many machines.'],
      ['How do alert processing rules help during maintenance?', 'They apply actions such as suppression or action-group replacement to matching alerts, so you can mute noisy alerts during a maintenance window without editing each alert rule.'],
    ],
    shots: [
      ['Metric alert rule', 'An alert rule with its condition, threshold and action group.'],
      ['KQL result', 'A Log Analytics query with a rendered time chart and the workspace selector.'],
    ],
  },
  '5.2': {
    tasks: [
      'Create a Recovery Services vault and enable Azure Backup for a VM with a daily policy.',
      'Configure soft delete and vault immutability, then run a restore.',
      'Set up Azure Site Recovery replication for a VM and run a test failover.',
    ],
    interview: [
      ['How do RPO and RTO map to Azure Backup and Site Recovery?', 'RPO is the acceptable data-loss window and RTO the acceptable downtime. Scheduled Azure Backup gives recovery points at the policy interval, so its RPO is hours. Site Recovery replicates continuously and supports fast failover, so it targets minutes-level RPO and a short RTO for business continuity.'],
      ['How do you protect backups from ransomware?', 'Enable soft delete and immutability on the vault, use multi-user authorization so a second approver is needed to disable protection, keep the vault in a separate subscription or tenant, and monitor backup alerts for deletions.'],
      ['What is the difference between Azure Backup and Azure Site Recovery?', 'Backup stores periodic recovery points for restoring data over hours. Site Recovery continuously replicates workloads for a fast failover to another region with test failover, so it targets business continuity rather than point-in-time restore.'],
    ],
    shots: [
      ['Backup policy', 'A backup policy with schedule, retention ranges and the instant restore tier.'],
      ['ASR replication', 'A replicated item showing replication health, RPO and failover options.'],
    ],
  },
};

// ---------------------------------------------------------------------------
// 6. Assemble the course
// ---------------------------------------------------------------------------
function lessonFor(mod, domainNum, modQuestions) {
  const key = mod.key;
  const extra = EXTRAS[key] || { tasks: [], interview: [], shots: [] };
  const body = mod.lines;
  const oneLine = body[0] || mod.title;
  const content = [
    '## In one line',
    oneLine,
    '',
    '## Everything you need to know, in order',
    ...body.map((l, i) => `${i + 1}. ${l}`),
    '',
    '## Exam relevance',
    `This lesson covers the AZ-104 objectives grouped under "${mod.title}" and is examinable inside the ${domainTitle(domainNum)} domain.`,
  ].join('\n');
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    title: `${key} ${mod.title}`,
    overview: oneLine.length > 240 ? `${oneLine.slice(0, 236).trimEnd()}...` : oneLine,
    content,
    doc_url: LEARN[domainNum],
    doc_label: LEARN_LABEL[domainNum],
    est_minutes: Math.min(45, Math.max(15, Math.round((words / 30) / 5) * 5)),
    tasks: extra.tasks,
    interview: extra.interview.map(([q, a]) => ({ q, a })),
    screenshotPlan: extra.shots.map(([caption, whatToShow]) => ({ caption, whatToShow, source: LEARN[domainNum] })),
    questions: modQuestions,
  };
}
function domainTitle(n) {
  const d = realDomains.find((x) => x.num === n);
  return d ? d.title : `Domain ${n}`;
}

// Spread the correct answer across the four slots (index % 4) exactly like the
// rest of the bank, so no slot can be guessed. The option text and its note move
// together.
function spreadCorrect(qs) {
  return qs.map((q, i) => {
    const target = i % 4;
    if (q.correct === target) return q;
    const cur = q.correct;
    const correctOpt = q.options[cur];
    const restOpts = q.options.filter((_, k) => k !== cur);
    const correctReason = q.optionReasons[cur];
    const restReasons = q.optionReasons.filter((_, k) => k !== cur);
    const options = []; const optionReasons = [];
    let oi = 0, ri = 0;
    for (let s = 0; s < 4; s++) {
      if (s === target) { options.push(correctOpt); optionReasons.push(correctReason); }
      else { options.push(restOpts[oi++]); optionReasons.push(restReasons[ri++]); }
    }
    return { ...q, options, correct: target, optionReasons };
  });
}

const byKey = new Map();
for (const dom of realDomains) for (const m of dom.modules) byKey.set(m.key, { dom: dom.num, mod: m, qs: [] });
let unrouted = 0;
for (const q of questions) {
  const key = routeFor(q);
  const bucket = byKey.get(key);
  if (!bucket) { unrouted++; continue; }
  bucket.qs.push(q);
}

const modules = realDomains.map((dom) => ({
  title: `Domain ${dom.num}: ${dom.title}`,
  summary: '',
  lessons: dom.modules.map((m) => {
    const bucket = byKey.get(m.key);
    const qs = spreadCorrect(bucket.qs.map((q) => ({
      prompt: q.prompt,
      options: q.options,
      correct: q.correct,
      difficulty: q.difficulty,
      explanation: q.explanation,
      optionReasons: q.optionReasons,
      source: LEARN_LABEL[dom.num],
    })));
    return lessonFor(m, dom.num, qs);
  }),
}));

const def = {
  exam: 'AZ-104',
  slug: 'az-104-microsoft-azure-administrator',
  source: 'az104-pdf-import',
  title: 'AZ-104: Microsoft Azure Administrator',
  summary: 'Deploy, manage and monitor Azure identities, storage, compute, virtual networking and backups for the AZ-104 exam.',
  description: 'An administrator-depth course for AZ-104 built from the official five exam domains. Each lesson walks the services and limits you are tested on and ends with exam-style questions, each option explained.',
  modules,
};

const allQ = modules.flatMap((m) => m.lessons.flatMap((l) => l.questions));
console.log('modules', modules.length, '| lessons', modules.reduce((s, m) => s + m.lessons.length, 0), '| questions', allQ.length, '| unrouted', unrouted, '| parse problems', problems.length);
console.log('per lesson:', modules.flatMap((m) => m.lessons).map((l) => `${l.title.slice(0, 6)}=${l.questions.length}`).join(' '));
console.log('difficulty', JSON.stringify(allQ.reduce((a, q) => (a[q.difficulty] = (a[q.difficulty] || 0) + 1, a), {})));
console.log('positions', JSON.stringify(allQ.reduce((a, q) => (a[q.correct] = (a[q.correct] || 0) + 1, a), {})));
const mat = allQ.filter((q) => q.options[q.correct].length > Math.max(...q.options.filter((_, i) => i !== q.correct).map((o) => o.length)) * 1.25).length;
const mc = allQ.reduce((s, q) => s + q.options[q.correct].length, 0) / allQ.length;
const mw = allQ.reduce((s, q) => s + q.options.filter((_, i) => i !== q.correct).reduce((t, o) => t + o.length, 0), 0) / (allQ.length * 3);
console.log('materially longest', mat, `(${Math.round(mat / allQ.length * 100)}%)`, 'meanCorrect', mc.toFixed(1), 'meanWrong', mw.toFixed(1), 'ratio', (mc / mw).toFixed(2));
const pl = allQ.map((q) => q.prompt.length).sort((a, b) => a - b);
console.log('prompt len p10/p25/p50/p75/p90', pl[30], pl[75], pl[150], pl[225], pl[270]);
const giveaway = /\b(on different planets|impossible|never|always|unlimited|cannot|can't|no limit|free unlimited|does not exist|not possible|irrelevant|no difference|there is no difference|deletes? it|deletes? all|encrypts? it|publishes? it|disabling all|disables? all|reset .* to zero|share .* password|joke)\b/i;
console.log('giveaway', allQ.filter((q) => q.options.filter((_, i) => i !== q.correct).some((w) => giveaway.test(w))).length);
console.log('problems', problems.slice(0, 10));
if (problems.length) process.exitCode = 1;

if (process.argv.includes('--dump')) {
  const sorted = [...allQ].sort((a, b) => b.options[b.correct].length - a.options[a.correct].length);
  for (const q of sorted.slice(0, 12)) {
    console.log('---', q.prompt.slice(0, 90));
    q.options.forEach((o, i) => console.log(`   ${i === q.correct ? '*' : ' '} ${o.length.toString().padStart(3)} ${o.slice(0, 140)}`));
  }
  const lens = allQ.map((q) => q.options[q.correct].length).sort((a, b) => a - b);
  console.log('correct len p50/p90/p99/max', lens[150], lens[270], lens[297], lens.at(-1));
  process.exit(0);
}

if (!process.argv.includes('--write')) { console.log('\nDRY RUN - pass --write to write', OUT); process.exit(process.exitCode || 0); }
fs.writeFileSync(OUT, `${JSON.stringify(def, null, 1)}\n`, 'utf8');
console.log('\nwrote', OUT);
