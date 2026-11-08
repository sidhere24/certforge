// Original scenario items for eight CCNP Collaboration lessons, written from the
// published lesson content in seed/courses/ccnp-col.json. No item reproduces a
// live exam question. Shape: prompt, options[4], correct (0-3), difficulty 2-3,
// explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes are stripped at
// seed time), source (lesson doc_url verbatim).
export const BATCH = {
  "CCNP-COL-d2s3": [
    {
      "prompt": "A desk phone has an IP address and can ping the call control platform, but its registration attempt never appears on the platform. The engineer starts at the configuration file step. What is the engineer checking for?",
      "options": [
        "That the TFTP server holds a configuration file whose name matches this platform address and this phone's hardware address",
        "That the phone's device pool is in the partition that the phone's calling search space searches",
        "That the phone's SIP profile offers a codec the platform accepts",
        "That the phone's clock is within a second of the platform clock"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A phone that can reach the platform but never registers normally stopped at the configuration file step: the record is updated with the hardware address, then the phone downloads the file from TFTP, and only then does it register.",
      "optionReasons": [
        "Correct: the file download step comes between the record update and registration.",
        "Wrong: device pool and calling search space govern dialling reach, not whether a registration is attempted.",
        "Wrong: codec support is settled during call setup, not at registration.",
        "Wrong: clock checking protects the credential exchange, which happens after the configuration file arrives."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "An engineer creates a device record for a new phone but copies the hardware address from a different phone. The phone will request a configuration file that does not exist. Which two values build that file name?",
      "options": [
        "The device pool name and the extension assigned to the phone's user",
        "The SIP profile name and the phone's MAC address",
        "The platform address and the hardware address of the device asking for the file",
        "The certificate subject and the device's IP address"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The configuration file name is derived from the call control platform address and the hardware address of the device; a record carrying the wrong hardware address asks for a file that TFTP cannot serve.",
      "optionReasons": [
        "Wrong: the device pool and the extension do not determine the requested file name.",
        "Wrong: the SIP profile configures the phone; it does not name the file.",
        "Correct: the platform address plus the device hardware address build the file name.",
        "Wrong: the certificate subject is not part of the documented file naming scheme."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "A registrar accepts a REGISTER from an endpoint. What does the registrar's successful answer carry?",
      "options": [
        "The codec list that the endpoint offered in its configuration file",
        "The partitions and calling search spaces the endpoint may search",
        "The media resources and DSPs that are free for the endpoint",
        "The contact addresses at which the endpoint can be reached, together with the registration interval"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "A registrar records where a user agent is currently reachable, and its success response carries the contact information and the registration interval.",
      "optionReasons": [
        "Wrong: codecs are negotiated during call setup, not returned at registration.",
        "Wrong: partitions and calling search spaces belong to the call control platform's dialling model.",
        "Wrong: media resources are allocated when a call needs them, not at registration.",
        "Correct: the registrar returns the contact addresses and the registration interval."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "A customer asks how a phone registration differs from a Cisco Unified Border Element registration to a carrier registrar. Which description matches the two platforms?",
      "options": [
        "The phone presents a trunk identity while the gateway presents the identity of a user",
        "The phone registers its own identity against a device record and a user, while the gateway presents the identity and credentials of a trunk",
        "Only phones are challenged with a digest response; gateways register without credentials",
        "Only the platform runs a registrar, while a gateway always answers registrations itself"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "On the platform, a phone registers its own identity and the platform checks it against a device record and a user. On a gateway, Cisco Unified Border Element presents the identity and credentials of a trunk to a registrar, which answers with where the gateway can be reached.",
      "optionReasons": [
        "Wrong: the identities are the other way round.",
        "Correct: the phone's own identity goes against a device record; the gateway presents a trunk identity.",
        "Wrong: both user agents can be challenged; the difference is the identity presented.",
        "Wrong: a gateway registers to a registrar; it does not answer registrations itself."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "A phone has entered its activation code and authenticated with the platform. What does the documented registration sequence do next?",
      "options": [
        "The platform updates the device record with the phone's real hardware address, then the phone downloads its configuration file from TFTP",
        "The platform creates the record from the CSV file and the activation code releases the phone",
        "The phone downloads its files from TFTP and only then authenticates with the platform",
        "The phone sends the activation code to the registrar, which creates the record and sends the configuration"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The documented sequence is: authenticate, the record takes the real hardware address, the phone downloads its configuration file from the TFTP server, and the phone registers.",
      "optionReasons": [
        "Correct: the record update with the real address precedes the TFTP download.",
        "Wrong: CSV import and quarantine are not part of the activation code sequence.",
        "Wrong: authentication comes before the file download, not after.",
        "Wrong: the registrar records reachability; it does not create device records."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "A registration trace shows the server send a 401 with a digest challenge, and the phone never sends a second REGISTER. What does that evidence establish?",
      "options": [
        "The phone could not resolve the platform name, so its request went nowhere",
        "The phone and the platform agree on the password but not on the registration interval",
        "The request reached the server, which issued the challenge, and the phone never answered it with credentials",
        "The configuration file downloaded successfully but its codec list was unacceptable"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "A 401 response proves the request reached the server. The server then waits for a second REGISTER carrying the digest response; if none arrives, the phone did not answer the challenge.",
      "optionReasons": [
        "Wrong: a name resolution failure draws no answer at all from the server.",
        "Wrong: the registration interval is carried in a success response, not in a challenge exchange.",
        "Correct: the 401 shows arrival, and the missing second REGISTER shows the credentials were never supplied.",
        "Wrong: codec negotiation happens during call setup, which this registration never reached."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "An endpoint has an address but cannot reach the call control platform by name. Which DNS record publishes the IPv4 address of the platform host name?",
      "options": [
        "The SRV record, which publishes the service, protocol and priority",
        "The PTR record, which maps an address back to a name",
        "The CNAME record, which aliases one name to another",
        "The A record, which maps the host name to an IPv4 address"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The A record maps a host name to an IPv4 address so the endpoint can reach the platform; SRV then tells it which service and port to talk to.",
      "optionReasons": [
        "Wrong: SRV publishes the service and port, not the host address.",
        "Wrong: PTR maps an address back to a name.",
        "Wrong: CNAME aliases a name and carries no address.",
        "Correct: A maps the host name to the IPv4 address."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "A phone receives an address from DHCP but the address does not come with the settings that point it at the platform. Which component does Cisco list as providing both the address and those settings?",
      "options": [
        "The DNS service publishing the SRV record for the platform",
        "The DHCP service",
        "The TFTP service holding the configuration file",
        "The neighbour discovery protocol on the access switch"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "DHCP gives the endpoint its address and the settings that point it at the rest of the platform; without those settings the endpoint cannot find the TFTP server or the call control platform.",
      "optionReasons": [
        "Wrong: an SRV record is used only once the endpoint can reach a service.",
        "Correct: DHCP supplies the address and the settings that point the endpoint at the platform.",
        "Wrong: TFTP serves the configuration file; it does not assign addresses.",
        "Wrong: neighbour discovery reports what a neighbour is; it does not assign addresses."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    }
  ],
  "CCNP-COL-d1s2": [
    {
      "prompt": "A remote user places a mobile and remote access call. The client reaches an Expressway appliance in the demilitarised zone first. Which appliance does that client path reach next inside the enterprise, and what does that appliance provide for the call?",
      "options": [
        "Expressway-E again, because both legs terminate on the internet-facing appliance",
        "Expressway-C inside the corporate network, which proxies registration to Unified CM and terminates media with its back-to-back user agent",
        "Cisco Unified Border Element, which interworks the remote call with the carrier trunk",
        "The carrier SIP trunk, which carries the media straight to the desk phone"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "The remote client opens a secure reversed proxy path through Expressway-E to Expressway-C inside the network; Expressway-C provides proxy registration to Unified CM and contains a back-to-back user agent for media termination.",
      "optionReasons": [
        "Wrong: Expressway-E is the entry point; the second hop is Expressway-C.",
        "Correct: Expressway-C sits inside and provides proxy registration and media termination.",
        "Wrong: the border element handles carrier trunks, not remote client calls.",
        "Wrong: the carrier SIP trunk is a separate border element path."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/edge.html"
    },
    {
      "prompt": "A resizer asks whether Expressway-C and Expressway-E must be bought as one matched pair. Which statement matches the Cisco design guidance?",
      "options": [
        "They must be clustered together as one matched pair of appliances",
        "Expressway-E can be clustered but Expressway-C is a single device by design",
        "Each of them can be clustered on its own, so a pair is the baseline",
        "Clustering is supported only on Expressway-C, never on the internet-facing node"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Cisco describes the C/E pair as the baseline for a firewall boundary and states that each of Expressway-C and Expressway-E can be clustered independently.",
      "optionReasons": [
        "Wrong: the pair is driven by the firewall boundary; clustering applies to each node separately.",
        "Wrong: Cisco allows clustering on Expressway-C as well as on Expressway-E.",
        "Correct: the pair is the baseline and each node can also be clustered independently.",
        "Wrong: Cisco explicitly allows clustering on Expressway-E too."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/edge.html"
    },
    {
      "prompt": "What does Expressway-C add to mobile and remote access?",
      "options": [
        "It terminates carrier SIP trunks for remote users",
        "It runs in the demilitarised zone while Expressway-E stays inside the network",
        "It replaces the VPN client on the remote device",
        "It provides proxy registration to Unified CM and contains a back-to-back user agent for media termination"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Expressway-C provides proxy registration to Cisco Unified Communications Manager for remote endpoint registration and contains a back-to-back user agent, which provides media termination capability.",
      "optionReasons": [
        "Wrong: carrier SIP trunks are the border element's job.",
        "Wrong: Expressway-E is the DMZ appliance; Expressway-C is inside.",
        "Wrong: Expressway exists to avoid installing a VPN client.",
        "Correct: proxy registration and back-to-back user agent media termination are Expressway-C's two functions."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/edge.html"
    },
    {
      "prompt": "A partner organisation wants business-to-business voice, video, instant messaging and presence federation. Which Cisco product supports all of these?",
      "options": [
        "Cisco Expressway, which supports voice, video and instant messaging and presence federation",
        "Cisco Unified Border Element, which supports voice, video and presence federation over a carrier trunk",
        "Cisco Unified Communications Manager, which federates presence directly with partner directories",
        "Cisco Unity Connection, which federates presence through its call handlers"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Cisco documents Expressway for voice, video and instant messaging and presence federation between enterprises, while the border element supports voice and video calls only.",
      "optionReasons": [
        "Correct: Expressway is the product Cisco lists for voice, video and presence federation.",
        "Wrong: the border element supports voice and video calls only.",
        "Wrong: Unified CM runs the enterprise dial plan and does not federate presence with partners.",
        "Wrong: Unity Connection handles voicemail, not presence federation."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/edge.html"
    },
    {
      "prompt": "A security review asks what the demarcation function of the Cisco Unified Border Element means at the enterprise-carrier boundary.",
      "options": [
        "Flexible trunk routing and call admission control between the two networks",
        "Address and port translation between the two networks",
        "Media transcoding and delayed offer to early offer interoperability",
        "Deciding which real-time traffic is permitted across the boundary"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Demarcation is the border element function that acts as a distinct point between two networks for address and port translation.",
      "optionReasons": [
        "Wrong: session control covers trunk routing and admission control, not demarcation.",
        "Correct: address and port translation between the two networks is demarcation.",
        "Wrong: media transcoding and offer-model conversion are interworking.",
        "Wrong: security decides which traffic is permitted and encrypted."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/edge.html"
    },
    {
      "prompt": "On which platforms does Cisco Unified Border Element run, and how is it licensed?",
      "options": [
        "Only on Aggregation Services Routers, as a built-in IOS feature",
        "Only on Catalyst switches, as a standalone appliance licence",
        "On any router running IOS XE, without a licence",
        "On Integrated Services Router and Aggregation Services Router platforms, as a licensed IOS feature set"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Cisco Unified Border Element is a licensed Cisco IOS feature set on ISR and ASR platforms.",
      "optionReasons": [
        "Wrong: it also runs on Integrated Services Routers, and it is licensed.",
        "Wrong: it runs on routers, not Catalyst switches.",
        "Wrong: it is a licensed feature set, not licence-free.",
        "Correct: licensed Cisco IOS feature set on ISR and ASR platforms."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/edge.html"
    },
    {
      "prompt": "What does Expressway-E provide in the Expressway pair?",
      "options": [
        "Proxy registration to Unified CM for remote endpoints",
        "Termination of carrier SIP trunks",
        "The secure, internet-facing edge for traversal",
        "Media transcoding between the remote client and the desk phone"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Expressway-E sits in the demilitarised zone and provides the secure edge, while Expressway-C inside proxies registration to Unified CM.",
      "optionReasons": [
        "Wrong: proxy registration is Expressway-C's function.",
        "Wrong: carrier SIP trunks are terminated by the border element.",
        "Correct: Expressway-E is the internet-facing secure edge of the pair.",
        "Wrong: media termination is provided by Expressway-C's back-to-back user agent."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/edge.html"
    },
    {
      "prompt": "For a mobile and remote access call, once it is inside the enterprise network, what does Cisco say about encryption of signalling and media?",
      "options": [
        "The signalling can be unencrypted while the media can optionally stay encrypted",
        "Both signalling and media must be encrypted end to end",
        "Only the signalling is encrypted; the media is always sent in the clear",
        "Encryption is applied by Expressway-E only after the call leaves the firewall"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Inside the enterprise the signalling can be unencrypted while the media can optionally stay encrypted; the encrypted path runs from the client through Expressway-E to Expressway-C.",
      "optionReasons": [
        "Correct: signalling may be unencrypted inside; media may remain encrypted.",
        "Wrong: Cisco does not require both to be encrypted inside the enterprise.",
        "Wrong: media is not always sent in the clear.",
        "Wrong: encryption is not applied only by Expressway-E after the firewall."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/12x/120/collbcvd/edge.html"
    }
  ],
  "CCNP-COL-d1s3": [
    {
      "prompt": "When does Cisco run the upgrade readiness check during a cluster upgrade?",
      "options": [
        "Only once, after the upgrade finishes",
        "Only on the publisher, before the maintenance window",
        "Before and after the upgrade, to confirm connectivity and system health",
        "A third time after configuration changes are installed"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Cisco runs the upgrade readiness check before and after the upgrade to confirm connectivity and system health.",
      "optionReasons": [
        "Wrong: readiness is not a post-only check.",
        "Wrong: it is not limited to the publisher or to the pre-window period.",
        "Correct: readiness runs before and after the upgrade.",
        "Wrong: there is no documented third readiness run after configuration changes."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_planning-the-upgrade-15.html"
    },
    {
      "prompt": "A customer believes the publisher keeps a separate rollback copy of the old release while subscribers run the new one. Which statement matches Cisco's terminology?",
      "options": [
        "Each node installs its own inactive version; there is no shared rollback copy on the publisher",
        "The inactive version lives only on the publisher while subscribers run the new release",
        "An inactive version is a node taken out of the cluster for maintenance",
        "An inactive version is a trial release run before the node joins the cluster"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "An inactive version is the new release installed on a node but not yet running; each node carries its own installed partitions, and the switch-and-reboot step makes the installed release active.",
      "optionReasons": [
        "Correct: each node installs its own inactive version; no shared copy exists.",
        "Wrong: there is no shared rollback copy held by the publisher.",
        "Wrong: an inactive version is a software state on a node, not a node removed for maintenance.",
        "Wrong: Cisco describes no trial phase; the release is installed inactive and then switched."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_planning-the-upgrade-15.html"
    },
    {
      "prompt": "Subscriber nodes may be upgraded as soon as the publisher has the new software installed as an inactive version. Which scenario fits that rule?",
      "options": [
        "All subscriber nodes may be upgraded before the publisher",
        "Subscribers are upgraded one at a time, never in parallel",
        "Subscribers may be upgraded only after every subscriber has been switched",
        "Subscriber nodes may be upgraded in parallel once the publisher has the inactive version installed"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Cisco allows subscriber nodes to be upgraded in parallel after the publisher has the new software installed as an inactive version; the publisher always goes first.",
      "optionReasons": [
        "Wrong: the publisher is upgraded before any subscriber.",
        "Wrong: Cisco permits parallel subscriber upgrades once the publisher is ready.",
        "Wrong: the parallel install happens before the switch, not after every subscriber is switched.",
        "Correct: parallel subscriber upgrades follow the publisher's inactive install."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_planning-the-upgrade-15.html"
    },
    {
      "prompt": "In what order must the switch and reboot happen during a cluster upgrade?",
      "options": [
        "Every node is switched and rebooted at the same time",
        "The publisher is switched and rebooted before any subscriber is switched",
        "Primary subscribers are switched before the publisher",
        "The publisher is switched last, after every subscriber"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Cisco requires that the publisher must be the first node switched to the new software version and rebooted, before the version is switched on any subscriber nodes.",
      "optionReasons": [
        "Wrong: nodes are not switched simultaneously; the publisher leads.",
        "Correct: the publisher switch and reboot precedes any subscriber switch.",
        "Wrong: subscribers follow the publisher, not the reverse.",
        "Wrong: switching the publisher last contradicts the documented order."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_planning-the-upgrade-15.html"
    },
    {
      "prompt": "The publisher has switched and rebooted, while its subscribers still hold only the inactive version. Is the upgrade complete?",
      "options": [
        "Not complete: every node must complete the inactive install, the switch and reboot, and replication",
        "Complete once the publisher is running the new version",
        "Complete once the new software is installed inactive on every node",
        "Complete once the readiness check passes on the publisher"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Cisco defines an upgrade as complete only when all nodes have completed the inactive install, the switch and reboot, and database replication is complete across the cluster.",
      "optionReasons": [
        "Correct: a new publisher with stalled subscribers is not a completed upgrade.",
        "Wrong: one node running the new version is a partial upgrade, not completion.",
        "Wrong: an inactive install on every node is the first pass, not the end of the upgrade.",
        "Wrong: the readiness check is a diagnostic step; completion is defined by the node-level conditions."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_planning-the-upgrade-15.html"
    },
    {
      "prompt": "Subscriber nodes have been switched and rebooted, and an administrator wants to install a configuration file immediately. What must happen first?",
      "options": [
        "A second restart of every subscriber verifies the new partition",
        "The publisher must be removed from the cluster while the change installs",
        "Database replication must complete on all subscriber nodes before configuration changes resume",
        "The readiness check runs a third time after the change"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "After switching and rebooting a group of subscriber nodes, Cisco requires waiting for database replication to complete on all subscriber nodes before configuration file installs or configuration changes.",
      "optionReasons": [
        "Wrong: no second restart is part of the documented sequence.",
        "Wrong: removing the publisher would break replication rather than complete it.",
        "Correct: replication must complete on all subscribers before configuration work resumes.",
        "Wrong: readiness checks run before and after the upgrade, not after configuration changes."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_planning-the-upgrade-15.html"
    },
    {
      "prompt": "A customer wants a Clusterwide Upgrade from a release older than 12.5(1). What does the upgrade documentation say?",
      "options": [
        "Clusterwide upgrades support any pre-upgrade version when nodes are done one at a time",
        "The publisher must be upgraded twice before subscribers begin",
        "Clusterwide upgrades require at least three subscriber nodes",
        "Clusterwide upgrades require a pre-upgrade version of 12.5(1) minimum; otherwise direct migration is used"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The Clusterwide Upgrade option is available only for direct standard upgrades where the pre-upgrade version is a minimum of 12.5(1); older releases must use direct migration.",
      "optionReasons": [
        "Wrong: the option is limited by the pre-upgrade version, not by node order.",
        "Wrong: the publisher is upgraded once as inactive; no double upgrade exists.",
        "Wrong: subscriber node count is not a condition for the option.",
        "Correct: 12.5(1) is the documented minimum pre-upgrade version."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_planning-the-upgrade-15.html"
    },
    {
      "prompt": "A customer upgrades Unified CM and IM and Presence in the same window and wants to switch the IM and Presence nodes first. What does Cisco require?",
      "options": [
        "Both sets of nodes may be switched in parallel because they are upgraded independently",
        "The Unified CM nodes are switched first, starting with the publisher, then the IM and Presence nodes",
        "The IM and Presence publisher must be switched before the Unified CM publisher",
        "IM and Presence nodes are switched last only when a new dial plan is deployed"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Before switching versions on IM and Presence nodes, the Unified CM nodes must be switched, starting with the publisher and then the subscribers.",
      "optionReasons": [
        "Wrong: parallel switching breaks the documented dependency between the two node clusters.",
        "Correct: Unified CM switches first, publisher first, then IM and Presence.",
        "Wrong: the order is Unified CM publisher first, not IM and Presence first.",
        "Wrong: the rule applies to every joint upgrade, not only dial plan changes."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/upgrade/15/cucm_b_upgrade-and-migration-guide_15/cucm_m_planning-the-upgrade-15.html"
    }
  ],
  "CCNP-COL-d1s4": [
    {
      "prompt": "A cluster's nodes are logging events, but the timestamps do not line up between nodes, and certificate checks are starting to fail. Which service does Cisco name as keeping every node on the same clock?",
      "options": [
        "LDAP, which synchronises the directory with the platform",
        "DHCP, which hands the endpoint its address and settings",
        "NTP, which keeps every node on the same clock so certificates and log correlation work",
        "CDP, which reports the directly connected neighbours of each node"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "NTP keeps every node on the same clock; certificates are checked against the clock and log correlation across nodes depends on it, so clock drift looks like a certificate or authority fault.",
      "optionReasons": [
        "Wrong: LDAP synchronises user records and authenticates users.",
        "Wrong: DHCP assigns addresses and endpoint settings.",
        "Correct: NTP aligns clocks for certificate validation and log correlation.",
        "Wrong: CDP reports neighbours and plays no part in timekeeping."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "A client can resolve the call control server name to an IPv4 address but cannot find the service. Which record maps a host name to an IPv4 address, and which record publishes the service instead?",
      "options": [
        "The A record maps the name to an IPv4 address; the SRV record publishes the service, protocol and priority",
        "The AAAA record maps the name to an IPv4 address; the PTR record publishes the service",
        "The PTR record maps the name to an IPv4 address; the SRV record carries the address",
        "The CNAME record maps the name to an IPv4 address; the MX record publishes the service"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The A record maps a host name to an IPv4 address, while the SRV record publishes the service, protocol and priority information a client needs to find a server.",
      "optionReasons": [
        "Correct: A gives the IPv4 address and SRV publishes the service.",
        "Wrong: AAAA maps to IPv6, and PTR maps an address back to a name.",
        "Wrong: PTR maps an address back to a name, not a name to an address.",
        "Wrong: CNAME aliases a name and MX publishes mail exchangers."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "An endpoint gets no address at all, while every other device on the same access switch is fine. Which component does Cisco list for this failure?",
      "options": [
        "The SRV record for the call control platform",
        "The TFTP service holding the configuration file",
        "The neighbour discovery protocol on the switch",
        "The DHCP service handing the endpoint its address and settings"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "DHCP gives the endpoint its address and the settings that point it at the platform; without it the endpoint has no address at all.",
      "optionReasons": [
        "Wrong: an SRV record matters only once the endpoint has an address.",
        "Wrong: TFTP serves configuration files, not addresses.",
        "Wrong: neighbour discovery reports neighbours; it does not assign addresses.",
        "Correct: DHCP supplies the address and the pointer settings."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "A company deploys an IPv6-only path to its collaboration host and cannot resolve the host name. Which record publishes the IPv6 address of the host?",
      "options": [
        "The A record, which publishes the IPv6 address",
        "The AAAA record, which maps a host name to an IPv6 address",
        "The SRV record, which publishes the service and protocol",
        "The PTR record, which maps the address back to a name"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The AAAA record maps a host name to an IPv6 address, while the A record covers IPv4 and the SRV record publishes service, protocol and priority information.",
      "optionReasons": [
        "Wrong: A maps to an IPv4 address, not IPv6.",
        "Correct: AAAA maps the host name to the IPv6 address.",
        "Wrong: SRV publishes service information, not a host address.",
        "Wrong: PTR maps an address back to a name."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "A TLS handshake fails. Following the Cisco troubleshooting order, what is checked first?",
      "options": [
        "The local clock, because certificate validity is judged against current time",
        "The trust chain, to see which authority signed the certificate",
        "The name match, to see whether the certificate name fits the host reached",
        "The protocol and cipher, to see whether both sides speak TLS"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "A failed TLS handshake is investigated in order: clock, then trust chain, then name match, then protocol and cipher; a skewed clock rejects a valid certificate before trust is even examined.",
      "optionReasons": [
        "Correct: the clock is checked first because validity windows are time-based.",
        "Wrong: the trust chain comes after the clock.",
        "Wrong: name matching comes after the trust chain.",
        "Wrong: protocol and cipher come last in the documented order."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "A call connects and both parties complete signalling, but one side hears nothing. Which layer is broken?",
      "options": [
        "The TLS signalling channel",
        "The DNS resolution layer",
        "The real-time media layer, such as one-sided SRTP encryption",
        "The route pattern layer"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "A connected call proves signalling and TLS succeeded, so the fault is in the media: SRTP enabled on one side only cannot be decrypted, producing one-way audio.",
      "optionReasons": [
        "Wrong: the call connected, so TLS and the SIP transaction succeeded.",
        "Wrong: DNS faults stop registration and call setup, not media on a connected call.",
        "Correct: one-way audio on a connected call is a media-layer fault.",
        "Wrong: routing faults produce blocked or failed calls, not established silent ones."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "A company wants staff to sign in once and then reach meetings, messaging and calling without a second credential. Which approach does Cisco describe for Webex in Control Hub?",
      "options": [
        "A different complex local password for every service",
        "Federated single sign-on, where authentication is redirected to the identity provider",
        "Certificate-based authentication on each device",
        "Shared account credentials handed out by the service desk"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Webex supports federated single sign-on with SAML 2.0: after cloud and identity provider exchange metadata, authentication for users in the tenant is redirected to the identity provider.",
      "optionReasons": [
        "Wrong: per-service passwords still require repeated authentication.",
        "Correct: federated SSO moves authentication to the trusted identity provider.",
        "Wrong: device certificates protect transport; they are not single sign-on.",
        "Wrong: shared credentials remove the individual identity SSO is designed to preserve."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    },
    {
      "prompt": "Which of the following is NOT one of the four DNS record types the collaboration objectives name for troubleshooting?",
      "options": [
        "A, mapping a host name to an IPv4 address",
        "SRV, publishing the service, protocol and priority",
        "PTR, mapping an address back to a host name",
        "MX, publishing the mail exchanger for the domain"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The collaboration objectives name A, AAAA, SRV and the reverse pointer (PTR) record; MX records publish mail exchangers and are not part of this objective.",
      "optionReasons": [
        "Wrong: A is one of the four named record types.",
        "Wrong: SRV is one of the four named record types.",
        "Wrong: PTR is one of the four named record types.",
        "Correct: MX records publish mail exchangers and are outside the objective."
      ],
      "source": "https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf"
    }
  ],
  "CCNP-COL-d2s2": [
    {
      "prompt": "A lab needs a single trial phone onboarded, and there is no reason to build a bulk job for it. Which provisioning method is right for one device?",
      "options": [
        "Manual entry: one device, one administrator, one database transaction",
        "Self-provisioning, where the user types their own extension on the device",
        "The Bulk Administration Tool with a phone template and a CSV file",
        "Activation code onboarding over mobile and remote access"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Manual entry is one device and one administrator transaction — exactly what bulk tools exist to avoid — and is the right answer for a single trial device, lab phone or hand-verified identity.",
      "optionReasons": [
        "Correct: manual entry fits a single device where no bulk job is justified.",
        "Wrong: self-provisioning moves data entry to the user; it is not the single-record manual method.",
        "Wrong: BAT exists to avoid manually entering records one at a time.",
        "Wrong: activation codes are for code-based onboarding, not the simplest single-device case."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0100000.html"
    },
    {
      "prompt": "A company gives new hires phones and asks each user to enter their own extension and details on the device instead of an administrator pre-entering them. Which provisioning method is this?",
      "options": [
        "Manual entry of one device record per phone",
        "Self-provisioning, where the user supplies the device details at the device",
        "Bulk Administration Tool import from a CSV file",
        "Activation code onboarding entered by the administrator"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Self-provisioning moves the data entry to the person who knows it and removes the need for the administrator to know a device identifier before the device is on the desk.",
      "optionReasons": [
        "Wrong: manual entry keeps the data entry with the administrator.",
        "Correct: the user supplies their own details at the device.",
        "Wrong: BAT is an administrator-driven bulk import, not per-user entry at the phone.",
        "Wrong: activation codes are a separate code-based onboarding method."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0100000.html"
    },
    {
      "prompt": "An administrator opens the Bulk Administration pages on a subscriber node and the Bulk Administration menu is missing. Which Cisco-documented fact explains it?",
      "options": [
        "The template must first be created on that subscriber so the publisher can replicate it",
        "Bulk jobs run only while the publisher is running the active software version",
        "The CSV file must be exported in BAT spreadsheet format before any menu appears",
        "The Bulk Administration menu is visible only on the first node of the Unified Communications Manager server"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Cisco states that the Bulk Administration menu is visible only on the first node of the Unified Communications Manager server.",
      "optionReasons": [
        "Wrong: Cisco does not require creating templates on subscribers.",
        "Wrong: the publisher version does not gate bulk job processing.",
        "Wrong: exporting CSV is not why the menu is absent.",
        "Correct: the menu exists only on the first node."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0100000.html"
    },
    {
      "prompt": "What is the correct order of the Bulk Administration Tool process?",
      "options": [
        "Template, CSV format, collect data, upload, validate, submit, schedule, execute",
        "Upload, validate, template, CSV format, collect data, submit, schedule, execute",
        "Template, upload, collect data, CSV format, validate, submit, schedule, execute",
        "Collect data, template, upload, validate, submit, schedule, execute, CSV format"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Cisco describes the BAT process as creating the phone template, defining the CSV format, collecting data, uploading, validating, submitting, scheduling and executing the job.",
      "optionReasons": [
        "Wrong: this order starts with upload before the template exists.",
        "Correct: template first, then CSV format, collection, upload, validate, submit, schedule, execute.",
        "Wrong: collection comes after the template and CSV format are defined.",
        "Wrong: execution is the last step, not the penultimate one."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0100000.html"
    },
    {
      "prompt": "A customer wants to avoid collecting hardware addresses for a site of phones. What do activation codes replace?",
      "options": [
        "Autoregistration and the manual collection of hardware addresses",
        "The configuration file download from TFTP",
        "The platform database record for each phone",
        "The manufacturing installed certificate check on the phone"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Activation codes are a simple alternative to autoregistration that remove the need to collect hardware addresses by hand; the MIC check remains part of onboarding.",
      "optionReasons": [
        "Correct: codes replace autoregistration and manual address collection.",
        "Wrong: the phone still downloads its configuration file from TFTP after the code.",
        "Wrong: the platform still needs a record; the code updates it with the real address.",
        "Wrong: the manufacturing installed certificate is still assessed and verified."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0100000.html"
    },
    {
      "prompt": "A site uses a TFTP proxy setup and wants to onboard phones with activation codes. Will it work?",
      "options": [
        "Yes, on premises and over mobile and remote access alike",
        "Yes, with dummy MAC addresses in the CSV",
        "No, a TFTP proxy setup does not support activation code onboarding",
        "Yes, once phones have real MAC addresses instead of dummy ones"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Cisco documents that a TFTP proxy setup does not support endpoint registration using activation code onboarding, whether on premises or over mobile and remote access.",
      "optionReasons": [
        "Wrong: TFTP proxy is explicitly excluded for both modes.",
        "Wrong: a dummy MAC does not make the unsupported setup work.",
        "Correct: activation code onboarding is not supported with a TFTP proxy.",
        "Wrong: real MACs do not change the TFTP proxy restriction."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0100000.html"
    },
    {
      "prompt": "Bulk jobs are submitted through the Bulk Administration Tool but never run. Which part of bulk administration actually runs the jobs?",
      "options": [
        "The tool runs the jobs and the service only schedules them",
        "The Bulk Provisioning Service must be activated on the first node to run the jobs",
        "Both names refer to the same service",
        "The tool runs on every node while the service is only for reporting"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The Bulk Administration Tool is the web-based application used for bulk transactions, while the Bulk Provisioning Service administers and maintains all jobs submitted through that menu and must be activated on the first node.",
      "optionReasons": [
        "Wrong: the relationship is the other way round.",
        "Correct: the tool is the working interface; the service runs the jobs.",
        "Wrong: Cisco uses the two names for two different things.",
        "Wrong: the menu is visible only on the first node and jobs need the service."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0100000.html"
    },
    {
      "prompt": "An administrator needs to add 400 phones at once and asks which tool is the web-based application for bulk transactions to the Unified Communications Manager database. Which tool is it?",
      "options": [
        "Cisco Unity Connection",
        "Cisco Unified Border Element",
        "Cisco IM and Presence",
        "The Bulk Administration Tool, a web-based application for bulk transactions to the Unified Communications Manager database"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The Bulk Administration Tool is a web-based application for bulk transactions to the Unified Communications Manager database, such as adding large numbers of similar phones.",
      "optionReasons": [
        "Wrong: Unity Connection is the voicemail platform.",
        "Wrong: the border element interworks carrier trunks.",
        "Wrong: IM and Presence handles messaging and presence.",
        "Correct: BAT is the documented web-based bulk transaction application."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0100000.html"
    }
  ],
  "CCNP-COL-d3s3": [
    {
      "prompt": "Which pattern does Cisco give as the example for blocking calls to 900 services?",
      "options": [
        "91900XXXXXXX",
        "911XXXXXXX",
        "900XXXXXXXX",
        "19!XXXXXXX"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Cisco gives 91900XXXXXXX as the block pattern example: blocking it prevents users placing calls to 900 services.",
      "optionReasons": [
        "Correct: 91900XXXXXXX is Cisco's documented example.",
        "Wrong: 911 relates to emergency and information services, not the 900 example.",
        "Wrong: the example begins with the access digit and the 900 prefix.",
        "Wrong: the example is a fixed pattern, not an international catch-all."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_c3725ee0_00_client-matter-codes-and-forced.html"
    },
    {
      "prompt": "A forced authorisation code is level 100 and the route pattern is level 200. A user enters the code and hears reorder tone. Which rule explains it?",
      "options": [
        "The route pattern level must be lower than zero for the code to be evaluated",
        "The code must be entered before the fifteen-second interdigit timer expires",
        "The authorisation code name is limited to fifty characters",
        "The authorisation level of the code must be equal to or greater than the level set on the route pattern"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "To route the call, the user's authorisation level must be equal to or greater than the route pattern's level; level 100 against level 200 fails.",
      "optionReasons": [
        "Wrong: Cisco gives the level range as 0 to 255.",
        "Wrong: the timer affects how long the user has to enter, not the level comparison.",
        "Wrong: the name length is a configuration limit, not the routing rule.",
        "Correct: 100 is below 200, so the call does not route."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_c3725ee0_00_client-matter-codes-and-forced.html"
    },
    {
      "prompt": "An administrator ticks both 'require forced authorisation code' and 'allow overlap sending' on the same route pattern. What does the platform do?",
      "options": [
        "Both settings stay applied and the platform prompts on the first digit",
        "Checking one box automatically unchecks the other because they cannot be used together",
        "The require box is ignored while overlap sending remains enabled",
        "The platform warns at commit time but applies both settings normally"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Cisco states that forced authorisation codes do not support overlap sending, because the platform cannot tell when to prompt the user; checking one box unchecks the other.",
      "optionReasons": [
        "Wrong: the two settings cannot both be applied.",
        "Correct: the settings are mutually exclusive in the platform.",
        "Wrong: the require box is honoured and overlap sending is cleared.",
        "Wrong: Cisco describes an automatic uncheck, not a warning that leaves both."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_c3725ee0_00_client-matter-codes-and-forced.html"
    },
    {
      "prompt": "How do block patterns and forced authorisation codes differ in what they control?",
      "options": [
        "Block patterns apply per extension; codes apply to every other destination",
        "Both controls work per extension, and the block pattern takes precedence",
        "Block patterns remove the destination for everybody; forced authorisation codes grade who may use it",
        "They are two names for the same feature in the route pattern configuration"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Block patterns stop specific dialled patterns outright regardless of who dials; forced authorisation codes regulate which calls certain users may place.",
      "optionReasons": [
        "Wrong: block patterns are not per extension.",
        "Wrong: a block pattern applies to the whole partition and cannot be overridden by a code.",
        "Correct: one control removes the destination and the other grades entitlement.",
        "Wrong: they are separate features with separate purposes."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_c3725ee0_00_client-matter-codes-and-forced.html"
    },
    {
      "prompt": "A call rings once and then releases. What does the dialled number analyser typically show for this symptom?",
      "options": [
        "A route pattern matched, but the route list or route group had no available path",
        "No route pattern matched the dialled digits at all",
        "The user was not authorised to use the matched pattern",
        "The forced authorisation code was not entered before the timer expired"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A ring followed by release means the digit analysis matched a pattern but the path failed — an empty route list, an unavailable gateway, or every device busy — while an immediate reorder tone means no pattern matched.",
      "optionReasons": [
        "Correct: ringing first means the pattern matched and the path failed.",
        "Wrong: no match produces an immediate reorder tone, not ringing.",
        "Wrong: authorisation failure prompts or denies rather than ringing once.",
        "Wrong: a missing code waits and tones; it does not release the call outright."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_c3725ee0_00_client-matter-codes-and-forced.html"
    },
    {
      "prompt": "A company wants call accounting that ties each call to a client matter. Which Cisco feature does that rather than restricting access?",
      "options": [
        "A forced authorisation code, which ties the call to a client and sets a level",
        "A client matter code, which assists with call accounting and billing for clients",
        "A route filter, which groups patterns into one partition",
        "A transformation pattern, which rewrites the called number"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Client matter codes assist with call accounting and billing for clients; forced authorisation codes regulate access.",
      "optionReasons": [
        "Wrong: the forced authorisation code regulates access, not billing.",
        "Correct: client matter codes are the accounting feature.",
        "Wrong: route filters name patterns uniquely and carry no accounting data.",
        "Wrong: transformation patterns present numbers in another format."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_c3725ee0_00_client-matter-codes-and-forced.html"
    },
    {
      "prompt": "An administrator runs the dialled number analyser on a dialled number. What does the tool's output show?",
      "options": [
        "The user's authorisation level for the matched pattern",
        "The codec negotiated on each leg of the call",
        "The dialled digits, the matched route pattern and the route list the call was placed through",
        "The forced authorisation code entered on the call"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The dialled number analyser shows how the dialled digits were analysed: the matched route pattern and the route the call was placed through, for example the route list under the pattern.",
      "optionReasons": [
        "Wrong: authorisation level is a routing permission, not DNA output.",
        "Wrong: codec negotiation happens at call setup, not in digit analysis.",
        "Correct: DNA reports the digits, the matched pattern and the path taken.",
        "Wrong: authorisation codes are not part of the dialled number analysis output."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_c3725ee0_00_client-matter-codes-and-forced.html"
    },
    {
      "prompt": "Calls are forwarded to a route pattern that requires a forced authorisation code, and the forwarded calls fail. What does Cisco document?",
      "options": [
        "The code of the last user is carried onto the forwarded leg",
        "The platform supplies the authorisation code itself",
        "Overlap sending must be enabled before forwarding works",
        "The call fails because no user is present to enter the code"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Cisco records that calls forwarded to a forced authorisation code enabled route pattern fail because no user is present to enter the code, and advises testing the forwarding number first.",
      "optionReasons": [
        "Wrong: no mechanism carries a user's code onto a forwarded leg.",
        "Wrong: the platform does not supply the code.",
        "Wrong: overlap sending is incompatible with the codes.",
        "Correct: nobody is there to enter the code, so the forwarded call fails."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_c3725ee0_00_client-matter-codes-and-forced.html"
    }
  ],
  "CCNP-COL-d3s5": [
    {
      "prompt": "A new administrator is hired only to monitor the service and must not change anything. Which Control Hub role matches that need?",
      "options": [
        "Read-only administrator",
        "Full administrator",
        "Device administrator",
        "Compliance officer"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Role-based access control bundles named permissions and grants administrators access to the right set of features for the services their role requires; read-only administrators can view but not change.",
      "optionReasons": [
        "Correct: read-only grants viewing without change rights.",
        "Wrong: full administrator can change everything.",
        "Wrong: device administrator can change device settings.",
        "Wrong: compliance officer is a different role with its own scope."
      ],
      "source": "https://developer.webex.com/docs/getting-started"
    },
    {
      "prompt": "An architect is evaluating a collaboration API before integrating. Which three things do the CLCOR objectives say must be described about an API?",
      "options": [
        "Its price, its release date and its partner ecosystem",
        "Its UI theme, its supported browsers and its SDK language",
        "Its type, its authentication and its capabilities",
        "Its uptime SLA, its support tier and its documentation author"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The objectives ask the same three things about the collaboration APIs: the API type, the authentication and the capabilities.",
      "optionReasons": [
        "Wrong: commercial details are not part of the API description objective.",
        "Wrong: presentation and SDK details are not the named trio.",
        "Correct: type, authentication and capabilities.",
        "Wrong: operational and support details are not what the objective names."
      ],
      "source": "https://developer.webex.com/docs/getting-started"
    },
    {
      "prompt": "A team wants to use the Webex administration API to place and record calls from an integration. What does Cisco's documentation say?",
      "options": [
        "The admin API places calls and records them through the calling service",
        "The admin API records calls but needs a separate licence to place them",
        "The admin API places calls only during business hours",
        "Placing, transferring and recording calls belong to the calling service, not the admin API"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The Webex administration API performs administrative actions such as user and licence management; placing, transferring and recording calls are the work of the calling service.",
      "optionReasons": [
        "Wrong: call placement and recording are not admin API actions.",
        "Wrong: recording calls is not an admin API function at all.",
        "Wrong: there is no business-hours limitation documented.",
        "Correct: calling behaviour is handled by the calling service."
      ],
      "source": "https://developer.webex.com/docs/getting-started"
    },
    {
      "prompt": "A customer asks whether the Webex administration API can upgrade phone firmware. Which answer is accurate?",
      "options": [
        "Yes, firmware upgrades are one of the listed administration actions",
        "Phone provisioning and firmware upgrades are on-premises platform tasks, not part of this API set",
        "Yes, but only for phones registered to Webex Calling",
        "The API schedules firmware upgrades but the gateway installs them"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The administration API covers user and licence administration; phone provisioning and firmware are on-premises platform tasks outside this API set.",
      "optionReasons": [
        "Wrong: firmware upgrade is not a listed administration action.",
        "Correct: on-premises device tasks are outside the Webex admin API.",
        "Wrong: the API does not cover device firmware at all.",
        "Wrong: scheduling and splitting the work is not documented."
      ],
      "source": "https://developer.webex.com/docs/getting-started"
    },
    {
      "prompt": "Which of these is NOT a role listed in Cisco's Control Hub documentation?",
      "options": [
        "Superuser",
        "Device administrator",
        "Read-only administrator",
        "Compliance officer"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Control Hub roles include full administrator, user and device administrator, device administrator, read-only administrator, support administrator and compliance officer; superuser is not one of them.",
      "optionReasons": [
        "Correct: superuser is not a Control Hub role name.",
        "Wrong: device administrator is a listed Control Hub role.",
        "Wrong: read-only administrator is a listed role.",
        "Wrong: compliance officer is a listed role."
      ],
      "source": "https://developer.webex.com/docs/getting-started"
    },
    {
      "prompt": "A directory synchronises users through the Cisco Directory Connector, and an administrator tries to create a new joiner through the People API. What will happen?",
      "options": [
        "The call succeeds and the next synchronisation deletes the account anyway",
        "The call succeeds and the user stays until the licence expires",
        "The call is queued until the next synchronisation run completes",
        "The call is refused because synchronised users cannot be created through the People API"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Where the Directory Connector owns the user accounts, the People API cannot create or delete those users, and it will not allow their attributes to be updated.",
      "optionReasons": [
        "Wrong: the call is not permitted at all.",
        "Wrong: there is no licence-expiry path for the creation.",
        "Wrong: the call is refused outright rather than queued.",
        "Correct: creation of Directory Connector-owned users is refused."
      ],
      "source": "https://developer.webex.com/docs/getting-started"
    },
    {
      "prompt": "How does a Webex user receive an OAuth token for an integration?",
      "options": [
        "The integration generates the token itself from its client secret",
        "After the user authenticates, the user receives an industry standard token with appropriate scopes",
        "The token is issued per organisation with no scope at all",
        "The integration vendor decides the token scope"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Webex supports OAuth 2.0: after authentication, the user receives an industry standard token carrying scopes for the role, the licence and the micro-service being accessed.",
      "optionReasons": [
        "Wrong: the integration does not mint its own token.",
        "Correct: authentication first, then a scoped token.",
        "Wrong: the token is scoped, not blank.",
        "Wrong: the scopes follow the role, licence and service, not the vendor."
      ],
      "source": "https://developer.webex.com/docs/getting-started"
    },
    {
      "prompt": "An auditor wants to know what the calls, meetings and messages did in the service last week. Which interface answers that?",
      "options": [
        "The audit events interface, which records every call as an organisational change",
        "The administrative XML interface on Unified Communications Manager",
        "The reporting interfaces, which record what happened in the service",
        "The provisioning interface, which creates the objects the events attach to"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The audit events interface records administrative changes (who changed what), while the reporting interfaces record service activity (what the calls, meetings and messages did).",
      "optionReasons": [
        "Wrong: a call is not an administrative change and is not in the audit trail.",
        "Wrong: the administrative XML interface is for platform configuration.",
        "Correct: reporting interfaces record service activity.",
        "Wrong: provisioning creates objects; it does not report service activity."
      ],
      "source": "https://developer.webex.com/docs/getting-started"
    }
  ],
  "CCNP-COL-d4s1": [
    {
      "prompt": "A gateway bridges two separate VoIP networks. What does Cisco say the Cisco Unified Border Element terminates and originates?",
      "options": [
        "SIP signalling and the RTP and RTCP media streams",
        "SIP registrations and directory records for endpoints",
        "Dial plans and route patterns for the enterprise",
        "Voicemail messages and MWI notifications for users"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "CUBE terminates and originates SIP signalling and the RTP and RTCP media streams as it bridges voice and video connectivity between two VoIP networks.",
      "optionReasons": [
        "Correct: signalling and media streams are terminated and originated by CUBE.",
        "Wrong: registrations and directories are Unified CM functions.",
        "Wrong: dial plans and route patterns belong to call control.",
        "Wrong: voicemail and MWI belong to Unity Connection."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/voi-cube-overview.html"
    },
    {
      "prompt": "A VoIP dial peer is being configured for a carrier SIP session. What must the session protocol be set to?",
      "options": [
        "h323",
        "sip",
        "sipv2",
        "mgcp"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "A SIP dial peer must have the session protocol set to sipv2.",
      "optionReasons": [
        "Wrong: Cisco no longer supports H.323 on the current IOS XE releases.",
        "Wrong: the documented value is sipv2.",
        "Correct: sipv2 is the required session protocol.",
        "Wrong: MGCP is a different gateway protocol."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/voi-cube-overview.html"
    },
    {
      "prompt": "A destination pattern on a gateway dial peer uses the digit placeholder X. What does X match?",
      "options": [
        "One or more digits in the range 0 through 9",
        "Any sequence of digits, including none",
        "Any single character including letters",
        "A single digit in the range 0 through 9"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The destination pattern wildcard X matches a single digit in the range 0 through 9; a variable-length run needs a different wildcard.",
      "optionReasons": [
        "Wrong: one or more digits is the exclamation mark behaviour documented for this guide.",
        "Wrong: X is not an any-sequence wildcard.",
        "Wrong: X matches digits only, not any character.",
        "Correct: X is a single digit placeholder 0-9."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/voi-cube-overview.html"
    },
    {
      "prompt": "A carrier must not see the enterprise's internal addressing. Which CUBE capability translates addresses and ports between the enterprise and the carrier?",
      "options": [
        "Media forking for recording and transcription",
        "Address and port translation for privacy and topology hiding",
        "QoS and bandwidth management with DSCP marking",
        "Signalling interworking with SIP"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Cisco lists address and port translations among the CUBE network-to-network interface points, used for privacy and topology hiding between networks.",
      "optionReasons": [
        "Wrong: media forking copies media for recording; it does not translate addressing.",
        "Correct: address and port translation provides privacy and topology hiding.",
        "Wrong: QoS marking prioritises traffic; it does not hide addressing.",
        "Wrong: signalling interworking makes protocols work together."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/voi-cube-overview.html"
    },
    {
      "prompt": "A company wants to record every carrier call and send the media to a transcription service. Which CUBE capability sends a copy of the media for that purpose?",
      "options": [
        "Media forking",
        "Media proxying",
        "Security demarcation",
        "Codec filtering"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Cisco lists media forking among the CUBE interface points, for recording and transcription use cases.",
      "optionReasons": [
        "Correct: media forking sends a copy of the media stream.",
        "Wrong: media proxying terminates media on the gateway itself.",
        "Wrong: security demarcation is the boundary security function.",
        "Wrong: codec filtering selects which codecs may pass."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/voi-cube-overview.html"
    },
    {
      "prompt": "Calls between an enterprise and a cloud calling service such as Webex Calling need a boundary element. What does Cisco say CUBE does there?",
      "options": [
        "It provisions users and assigns cloud licences",
        "It stores voicemail and configures call handlers",
        "It bridges the enterprise network with cloud calling services such as Webex Calling",
        "It registers endpoints and distributes their configuration files"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Cisco describes CUBE as a network-to-network interface point that can bridge the enterprise and the public telephone network with cloud calling services such as Webex Calling.",
      "optionReasons": [
        "Wrong: user and licence provisioning are cloud administration functions.",
        "Wrong: voicemail and call handlers belong to the voicemail platform.",
        "Correct: bridging enterprise and cloud calling is a CUBE role.",
        "Wrong: endpoint registration and file distribution belong to Unified CM."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/voi-cube-overview.html"
    },
    {
      "prompt": "Media must pass through the gateway rather than travel end to end between the two networks. Which capability describes that?",
      "options": [
        "Address and port translation",
        "Media proxying",
        "Media forking",
        "Security demarcation"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Media proxying terminates the media on the gateway, so media does not flow directly end to end between the networks.",
      "optionReasons": [
        "Wrong: translation changes addressing, not the media path.",
        "Correct: media proxying terminates media on the gateway.",
        "Wrong: forking copies media for recording or transcription.",
        "Wrong: demarcation is the security boundary function."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/voi-cube-overview.html"
    },
    {
      "prompt": "At the enterprise-carrier boundary, which function decides what security applies to traffic crossing between the two networks?",
      "options": [
        "Codec filtering, which chooses the permitted media formats",
        "QoS marking, which sets DSCP or ToS values",
        "Media forking, which copies media to a recorder",
        "Security demarcation, which applies security at the boundary"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Cisco lists security demarcation among CUBE's interface points: the boundary where security is applied between the two networks.",
      "optionReasons": [
        "Wrong: codec filtering restricts media formats, not boundary security.",
        "Wrong: QoS marking prioritises packets.",
        "Wrong: media forking copies media for recording.",
        "Correct: security demarcation applies security at the network boundary."
      ],
      "source": "https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/voi-cube-overview.html"
    }
  ]
};
