export const part3Courses = {
  'ccie-auto-ccie-auto': {
    file: 'ccie-auto-ccie-auto.json',
    exam: 'CCIE-AUTO',
    slug: 'ccie-auto-ccie-auto',
    published: 1,
    source: 'authored',
    title: 'CCIE Automation: Network Programmability & Orchestration',
    summary: 'Expert-level network automation, model-driven telemetry, YANG data modeling, RESTCONF/NETCONF, and Cisco DNA Center / SD-WAN API workflows.',
    description: 'An expert-level certification curriculum for network automation engineers. Covers data modeling with YANG, programmatic device interaction via NETCONF/RESTCONF, streaming telemetry pipelines, controller REST APIs, and automated test-driven networking with pyATS.',
    position: 15,
    modules: [
      {
        title: 'Model-Driven Programmability & Streaming Telemetry',
        summary: 'YANG modeling, NETCONF/RESTCONF operations, and gRPC-based streaming telemetry.',
        position: 0,
        lessons: [
          {
            title: 'YANG Modeling and Programmatic Device Control with NETCONF & RESTCONF',
            position: 0,
            overview: 'Construct and execute programmatic configuration updates using YANG models, XML/JSON encodings, and NETCONF/RESTCONF protocols.',
            content: `## What this is\nModern network automation replaces fragile screen-scraping CLI scripts with structured, model-driven interfaces. YANG defines the data model schema, while NETCONF (RFC 6241, SSH port 830) and RESTCONF (RFC 8040, HTTPS) provide standard transport mechanisms.\n\n## What you will be able to do\n- Differentiate between native Cisco YANG models and OpenConfig industry-standard models\n- Formulate NETCONF RPCs for candidate configuration edits, validation, and commits\n- Query and modify device operational and configuration datastores via RESTCONF URIs\n- Construct streaming telemetry subscriptions using Dial-In and Dial-Out gRPC pipelines`,
            est_minutes: 30,
            tasks: [
              'Examine an interface state using an OpenConfig YANG model in pyang',
              'Perform a candidate datastore commit-confirmed over NETCONF using ncclient',
              'Retrieve interface telemetry using RESTCONF with JSON encoding'
            ],
            source_key: 'CCIE-AUTO-d1s1',
            questions: [
              {
                prompt: 'A network automation engineer needs to push a complex BGP configuration update to a core IOS-XE router using NETCONF. The engineer must ensure that if management connectivity is lost during the change, the router automatically reverts to the previous configuration within 5 minutes. Which NETCONF capability and operation must be used?',
                options: [
                  'Use the :candidate capability with a <commit> operation containing a <confirmed/> and <confirm-timeout>300</confirm-timeout> element.',
                  'Send an <edit-config> target directly to the <running/> datastore followed by a reload in 5 command.',
                  'Execute a RESTCONF POST request with the Header Prefer: rollback=auto; timeout=300.',
                  'Use the :startup datastore and issue an SNMP trap requesting a remote device reboot.'
                ],
                correct: 0,
                difficulty: 4,
                explanation: 'NETCONF RFC 6241 defines the :confirmed-commit capability. Sending a <commit> with <confirmed/> and <confirm-timeout> requires a following confirming commit within the window; otherwise, the device automatically reverts the candidate datastore to the pre-commit configuration.',
                optionReasons: [
                  'Correct: Confirmed commit is the standardized, atomic mechanism for self-reverting configuration updates over NETCONF.',
                  'Wrong: Direct edits to the running datastore are immediate and do not support native NETCONF confirmed commit semantics.',
                  'Wrong: RESTCONF does not specify a standardized confirmed-commit header mechanism equivalent to RFC 6241.',
                  'Wrong: The startup datastore only takes effect upon reboot and does not provide controlled live rollback.'
                ],
                source: 'RFC 6241: Network Configuration Protocol (NETCONF)'
              },
              {
                prompt: 'When using RESTCONF to update an existing configuration resource on a Cisco Catalyst switch, what is the functional difference between the HTTP PUT and PATCH methods?',
                options: [
                  'PUT replaces the entire target resource with the supplied payload, whereas PATCH modifies only the specified fields without deleting unspecified properties.',
                  'PUT creates a new resource and fails if the resource exists, whereas PATCH always forces a device reboot.',
                  'PUT is encrypted with TLS, while PATCH sends unencrypted plaintext XML.',
                  'PUT operates only on the operational datastore, while PATCH operates on the running datastore.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'In RESTCONF (RFC 8040), PUT creates or completely replaces the target data resource with the representation in the request message, while PATCH provides delta/partial modifications of the targeted resource properties.',
                optionReasons: [
                  'Correct: PUT is an idempotent full-replacement operation, while PATCH performs partial/merge updates.',
                  'Wrong: POST is used for resource creation; PUT replaces existing target resources.',
                  'Wrong: Both PUT and PATCH run over the same underlying HTTPS TLS session.',
                  'Wrong: Operational datastores are read-only (GET); configuration modifications target configuration datastores.'
                ],
                source: 'RFC 8040: RESTCONF Protocol'
              },
              {
                prompt: 'An enterprise is migrating its network monitoring from periodic 5-minute SNMP polling to model-driven telemetry. Which architectural mode allows the network switches to autonomously initiate outbound TCP/TLS connections to a centralized telemetry collector (such as Telegraf or Kafka)?',
                options: [
                  'Dial-Out telemetry using gRPC or TCP transport.',
                  'Dial-In telemetry using SNMPv3 inform requests.',
                  'NETCONF periodic polling over SSH port 830.',
                  'RESTCONF periodic polling over HTTPS.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'In Dial-Out telemetry, the network device acts as the client and initiates the connection out to the configured destination collector. This scales significantly better than collectors polling thousands of devices (Dial-In).',
                optionReasons: [
                  'Correct: Dial-Out telemetry enables devices to push continuous telemetry streams directly to collectors without inbound management access.',
                  'Wrong: SNMPv3 informs are legacy SNMP messages, not model-driven streaming telemetry.',
                  'Wrong: NETCONF polling is inbound pull-based, not push-based streaming.',
                  'Wrong: RESTCONF polling requires external collectors to query the device repeatedly.'
                ],
                source: 'Cisco Model-Driven Telemetry White Paper'
              },
              {
                prompt: 'Which data modeling language is the foundation for NETCONF, RESTCONF, and modern Cisco streaming telemetry schemas?',
                options: [
                  'YANG (Yet Another Next Generation)',
                  'YAML (YAML Ain\'t Markup Language)',
                  'JSON Schema v4',
                  'Protocol Buffers (Protobuf) only'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'YANG (RFC 6020 / RFC 7950) is the data modeling language developed by the IETF to define the data structures, constraints, and semantics used by NETCONF, RESTCONF, and telemetry.',
                optionReasons: [
                  'Correct: YANG is the standard modeling language for network device configuration and state.',
                  'Wrong: YAML is a data serialization format often used in Ansible playbooks, not the IETF model definition standard.',
                  'Wrong: JSON Schema validates JSON, but network models are authored in YANG.',
                  'Wrong: Protobuf is an encoding mechanism used for serialization, while the schema is modeled in YANG.'
                ],
                source: 'RFC 7950: The YANG 1.1 Data Modeling Language'
              }
            ]
          },
          {
            title: 'Controller APIs, pyATS and Test-Driven Networking',
            position: 1,
            overview: 'Automate network lifecycle management using Cisco Catalyst Center, SD-WAN vManage REST APIs, and automated validation with pyATS.',
            content: `## What this is\nController-based automation interacts with centralized SDN platforms (Cisco Catalyst Center, formerly DNA Center, and Cisco SD-WAN vManage) via REST APIs. pyATS and Genie allow writing declarative test cases to validate network operational state before and after change execution.`,
            est_minutes: 25,
            tasks: [
              'Authenticate to Cisco Catalyst Center and obtain an X-Auth-Token',
              'Parse Cisco IOS-XE routing tables into Python dictionaries using Genie',
              'Execute an automated pyATS pre/post change validation script'
            ],
            source_key: 'CCIE-AUTO-d1s2',
            questions: [
              {
                prompt: 'When authenticating to the Cisco Catalyst Center (DNA Center) REST API, what credential exchange is performed to authorize subsequent API calls?',
                options: [
                  'Send HTTP Basic Authentication to /dna/system/api/v1/auth/token and extract the token to pass in the X-Auth-Token header of subsequent calls.',
                  'Pass the cleartext admin password as a query string parameter on every GET and POST request.',
                  'Generate an asymmetric SSH RSA key pair and paste the private key into the HTTP Cookie header.',
                  'Send an OAuth2 authorization code request to the Cisco Webex cloud broker.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Cisco Catalyst Center requires sending username and password in HTTP Basic Auth to the token endpoint. The returned token must be included in the X-Auth-Token header for all subsequent REST API requests.',
                optionReasons: [
                  'Correct: Obtaining an X-Auth-Token via HTTP Basic Auth is the standard Catalyst Center authentication pattern.',
                  'Wrong: Passing credentials in query parameters exposes passwords in web logs and violates basic security standards.',
                  'Wrong: Catalyst Center does not use SSH keys embedded inside HTTP cookies for REST APIs.',
                  'Wrong: Catalyst Center on-premises appliances handle local token generation, not Webex cloud brokers.'
                ],
                source: 'Cisco Catalyst Center REST API Guide'
              },
              {
                prompt: 'What is the primary role of the Genie component within the Cisco pyATS automated testing framework?',
                options: [
                  'Providing prebuilt parsers that convert unstructured CLI command output (e.g. show ip route) into structured Python dictionaries.',
                  'Flashing firmware binaries onto physical switches using TFTP boot rom routines.',
                  'Simulating simulated wireless radio frequency propagation in 3D CAD drawings.',
                  'Generating synthetic DDoS traffic to test hardware packet buffers.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Genie is the library inside pyATS that contains hundreds of open-source parsers that translate raw CLI text output into normalized, structured Python data structures for automated assertions.',
                optionReasons: [
                  'Correct: Genie standardizes CLI output into structured Python dictionaries, enabling test assertions.',
                  'Wrong: Firmware provisioning is handled by zero-touch provisioning (ZTP) or controller PnP, not Genie.',
                  'Wrong: Wireless CAD design is done in site survey tools like Ekahau.',
                  'Wrong: Traffic generation is handled by specialized hardware or test suites like TRex.'
                ],
                source: 'Cisco pyATS and Genie Documentation'
              },
              {
                prompt: 'In a Cisco SD-WAN vManage REST API integration, which endpoint is queried to retrieve the list of all active edge routers (vEdges/cEdges) and their current reachability status?',
                options: [
                  '/dataservice/device',
                  '/dataservice/system/device/reboot',
                  '/dataservice/snmp/v3/users',
                  '/dataservice/firmware/delete'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'The `/dataservice/device` endpoint in Cisco SD-WAN vManage returns inventory data, device status, IP addresses, site IDs, and operational health for all managed WAN edges.',
                optionReasons: [
                  'Correct: /dataservice/device is the foundational inventory and operational status endpoint in vManage.',
                  'Wrong: /dataservice/system/device/reboot executes an active reboot command.',
                  'Wrong: SNMP endpoints manage SNMP configurations, not device reachability state.',
                  'Wrong: Firmware delete is an administrative storage management endpoint.'
                ],
                source: 'Cisco SD-WAN vManage REST API Reference'
              },
              {
                prompt: 'An engineer wants to verify that zero BGP neighbor adjacencies dropped during a software maintenance window. Using pyATS, what is the best practice methodology?',
                options: [
                  'Run pyATS Genie learn bgp before the change, run it again after the change, and run pyATS diff to assert zero deviations in peer state.',
                  'Log into each router manually and run ping 8.8.8.8 continuously for 30 seconds.',
                  'Capture Wireshark traces on all physical interfaces and save them to a shared network drive.',
                  'Reboot all core switches simultaneously to clear the BGP table.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'The standard test-driven networking pattern in pyATS is: snapshot state before (`pyats learn bgp`), execute change, snapshot state after, and execute `pyats diff` to verify the state delta matches exact expectations.',
                optionReasons: [
                  'Correct: Automated before/after snapshotting with pyats diff provides objective, programmatic validation of network state.',
                  'Wrong: Manual pinging provides zero visibility into specific BGP peer states or route counts.',
                  'Wrong: Packet traces require manual inspection and do not provide automated CI/CD gating.',
                  'Wrong: Rebooting core switches causes major unplanned network downtime.'
                ],
                source: 'Cisco pyATS Test-Driven Automation Guide'
              }
            ]
          }
        ]
      }
    ]
  },
  'ccie-col-ccie-col': {
    file: 'ccie-col-ccie-col.json',
    exam: 'CCIE-COL',
    slug: 'ccie-col-ccie-col',
    published: 1,
    source: 'authored',
    title: 'CCIE Collaboration: Enterprise Voice & Media Infrastructure',
    summary: 'Expert-level unified communications, SIP call routing, Cisco Unified Border Element (CUBE), QoS, CAC, and Webex hybrid calling.',
    description: 'An expert-level certification curriculum for enterprise collaboration engineers. Covers SIP signaling protocols, SDP negotiations, CUCM dial plans, CUBE normalization, voice/video Quality of Service, Call Admission Control, and Webex cloud hybrid deployments.',
    position: 16,
    modules: [
      {
        title: 'Core Signaling & Border Element Architecture',
        summary: 'SIP signaling, SDP media negotiation, CUCM dial plan design, and CUBE SBC configuration.',
        position: 0,
        lessons: [
          {
            title: 'SIP Protocol Analysis, SDP and Cisco Unified Border Element (CUBE)',
            position: 0,
            overview: 'Analyze SIP message flows, troubleshoot early offer vs delayed offer SDP negotiations, and deploy CUBE session border controllers.',
            content: `## What this is\nCisco Unified Border Element (CUBE) acts as an enterprise Session Border Controller (SBC) interconnecting Cisco Unified Communications Manager (CUCM) with public SIP trunks and service providers.\n\n## What you will be able to do\n- Trace SIP transaction flows (INVITE, 100 Trying, 180 Ringing, 200 OK, ACK, BYE)\n- Resolve Early Offer and Delayed Offer SDP codec negotiation mismatches\n- Configure SIP profiles on CUBE to manipulate headers and normalize calling numbers\n- Troubleshoot one-way and no-way audio problems caused by NAT and firewall inspection`,
            est_minutes: 30,
            tasks: [
              'Analyze a Wireshark capture of a SIP call with G.711u and G.729 negotiation',
              'Configure a CUBE inbound and outbound dial-peer with voice class codec',
              'Apply a SIP profile on CUBE to add an P-Asserted-Identity (PAI) header'
            ],
            source_key: 'CCIE-COL-d1s1',
            questions: [
              {
                prompt: 'A voice engineer observes one-way audio on outbound PSTN calls placed through a Cisco Unified Border Element (CUBE). Inspection of the SIP ladder diagram reveals that the external ITSP requires Early Offer with G.711u, but CUCM is sending an INVITE without an SDP body. Which configuration on CUCM resolves this issue?',
                options: [
                  'Check the "Early Offer support for voice and video calls (insert MTP if needed)" checkbox on the SIP Profile applied to the CUBE SIP Trunk in CUCM.',
                  'Disable all Media Termination Points (MTPs) in the CUCM cluster.',
                  'Change the SIP Trunk transport protocol from TCP to UDP.',
                  'Change the audio codec in the Region setting from G.711 to G.722.'
                ],
                correct: 0,
                difficulty: 4,
                explanation: 'When a SIP provider requires Early Offer, the initial INVITE must contain an SDP body detailing IP and audio codecs. In CUCM, enabling Early Offer Support on the SIP Profile ensures an MTP is dynamically inserted if the calling endpoint cannot negotiate Early Offer natively.',
                optionReasons: [
                  'Correct: Enabling Early Offer on the SIP Trunk profile forces CUCM to include SDP in the initial INVITE.',
                  'Wrong: Disabling MTPs prevents CUCM from allocating transcoding or bridge resources required for Early Offer.',
                  'Wrong: Transport protocol (TCP/UDP) does not alter the SDP offer timing in SIP.',
                  'Wrong: Changing codec preferences in Regions does not solve the absence of an SDP offer.'
                ],
                source: 'Cisco CUBE Configuration Guide: SIP Early Offer'
              },
              {
                prompt: 'Which SIP response code indicates that the destination endpoint is alerting the user (ringing) during call setup?',
                options: [
                  '180 Ringing',
                  '100 Trying',
                  '200 OK',
                  '302 Moved Temporarily'
                ],
                correct: 0,
                difficulty: 1,
                explanation: 'In SIP (RFC 3261), 180 Ringing is a provisional response indicating that the called user agent has received the INVITE and is actively alerting the recipient.',
                optionReasons: [
                  'Correct: 180 Ringing indicates call alerting on the destination phone.',
                  'Wrong: 100 Trying indicates hop-to-hop transaction processing without alerting.',
                  'Wrong: 200 OK indicates call answer and session acceptance.',
                  'Wrong: 302 Moved Temporarily is a redirection response.'
                ],
                source: 'RFC 3261: SIP: Session Initiation Protocol'
              },
              {
                prompt: 'A company deploys CUBE to connect to an external SIP carrier. The carrier rejects outbound calls because the calling number in the SIP From header is presented as a 4-digit internal extension (e.g. 5001) instead of an E.164 number. What is the most flexible tool on CUBE to rewrite this header?',
                options: [
                  'A SIP profile (voice class sip-profiles) applied to the outbound dial-peer matching and modifying the From header.',
                  'A static route command in the Cisco IOS XE global configuration.',
                  'Configuring an Access Control List (ACL) blocking TCP port 5060.',
                  'Enabling Cisco Discovery Protocol (CDP) on the external interface.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'SIP profiles (voice class sip-profiles) in Cisco IOS XE allow regex matching and modification of any SIP header, such as transforming 4-digit extensions in the From or Contact headers into full E.164 DID numbers.',
                optionReasons: [
                  'Correct: SIP profiles provide granular header manipulation on inbound and outbound dial-peers.',
                  'Wrong: Static IP routes do not inspect or modify SIP application-layer payloads.',
                  'Wrong: Blocking port 5060 breaks all SIP signaling entirely.',
                  'Wrong: CDP operates at Layer 2 and has no relation to SIP application headers.'
                ],
                source: 'Cisco IOS XE SIP Profiles Configuration Guide'
              },
              {
                prompt: 'Which component in the Session Description Protocol (SDP) defines the IP address where the remote party must send Real-time Transport Protocol (RTP) audio packets?',
                options: [
                  'The connection data line: c=IN IP4 <ip-address>',
                  'The session owner line: o=<username>',
                  'The media description line: m=audio <port>',
                  'The timing line: t=0 0'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'In SDP (RFC 4566), the `c=` connection data line specifies the network type, address type, and connection IP address where media streams must be directed.',
                optionReasons: [
                  'Correct: The c= line provides the destination IP address for media streams.',
                  'Wrong: The o= line specifies session owner and version identifiers.',
                  'Wrong: The m= line specifies the media type (audio/video), port, and transport protocol.',
                  'Wrong: The t= line defines session start and stop times.'
                ],
                source: 'RFC 4566: SDP: Session Description Protocol'
              }
            ]
          },
          {
            title: 'Voice Quality of Service (QoS) and Call Admission Control (CAC)',
            position: 1,
            overview: 'Implement Low Latency Queuing (LLQ), DSCP marking (EF/AF41), and Location-based Call Admission Control in enterprise collaboration networks.',
            content: `## What this is\nReal-time voice and video are latency-sensitive and intolerant of jitter and packet loss. Proper QoS marking (Expedited Forwarding - EF) and bandwidth reservation via Low Latency Queuing (LLQ) guarantee voice quality under network congestion.`,
            est_minutes: 25,
            tasks: [
              'Configure Modular QoS CLI (MQC) with priority queuing for voice RTP (EF)',
              'Configure Location-based Call Admission Control (CAC) in CUCM',
              'Troubleshoot RSVP and Automated Alternate Routing (AAR) failover'
            ],
            source_key: 'CCIE-COL-d1s2',
            questions: [
              {
                prompt: 'What Differentiated Services Code Point (DSCP) value is the industry standard for real-time voice media (RTP) packets according to Cisco Collaboration QoS recommendations?',
                options: [
                  'EF (Expedited Forwarding, decimal 46)',
                  'CS3 (Class Selector 3, decimal 24)',
                  'AF41 (Assured Forwarding 41, decimal 34)',
                  'Best Effort (decimal 0)'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'RFC 3246 and Cisco Enterprise QoS design guidelines designate Expedited Forwarding (EF - DSCP 46 / IP Precedence 5) for real-time voice audio traffic.',
                optionReasons: [
                  'Correct: EF (DSCP 46) is the standard marking for latency-sensitive voice RTP media.',
                  'Wrong: CS3 (DSCP 24) is typically used for call signaling (SIP), not audio media.',
                  'Wrong: AF41 (DSCP 34) is standard for interactive video streams.',
                  'Wrong: Best Effort (DSCP 0) receives zero queue priority and drops under congestion.'
                ],
                source: 'Cisco Collaboration System QoS SRND'
              },
              {
                prompt: 'What mechanism in Cisco Unified Communications Manager prevents WAN links from becoming oversubscribed with voice calls, preventing voice quality degradation?',
                options: [
                  'Location-based Call Admission Control (CAC)',
                  'Dynamic Host Configuration Protocol (DHCP) option 150',
                  'Media Resource Group List (MRGL)',
                  'Cisco Unified Real-Time Monitoring Tool (RTMT)'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Location-based CAC in CUCM tracks bandwidth usage across configured locations and links. If a new call exceeds available bandwidth, CAC rejects the call or triggers Automated Alternate Routing (AAR) over the PSTN.',
                optionReasons: [
                  'Correct: Call Admission Control (CAC) limits simultaneous calls across constrained WAN paths.',
                  'Wrong: Option 150 supplies TFTP server addresses to IP phones.',
                  'Wrong: MRGLs control media resource allocation (transcoders, conference bridges).',
                  'Wrong: RTMT is an administrative monitoring tool, not an in-path admission controller.'
                ],
                source: 'CUCM System Configuration Guide: Call Admission Control'
              },
              {
                prompt: 'In Cisco IOS-XE Modular QoS CLI (MQC), which queuing command must be configured under a policy-map class to provide strict low-latency priority service for voice traffic?',
                options: [
                  'priority <bandwidth-value>',
                  'bandwidth percent 20',
                  'fair-queue',
                  'random-detect'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'The `priority` command implements Low Latency Queuing (LLQ), giving the matching traffic class strict priority ahead of other queues to minimize latency and jitter.',
                optionReasons: [
                  'Correct: The priority command places traffic in the LLQ strict priority queue.',
                  'Wrong: The bandwidth command provides minimum guaranteed bandwidth without strict latency prioritization.',
                  'Wrong: fair-queue provides weighted fair distribution, not strict priority.',
                  'Wrong: random-detect enables WRED, which drops TCP packets to avoid congestion.'
                ],
                source: 'Cisco IOS-XE Quality of Service Configuration Guide'
              },
              {
                prompt: 'What occurs when a voice call is placed across a WAN link where Location-based CAC bandwidth is exhausted, and Automated Alternate Routing (AAR) is enabled in CUCM?',
                options: [
                  'The call is transparently rerouted through the public switched telephone network (PSTN) using the destination external phone number mask.',
                  'The call is placed on indefinite hold until bandwidth becomes available.',
                  'The caller receives a fast-busy tone immediately.',
                  'The call connects with audio quality throttled to 4 kbps.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'When CAC bandwidth is exhausted and AAR is configured, CUCM dynamically reroutes the call over the PSTN gateway using the called party\'s external number mask, ensuring the user call succeeds.',
                optionReasons: [
                  'Correct: AAR automatically diverts CAC-blocked calls to the PSTN without user intervention.',
                  'Wrong: CUCM does not queue voice calls on indefinite hold during bandwidth exhaustion.',
                  'Wrong: A fast-busy tone occurs only if AAR is disabled or misconfigured.',
                  'Wrong: Audio quality is not dynamically degraded below the configured codec rate.'
                ],
                source: 'CUCM Automated Alternate Routing Guide'
              }
            ]
          }
        ]
      }
    ]
  },
  'ccie-dc-ccie-dc': {
    file: 'ccie-dc-ccie-dc.json',
    exam: 'CCIE-DC',
    slug: 'ccie-dc-ccie-dc',
    published: 1,
    source: 'authored',
    title: 'CCIE Data Center: Modern Fabric Architecture & Storage',
    summary: 'Expert-level data center fabrics, VXLAN EVPN, Cisco ACI policy models, Nexus 9000 switches, and Fibre Channel / FCoE SANs.',
    description: 'An expert-level certification curriculum for data center network architects. Covers spine-leaf fabric design, BGP EVPN control planes, VXLAN data planes, Cisco Application Centric Infrastructure (ACI), Tenant policy contracts, and Unified Fabric storage networks.',
    position: 17,
    modules: [
      {
        title: 'Data Center Fabric Architecture & VXLAN EVPN',
        summary: 'Spine-leaf topologies, BGP EVPN control planes, and VXLAN encapsulation.',
        position: 0,
        lessons: [
          {
            title: 'Nexus 9000 VXLAN EVPN Fabric Design and Forwarding',
            position: 0,
            overview: 'Design and operate two-tier spine-leaf data center fabrics using MP-BGP EVPN and VXLAN encapsulation.',
            content: `## What this is\nVXLAN EVPN (RFC 7348 / RFC 8365) creates scalable Layer 2 and Layer 3 overlays over an arbitrary Layer 3 routed underlay (IP fabric). MP-BGP EVPN provides the control-plane protocol, eliminating flood-and-learn data-plane behavior.\n\n## Key concepts\n**VTEP (VXLAN Tunnel Endpoint):** Encapsulates Ethernet frames into UDP packets (port 4789).\n**BGP EVPN Route Types:**\n- Type 2: MAC/IP advertisement route.\n- Type 3: Inclusive Multicast Ethernet Tag route (for BUM traffic).\n- Type 5: IP prefix route (for routed subnets).`,
            est_minutes: 30,
            tasks: [
              'Configure an Anycast Gateway across leaf switches using SVI and distributed Anycast MAC',
              'Inspect BGP EVPN Route Type 2 and Type 5 advertisements on Nexus 9000',
              'Troubleshoot BUM traffic handling using ingress replication'
            ],
            source_key: 'CCIE-DC-d1s1',
            questions: [
              {
                prompt: 'In a Cisco Nexus 9000 VXLAN EVPN fabric, what is the role of an MP-BGP EVPN Route Type 2 advertisement?',
                options: [
                  'Advertising host MAC and IP address reachability learned by a leaf switch (VTEP).',
                  'Advertising external IP prefixes (default routes or summarized subnets).',
                  'Discovering other VTEPs for Broadcast, Unknown Unicast, and Multicast (BUM) ingress replication.',
                  'Negotiating underlying physical link speeds and duplex settings.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'In BGP EVPN (RFC 7432), Route Type 2 is the MAC/IP advertisement route. When a VTEP learns a host MAC and IP address, it advertises it to all peer VTEPs via a Type 2 route.',
                optionReasons: [
                  'Correct: Route Type 2 advertises host MAC and optional IP bindings for Layer 2/3 forwarding.',
                  'Wrong: Route Type 5 is the IP Prefix Route used for routed subnets and external routes.',
                  'Wrong: Route Type 3 (Inclusive Multicast Ethernet Tag route) handles BUM traffic replication.',
                  'Wrong: BGP EVPN does not negotiate physical link Layer 1 properties.'
                ],
                source: 'RFC 7432: BGP MPLS-Based Ethernet VPN'
              },
              {
                prompt: 'What technology allows virtual machines in a VXLAN EVPN fabric to use the same default gateway IP and MAC address regardless of which leaf switch they are connected to, enabling seamless vMotion?',
                options: [
                  'Distributed Anycast Gateway',
                  'Hot Standby Router Protocol (HSRP) classic',
                  'Virtual Router Redundancy Protocol (VRRP) with single master',
                  'Spanning Tree Protocol (STP) Root Bridge priority'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'A Distributed Anycast Gateway configures the exact same virtual IP address and Anycast MAC address on the SVIs of every leaf switch (VTEP) in the fabric, allowing VMs to migrate across racks without changing gateways.',
                optionReasons: [
                  'Correct: Distributed Anycast Gateways provide localized, active-active Layer 3 routing at every leaf.',
                  'Wrong: Traditional HSRP operates in active/standby and concentrates traffic to one physical switch.',
                  'Wrong: Single-master VRRP does not distribute active routing across all leaf switches.',
                  'Wrong: STP is disabled or blocked in the routed underlay of modern spine-leaf fabrics.'
                ],
                source: 'Cisco Nexus 9000 VXLAN EVPN Anycast Gateway Guide'
              },
              {
                prompt: 'Which standard UDP destination port is used by VXLAN packet encapsulation according to IANA and RFC 7348?',
                options: [
                  'UDP port 4789',
                  'UDP port 4500',
                  'TCP port 8080',
                  'UDP port 5060'
                ],
                correct: 0,
                difficulty: 1,
                explanation: 'RFC 7348 standardized UDP port 4789 as the destination port for VXLAN encapsulated packets.',
                optionReasons: [
                  'Correct: Port 4789 is the IANA-assigned UDP port for VXLAN.',
                  'Wrong: UDP port 4500 is used for NAT-Traversal in IPsec.',
                  'Wrong: TCP port 8080 is an alternative HTTP port.',
                  'Wrong: UDP port 5060 is used for SIP signaling.'
                ],
                source: 'RFC 7348: VXLAN'
              },
              {
                prompt: 'In a spine-leaf underlay network, what is the best practice routing design between leaf and spine switches?',
                options: [
                  'Point-to-point Layer 3 routed links running eBGP or OSPF/IS-IS with Equal-Cost Multi-Path (ECMP).',
                  'Layer 2 switched trunks running 802.1D Spanning Tree Protocol.',
                  'A single 100 Gbps token ring passing through all leaf switches.',
                  'Static routing with one default route pointing to a single spine switch.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Modern spine-leaf underlays use Layer 3 point-to-point routed links with an IGP (or eBGP) and ECMP across all available spine links to maximize non-blocking bandwidth and rapid convergence.',
                optionReasons: [
                  'Correct: Layer 3 routed underlays with ECMP eliminate Spanning Tree loops and utilize all links.',
                  'Wrong: Layer 2 switched trunks suffer from STP link blocking and slow convergence.',
                  'Wrong: Token ring is an obsolete legacy technology not used in modern data centers.',
                  'Wrong: Static routing to one spine creates a single point of failure and bottleneck.'
                ],
                source: 'Cisco Data Center Spine-and-Leaf Architecture Design'
              }
            ]
          },
          {
            title: 'Cisco ACI Policy Model and Storage Networking',
            position: 1,
            overview: 'Configure Cisco Application Centric Infrastructure (ACI) policy objects, Tenant contracts, and Fibre Channel SAN fabrics.',
            content: `## What this is\nCisco ACI is an application-guided SDN fabric managed by the Application Policy Infrastructure Controller (APIC). Networking and security policies are defined through a declarative object model consisting of Tenants, VRFs, Bridge Domains (BDs), and Endpoint Groups (EPGs).`,
            est_minutes: 25,
            tasks: [
              'Build a Cisco ACI Tenant with VRF, Bridge Domain and two EPGs',
              'Create a Contract with Filters to permit web-to-database communication',
              'Inspect Fibre Channel VSANs and zoning configuration on MDS 9000'
            ],
            source_key: 'CCIE-DC-d1s2',
            questions: [
              {
                prompt: 'In Cisco ACI, what object defines communication rules (filters and actions) between two Endpoint Groups (EPGs)?',
                options: [
                  'A Contract',
                  'An Access Control List (ACL)',
                  'A Spanning Tree Instance',
                  'A Route Map'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'In Cisco ACI, communication between EPGs is denied by default (whitelist model). A Contract containing Subjects and Filters must be provided by one EPG and consumed by another to permit communication.',
                optionReasons: [
                  'Correct: Contracts govern all inter-EPG communication in the ACI policy model.',
                  'Wrong: Traditional ACLs are rendered automatically by the APIC based on Contract definitions.',
                  'Wrong: Spanning Tree instances do not define security communication policies in ACI.',
                  'Wrong: Route Maps are used for routing protocol redistribution, not ACI policy contracts.'
                ],
                source: 'Cisco ACI Policy Model Guide'
              },
              {
                prompt: 'In a Fibre Channel SAN fabric, what feature partitions a physical SAN fabric into multiple logical fabrics, analogous to VLANs in Ethernet?',
                options: [
                  'VSAN (Virtual Storage Area Network)',
                  'LUN Masking',
                  'Fibre Channel Zone Set',
                  'FIP Snooping'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'A VSAN (Virtual SAN) isolates physical Fibre Channel fabrics into separate logical fabrics with independent fabric services, zone servers, and domain IDs, identical to VLANs in Ethernet.',
                optionReasons: [
                  'Correct: VSANs provide fabric-level logical isolation in Cisco MDS and Nexus SAN switches.',
                  'Wrong: LUN Masking is an authorization control on storage arrays restricting LUN access to specific host WWNs.',
                  'Wrong: Zone sets group zones within a VSAN, but do not create independent logical fabrics.',
                  'Wrong: FIP Snooping is an Ethernet switch feature for FCoE security.'
                ],
                source: 'Cisco MDS 9000 Series Fabric Configuration Guide'
              },
              {
                prompt: 'What is the function of a Bridge Domain (BD) in the Cisco ACI object hierarchy?',
                options: [
                  'A Layer 2 forwarding construct within a VRF that defines broadcast boundaries and can contain one or more subnets.',
                  'A physical cable connecting two spine switches.',
                  'An external BGP neighbor relationship configured on a border leaf.',
                  'A user account role granting read-only access to the APIC GUI.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'In ACI, a Bridge Domain (BD) represents a Layer 2 forwarding domain within a VRF. One or more IP subnets (gateways) can be configured on the Bridge Domain, and multiple EPGs can be bound to a single BD.',
                optionReasons: [
                  'Correct: A Bridge Domain defines Layer 2 broadcast containment and holds subnet IP addresses.',
                  'Wrong: Bridge domains are logical policy constructs, not physical cables.',
                  'Wrong: External routing relationships are defined under L3Out objects.',
                  'Wrong: User permissions are configured under AAA and Security Management.'
                ],
                source: 'Cisco ACI Architecture Guide'
              },
              {
                prompt: 'When connecting Cisco UCS Fabric Interconnects to an upstream Cisco ACI or Nexus network, which mode is recommended to avoid Spanning Tree topology issues?',
                options: [
                  'End-Host Mode (EHM)',
                  'Switch Mode',
                  'Bridge Mode',
                  'Hub Mode'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'UCS Fabric Interconnects should be operated in End-Host Mode (EHM). In EHM, the Fabric Interconnect appears to upstream switches as a server with multiple network cards, keeping Spanning Tree off the fabric links and utilizing all uplinks.',
                optionReasons: [
                  'Correct: End-Host Mode prevents STP loops and enables active-active pinning across uplinks.',
                  'Wrong: Switch Mode causes the FI to participate in STP, risking blocked ports and network instability.',
                  'Wrong: Bridge Mode is not a standard UCS operating mode.',
                  'Wrong: Hub Mode is not a supported UCS architecture.'
                ],
                source: 'Cisco UCS Network Connectivity Best Practices'
              }
            ]
          }
        ]
      }
    ]
  },
  'ccie-sec-ccie-sec': {
    file: 'ccie-sec-ccie-sec.json',
    exam: 'CCIE-SEC',
    slug: 'ccie-sec-ccie-sec',
    published: 1,
    source: 'authored',
    title: 'CCIE Security: Perimeter Defense & Identity Architecture',
    summary: 'Expert-level enterprise security, Cisco Secure Firewall (FTD/FMC), Cisco Identity Services Engine (ISE), 802.1X, TrustSec, and threat defense.',
    description: 'An expert-level certification curriculum for enterprise network security engineers. Covers next-generation firewall architectures with Cisco Secure Firewall (FTD), enterprise identity with Cisco ISE (802.1X, profiling, posture), TrustSec Security Group Tags (SGTs), and network threat analytics.',
    position: 18,
    modules: [
      {
        title: 'Perimeter Defense & Next-Generation Firewall',
        summary: 'Cisco Secure Firewall Threat Defense (FTD), FMC policy architectures, and VPN security.',
        position: 0,
        lessons: [
          {
            title: 'Cisco Secure Firewall FTD Snort 3 Engine and Policy Flow',
            position: 0,
            overview: 'Analyze packet processing order of operations in Cisco Secure Firewall (FTD) and configure Snort 3 deep packet inspection.',
            content: `## What this is\nCisco Secure Firewall Threat Defense (FTD) unifies stateful firewall filtering with the Snort 3 next-generation intrusion prevention engine (NGIPS), Application Visibility and Control (AVC), and SSL/TLS decryption.\n\n## Key concepts\n**FTD Packet Processing Order:**\n1. Ingress interface check\n2. DAQ (Data Acquisition) & Pre-filter policy\n3. Routing lookup\n4. Connection lookup / Stateful inspection\n5. Access Control Policy (ACP)\n6. Snort 3 inspection (IPS, File/Malware, AVC)`,
            est_minutes: 30,
            tasks: [
              'Examine packet-tracer on Cisco FTD to evaluate access control policy matching',
              'Configure a Snort 3 IPS rule with inline drop action in FMC',
              'Configure an SSL Decryption Policy for outbound HTTPS traffic'
            ],
            source_key: 'CCIE-SEC-d1s1',
            questions: [
              {
                prompt: 'In Cisco Secure Firewall Threat Defense (FTD), which policy is evaluated earliest in the packet processing flow to allow fast-path bypassing of resource-intensive Snort inspection for trusted high-bandwidth backups?',
                options: [
                  'Pre-Filter Policy',
                  'Access Control Policy',
                  'Identity Policy',
                  'Intrusion Policy'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'The Pre-Filter Policy is processed at the outer Layer 3/Layer 4 level before the connection is handed over to the Snort 3 inspection engine. A fast-path rule in the Pre-Filter policy bypasses deeper inspection entirely.',
                optionReasons: [
                  'Correct: Pre-Filter fast-path rules bypass deep packet inspection to optimize hardware performance.',
                  'Wrong: Access Control Policies are evaluated after pre-filtering and involve Snort inspection.',
                  'Wrong: Identity policies associate users with IP addresses during deep inspection.',
                  'Wrong: Intrusion policies are evaluated inside the Snort engine.'
                ],
                source: 'Cisco Secure Firewall Threat Defense Order of Operations'
              },
              {
                prompt: 'When deploying SSL/TLS decryption on Cisco Secure Firewall to inspect encrypted HTTPS traffic for malware, which certificate must be deployed onto all client endpoints to prevent untrusted certificate browser warnings?',
                options: [
                  'The internal Certificate Authority (CA) root or intermediate certificate that was imported into FMC as the Resign Authority.',
                  'The public SSL certificate of every website visited on the internet.',
                  'A self-signed certificate generated on each individual client workstation.',
                  'The Cisco FMC administrative web interface server certificate.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'When performing forward-proxy TLS inspection, FTD intercepts client TLS handshakes and re-signs external certificates on the fly using its Resign CA. Endpoints must trust this CA certificate in their local trust store.',
                optionReasons: [
                  'Correct: Clients must trust the Resign Authority CA in their trusted root store to validate re-signed connections.',
                  'Wrong: Client endpoints cannot store private keys of every internet website.',
                  'Wrong: Workstation self-signed certs do not validate firewall-intercepted TLS sessions.',
                  'Wrong: The FMC management GUI cert is unrelated to data plane TLS decryption.'
                ],
                source: 'Cisco Secure Firewall SSL Decryption Best Practices'
              },
              {
                prompt: 'Which CLI command on a Cisco Secure Firewall (FTD) appliance simulates packet traversal through all firewall engines and policies without sending real network traffic?',
                options: [
                  'packet-tracer',
                  'ping -s 1500',
                  'show capture',
                  'system support firewall-engine-debug'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'The `packet-tracer` command simulates a packet entering an interface and details each phase of processing (pre-filter, route, NAT, access-list, Snort, drop/allow) with root-cause explanations.',
                optionReasons: [
                  'Correct: packet-tracer is the definitive troubleshooting tool for policy simulation on Cisco firewalls.',
                  'Wrong: ping tests live basic ICMP reachability.',
                  'Wrong: show capture displays raw packets captured in a live buffer.',
                  'Wrong: firewall-engine-debug displays live internal process tracing.'
                ],
                source: 'Cisco FTD packet-tracer Command Reference'
              },
              {
                prompt: 'An administrator needs to implement an IPsec Site-to-Site VPN with high availability between two dual-homed data centers using Cisco FTD. What is the recommended routing protocol to achieve dynamic failover across redundant tunnels?',
                options: [
                  'BGP over Route-Based VTI (Virtual Tunnel Interfaces)',
                  'Policy-Based Crypto Map VPN with RIPv1',
                  'Static host routes pointing to the loopback address of the ISP router',
                  'EGP (Exterior Gateway Protocol) over GRE'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Route-Based VPNs with Virtual Tunnel Interfaces (VTIs) running BGP allow dynamic route learning, ECMP, and rapid failover without the complex ACLs required by legacy policy-based crypto maps.',
                optionReasons: [
                  'Correct: Route-Based VTI with BGP is the modern enterprise standard for dynamic, resilient IPsec VPNs.',
                  'Wrong: Policy-based crypto maps lack virtual interfaces and cannot dynamically run modern routing protocols.',
                  'Wrong: Static routes do not provide dynamic peer failure detection without IP SLA.',
                  'Wrong: EGP was deprecated decades ago and replaced by BGP.'
                ],
                source: 'Cisco FTD Route-Based VPN with BGP Guide'
              }
            ]
          },
          {
            title: 'Cisco ISE 802.1X, Profiling, Posture and TrustSec Architecture',
            position: 1,
            overview: 'Deploy Zero-Trust network access using Cisco Identity Services Engine (ISE), 802.1X RADIUS authentication, and Security Group Tags (SGTs).',
            content: `## What this is\nCisco Identity Services Engine (ISE) is the central policy server for Zero Trust Network Access (ZTNA). It authenticates users and devices (802.1X / MAB), postures endpoints for compliance, and segments traffic using Cisco TrustSec Security Group Tags (SGTs).`,
            est_minutes: 25,
            tasks: [
              'Configure 802.1X EAP-TLS authentication for corporate domain workstations in ISE',
              'Configure MAC Authentication Bypass (MAB) with profiling for printers and IoT',
              'Define a Security Group Tag (SGT) and enforce policy on an egress switch matrix'
            ],
            source_key: 'CCIE-SEC-d1s2',
            questions: [
              {
                prompt: 'Which 802.1X Extensible Authentication Protocol (EAP) method is considered the most secure because it requires mutual certificate validation on both the client (supplicant) and the authentication server (ISE)?',
                options: [
                  'EAP-TLS',
                  'EAP-MD5',
                  'PEAP-MSCHAPv2',
                  'LEAP'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'EAP-TLS (RFC 5216) uses PKI certificates on both the client and the authentication server, eliminating password-based vulnerabilities like dictionary attacks.',
                optionReasons: [
                  'Correct: EAP-TLS provides mutual cryptographic authentication using certificates.',
                  'Wrong: EAP-MD5 is deprecated, insecure, and only provides one-way authentication without encryption.',
                  'Wrong: PEAP-MSCHAPv2 validates server certificates but relies on passwords for the client, vulnerable to relay attacks.',
                  'Wrong: Cisco LEAP is legacy and susceptible to offline dictionary attacks.'
                ],
                source: 'RFC 5216: The EAP-TLS Authentication Protocol'
              },
              {
                prompt: 'In Cisco TrustSec, how does Security Group Tagging (SGT) fundamentally simplify network segmentation compared to traditional IP-based Access Control Lists?',
                options: [
                  'SGTs assign a 16-bit numeric tag representing role/identity directly into the Ethernet frame header (CMD), allowing egress switches to enforce policies without maintaining dynamic IP lists.',
                  'SGTs require that every switch port be manually configured with an encrypted SSL tunnel to the client.',
                  'SGTs replace TCP and UDP with a proprietary Cisco transport layer.',
                  'SGTs automatically disable all wireless connections when an endpoint connects to an Ethernet jack.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'TrustSec tags traffic with a Security Group Tag (SGT) at ingress. Egress switches enforce access using a Security Group ACL (SGACL) based on source SGT and destination SGT, completely independent of IP addressing topology.',
                optionReasons: [
                  'Correct: SGTs decouple security policy from IP addresses and network topologies.',
                  'Wrong: SGTs do not require individual switch-to-client SSL tunnels.',
                  'Wrong: SGTs run in standard Ethernet frames and do not replace TCP/UDP.',
                  'Wrong: SGTs are security tags, not physical media-switching controllers.'
                ],
                source: 'Cisco TrustSec Architecture Guide'
              },
              {
                prompt: 'When non-802.1X devices (such as IP cameras, badge readers, and printers) connect to an authenticated enterprise switch port, which fallback authentication mechanism should be configured?',
                options: [
                  'MAC Authentication Bypass (MAB)',
                  'WebAuth with captive portal prompts for human credentials',
                  'Kerberos ticket forwarding over HTTP',
                  'Anonymous guest VLAN access without logging'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'MAC Authentication Bypass (MAB) uses the endpoint\'s physical MAC address as both username and password in a RADIUS Access-Request to ISE when 802.1X times out.',
                optionReasons: [
                  'Correct: MAB allows non-supplicant IoT devices to be authenticated and profiled based on MAC and telemetry.',
                  'Wrong: Headless IoT devices cannot interact with a WebAuth browser portal.',
                  'Wrong: Headless printers do not run Kerberos ticket-granting agents.',
                  'Wrong: Anonymous access without authentication violates enterprise compliance.'
                ],
                source: 'Cisco ISE Network Access Control Guide'
              },
              {
                prompt: 'Which protocol is used by Cisco Identity Services Engine (ISE) to propagate SGT-to-IP address bindings to firewalls and switches across networks that do not support inline hardware SGT tagging?',
                options: [
                  'SXP (Security Group Tag Exchange Protocol)',
                  'SNMPv2c',
                  'RIPv2',
                  'CDP (Cisco Discovery Protocol)'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'SXP (Security Group Tag Exchange Protocol, RFC 8301) runs over TCP port 64999 to transport IP-to-SGT mappings between ISE, routers, switches, and firewalls across non-TrustSec clouds.',
                optionReasons: [
                  'Correct: SXP shares IP-to-SGT bindings over TCP connections across legacy network segments.',
                  'Wrong: SNMPv2c is a legacy network management protocol with no SGT distribution function.',
                  'Wrong: RIPv2 is an old distance-vector routing protocol.',
                  'Wrong: CDP operates only between directly connected Layer 2 neighbors.'
                ],
                source: 'RFC 8301: Security Group Tag Exchange Protocol (SXP)'
              }
            ]
          }
        ]
      }
    ]
  },
  'ccie-sp-ccie-sp': {
    file: 'ccie-sp-ccie-sp.json',
    exam: 'CCIE-SP',
    slug: 'ccie-sp-ccie-sp',
    published: 1,
    source: 'authored',
    title: 'CCIE Service Provider: Next-Gen Core & Segment Routing',
    summary: 'Expert-level service provider architectures, Segment Routing (SR-MPLS / SRv6), BGP EVPN, L3VPN/L2VPN, and PCE-based traffic engineering.',
    description: 'An expert-level certification curriculum for service provider network architects. Covers core routing convergence, Segment Routing (SR-MPLS and SRv6), BGP EVPN services, Layer 3 VPNs, EVPN-VPWS, Path Computation Element (PCE) traffic steering, and carrier QoS.',
    position: 20,
    modules: [
      {
        title: 'Core Routing & Segment Routing Architecture',
        summary: 'Segment Routing (SR-MPLS, SRv6), Prefix/Adjacency SIDs, and MP-BGP core convergence.',
        position: 0,
        lessons: [
          {
            title: 'Segment Routing Architecture: SR-MPLS and SRv6',
            position: 0,
            overview: 'Design modern source-routed service provider backbones using Segment Routing MPLS and IPv6 Segment Routing (SRv6).',
            content: `## What this is\nSegment Routing (RFC 8402) is a source-routing paradigm that eliminates LDP and RSVP-TE signaling protocols. The ingress router encodes the forwarding path into a packet header as an ordered list of segments (SIDs).\n\n## Key concepts\n**SR-MPLS:** Segments are represented by standard 20-bit MPLS labels.\n**SRv6:** Segments are represented by 128-bit IPv6 addresses encoded in the Segment Routing Header (SRH).\n**Segment Types:**\n- Prefix-SID: Globally unique identifier for an IGP node.\n- Adjacency-SID: Locally significant identifier for a specific physical link.`,
            est_minutes: 30,
            tasks: [
              'Configure Segment Routing on Cisco IOS-XR using IS-IS extensions',
              'Inspect Prefix-SIDs and Adjacency-SIDs in the MPLS forwarding table (FIB)',
              'Configure Topology Independent Loop-Free Alternate (TI-LFA) fast reroute (<50ms)'
            ],
            source_key: 'CCIE-SP-d1s1',
            questions: [
              {
                prompt: 'What is the primary architectural advantage of Segment Routing (SR-MPLS) over traditional RSVP-TE for traffic engineering in a service provider core?',
                options: [
                  'Segment Routing eliminates the need for midpoint routers to maintain per-flow state, storing the entire path in the packet header at the ingress node.',
                  'Segment Routing encrypts all payload traffic with quantum-safe algorithms by default.',
                  'Segment Routing removes the requirement for an underlying Interior Gateway Protocol (IGP).',
                  'Segment Routing requires that all customer premises equipment (CPE) run BGP EVPN.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'RSVP-TE requires every transit router along the path to maintain soft-state signaling reservations, causing massive scaling bottlenecks. Segment Routing encodes the path into the packet header at ingress, keeping the core stateless.',
                optionReasons: [
                  'Correct: Segment Routing is source-routed and stateless in the core, dramatically improving scalability.',
                  'Wrong: SR-MPLS uses standard MPLS label encapsulation and does not provide native encryption.',
                  'Wrong: Segment Routing relies directly on IS-IS or OSPF extensions to distribute SIDs.',
                  'Wrong: Customer CPEs do not participate in core Segment Routing forwarding decisions.'
                ],
                source: 'RFC 8402: Segment Routing Architecture'
              },
              {
                prompt: 'In Segment Routing, what is the difference between a Prefix-SID and an Adjacency-SID?',
                options: [
                  'A Prefix-SID is globally unique across the entire SR domain and represents a node loopback, whereas an Adjacency-SID is locally significant and represents a specific physical link.',
                  'A Prefix-SID is used only for multicast, whereas an Adjacency-SID is used only for IPv4 unicast.',
                  'A Prefix-SID is negotiated over HTTP, whereas an Adjacency-SID is distributed via DNS.',
                  'A Prefix-SID requires LDP, whereas an Adjacency-SID requires RSVP.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'A Prefix-SID is globally unique within the Segment Routing Global Block (SRGB) and instructs nodes to forward via the shortest path to that prefix. An Adjacency-SID is locally allocated by a router to identify a specific egress adjacency.',
                optionReasons: [
                  'Correct: Prefix-SIDs are global shortest-path node identifiers; Adjacency-SIDs are local link identifiers.',
                  'Wrong: Both SID types support standard unicast forwarding.',
                  'Wrong: SIDs are distributed natively via IGP extensions (IS-IS/OSPF), not HTTP or DNS.',
                  'Wrong: Segment Routing completely replaces LDP and RSVP.'
                ],
                source: 'Cisco IOS-XR Segment Routing Configuration Guide'
              },
              {
                prompt: 'Which Fast Reroute (FRR) technology in Segment Routing guarantees 100% path protection coverage with sub-50ms failover time in any network topology without manual tuning?',
                options: [
                  'Topology Independent Loop-Free Alternate (TI-LFA)',
                  'Classic LFA (RFC 5286)',
                  'Remote LFA (rLFA)',
                  'Spanning Tree UplinkFast'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'TI-LFA calculates post-convergence backup paths along the expected shortest path after link failure. Using Segment Routing, it can enforce non-shortest path traversal to guarantee 100% protection in any topology within 50ms.',
                optionReasons: [
                  'Correct: TI-LFA provides 100% FRR coverage in all topologies by utilizing SR path segments.',
                  'Wrong: Classic LFA fails in many symmetric topologies where no neighbor provides a loop-free path.',
                  'Wrong: Remote LFA improves coverage over classic LFA but still cannot guarantee 100% coverage.',
                  'Wrong: UplinkFast is a legacy Layer 2 Spanning Tree feature, not an MPLS/IP routing technology.'
                ],
                source: 'Cisco TI-LFA Implementation & Architecture Guide'
              },
              {
                prompt: 'In SRv6 (Segment Routing over IPv6), how are segment identifiers (SIDs) encoded and transported across the network?',
                options: [
                  'As 128-bit IPv6 addresses in the Routing Extension Header known as the Segment Routing Header (SRH).',
                  'As 20-bit MPLS labels prepended to the Ethernet payload.',
                  'Inside HTTP cookies exchanged during initial TLS negotiation.',
                  'In the Type of Service (ToS) byte of the standard IPv4 header.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'SRv6 (RFC 8754) uses standard 128-bit IPv6 addresses to represent SIDs. Multiple SIDs are stacked inside the IPv6 Segment Routing Header (SRH, Routing Type 4).',
                optionReasons: [
                  'Correct: SRv6 encodes SIDs as IPv6 addresses within the IPv6 Segment Routing Header.',
                  'Wrong: 20-bit labels are used in SR-MPLS, not SRv6.',
                  'Wrong: HTTP cookies are application-layer web constructs, not network-layer routing headers.',
                  'Wrong: The IPv4 ToS byte carries QoS/DiffServ information, not 128-bit segment identifiers.'
                ],
                source: 'RFC 8754: IPv6 Segment Routing Header (SRH)'
              }
            ]
          },
          {
            title: 'Carrier Ethernet, EVPN Services and Path Computation Element (PCE)',
            position: 1,
            overview: 'Deliver BGP EVPN carrier services (L3VPN, EVPN-VPWS) and compute dynamic SLA-aware paths using a centralized Path Computation Element (PCE).',
            content: `## What this is\nBGP EVPN standardizes carrier Ethernet and IP VPN services across multi-vendor service provider networks. Path Computation Element (PCE / Cisco SR-PCE) calculates constrained traffic-engineering paths based on bandwidth, latency, and optical SRLG constraints.`,
            est_minutes: 25,
            tasks: [
              'Configure BGP EVPN for Layer 3 VPN services on Cisco IOS-XR',
              'Configure a Path Computation Client (PCC) pointing to a centralized Cisco SR-PCE',
              'Verify SR policy binding SIDs and latency-constrained path steering'
            ],
            source_key: 'CCIE-SP-d1s2',
            questions: [
              {
                prompt: 'What protocol is used between a Path Computation Client (PCC, such as an edge router) and a Path Computation Element (PCE) to report network state and request constrained traffic-engineered paths?',
                options: [
                  'PCEP (Path Computation Element Communication Protocol)',
                  'RADIUS',
                  'TFTP',
                  'NetFlow v5'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'PCEP (RFC 5440) is the standardized TCP-based protocol (port 4189) used for communication between routers acting as PCCs and centralized controllers acting as PCEs.',
                optionReasons: [
                  'Correct: PCEP allows routers to request and receive optimized paths from a centralized PCE.',
                  'Wrong: RADIUS handles AAA user authentication, not traffic engineering.',
                  'Wrong: TFTP is an unauthenticated file transfer protocol.',
                  'Wrong: NetFlow v5 reports traffic volume statistics for accounting.'
                ],
                source: 'RFC 5440: Path Computation Element Communication Protocol (PCEP)'
              },
              {
                prompt: 'In BGP EVPN, what is the advantage of EVPN-VPWS (Virtual Private Wire Service) over legacy Point-to-Point Pseudowires (Martini draft / RFC 4447)?',
                options: [
                  'EVPN-VPWS leverages MP-BGP for single-protocol control-plane signaling and supports active-active multi-homing to customer edges.',
                  'EVPN-VPWS requires static manual configuration of every intermediate transit router.',
                  'EVPN-VPWS eliminates the need for customer IP addressing.',
                  'EVPN-VPWS forces all customer traffic through an unencrypted public web portal.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'EVPN-VPWS replaces targeted LDP signaling with standard MP-BGP and natively supports all-active multi-homing with per-flow load balancing across dual-homed customer connections.',
                optionReasons: [
                  'Correct: EVPN-VPWS provides standardized BGP signaling and active-active multi-homing.',
                  'Wrong: EVPN-VPWS eliminates manual transit configuration through BGP route propagation.',
                  'Wrong: Customer IP addressing is unaffected by Layer 2 pseudowire transport.',
                  'Wrong: EVPN-VPWS is an encrypted or private core transport service, not a public web portal.'
                ],
                source: 'RFC 8214: Virtual Private Wire Service Support in BGP EVPN'
              },
              {
                prompt: 'What is a Shared Risk Link Group (SRLG) in optical and service provider traffic engineering?',
                options: [
                  'A designation indicating that a set of physical links share common optical fiber infrastructure or conduit and could fail simultaneously.',
                  'A group of network engineers who share on-call pager duty.',
                  'A software license agreement shared among multiple cloud providers.',
                  'A BGP community that drops packets during business hours.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'In optical and network routing, an SRLG identifies links that share a common physical vulnerability (e.g. sharing the same underground conduit or bridge crossing). Path computation algorithms avoid routing backup paths over links sharing the same SRLG.',
                optionReasons: [
                  'Correct: SRLGs prevent primary and backup paths from traversing the same physical fiber path.',
                  'Wrong: SRLGs are network topology attributes, not staff scheduling groups.',
                  'Wrong: SRLGs are unrelated to software licensing.',
                  'Wrong: SRLGs do not arbitrarily drop traffic based on time of day.'
                ],
                source: 'RFC 4202: Generalized Multi-Protocol Label Switching (GMPLS) Routing'
              },
              {
                prompt: 'How does an ingress router steer customer traffic into a specific Segment Routing Traffic Engineering (SR-TE) policy on Cisco IOS-XR?',
                options: [
                  'By matching a BGP Color Extended Community on customer routes or using automated steering via Binding SIDs (BSID).',
                  'By modifying the customer Ethernet source MAC address in hardware.',
                  'By transmitting ICMP Redirect packets to the customer workstation.',
                  'By restarting the BGP process on all core routers.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Traffic is steered into SR-TE policies dynamically by matching BGP color communities attached to service prefixes (Color-Based Steering) or by steering into a statically assigned Binding SID (BSID).',
                optionReasons: [
                  'Correct: BGP Color extended communities and Binding SIDs are the primary methods for automated SR policy steering.',
                  'Wrong: Modifying customer source MAC addresses does not steer traffic into core MPLS policies.',
                  'Wrong: ICMP redirects are local host routing hints, not service provider core steering tools.',
                  'Wrong: BGP process restarts cause major network outages, not policy steering.'
                ],
                source: 'Cisco IOS-XR Segment Routing Traffic Engineering Guide'
              }
            ]
          }
        ]
      }
    ]
  }
};
