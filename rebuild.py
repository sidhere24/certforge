import json

questions = [
  {
    "k":"CT-SECURITYX-d1s1","p":"A municipal transit authority writes rules for passenger data use and creates a staff checklist for transfers to a vendor. Which pair of documents does the exam describe?",
    "o":["A policy stating the obligation and a procedure giving the steps","A standard naming the technology and a guideline advising the steps","A procedure stating accountability and a standard giving steps","A guideline stating the rule and a policy giving the checklist"],
    "c":0,"d":2,"e":"A policy states what must happen and who is accountable; the procedure gives the steps. A standard names mandatory technology; a guideline is advisory.",
    "r":["Correct: The obligation is the policy and the steps are the procedure.","Wrong: The standard is technology-focused, not the rule, and the guideline is not mandatory.","Wrong: The roles are reversed; a procedure does not assign accountability.","Wrong: A guideline is advice and does not state binding rules."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d1s1","p":"A manufacturing firm builds a RACI matrix and puts three names in the accountable cell for the same approval. What does the exam expect?",
    "o":["Accountability can be shared for a wide change","Consulted must name only one person","Accountable must be one person per activity with separate other roles","Informed should be left out because told people take no action"],
    "c":2,"d":3,"e":"One person is accountable for each activity; the other letters can name several people, and the distinctions must be kept.",
    "r":["Wrong: Accountability is single for the same activity.","Wrong: Consulted can have several people; only accountable is single.","Correct: One accountable person and separate roles is the matrix purpose.","Wrong: Informed people must be told; leaving them out creates a gap."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d1s1","p":"A research station needs a framework that tells it what to govern and how to measure compliance. Which framework?",
    "o":["ITIL, the service practices rather than governance","COBIT, the governance and control framework rather than ITIL","ISO 27001, the certification rather than the measurement framework","The CMDB, which holds the measurement records"],
    "c":1,"d":2,"e":"COBIT is the governance and control framework that names what to govern and how to measure it; ITIL is the practice set for services.",
    "r":["Wrong: ITIL and COBIT are reversed in this reading.","Correct: COBIT governs and measures; ITIL runs services.","Wrong: The certification standard is different from the framework pair.","Wrong: The database is the record, not the framework that defines measurement."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d1s2","p":"A logistics company rates the risk of a new freight supplier outage during a holiday. No credible monetary figure exists. Which approach?",
    "o":["Quantitative, because every risk has a probability and cost","Qualitative with a label, because a number would be invented","No assessment, because it cannot be measured","Quantitative using only the supplier's own estimates"],
    "c":1,"d":2,"e":"When credible figures are unavailable, a label such as low or high is honest; inventing a figure makes the assessment look precise when it is not.",
    "r":["Wrong: Not every risk has credible figures.","Correct: A label is the honest choice when figures are not credible.","Wrong: A risk that cannot be measured can still be managed.","Wrong: The supplier's figure is the party at risk describing itself."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d1s2","p":"A charity finds donor records read by an account with no legitimate reason. Which property of risk is violated?",
    "o":["Integrity, because the records may be inaccurate","Availability, because the records could not be produced","Confidentiality, because the harm is disclosure to an unauthorised party","Privacy, because donors rather than the company are involved"],
    "c":2,"d":3,"e":"Reading by an unauthorised account is a breach of confidentiality: the harm is disclosure. Integrity is about change, availability about presence, privacy is separate.",
    "r":["Wrong: Nothing was changed; the harm is reading, not alteration.","Wrong: The records were available; the harm is the disclosure.","Correct: Disclosure to the wrong party is the confidentiality risk.","Wrong: Privacy is a separate consideration from the property violated."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d1s2","p":"A university finds a breach running for days with the campus in the news. Which sequence does the exam describe?",
    "o":["Contain, investigate impact and scope, notify people and regulator, then review","Notify first, then contain, then investigate","Investigate a full week before notifying anyone","Close the service permanently and skip notification"],
    "c":0,"d":4,"e":"Containment stops the exposure first, then the investigation establishes impact and who was affected, then notification, then the review of what made it possible.",
    "r":["Correct: Containment, investigation, notification, review is the order.","Wrong: Notification before containment discloses an active breach.","Wrong: Waiting delays the notification that people and the law require.","Wrong: Closing permanently and skipping notification violates obligations."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d1s3","p":"A team writes a threat model for an agricultural monitoring service. Which framework describes adversary stages?",
    "o":["CAPEC, the catalogue of patterns","STRIDE, the six threat types in a design","ATT&CK, the stage-by-stage intrusion language","The NIST framework for the programme"],
    "c":2,"d":3,"e":"ATT&CK describes adversary behaviour at each stage. CAPEC catalogues patterns, STRIDE names design threats, and the framework is for the programme.",
    "r":["Wrong: CAPEC is the catalogue of patterns rather than stages.","Wrong: STRIDE names the six threat types against design elements.","Correct: ATT&CK is the stage-by-stage description.","Wrong: The framework organises the security programme."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d1s3","p":"A design review finds three new interfaces in a service. What happens to the attack surface?",
    "o":["It stays fixed at first release","It is reviewed again because each interface is a new way in","It is replaced by product vulnerability lists","It is moved to the risk register only"],
    "c":1,"d":3,"e":"Every new interface changes the surface and must be accounted for. It is not fixed, not a product list, and not only an audit item.",
    "r":["Wrong: The surface is not fixed at release.","Correct: The surface is reviewed as the design changes.","Wrong: Product vulnerabilities are different from the design surface.","Wrong: The risk register holds decisions; the surface review is separate."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d1s3","p":"A research institute uses a generative model to summarise incident reports. Before it goes live, what TWO concerns must be settled?",
    "o":["The cost of the licence and the number of readers","The operating system version and log file size","The legal and privacy position on sending reports, and the risk of a confident wrong answer","The model training year and supplier country"],
    "c":[0,2],"d":4,"e":"Using company material raises the legal and privacy question of what is sent, and the risk of a fluent but wrong answer that a reviewer must catch.",
    "r":["Correct: The licence cost is commercial, not the security concern.","Wrong: The operating system version is operational detail.","Correct: The legal position and the confident wrong answer are the two concerns.","Wrong: The training year and country say nothing about the reviewer action."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s1","p":"A team must find a weakness in a code path no user has exercised. Which testing method reaches it?",
    "o":["Dynamic testing, attacking the running service","Static testing, reading the source without exercising the path","Interactive testing, working inside the running application","Runtime self-protection, analysing the request"],
    "c":1,"d":2,"e":"The static method reads the source, finding the weakness in a path never exercised. Dynamic needs the path to be reached; the other two work on running code.",
    "r":["Wrong: Dynamic needs the application running and the path reached.","Correct: Reading the source without exercising the path is the static method.","Wrong: Interactive instruments the running application during the test.","Wrong: Runtime analyses the request as the process serves it."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s1","p":"A hospital starts a new clinical application. What should the pipeline test against?",
    "o":["The design document reviewed by the board","The list of known vulnerabilities in products used","The risk assessment after delivery","The security requirement written before design is fixed"],
    "c":3,"d":4,"e":"The security requirement is defined at the start so the design answers to it and the pipeline has something to test against. Writing it after the design leaves nothing to test.",
    "r":["Wrong: The design follows the requirement, not the other way around.","Wrong: The product vulnerabilities are an input to the assessment, not the test target.","Wrong: The risk assessment follows the design; it is not what the pipeline tests.","Correct: The requirement comes first and is what the pipeline tests."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s1","p":"A build pulls dependencies from a public repository with two known issues. Which TWO controls address supply-chain risk?",
    "o":["Using the newest version and copying source into the repository","Pinning the dependency to a reviewed version and signing the build artefact","Buying insurance and notifying the supplier","Building twice and checking licences"],
    "c":[0,1],"d":4,"e":"The dependency is pinned to a reviewed version and the resulting artefact is signed, so the build pulls a known component and the deployment can be tied to what was built.",
    "r":["Correct: The newest version is the opposite of pinning; copying source does not review it.","Correct: Pinning the version and signing the artefact are the two controls.","Wrong: Insurance does not reduce the risk of a compromised component.","Wrong: Building twice does not control the dependency; the licence is legal."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s2","p":"A university signs staff in once and reaches mail, file share and student system without being asked again. Which arrangement?",
    "o":["Single sign-on with the identity provider issuing assertions and each service applying its own policy","Federation with a shared password store","A proxy session with the mail server holding sign-in","Role-based access control attaching permissions"],
    "c":0,"d":3,"e":"Single sign-on gives one sign-in with the provider issuing assertions, and each service applies its own policy. The other answers describe weaker or different arrangements.",
    "r":["Correct: The provider issues the assertion and the services apply their policies.","Wrong: A shared password store is not federation and is weaker.","Wrong: A proxy session hides services rather than carrying identity.","Wrong: Role-based control is about permissions, not the sign-in."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s2","p":"A policy allows access from managed devices but refuses unmanaged ones. Which TWO concepts apply?",
    "o":["Single sign-on and the user's role","Conditional access deciding on more than identity, and attestation proving the device","The certificate authority and repository","Least privilege and the audit log"],
    "c":[0,1],"d":3,"e":"A rule looking at the device is conditional access, and the evidence about the device's state is attestation. The other pairs describe identity, infrastructure or records.",
    "r":["Correct: The identity and role describe the sign-in, not the device context.","Correct: The context and the device evidence are the concepts.","Wrong: The authority and repository are public key infrastructure.","Wrong: Least privilege limits how much is granted; the audit log records it."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s2","p":"A company wants a user who moves departments to keep only the new job's access. Which TWO principles apply?",
    "o":["Single sign-on reducing sign-ins and the certificate authority","Least privilege giving minimum access for the task and the role review","Federation carrying identity and the audit log","Conditional access adding device context and attestation"],
    "c":1,"d":3,"e":"Least privilege matches access to the task; the role review finds and corrects the change. The other pairs describe identity, federation or device context.",
    "r":["Wrong: Single sign-on and the authority are about identity, not the role change.","Correct: The minimum access and the role review answer the requirement.","Wrong: Federation is across organisations; the audit log is the record.","Wrong: Device context is conditional access, not the role change."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s2","p":"An auditor asks how to show what a privileged user did. Which TWO answers describe the control?",
    "o":["The access decisions logged with subject and action, and audited against the policy","The administrative accounts shared for easier auditing","The role reviewed quarterly and kept in the database","The policy signed by the accountable owner kept with the risk register"],
    "c":0,"d":4,"e":"Logging with identity and auditing against the policy shows what was done; a shared account makes the log useless because it cannot say who acted.",
    "r":["Correct: The identity in the log and the audit comparison are the answers.","Wrong: A shared account removes the identity and defeats the audit.","Wrong: The role review is governance, not the record of actions.","Wrong: The signature is an approval, not a record of actions taken."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s3","p":"A retail group moves customer records to a cloud provider. Which division does the shared responsibility model describe?",
    "o":["The provider secures everything because it stores the data","The provider secures the platform and the customer secures identity, configuration, code and data","The customer secures identity and the provider secures everything else","Both sides secure everything together"],
    "c":1,"d":3,"e":"The provider is responsible for the platform layer and below; the customer is responsible for what runs on it, including identity, configuration, code and the data.",
    "r":["Wrong: Storing the data does not transfer the security duty.","Correct: The division is provider for the platform, customer for what is placed on it.","Wrong: The customer holds more than just identity; the division is by layer.","Wrong: The model divides by layer rather than duplicating."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s3","p":"Two departments sign up for an unapproved file-sharing service. Which TWO answers apply?",
    "o":["Shadow IT is the unapproved service and the CASB finds and can block it","Data remanence because copies are left behind and the key service","The shared responsibility breach and the certificate authority","A detective failure and the private link"],
    "c":[0,1],"d":4,"e":"Shadow IT is the unapproved service; the cloud access security broker discovers it, applies policy and can block it. Remanence and the authority are not the answers here.",
    "r":["Correct: Shadow IT and the broker are the correct pair.","Correct: Remanence is about leftover copies, not unapproved services.","Wrong: The shared responsibility is about layer division, not this case.","Wrong: A detective failure and a private link describe different things."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s3","p":"A review finds copies of records survive in snapshots after the original was deleted. Which concern applies?",
    "o":["Data leakage, because the data left the boundary","Insecure storage, because the snapshot lacks protection","Data remanence, because copies in backups and snapshots are still the data","Shadow IT, because the snapshot was not approved"],
    "c":2,"d":4,"e":"Remanence is what remains when the original is removed: the snapshot, backup and returned disk still hold the data and need the same controls.",
    "r":["Wrong: Leakage is about the data leaving the organisation, not internal copies.","Wrong: Insecure storage is about protection levels, not leftover copies.","Correct: The leftover copies are exactly what remanence means.","Wrong: Shadow IT is about unapproved services, not leftover copies."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s4","p":"A bank allows one flow between two workloads and refuses another between the same pair. Which approach?",
    "o":["Segmentation between zones, because the zone rule is narrow","A tunnel, because the tunnel decides what is allowed","Microsegmentation, because the rule is expressed per flow","Deperimeterisation, which removes the need for rules"],
    "c":2,"d":3,"e":"Microsegmentation expresses the rule at the flow level, allowing one flow and refusing another between the same pair. A zone rule is too broad for that distinction.",
    "r":["Wrong: A zone rule covers everything in the zone and is too broad.","Wrong: The tunnel carries traffic; the policy decides.","Correct: The per-flow rule is the value of microsegmentation.","Wrong: Moving the boundary does not remove the need for rules."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s4","p":"A company moves to a model where the device is on the corporate path the moment it connects. Which TWO statements apply?",
    "o":["Always-on networking removes the user choice","A site-to-site tunnel joins branches and is not the user mechanism","Software-defined WAN changes routing","Deperimeterisation removes the boundary"],
    "c":[0,1],"d":3,"e":"Always-on networking puts the device on the path whenever it connects, taking the choice away. The site-to-site tunnel is between branches, not the user device.",
    "r":["Correct: The mechanism is always-on networking removing the choice.","Correct: The site-to-site tunnel is for branches, not the user.","Wrong: Software-defined WAN changes routing between sites.","Wrong: Deperimeterisation moves the boundary; it does not remove it."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d2s4","p":"A retailer must keep the same policy whether staff are in the office or at home. Which TWO answers describe the model?",
    "o":["The policy travels with the user and enforcement is where the traffic is","The policy is duplicated into every home connection","Two policies with a documented difference","The office firewall applies the policy and home has none"],
    "c":0,"d":3,"e":"One policy applies wherever the user is, enforced where the traffic is. Duplicating or applying differently by location is the opposite of the design.",
    "r":["Correct: The travelling policy and enforcement at the traffic point are the design.","Wrong: Duplicating the policy is what the model tries to remove.","Wrong: Two policies with a difference is not one policy everywhere.","Wrong: Leaving the home connection unprotected is the gap the model closes."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s1","p":"A developer needs a service credential to read a shared queue. Which TWO answers describe secrets management?",
    "o":["Held in a store, fetched at run time, rotated on schedule","Passed in an environment file, rotated when expired","Kept by the owner and shared with the team","Written into the image at build, rotated with the image"],
    "c":[0,3],"d":4,"e":"The value is held in a store, fetched at run time, and rotated without the code changing. An environment file travels with copies, and an image-embedded value travels with every copy.",
    "r":["Correct: The store, run-time fetch and rotation are the practice.","Wrong: The file travels with every copy and is readable.","Wrong: A personal password cannot be rotated cleanly.","Correct: A credential in the image travels with every copy."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s1","p":"A sample appears and no scanner has catalogued it. Which TWO controls reach it?",
    "o":["Anti-malware matching the file library","Endpoint detection and response watching behaviour, and host intrusion prevention","Mobile device management pushing configuration","The audit log recording the event afterwards"],
    "c":[0,1],"d":4,"e":"Behaviour-based detection reaches an unknown file because the rule is about what the process did. A signature matcher needs to have seen the file before.",
    "r":["Correct: The matcher needs the file in its library, so it misses unknowns.","Correct: Behavioural detection and host intrusion control reach unknown samples.","Wrong: The management service pushes configuration, not detection.","Correct: The audit log records afterwards, but it is not the detection control."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s1","p":"A policy says only approved applications may run. Which control enforces that?",
    "o":["Application control, the allow list of programs","Mandatory access control, about process resources","Anti-malware detecting and removing unapproved programs","Browser isolation running the browser away from data"],
    "c":0,"d":2,"e":"Application control defines what may run. Mandatory access control is about what a process may reach; anti-malware detects; isolation moves the browser.",
    "r":["Correct: The allowed programs are the application control.","Wrong: Mandatory access control is about resources a process may reach.","Wrong: Anti-malware detects and removes; it is not the allow list.","Wrong: Browser isolation moves the browser, not the program list."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s2","p":"A water utility cannot patch controllers or rebuild them. Which TWO controls apply?",
    "o":["Immediate replacement and quarterly patching","Segmenting the plant network and allowing access only through a monitored point","Disabling intrusion detection and removing monitoring","Installing endpoint agents and scheduling updates"],
    "c":[0,1],"d":4,"e":"When the patch is not coming, the control is around the device: separation from the rest and monitored access. Replacement and updates assume changes that will not come.",
    "r":["Correct: Replacement and patching are answers for new builds, not controllers in service.","Correct: Segmentation and monitored access are the controls for unpatched equipment.","Wrong: Removing detection leaves the plant with nothing.","Wrong: Agents and updates both need the device to accept changes."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s2","p":"A team must know whether device firmware changed since the factory. Which control records what started?",
    "o":["Secure boot, refusing unsigned software","Measured boot, recording what loaded for later detection","Tamper detection, noticing an opened case","Hardware root of trust, the anchor key"],
    "c":1,"d":4,"e":"Measured boot records what was loaded so a later check can show if the platform changed. Secure boot makes the decision; the root of trust is the anchor; tamper detection is about the case.",
    "r":["Wrong: Secure boot decides at start but does not keep the record.","Correct: The record of what loaded is measured boot.","Wrong: Tamper detection is about the physical environment.","Wrong: The root of trust is the anchor, not the measurement."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s2","p":"What does the intrusion prevention system do that the detection system does not?",
    "o":["Detection sits in the path and blocks, prevention watches and alerts","Both block; the difference is the log","Prevention sits in the path and blocks matching traffic; detection watches a copy and raises an alert","Both only watch; the difference is the vendor"],
    "c":2,"d":3,"e":"The prevention system is inline and blocks; detection watches a copy and raises an alert. The other answers reverse roles or describe unrelated differences.",
    "r":["Wrong: The roles are reversed in this answer.","Wrong: The difference is blocking versus watching.","Correct: Blocking in the path and watching for the alert are the behaviours.","Wrong: The vendor and signatures are not what separates them."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s3","p":"A team has hundreds of hosts and a scanner finds something weekly. Which TWO answers manage the volume?",
    "o":["A larger licence and a meeting working the raw list in order","A report grouping by exposure and exploitability, and automated patching on the results","Manual patching of top scores and a spreadsheet of the rest","Scanning only the perimeter with vendors patching internally"],
    "c":[0,1],"d":4,"e":"The volume works when findings become a work list by exposure and exploitability, and remediation is automated. A larger licence does not shorten the queue.",
    "r":["Correct: More capacity and a longer meeting do not shorten the queue.","Correct: Prioritising by exposure and automating the fix are the answers.","Wrong: Manual work and spreadsheets are what automation replaces.","Wrong: Perimeter-only scanning misses internal hosts; vendors do not patch."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s3","p":"A scanner must identify exactly which product and weakness it is talking about. Which TWO standards identify these?",
    "o":["CPE naming the product and CVE naming the weakness","CVSS rating severity and OVAL describing the check","XCCDF carrying the checklist and CVSS rating severity","STIX carrying intelligence and TAXII transporting it"],
    "c":0,"d":4,"e":"CPE names the product with version and platform; CVE is the public identifier of the weakness. The score and checklist answer different questions.",
    "r":["Correct: The naming scheme and weakness identifier are CPE and CVE.","Wrong: The score and the checking language are different pairs.","Wrong: The checklist and score are not the identification.","Wrong: STIX and TAXII are sharing standards, not identification."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s3","p":"A team wants a compromised host isolated at three in the morning automatically. Which TWO controls?",
    "o":["Auto-containment isolating the host, and security orchestration running the playbook","Host intrusion prevention and a daily report","A vulnerability scanner on a schedule and manual review","The secure baseline and a monthly estate check"],
    "c":0,"d":4,"e":"Auto-containment isolates automatically; the orchestration platform runs the written playbook when the alert meets the rule. The other pairs describe detection or maintenance.",
    "r":["Correct: Isolation and the playbook platform are the two answers.","Wrong: The prevention system detects; the daily report is not automatic isolation.","Wrong: The scanner and review are the vulnerability cycle.","Wrong: The baseline and monthly check are configuration work."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s3","p":"A team writes automation for a mixed estate and must choose scripting languages. Which TWO pairings apply?",
    "o":["PowerShell for Linux hosts and Bash for Windows hosts","Python for API and data work, and Bash for Linux hosts","Python for everything because the others were withdrawn","Bash for device firmware because it is universal"],
    "c":[1,2],"d":4,"e":"PowerShell is for Windows, Bash for Linux, and Python for API or data work. Reversing them or claiming withdrawal is wrong.",
    "r":["Correct: Python and Bash are correct pairings for API and Linux.","Wrong: PowerShell is for Windows, Bash for Linux; this pairing is reversed.","Wrong: None of the three has been withdrawn.","Correct: Bash is not for firmware, and Python is not universal."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s4","p":"A bank rotates the key protecting stored card data without re-encrypting the whole estate. Which technique?",
    "o":["Key stretching making guesses expensive","Envelope encryption with a data key and a key encryption key","Cryptographic erase destroying the key","Hashing giving the same value for the same input"],
    "c":1,"d":3,"e":"Envelope encryption encrypts the data with a data key and protects that key with a separate encryption key, so the data key can rotate without changing the payload.",
    "r":["Wrong: Key stretching is about guessing cost.","Correct: The envelope lets the data key rotate without full re-encryption.","Wrong: Cryptographic erase destroys the key rather than rotating.","Wrong: Hashing is one-way and cannot encrypt data."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s4","p":"An attacker records a session and later steals the server's long-term key. Which property stops the recording being read?",
    "o":["Key stretching protecting the recording from guesses","Mutual authentication proving both ends","Envelope encryption protecting the data key","Forward secrecy, because the session key negotiation has been erased"],
    "c":3,"d":4,"e":"Forward secrecy means session keys cannot be recovered after the long-term key is stolen, because the exchange that produced them has been erased.",
    "r":["Wrong: Key stretching protects a password hash, not a session recording.","Wrong: Mutual authentication proves identity at the time, not afterwards.","Wrong: The envelope protects the data key, not the session from later decryption.","Correct: The erased exchange is what protects the session after the key is stolen."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d3s4","p":"A retailer replaces card numbers with references to tokens in a separate store. Which technique?",
    "o":["Cryptographic erase destroying the data key","Code signing proving the publisher","Tokenization replacing the value with a reference","A digital signature proving who signed"],
    "c":2,"d":4,"e":"Tokenization replaces the sensitive value with a reference and keeps the value elsewhere, so the transaction system never holds the card number.",
    "r":["Wrong: Cryptographic erase destroys the key, not moving the value.","Wrong: Code signing proves the source of code.","Correct: Replacing the value with a reference is tokenization.","Wrong: A digital signature proves who signed a document."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d4s1","p":"A platform collects events from firewalls, endpoints and applications but correlation finds nothing useful. Which TWO answers fix it?",
    "o":["Replace correlation with a single rule and reduce sources to the firewall","Parse events into a common shape first and keep diverse sources","Increase retention and turn off the parser for noisy sources","Run analysis only on identity events"],
    "c":[0,1],"d":4,"e":"Correlation compares events, so they must first be in a common shape, and diverse sources are needed because each tells part of the story.",
    "r":["Correct: A single rule replaces correlation badly; fewer sources reduce context.","Correct: Parsing first and diverse sources make correlation useful.","Wrong: More retention does not help comparison; turning off parsing stops analysis.","Wrong: Dropping sources creates gaps."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d4s1","p":"An operations centre has thousands of daily alerts and analysts work in arrival order. Which TWO elements govern the work order?",
    "o":["The criticality of the event and the impact of the asset","The age of the alert and the number of sensors","The cost of the incident and the supplier","The staff count and shift length"],
    "c":0,"d":3,"e":"The alert carries criticality, impact and asset type, which let the analyst decide the work order. Age, sensor count, supplier or staffing are not the priority elements.",
    "r":["Correct: Criticality and impact are the elements named.","Wrong: Age and sensor count describe the input, not the priority.","Wrong: Cost and supplier are not what the alert carries.","Wrong: Staffing and shift describe the team, not the event."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d4s1","p":"A company learns a behaviour baseline from one week and then a month of normal activity raises a flood of alerts. What does the exam describe?",
    "o":["The baseline is correct and alerts should be closed","The baseline was learned too quickly and must be relearned over a longer period","The users changed behaviour and the baseline should be frozen","The platform collects too much data and sources should be reduced"],
    "c":1,"d":3,"e":"A baseline learned from one week treats that week as normal, so ordinary activity looks unusual. It must cover the business cycles and be maintained afterwards.",
    "r":["Wrong: Closing alerts hides the problem; the baseline is wrong.","Correct: Fast learning and a longer period are the cause and fix.","Wrong: Freezing a wrong baseline keeps the problem in place.","Wrong: Reducing sources makes the picture worse."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d4s2","p":"A detection fires on a pattern showing an attack is under way rather than a completed compromise. Which term applies?",
    "o":["Indicator of compromise, the evidence that something has happened","Indicator of attack, the evidence that something is being attempted","Behavioural indicator showing the pattern is unusual","Threat indicator showing the actor has capability"],
    "c":1,"d":3,"e":"The indicator of attack is evidence of an attempt under way; the indicator of compromise is evidence it has already happened.",
    "r":["Wrong: The indicator of compromise is about a completed event.","Correct: The evidence of an attempt is the indicator of attack.","Wrong: Unusual behaviour is the baseline comparison.","Wrong: Capability is a different property."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d4s2","p":"A team writes a rule that matches a downloaded sample. Which language does the exam describe?",
    "o":["Sigma against the log","YARA against the file content","Snort against network packets","STIX in standard format"],
    "c":1,"d":3,"e":"YARA is the file rule language matching on the content of the sample. Sigma works on logs, Snort on packets, and STIX carries intelligence rather than matching a file.",
    "r":["Wrong: Sigma is the generic log format.","Correct: YARA is the file-matching language.","Wrong: Snort is the traffic signature language.","Wrong: STIX is the sharing format, not a matching language."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d4s2","p":"Two organisations exchange threat information automatically. Which TWO standards apply?",
    "o":["STIX as transport and TAXII as language","Sigma as language and YARA as transport","STIX as language and TAXII as transport","Snort as transport and CPE as language"],
    "c":2,"d":4,"e":"STIX is the language the information is written in, and TAXII is the transport over which it is exchanged. The other pairings reverse roles or use wrong standards.",
    "r":["Wrong: STIX and TAXII are the other way round.","Wrong: Sigma and YARA are rule languages, not sharing standards.","Correct: The language and transport are STIX and TAXII.","Wrong: Snort is traffic rules and CPE is a naming scheme."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d4s3","p":"An analyst must find out what a suspicious file does without running it on the network. Which TWO techniques apply?",
    "o":["Sandbox detonation and code-style comparison","Sandbox detonation and indicator extraction","Reading the source and comparing style with a corpus","Taking a host disk image and comparing code shape"],
    "c":[0,1],"d":4,"e":"The sandbox runs the sample in a controlled place and reports behaviour; the extraction finds the addresses and files it touches. Style comparison answers the author question.",
    "r":["Correct: The sandbox and extraction are the behaviour answers.","Correct: Style comparison is about the author, not behaviour.","Wrong: Source reading works only for scripts; style comparison is separate.","Wrong: The disk image is host evidence, not the sample behaviour."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d4s3","p":"An analyst gathers evidence from a running machine. Which TWO statements describe the order?",
    "o":["Disk image first because it is more reliable","Volatile data first because it is lost when the machine stops, then documented disk image","Reboot the machine first","Only collect the disk because memory holds nothing new"],
    "c":[1,2],"d":4,"e":"The volatile data exists only while the machine runs, so it is taken first; the disk image follows with the chain of custody that makes it usable. Rebooting destroys the running evidence.",
    "r":["Correct: The disk is durable but not taken first.","Correct: Volatile first and documented image afterwards is the order.","Wrong: Rebooting destroys the memory evidence before capture.","Correct: Memory holds running processes and connections that the disk does not."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  },
  {
    "k":"CT-SECURITYX-d4s3","p":"A reconstruction shows the first authentication was from a contractor account eight days before malware was seen. Which TWO statements apply to the review?",
    "o":["The malware is the root cause and the timeline shows the order","The timeline puts events in order and the root cause is the open account","The first host and the duty team are the cause","The incident duration and people involved are the cause"],
    "c":[1,2],"d":4,"e":"The root cause asks why it was possible: the open access, not the malware noticed later. The timeline puts events back in order so the sequence is clear.",
    "r":["Correct: The malware is the consequence; the open access is the cause.","Correct: The timeline and the underlying reason are what the review gives.","Wrong: The host and duty roster are circumstances, not the reason.","Correct: Duration and staffing describe handling, not the cause."],
    "s":"https://assets.ctfassets.net/82ripq7fjls2/25s79IFr1MtM49ewMNMIVH/ffd337cf4e285e08900996ac4a063ee0/Comptia-securityx-cas-005-exam-objectives-3-0.pdf"
  }
]

with open('C:\\CertForge\\data\\inbox\\CT-SECURITYX.json', 'w', encoding='utf-8') as f:
    json.dump({"exam":"CT-SECURITYX","slug":"comptia-securityx","questions":questions}, f, indent=2, ensure_ascii=False)
print('Wrote', len(questions))
