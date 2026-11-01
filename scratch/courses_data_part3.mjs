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
                prompt: 'A network engineer needs to push a BGP configuration to an IOS-XE router via NETCONF and ensure the device automatically reverts if connectivity drops within five minutes. Which NETCONF operation should be executed?',
                options: [
                  'Issue a candidate commit with confirmed and confirm-timeout set to 300 seconds.',
                  'Issue an edit-config directly to running followed by a delayed system reboot rpc.',
                  'Issue an edit-config to candidate followed by an unconfirmed startup save action.',
                  'Issue a lock operation on running followed by an asynchronous timer reset payload.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'NETCONF RFC 6241 defines the :confirmed-commit capability. A <commit> RPC with <confirmed/> and <confirm-timeout> automatically rolls back the candidate datastore to the previous running state if a confirming commit is not received before the timer expires.',
                optionReasons: [
                  'Correct: Confirmed commit (RFC 6241) provides an atomic rollback timer if unconfirmed.',
                  'Wrong: Direct edits to running take effect immediately without native rollback timers.',
                  'Wrong: Unconfirmed candidate commits do not automatically revert upon loss of session.',
                  'Wrong: Datastore locks prevent concurrent edits but do not provide auto-rollback timers.'
                ],
                source: 'RFC 6241: Network Configuration Protocol (NETCONF)'
              },
              {
                prompt: 'When modifying an existing configuration resource on a Cisco Catalyst switch via RESTCONF, what is the key functional difference between the HTTP PUT and PATCH methods?',
                options: [
                  'PUT replaces the targeted resource; PATCH merges modifications into the resource.',
                  'PUT appends child entries to lists; PATCH creates brand new top-level containers.',
                  'PUT validates candidate datastores; PATCH copies configurations into startup ram.',
                  'PUT requires client certificate auth; PATCH accepts token bearer headers without.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'In RESTCONF (RFC 8040), PUT creates or completely replaces the targeted data resource with the representation in the request payload. PATCH performs a merge or delta update, modifying only the attributes supplied in the request body.',
                optionReasons: [
                  'Correct: Under RFC 8040, PUT completely replaces the target node, while PATCH applies delta merges.',
                  'Wrong: POST is used for creating new list entries; PUT replaces existing target resources.',
                  'Wrong: Neither PUT nor PATCH maps to candidate validation; both target configuration datastores.',
                  'Wrong: Both HTTP methods use the exact same TLS authentication and authorization policies.'
                ],
                source: 'RFC 8040: RESTCONF Protocol'
              },
              {
                prompt: 'An enterprise is deploying model-driven telemetry to monitor WAN edge routers. Which architectural pattern allows the edge routers to autonomously initiate outbound TCP/gRPC sessions to centralized collectors?',
                options: [
                  'Dial-out telemetry over gRPC or TCP transport sockets',
                  'Dial-in telemetry over periodic SNMPv3 inform queries',
                  'NETCONF periodic polling over bidirectional SSH links',
                  'RESTCONF periodic polling over inbound HTTPS requests'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'In Dial-Out streaming telemetry, the network device initiates the transport session (typically gRPC/TCP) towards the telemetry collector, scaling far better across thousands of devices than centralized polling.',
                optionReasons: [
                  'Correct: Dial-out telemetry has the router open outbound streaming connections to collectors.',
                  'Wrong: Dial-in patterns require collectors to connect in, and SNMP is not model-driven.',
                  'Wrong: Inbound NETCONF polling places connection overhead on centralized collectors.',
                  'Wrong: Inbound RESTCONF GET requests represent polling, not streaming telemetry.'
                ],
                source: 'RFC 8639: Subscription to YANG Notifications'
              },
              {
                prompt: 'Which industry-standard data modeling language provides the underlying schema definitions for both NETCONF and RESTCONF datastores on modern Cisco network devices?',
                options: [
                  'YANG data modeling language (RFC 7950)',
                  'YAML serialization format specification',
                  'JSON schema validation definitions v4',
                  'Protocol Buffers interface descriptors'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'YANG (RFC 7950) is the standard data modeling language developed by the IETF to model configuration and operational state data for NETCONF and RESTCONF.',
                optionReasons: [
                  'Correct: YANG (RFC 7950) is the schema language for NETCONF and RESTCONF datastores.',
                  'Wrong: YAML is a human-readable serialization format, not the underlying schema language.',
                  'Wrong: JSON is an encoding format; YANG is the schema modeling language.',
                  'Wrong: Protocol Buffers can be an encoding format for gRPC, but YANG defines the network model.'
                ],
                source: 'RFC 7950: The YANG 1.1 Data Modeling Language'
              }
            ]
          },
          {
            title: 'Enterprise Controller Automation & Test-Driven Development',
            position: 1,
            overview: 'Automate campus and WAN infrastructure using Cisco Catalyst Center, SD-WAN vManage REST APIs, and pyATS test frameworks.',
            content: `## What this is\nController-based architectures expose comprehensive REST APIs for intent-based networking. Cisco Catalyst Center provides campus automation, while vManage orchestrates SD-WAN policies. pyATS and Genie enable continuous automated testing and post-change state validation.\n\n## What you will be able to do\n- Authenticate to Catalyst Center and vManage REST APIs to retrieve device inventory and health\n- Execute pyATS test suites to parse and validate network operational state before and after changes\n- Automate compliance checks against routing tables, interface counters, and BGP peering sessions\n- Integrate network test assertions into CI/CD pipelines for zero-defect change management`,
            est_minutes: 35,
            tasks: [
              'Generate an authentication token against Catalyst Center /dna/system/api/v1/auth/token',
              'Query device inventory from SD-WAN vManage via /dataservice/device',
              'Execute a pyATS Genie parser to compare BGP neighbor states before and after maintenance'
            ],
            source_key: 'CCIE-AUTO-d1s2',
            questions: [
              {
                prompt: 'When interacting programmatically with the Cisco Catalyst Center REST API, what is the standard authentication workflow required before making operational API calls?',
                options: [
                  'POST credentials to /dna/system/api/v1/auth/token and supply the token in X-Auth-Token.',
                  'Include basic auth user and password credentials as parameters in the URI query string.',
                  'Embed an asymmetric SSH RSA private key inside each HTTP request cookie authorization.',
                  'Request an OAuth2 authorization ticket from an external cloud identity broker endpoint.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Cisco Catalyst Center requires clients to authenticate against /dna/system/api/v1/auth/token using HTTP Basic Auth, which returns a session token used in the X-Auth-Token header for subsequent requests.',
                optionReasons: [
                  'Correct: Catalyst Center returns a temporary token via /auth/token passed in X-Auth-Token.',
                  'Wrong: Passing basic auth credentials in URL parameters violates REST security best practices.',
                  'Wrong: SSH private keys are not embedded into HTTP cookie headers for REST API authentication.',
                  'Wrong: Catalyst Center generates native platform session tokens via its internal auth endpoint.'
                ],
                source: 'Cisco Catalyst Center REST API Documentation'
              },
              {
                prompt: 'Within the Cisco pyATS and Genie automated testing framework, what is the primary role performed by the Genie parsers?',
                options: [
                  'Converting unstructured CLI command output into structured Python dictionaries',
                  'Flashing bootloader firmware binaries onto physical switches over TFTP sockets',
                  'Simulating wireless radio frequency signal propagation across campus floorplans',
                  'Injecting synthetic denial of service packets into hardware interface buffers'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Genie parsers take unstructured ASCII text from CLI commands (e.g. show ip interface brief) and transform it into standardized, key-value Python data structures for automated assertions.',
                optionReasons: [
                  'Correct: Genie parsers normalize raw show-command strings into structured JSON/dict objects.',
                  'Wrong: Firmware flashing is handled by image management workflows, not Genie parsers.',
                  'Wrong: RF simulation is performed by site survey tools like Cisco Prime or Cisco DNA Spaces.',
                  'Wrong: Traffic generation is handled by specialized traffic generators (e.g. TRex), not Genie.'
                ],
                source: 'Cisco pyATS / Genie Framework Architecture'
              },
              {
                prompt: 'In a Cisco SD-WAN automation script using the vManage REST API, which API endpoint retrieves the real-time operational status and inventory of all managed edge devices?',
                options: [
                  '/dataservice/device',
                  '/dataservice/system',
                  '/dataservice/status',
                  '/dataservice/tunnel'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'The Cisco vManage endpoint /dataservice/device returns a JSON list of all fabric devices (vSmart, vBond, vManage, and WAN Edges) along with their reachability, system IP, and software version.',
                optionReasons: [
                  'Correct: /dataservice/device returns inventory and reachability for all SD-WAN nodes.',
                  'Wrong: /dataservice/system provides vManage host configuration rather than device inventory.',
                  'Wrong: /dataservice/status is not a valid root inventory endpoint in the vManage schema.',
                  'Wrong: /dataservice/tunnel provides control and data plane tunnel statistics, not inventory.'
                ],
                source: 'Cisco Catalyst SD-WAN vManage REST API Reference'
              },
              {
                prompt: 'An automation engineer wants to verify that zero routing regressions occurred after a software maintenance update. Which pyATS Genie workflow should be used?',
                options: [
                  'Run genie learn bgp before and after the change, then compare snapshots using genie diff',
                  'Ping public DNS loopbacks continuously from every switch console during the maintenance',
                  'Capture raw packet traces across all transit interfaces and store them on a file share',
                  'Trigger a synchronized reload on every distribution switch to rebuild routing tables'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'The pyATS Genie framework provides genie learn to take a structured operational snapshot (such as bgp, ospf, interface) before and after changes. genie diff then compares the two snapshots and flags discrepancies.',
                optionReasons: [
                  'Correct: genie learn captures operational states and genie diff isolates state deviations.',
                  'Wrong: Ping tests verify basic reachability but miss subtle routing topology and prefix shifts.',
                  'Wrong: Raw packet captures generate vast unindexed data without automated state validation.',
                  'Wrong: Reloading switches causes network outages and does not validate state consistency.'
                ],
                source: 'Cisco pyATS Genie CLI & Library Guide'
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
    title: 'CCIE Collaboration: Core Collaboration Architecture & Edge Services',
    summary: 'Expert-level unified communications, SIP signaling, Cisco Unified Border Element (CUBE), QoS, and secure remote collaboration edge.',
    description: 'An expert-level certification curriculum for collaboration engineers. Covers Cisco Unified Communications Manager (CUCM), Session Initiation Protocol (SIP) trunking and call flows, Cisco Unified Border Element (CUBE) session border controller deployment, QoS policies for media streams, and Cisco Expressway Mobile and Remote Access (MRA).',
    position: 16,
    modules: [
      {
        title: 'Cisco Unified Communications & Collaboration Core Architecture',
        summary: 'SIP call flows, CUBE enterprise session border controllers, and collaboration edge security.',
        position: 0,
        lessons: [
          {
            title: 'Call Control, SIP Signaling, and Cisco Unified Border Element (CUBE)',
            position: 0,
            overview: 'Analyze SIP transactions, configure CUBE dial-peers, and troubleshoot Early Offer / Delayed Offer SDP negotiations.',
            content: `## What this is\nEnterprise collaboration depends on robust Session Initiation Protocol (SIP) signaling across core call-processing clusters (CUCM) and session border controllers (CUBE). Session Description Protocol (SDP) negotiates audio and video codecs, IP endpoints, and media port allocations.\n\n## What you will be able to do\n- Trace end-to-end SIP call setup sequences including INVITE, 100 Trying, 180 Ringing, 200 OK, and ACK\n- Configure Cisco Unified Border Element (CUBE) dial-peers, codec preference lists, and voice translation rules\n- Resolve Early Offer and Delayed Offer SDP interoperability issues with SIP service providers\n- Apply voice class sip-profiles to rewrite SIP headers for E.164 normalization`,
            est_minutes: 35,
            tasks: [
              'Capture and analyze a SIP INVITE transaction with Wireshark to inspect SDP attributes',
              'Configure a CUBE inbound and outbound VoIP dial-peer matching URI patterns',
              'Implement a SIP profile on CUBE to rewrite the From header to E.164 international format'
            ],
            source_key: 'CCIE-COL-d1s1',
            questions: [
              {
                prompt: 'A collaboration engineer notices one-way audio on outbound PSTN calls routed through a Cisco Unified Border Element (CUBE). Which SIP profile configuration in CUCM resolves Early Offer SDP negotiation?',
                options: [
                  'Enable Early Offer support with MTP insertion on the SIP trunk profile in CUCM',
                  'Disable all Media Termination Point allocations across the entire CUCM cluster',
                  'Change the SIP signaling transport mode from TCP port 5060 to UDP port 5061',
                  'Change the audio codec in the Region relationship settings from G.711 to G.722'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Many SIP Service Providers require Early Offer (SDP in the initial INVITE). If CUCM sends Delayed Offer, the provider may drop media. Enabling Early Offer with MTP insertion ensures SDP media parameters are provided in the outbound INVITE.',
                optionReasons: [
                  'Correct: Early Offer with MTP allows CUCM to provide SDP media details in the initial INVITE.',
                  'Wrong: Disabling MTPs prevents Early Offer conversion when transcoding or DTMF conversion is needed.',
                  'Wrong: Switching from TCP to UDP changes transport framing but does not solve delayed SDP offers.',
                  'Wrong: Altering Region codecs changes bandwidth and quality but does not supply the initial SDP.'
                ],
                source: 'Cisco Collaboration Core (CLCOR) / CUBE Configuration Guide'
              },
              {
                prompt: 'Which SIP provisional response status code indicates that the called party terminal is actively ringing?',
                options: [
                  '180 Ringing alert ',
                  '100 Trying state  ',
                  '200 OK completion ',
                  '302 Moved redirect'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'SIP RFC 3261 defines 180 Ringing as the provisional response signaling that the destination endpoint has received the INVITE and is alerting the user.',
                optionReasons: [
                  'Correct: 180 Ringing informs the caller that the destination user agent has initiated alerting.',
                  'Wrong: 100 Trying is a hop-by-hop message indicating server receipt and processing.',
                  'Wrong: 200 OK indicates call answer and session establishment.',
                  'Wrong: 302 Moved Temporarily is a redirection response containing new contact addresses.'
                ],
                source: 'RFC 3261: SIP - Session Initiation Protocol'
              },
              {
                prompt: 'An enterprise connects its on-premises CUBE router to an external SIP carrier. The carrier mandates that the Calling Party Number in the From header conform to E.164 (+1XXXXXXXXXX). Which Cisco IOS XE feature performs this modification?',
                options: [
                  'A voice class sip-profiles rule applied outbound to the carrier dial-peer',
                  'A static IP routing entry directed towards the next-hop provider gateway',
                  'An access control list filtering inbound TCP session traffic on port 5060',
                  'A voice translation profile rewriting the SDP payload connection address'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Cisco CUBE utilizes voice class sip-profiles applied outbound on the SIP dial-peer to modify SIP headers (such as From, To, Diversion) using pattern matching and substitution.',
                optionReasons: [
                  'Correct: voice class sip-profiles allows regex-based inspection and rewrite of SIP headers.',
                  'Wrong: Static IP routes route IP packets but cannot inspect or rewrite SIP signaling headers.',
                  'Wrong: ACLs permit or deny traffic flows and cannot rewrite header contents.',
                  'Wrong: Translation profiles rewrite ISDN/digit numbers, but sip-profiles are used for SIP headers.'
                ],
                source: 'Cisco IOS XE SIP Configuration Guide'
              },
              {
                prompt: 'Within the Session Description Protocol (SDP) body of a SIP call setup, which descriptor line specifies the IP address to which audio packets must be directed?',
                options: [
                  'The connection data line: c=IN IP4 address',
                  'The session owner line: o=username session',
                  'The media format line: m=audio 16384 rtp  ',
                  'The timing bounds line: t=0 0 session time'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'In RFC 4566 (SDP), c= provides connection data indicating the network type, address family, and destination unicast or multicast IP address for media streams.',
                optionReasons: [
                  'Correct: The c= line specifies network type (IN), address type (IP4/IP6), and IP address.',
                  'Wrong: The o= line identifies the session originator, owner, and session identifiers.',
                  'Wrong: The m= line specifies media type, transport port, and supported codec formats.',
                  'Wrong: The t= line specifies the active time start and stop parameters for the session.'
                ],
                source: 'RFC 4566: SDP - Session Description Protocol'
              }
            ]
          },
          {
            title: 'Quality of Service (QoS) and Collaboration Edge Security',
            position: 1,
            overview: 'Design and deploy QoS policies for voice/video and configure Cisco Expressway for secure Mobile and Remote Access (MRA).',
            content: `## What this is\nReal-time interactive voice and video are uniquely sensitive to latency, jitter, and packet loss. Quality of Service (QoS) mechanisms ensure voice media receives strict priority scheduling. Cisco Expressway (Expressway-C and Expressway-E) enables secure firewall traversal for remote Jabber and Webex App clients.\n\n## What you will be able to do\n- Classify and mark voice media (EF/DSCP 46), video media (AF41/DSCP 34), and call signaling (CS3/DSCP 24)\n- Implement Low Latency Queuing (LLQ) and Class-Based Weighted Fair Queuing (CBWFQ) on WAN routers\n- Deploy Cisco Expressway Mobile and Remote Access (MRA) for secure registration without full VPN tunnels\n- Configure Secure RTP (SRTP) and SIP over TLS for end-to-end media confidentiality and integrity`,
            est_minutes: 35,
            tasks: [
              'Configure an egress QoS policy map on a Cisco IOS XE router prioritizing DSCP EF voice packets',
              'Inspect certificate trust chains between Expressway-C and Expressway-E for traversal zones',
              'Enable SRTP and TLS on CUCM phone security profiles to enforce cryptographic call privacy'
            ],
            source_key: 'CCIE-COL-d1s2',
            questions: [
              {
                prompt: 'According to Cisco Collaboration QoS design recommendations, which Differentiated Services Code Point (DSCP) marking and hop-by-hop queue should be assigned to voice RTP media packets?',
                options: [
                  'Marked as EF (DSCP 46) inside a priority queue',
                  'Marked as AF41 (DSCP 34) inside a fair queue  ',
                  'Marked as CS3 (DSCP 24) inside default queues ',
                  'Marked as CS0 (DSCP 0) inside scavenger queues'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Cisco QoS design guides specify that interactive voice RTP media must be marked DSCP EF (Expedited Forwarding, 46) and assigned to a Strict Priority / Low Latency Queue (LLQ) to minimize jitter and delay.',
                optionReasons: [
                  'Correct: Voice RTP is marked EF (DSCP 46) and serviced in a low-latency priority queue.',
                  'Wrong: AF41 is reserved for interactive video media rather than voice payloads.',
                  'Wrong: CS3 is designated for call signaling traffic (e.g. SIP, H.323), not media.',
                  'Wrong: CS0/scavenger is best-effort or low-priority background data.'
                ],
                source: 'Cisco Collaboration SRND - QoS Architecture'
              },
              {
                prompt: 'When enabling Cisco Expressway-Core and Expressway-Edge for Mobile and Remote Access (MRA), which security mechanism securely traverses the enterprise firewall without opening inbound ports?',
                options: [
                  'Expressway-C establishes an outbound TLS traversal connection to Expressway-E',
                  'Expressway-E opens direct inbound TCP and UDP ports into internal CUCM nodes',
                  'External endpoints initiate unencrypted GRE tunnels directly to the firewall',
                  'The external firewall operates in promiscuous mode to forward SIP broadcasts'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Cisco Expressway Mobile and Remote Access uses an inside-out traversal model: the internal Expressway-C opens an outbound secure TLS traversal connection to Expressway-E in the DMZ, avoiding inbound open firewall holes.',
                optionReasons: [
                  'Correct: The internal Expressway-C initiates the outbound TLS traversal connection to Expressway-E in the DMZ.',
                  'Wrong: Expressway-E in the DMZ never initiates inbound connections through the internal firewall.',
                  'Wrong: MRA does not use GRE tunnels; it uses secure TLS/SRTP traversal over the Expressway pair.',
                  'Wrong: Firewalls do not forward SIP broadcasts and promiscuous mode does not traverse NAT boundaries.'
                ],
                source: 'Cisco Expressway Mobile and Remote Access Deployment Guide'
              },
              {
                prompt: 'Which SRTP encryption protocol suite provides end-to-end cryptographic confidentiality and message integrity for real-time voice and video collaboration streams?',
                options: [
                  'AES-CM encryption with HMAC-SHA1',
                  'DES-CBC encryption with MD5 auth',
                  'RC4-128 stream cipher with CRC32',
                  'RSA-2048 asymmetric block mode '
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Secure Real-time Transport Protocol (SRTP, RFC 3711) uses Advanced Encryption Standard in Counter Mode (AES-CM) for media payload encryption and HMAC-SHA1 for authentication and integrity verification.',
                optionReasons: [
                  'Correct: RFC 3711 mandates AES-Counter Mode for packet encryption and HMAC-SHA1 for integrity.',
                  'Wrong: DES-CBC and MD5 are deprecated legacy algorithms that lack cryptographic strength.',
                  'Wrong: RC4 is an insecure stream cipher and CRC32 provides error detection, not authentication.',
                  'Wrong: RSA asymmetric operations are too computationally intensive for packet-by-packet media streams.'
                ],
                source: 'RFC 3711: The Secure Real-time Transport Protocol (SRTP)'
              },
              {
                prompt: 'In a CUCM deployment, a network administrator wants to prevent WAN link saturation when remote branch users place video calls over a constrained 2 Mbps MPLS link. Which feature must be configured?',
                options: [
                  'Locations-based Call Admission Control (CAC) with configured video bandwidth',
                  'Increasing the Maximum Transmission Unit (MTU) to 9000 bytes on branch links',
                  'Disabling RTP header compression on all edge routers connecting to the WAN ',
                  'Configuring SIP trunks to use uncompressed G.711u codecs for video payloads '
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'CUCM Locations-based Call Admission Control (CAC) assigns bandwidth pools for audio and video between physical locations. When a call exceeds the available bandwidth threshold, CAC rejects or redirects the call (AAR) to protect the WAN link.',
                optionReasons: [
                  'Correct: CUCM Locations CAC tracks and limits audio and video bandwidth consumed across WAN links.',
                  'Wrong: Jumbo frames do not limit call bandwidth and can cause fragmentation over WAN circuits.',
                  'Wrong: Header compression reduces bandwidth; disabling it would worsen link saturation.',
                  'Wrong: G.711u is an uncompressed audio codec and does not apply to video bandwidth control.'
                ],
                source: 'Cisco Unified Communications Manager System Configuration Guide'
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
    title: 'CCIE Data Center: Spine-Leaf Architecture, ACI & Storage Networking',
    summary: 'Expert-level data center switching, Cisco Application Centric Infrastructure (ACI), VXLAN EVPN fabrics, SAN Fibre Channel, and computing infrastructure.',
    description: 'An expert-level certification curriculum for data center architects and engineers. Covers Cisco ACI policy objects, contracts, Multi-Pod/Multi-Site fabrics, NX-OS VXLAN EVPN overlays, Fibre Channel and FCoE SAN infrastructure on Cisco MDS switches, and Cisco UCS compute management.',
    position: 17,
    modules: [
      {
        title: 'Cisco Data Center Infrastructure & Fabric Architecture',
        summary: 'Cisco ACI fabric policy model, Nexus VXLAN EVPN overlays, and Storage Area Networking.',
        position: 0,
        lessons: [
          {
            title: 'Cisco ACI Fabric Architecture, Endpoint Groups, and Contracts',
            position: 0,
            overview: 'Design and configure Cisco ACI tenants, VRFs, bridge domains, endpoint groups (EPGs), and contract filters.',
            content: `## What this is\nCisco Application Centric Infrastructure (ACI) is an industry-leading software-defined networking solution for data centers. The APIC controller manages a two-tier spine-and-leaf fabric based on an automated VXLAN overlay, decoupling application network policies from physical forwarding topology.\n\n## What you will be able to do\n- Construct tenant logical hierarchies: Tenant > VRF (Context) > Bridge Domain > Application Profile > EPG\n- Define contracts, subjects, and filters to govern communication between Application EPGs and external L3Outs\n- Configure Micro-segmentation and Endpoint Security Groups (ESGs) for fine-grained policy enforcement\n- Interconnect multiple data center pods using ACI Multi-Pod and ACI Multi-Site architectures`,
            est_minutes: 35,
            tasks: [
              'Create a Bridge Domain with hardware proxy forwarding and map an Application EPG in the APIC GUI/REST API',
              'Define a contract with HTTP and HTTPS filters and bind it as provider on a Web EPG and consumer on an App EPG',
              'Inspect endpoint learning and COOP database synchronization across spine switches using CLI diagnostic tools'
            ],
            source_key: 'CCIE-DC-d1s1',
            questions: [
              {
                prompt: 'In a Cisco Application Centric Infrastructure (ACI) fabric, what is the default communication behavior between two End Point Groups (EPGs) within the same Virtual Routing and Forwarding (VRF) instance when no contract exists?',
                options: [
                  'All traffic between the two distinct EPGs is dropped by the leaf switches',
                  'All traffic is forwarded unimpeded under the default open fabric routing ',
                  'Broadcast traffic is permitted while all unicast packets are intercepted ',
                  'Traffic is diverted to an external spine proxy appliance for inspection  '
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Cisco ACI employs a zero-trust whitelist security model. By default, endpoints within different EPGs cannot communicate unless an explicit contract containing filters is bound between them.',
                optionReasons: [
                  'Correct: ACI implements a zero-trust model; inter-EPG traffic is dropped without a contract.',
                  'Wrong: ACI does not default to open routing unless VRF unenforced mode is explicitly enabled.',
                  'Wrong: Both unicast and broadcast/multicast traffic between distinct EPGs are blocked.',
                  'Wrong: Inter-EPG drops occur directly at the ingress leaf switch without spine proxy redirection.'
                ],
                source: 'Cisco ACI Architecture Guide'
              },
              {
                prompt: 'When configuring contracts in Cisco ACI, which scope setting allows a contract to be consumed and provided by EPGs located across different tenants within the same ACI fabric?',
                options: [
                  'The global scope setting',
                  'The tenant scope setting',
                  'The context/VRF setting ',
                  'The application setting '
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'ACI contracts have four scopes: Application Profile, VRF (Context), Tenant, and Global. To share a service between tenants (e.g. from a shared services tenant to a user tenant), the contract scope must be Global.',
                optionReasons: [
                  'Correct: Setting contract scope to global allows inter-tenant sharing across the fabric.',
                  'Wrong: Tenant scope restricts contract usage to EPGs within that specific tenant.',
                  'Wrong: Context/VRF scope restricts contract visibility to EPGs within the same VRF.',
                  'Wrong: Application profile scope restricts usage to the single Application Profile.'
                ],
                source: 'Cisco APIC Policy Configuration Guide'
              },
              {
                prompt: 'Which Cisco Nexus 9000 hardware architecture ASIC provides hardware-accelerated telemetry, low latency, and line-rate VXLAN EVPN routing in modern Cisco ACI spines and leaves?',
                options: [
                  'Cloud Scale ASIC',
                  'Titus ASIC chip ',
                  'Sugarbowl engine',
                  'Tahoe processor '
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Cisco Cloud Scale ASICs (used in Nexus 9300-EX/FX/FX2/FX3/GX) provide high-performance line-rate VXLAN, streaming telemetry, flow tables, and sub-microsecond latency.',
                optionReasons: [
                  'Correct: Cisco Cloud Scale ASICs power the Nexus 9000 EX/FX/FX2/FX3/GX families.',
                  'Wrong: Titus was a legacy forwarding ASIC from older Nexus 7000/5000 generations.',
                  'Wrong: Sugarbowl was an earlier custom ASIC generation preceding Cloud Scale.',
                  'Wrong: Tahoe was the initial first-generation ACI leaf ASIC (Nexus 9300-X).'
                ],
                source: 'Cisco Nexus 9000 Cloud Scale Technology Architecture'
              },
              {
                prompt: 'In a Cisco ACI Multi-Pod deployment, what protocol is used across the Inter-Pod Network (IPN) to establish underlay reachability between pods?',
                options: [
                  'OSPF routing with PIM-Bidir multicast for broadcast and unknown unicast BUM',
                  'Static routes with GRE point-to-point tunnels configured on spine interfaces',
                  'Exterior Border Gateway Protocol running over unencrypted public internet IPs',
                  'Spanning Tree Protocol with Rapid Convergence running over dark fiber strands'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'ACI Multi-Pod requires the Inter-Pod Network (IPN) to run OSPF for underlay IP routing, PIM-Bidirectional for multi-destination traffic, and maintain MTU >= 9150 bytes to accommodate VXLAN encapsulation.',
                optionReasons: [
                  'Correct: IPN underlays require OSPF for unicast reachability and PIM-Bidir for multi-destination BUM traffic.',
                  'Wrong: Static GRE tunnels do not scale across pods and do not support ACI control-plane requirements.',
                  'Wrong: Multi-Pod IPN is an internal high-speed fabric interconnect, not public internet BGP.',
                  'Wrong: ACI spine nodes operate strictly at Layer 3; STP is disabled across the fabric.'
                ],
                source: 'Cisco ACI Multi-Pod Architecture White Paper'
              }
            ]
          },
          {
            title: 'Storage Area Networking, Fibre Channel, and VXLAN EVPN Fabric',
            position: 1,
            overview: 'Configure MDS Fibre Channel fabrics, zoning, VSANs, and VXLAN EVPN distributed anycast routing on Cisco Nexus switches.',
            content: `## What this is\nModern data centers combine high-performance Storage Area Networks (Fibre Channel, NVMe-oF) with programmable IP fabrics. Cisco MDS switches provide storage isolation via VSANs and smart zoning. Cisco Nexus switches run BGP EVPN with VXLAN encapsulation to provide distributed anycast Layer 2/Layer 3 overlays.\n\n## What you will be able to do\n- Configure VSANs, device aliases, and Hard Zoning / Smart Zoning on Cisco MDS 9000 series SAN switches\n- Analyze FLOGI, PLOGI, and Name Server registration processes across Fibre Channel fabrics\n- Deploy BGP EVPN control plane with VXLAN data plane encapsulation across Nexus spine-leaf switches\n- Implement distributed anycast gateway routing to enable seamless virtual machine mobility`,
            est_minutes: 35,
            tasks: [
              'Create a VSAN on a Cisco MDS switch, allocate FC interfaces, and verify FLOGI database entries',
              'Build an active zone set with Smart Zoning to restrict target-to-initiator Fibre Channel communication',
              'Configure a distributed anycast gateway on Nexus 9000 switches and verify host EVPN Type-2 route advertisement'
            ],
            source_key: 'CCIE-DC-d1s2',
            questions: [
              {
                prompt: 'In a Fibre Channel Storage Area Network (SAN), which well-known Fibre Channel address and service is responsible for device login and assigning 24-bit FCIDs to N_Ports?',
                options: [
                  'Fabric Login Server (FFFFFEh)',
                  'Name Server catalog (FFFFFCh)',
                  'Broadcast identifier (FFFFFFh)',
                  'Management server   (FFFFFAh)'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'During FLOGI (Fabric Login), an end node communicates with the Fabric Login Server at well-known address 0xFFFFFE to negotiate buffer-to-buffer credits and obtain its 24-bit Fibre Channel ID (FCID).',
                optionReasons: [
                  'Correct: FLOGI connects to FFFFFEh to negotiate parameters and receive a 24-bit FCID.',
                  'Wrong: The Name Server (FFFFFCh) handles PLOGI/registration of device attributes.',
                  'Wrong: FFFFFFh is the broadcast address used for fabric-wide multicast/broadcast.',
                  'Wrong: FFFFFAh is the Management Server used for out-of-band fabric management.'
                ],
                source: 'Cisco MDS 9000 Series Fabric Configuration Guide'
              },
              {
                prompt: 'What is the primary operational purpose of configuring Virtual SANs (VSANs) on Cisco MDS 9000 switches and Nexus storage fabrics?',
                options: [
                  'Creating isolated fabric topologies with independent zones and fabric names',
                  'Encrypting Fibre Channel frames at wire speed using symmetric AES-256 keys',
                  'Aggregating multiple physical 32 Gbps Fibre Channel ports into PortChannels',
                  'Translating Fibre Channel frames into standard TCP/IP packets over the WAN'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'VSANs (Virtual SANs) provide fabric-level hardware isolation on Cisco MDS switches. Each VSAN maintains its own fabric services (Name Server, Zone Server, Domain Manager), preventing failures in one VSAN from impacting another.',
                optionReasons: [
                  'Correct: VSANs isolate fabric services, zones, and topologies onto independent logical partitions.',
                  'Wrong: Wire-speed encryption is performed by Cisco TrustSec or dedicated SAN encryption blades.',
                  'Wrong: Port bundling is handled by SAN PortChannels, not VSAN logical segmentation.',
                  'Wrong: Translating FC to IP is the function of FCIP (RFC 3821), not VSAN segmentation.'
                ],
                source: 'Cisco MDS 9000 Family CLI Configuration Guide - VSANs'
              },
              {
                prompt: 'In a BGP EVPN VXLAN data center fabric, which BGP EVPN Route Type is responsible for advertising MAC and IP address bindings to enable distributed routing at leaf switches?',
                options: [
                  'EVPN Route Type 2: MAC/IP Advertisement Route with associated host VNI',
                  'EVPN Route Type 3: Inclusive Multicast Ethernet Tag Route for BUM flood',
                  'EVPN Route Type 4: Ethernet Segment Route used for dual-homing election',
                  'EVPN Route Type 5: IP Prefix Route used exclusively for subnet prefixes'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'RFC 7432 defines EVPN Route Type 2 as the MAC/IP Advertisement route. It distributes host MAC addresses and host IP addresses along with Layer 2 and Layer 3 VNIs, enabling distributed anycast routing.',
                optionReasons: [
                  'Correct: Route Type 2 advertises MAC addresses and optional host IP addresses for symmetric routing.',
                  'Wrong: Route Type 3 handles ingress replication and BUM traffic flood lists.',
                  'Wrong: Route Type 4 is used for designated forwarder election in multi-homed Ethernet Segments.',
                  'Wrong: Route Type 5 advertises IP prefixes and external subnets, not individual MAC/IP bindings.'
                ],
                source: 'RFC 7432: BGP MPLS-Based Ethernet VPN'
              },
              {
                prompt: 'When deploying distributed anycast gateway across leaf nodes in a VXLAN EVPN fabric, how is the default gateway configured across all leaves for a given tenant subnet?',
                options: [
                  'Using identical virtual IP and virtual MAC addresses on every edge leaf ',
                  'Using HSRP with distinct router priorities configured per leaf pair pods',
                  'Configuring VRRP with preemption enabled on the spine switches exclusively',
                  'Deploying a centralized active-standby firewall pair acting as default gw'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Distributed Anycast Gateway configures the exact same IP address and virtual MAC address on the SVI interface across all leaf switches, allowing any leaf to route traffic locally for connected endpoints without tromboning.',
                optionReasons: [
                  'Correct: Distributed Anycast Gateway shares the same IP and MAC across all leaf switches.',
                  'Wrong: HSRP is an active/standby protocol and does not provide active-active distributed anycast.',
                  'Wrong: VXLAN EVPN terminates overlays at the leaf layer; spines are pure Layer 3 transit.',
                  'Wrong: Centralized gateways create traffic hair-pinning and negate distributed overlay benefits.'
                ],
                source: 'Cisco Nexus 9000 Series VXLAN Configuration Guide'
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
    title: 'CCIE Security: Perimeter Defense, Identity & Secure Connectivity',
    summary: 'Expert-level network security, Cisco Secure Firewall (FTD), Identity Services Engine (ISE), 802.1X, TrustSec, and site-to-site / remote-access VPN architectures.',
    description: 'An expert-level certification curriculum for network security engineers and security architects. Covers Cisco Secure Firewall Threat Defense (FTD), Cisco ISE policy sets, 802.1X and MAB network admission control, Cisco TrustSec Security Group Tagging (SGT), and robust IPsec / SSL VPN topologies.',
    position: 18,
    modules: [
      {
        title: 'Cisco Enterprise Security & Identity Services Engine Architecture',
        summary: 'Perimeter firewall protection, IKEv2 VPN tunnels, and 802.1X/TrustSec identity enforcement.',
        position: 0,
        lessons: [
          {
            title: 'Cisco Secure Firewall (FTD) and Site-to-Site Encrypted VPN Architectures',
            position: 0,
            overview: 'Configure Cisco Secure Firewall (FTD) access control policies, Snort 3 inspection engines, and route-based IKEv2 IPsec VPN tunnels.',
            content: `## What this is\nNext-Generation Firewalls (FTD) inspect traffic across Layers 3 through 7, applying stateful filtering, application visibility, and deep Snort 3 intrusion prevention. Site-to-site VPNs secure enterprise communications across untrusted public networks using modern cryptographic algorithms.\n\n## What you will be able to do\n- Deploy Cisco Secure Firewall Threat Defense managed centrally via Firewall Management Center (FMC)\n- Author Access Control Policies incorporating Security Intelligence feeds, URL filtering, and Snort 3 IPS rules\n- Configure route-based IKEv2 IPsec VPNs using Virtual Tunnel Interfaces (VTIs) on Cisco IOS XE and FTD\n- Troubleshoot cryptographic phase negotiation, ESP encapsulation, and NAT-Traversal (UDP 4500)`,
            est_minutes: 35,
            tasks: [
              'Build an FMC Access Control Rule inspecting encrypted HTTPS traffic using TLS Server Identity Discovery',
              'Configure an IKEv2 site-to-site VTI tunnel between an IOS XE router and an FTD firewall',
              'Validate cryptographic SA establishment and verify packet encryption counters using CLI commands'
            ],
            source_key: 'CCIE-SEC-d1s1',
            questions: [
              {
                prompt: 'In a Cisco Secure Firewall Threat Defense (FTD) deployment, which management platform provides centralized multi-device policy management, event analysis, and health monitoring?',
                options: [
                  'Cisco Firewall Management Center (FMC)  ',
                  'Cisco Adaptive Security Device Manager  ',
                  'Cisco Catalyst Center Automation Engine ',
                  'Cisco Prime Infrastructure Server Node  '
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Cisco Secure Firewall Management Center (FMC) is the centralized administrative platform for Cisco Secure Firewall (FTD) devices, managing access control, intrusion rules, VPNs, and event logs.',
                optionReasons: [
                  'Correct: Cisco FMC provides centralized policy orchestration and event monitoring for FTD.',
                  'Wrong: ASDM is the legacy management utility for traditional Cisco ASA firewalls.',
                  'Wrong: Catalyst Center manages enterprise campus switching, routing, and wireless networks.',
                  'Wrong: Prime Infrastructure is a legacy network management platform, not an FTD manager.'
                ],
                source: 'Cisco Secure Firewall Management Center Configuration Guide'
              },
              {
                prompt: 'When configuring IKEv2 site-to-site IPsec VPNs on Cisco IOS XE routers, which configuration construct binds the IKEv2 profile, IPsec transform set, and PFS group to a tunnel interface?',
                options: [
                  'An IPsec profile applied to the Tunnel Virtual Interface',
                  'A legacy crypto map bound to the egress public interface',
                  'A route-map referencing an extended access-list filter  ',
                  'A control-plane policing policy applied to transit ports'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'In Route-Based IPsec VPNs using Virtual Tunnel Interfaces (VTI), an ipsec profile defines the IKEv2 profile and transform set, which is then attached to interface TunnelX via tunnel protection ipsec profile.',
                optionReasons: [
                  'Correct: Modern VTI VPNs bind IKEv2 profiles and transform sets into an ipsec profile on the tunnel.',
                  'Wrong: Legacy crypto maps are interface-based and do not use virtual tunnel interfaces.',
                  'Wrong: Route-maps steer traffic or redistribute routes; they do not negotiate IPsec SA parameters.',
                  'Wrong: Control-plane policing protects device CPUs from packet floods, not VPN encapsulation.'
                ],
                source: 'Cisco IOS XE Security Configuration Guide: Secure Connectivity'
              },
              {
                prompt: 'Which IPsec encapsulation protocol provides both payload encryption (confidentiality) and data origin authentication (integrity) for tunneled network packets?',
                options: [
                  'Encapsulating Security Payload (ESP IP 50)',
                  'Authentication Header protocol (AH IP 51) ',
                  'Generic Routing Encapsulation  (GRE IP 47)',
                  'Layer Two Tunneling Protocol   (L2TP UDP) '
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'RFC 4303 defines ESP (Encapsulating Security Payload, IP protocol 50), which provides data confidentiality (encryption), origin authentication, data integrity, and anti-replay services for IPsec packets.',
                optionReasons: [
                  'Correct: ESP (IP protocol 50) provides encryption, origin authentication, and anti-replay.',
                  'Wrong: AH (IP protocol 51) provides data integrity and authentication, but zero payload encryption.',
                  'Wrong: GRE provides packet encapsulation without any native cryptographic encryption.',
                  'Wrong: L2TP provides multiprotocol tunneling but relies on IPsec for encryption.'
                ],
                source: 'RFC 4303: IP Encapsulating Security Payload (ESP)'
              },
              {
                prompt: 'In a dynamic multipoint VPN (DMVPN) Phase 3 deployment, which routing and resolution protocol resolves remote spoke public IP addresses to allow direct spoke-to-spoke tunnels?',
                options: [
                  'Next Hop Resolution Protocol (NHRP) with dynamic redirect and shortcut msgs',
                  'Address Resolution Protocol (ARP) broadcast across the underlying internet',
                  'Border Gateway Protocol (BGP) with route reflector communities on all hubs',
                  'Open Shortest Path First (OSPF) database exchanges over virtual link peers'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'DMVPN Phase 3 relies on NHRP (RFC 2332). When traffic traverses the hub, the hub sends an NHRP Redirect to the source spoke, which queries the hub via NHRP Resolution and initiates a direct spoke-to-spoke tunnel.',
                optionReasons: [
                  'Correct: NHRP Phase 3 uses nhrp redirect on the hub and nhrp shortcut on spokes to trigger direct tunnels.',
                  'Wrong: ARP operates strictly within Layer 2 broadcast domains, not across the public Internet.',
                  'Wrong: BGP propagates overlay routing prefixes, but NHRP is required to resolve NBMA tunnel endpoints.',
                  'Wrong: OSPF is an IGP and does not resolve public NBMA addresses for dynamic tunnel creation.'
                ],
                source: 'Cisco Dynamic Multipoint VPN Configuration Guide'
              }
            ]
          },
          {
            title: 'Identity-Based Access Control with Cisco ISE and TrustSec',
            position: 1,
            overview: 'Implement 802.1X authentication, MAC Authentication Bypass (MAB), and Cisco TrustSec Security Group Tagging (SGT).',
            content: `## What this is\nZero Trust network architecture requires authenticating every user and endpoint before granting access. Cisco Identity Services Engine (ISE) is a carrier-grade policy engine evaluating context (identity, device posture, location) to deliver dynamic authorization policies and Security Group Tags (SGTs).\n\n## What you will be able to do\n- Author ISE Policy Sets incorporating Authentication rules (EAP-TLS, PEAP) and Authorization rules\n- Configure 802.1X supplicants and MAC Authentication Bypass (MAB) for non-802.1X IoT devices\n- Implement Cisco TrustSec role-based segmentation using Security Group Tagging (SGT)\n- Propagate SGT-to-IP bindings across non-TrustSec network backbones using SXP (SGT Exchange Protocol)`,
            est_minutes: 35,
            tasks: [
              'Build an ISE Authorization Policy that maps compliant corporate laptops to an Employee SGT',
              'Configure an IOS XE switch port with multi-auth mode and MAB fallback for IP cameras',
              'Establish an SXP peering connection between Cisco ISE and a core distribution switch'
            ],
            source_key: 'CCIE-SEC-d1s2',
            questions: [
              {
                prompt: 'Which 802.1X Extensible Authentication Protocol (EAP) method is considered the most secure because it requires mutual certificate validation on both the client and the RADIUS server?',
                options: [
                  'EAP-TLS (Transport Layer Security EAP)    ',
                  'EAP-MD5 (Message Digest 5 challenge EAP)  ',
                  'PEAP-MSCHAPv2 (Protected EAP password auth)',
                  'LEAP (Lightweight Extensible Auth Protocol)'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'EAP-TLS (RFC 5216) uses mutual TLS authentication where both the authenticator (ISE) and the supplicant (endpoint) present and validate digital X.509 certificates, eliminating password vulnerabilities.',
                optionReasons: [
                  'Correct: EAP-TLS (RFC 5216) requires mutual public-key X.509 certificates on client and server.',
                  'Wrong: EAP-MD5 provides one-way password hashing without mutual auth or key generation.',
                  'Wrong: PEAP-MSCHAPv2 validates the server certificate, but authenticates clients via MSCHAPv2 passwords.',
                  'Wrong: LEAP is an obsolete Cisco proprietary protocol vulnerable to offline dictionary attacks.'
                ],
                source: 'RFC 5216: The EAP-TLS Authentication Protocol'
              },
              {
                prompt: 'In Cisco TrustSec, how does Security Group Tagging (SGT) fundamentally simplify network segmentation compared to traditional IP-based access control lists?',
                options: [
                  'SGT embeds a 16-bit identity tag in frames, decoupling policy from IP subnets',
                  'SGT requires configuring encrypted SSL tunnels on every physical switch port ',
                  'SGT replaces standard TCP and UDP headers with proprietary Cisco transport id',
                  'SGT enforces continuous deep packet inspection at centralized security blades'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Cisco TrustSec tags packets with a 16-bit Security Group Tag (SGT) representing the endpoint identity. Security Group ACLs (SGACLs) are enforced at egress switches based on source and destination SGTs, independent of IP addresses.',
                optionReasons: [
                  'Correct: SGTs tag frames with role identity (CMD tag), allowing enforcement based on role rather than IP.',
                  'Wrong: SGT operates in hardware via Cisco Meta Data (CMD) frames without per-port SSL tunnels.',
                  'Wrong: SGT does not replace transport layer protocols; it inserts a tag into Layer 2/3 headers.',
                  'Wrong: TrustSec enables distributed wire-speed enforcement at egress switches without central inspection.'
                ],
                source: 'Cisco TrustSec Design & Implementation Guide'
              },
              {
                prompt: 'When headless devices without 802.1X supplicants (such as IP security cameras and badge printers) connect to a campus switch, which ISE authentication mechanism should be configured?',
                options: [
                  'MAC Authentication Bypass (MAB) protocol  ',
                  'WebAuth captive portal interactive prompts',
                  'Kerberos ticket authentication over HTTP  ',
                  'Guest VLAN placement with no audit logging'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'MAC Authentication Bypass (MAB) allows network switches to authenticate non-802.1X capable endpoints by using their hardware MAC address as the credential in a RADIUS Access-Request to Cisco ISE.',
                optionReasons: [
                  'Correct: MAB uses the client MAC address as the username/password in a RADIUS access request.',
                  'Wrong: Headless devices have no web browser to interact with WebAuth captive portals.',
                  'Wrong: Kerberos tickets require interactive OS logon credentials not present on headless hardware.',
                  'Wrong: Unrestricted guest placement bypasses authentication and creates security vulnerabilities.'
                ],
                source: 'Cisco Identity Services Engine Administrator Guide'
              },
              {
                prompt: 'Which protocol is used by Cisco Identity Services Engine (ISE) to propagate Security Group Tag (SGT) to IP address mappings to network switches that do not support inline SGT tagging?',
                options: [
                  'SXP (Security Group Tag Exchange Protocol)  ',
                  'SNMPv3 (Simple Network Management Protocol) ',
                  'BGP-LU (Border Gateway Labeled Unicast mode)',
                  'CDP (Cisco Discovery Protocol neighbor data)'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'SXP (Security Group Tag Exchange Protocol, RFC 8302) is a TCP-based protocol used to communicate IP-to-SGT bindings between Cisco ISE and network switches across network segments that do not support inline hardware tagging.',
                optionReasons: [
                  'Correct: SXP transmits IP-to-SGT bindings over TCP port 64999 across non-TrustSec hops.',
                  'Wrong: SNMPv3 is used for device monitoring and configuration, not real-time SGT distribution.',
                  'Wrong: BGP-LU distributes MPLS transport labels, not Cisco TrustSec IP-SGT binding tables.',
                  'Wrong: CDP discovers adjacent Cisco hardware at Layer 2 and does not carry security group maps.'
                ],
                source: 'RFC 8302: SXP - The Security Group Tag Exchange Protocol'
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
    title: 'CCIE Service Provider: Segment Routing & Advanced SP Core',
    summary: 'Expert-level carrier-grade service provider core networking, Segment Routing (SR-MPLS / SRv6), TI-LFA Fast Reroute, and BGP EVPN core transport.',
    description: 'An expert-level certification curriculum for service provider network architects and core engineers. Covers Segment Routing (SR-MPLS & SRv6), Topology-Independent Loop-Free Alternate (TI-LFA) fast reroute, Path Computation Element Communication Protocol (PCEP), advanced MP-BGP, and EVPN core services.',
    position: 19,
    modules: [
      {
        title: 'Service Provider Core Routing & Segment Routing Architecture',
        summary: 'Segment Routing data plane, TI-LFA Fast Reroute, and BGP EVPN carrier transport.',
        position: 0,
        lessons: [
          {
            title: 'Segment Routing Architecture (SR-MPLS & SRv6)',
            position: 0,
            overview: 'Deploy Segment Routing over MPLS and IPv6 data planes, Prefix-SIDs, Adjacency-SIDs, and TI-LFA protection.',
            content: `## What this is\nSegment Routing (SR) revolutionizes service provider architectures by eliminating midpoint state signaling protocols like LDP and RSVP-TE. Source nodes steer packets along explicit paths using ordered lists of instructions (segments), distributed natively via IGP extensions (IS-IS or OSPF).\n\n## What you will be able to do\n- Configure Segment Routing Global Blocks (SRGB) and allocate Prefix-SIDs and Adjacency-SIDs\n- Implement Topology-Independent Loop-Free Alternate (TI-LFA) guaranteeing sub-50ms link and node protection\n- Deploy SRv6 (Segment Routing over IPv6) using 128-bit SIDs within the Segment Routing Header (SRH)\n- Steer customer traffic onto SR-TE policies using BGP Color Extended Communities and Binding SIDs (BSIDs)`,
            est_minutes: 35,
            tasks: [
              'Configure IS-IS Segment Routing extensions with Prefix-SIDs on Cisco IOS XR routers',
              'Enable TI-LFA on core transit interfaces and verify pre-computed backup paths in the FIB',
              'Inspect SRv6 encapsulation and Segment Routing Extension Headers in Wireshark packet captures'
            ],
            source_key: 'CCIE-SP-d1s1',
            questions: [
              {
                prompt: 'What is the primary architectural advantage of Segment Routing (SR-MPLS) over traditional RSVP-TE in a service provider core backbone?',
                options: [
                  'SR eliminates midpoint signaling state by encoding source-routed paths in tags',
                  'SR requires RSVP signaling refreshes on every intermediate core transit router',
                  'SR removes the requirement for an underlying Interior Gateway Protocol routing',
                  'SR mandates that all customer edge routers run Border Gateway Protocol natively'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Segment Routing (SR-MPLS) is a source-routing paradigm. Ingress routers insert a segment list (MPLS label stack) into packet headers. Transit core routers forward packets based on the top label without maintaining per-path RSVP-TE state, dramatically improving scalability.',
                optionReasons: [
                  'Correct: Segment Routing encodes the explicit path into packet headers, removing per-flow state on transit nodes.',
                  'Wrong: Eliminating RSVP signaling state is the exact benefit of Segment Routing.',
                  'Wrong: Segment Routing relies directly on link-state IGPs (IS-IS or OSPF) with SR extensions.',
                  'Wrong: Segment Routing operates within the service provider core; customer edges do not need SR.'
                ],
                source: 'RFC 8402: Segment Routing Architecture'
              },
              {
                prompt: 'In Segment Routing (SR-MPLS), what is the key difference between a Prefix-SID and an Adjacency-SID?',
                options: [
                  'A Prefix-SID is globally unique in the domain; an Adjacency-SID is locally scoped',
                  'A Prefix-SID is negotiated over HTTP APIs; an Adjacency-SID is queried via DNS ns',
                  'A Prefix-SID is dedicated to multicast; an Adjacency-SID is used for IPv4 unicast',
                  'A Prefix-SID requires LDP signaling; an Adjacency-SID relies on RSVP-TE bandwidth'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'In SR-MPLS, a Prefix-SID is assigned to a prefix (such as a router loopback) and is globally unique across the Segment Routing Global Block (SRGB). An Adjacency-SID represents a specific link adjacency and is locally significant to the advertising node.',
                optionReasons: [
                  'Correct: Prefix-SIDs represent global node prefixes (SRGB); Adjacency-SIDs are locally assigned to specific links.',
                  'Wrong: Both SIDs are distributed natively via IGP extensions (IS-IS or OSPF), not HTTP or DNS.',
                  'Wrong: Both Prefix-SIDs and Adjacency-SIDs forward unicast and multicast data plane traffic.',
                  'Wrong: Segment Routing replaces both LDP and RSVP-TE; neither protocol is required for SIDs.'
                ],
                source: 'RFC 8402: Segment Routing Architecture'
              },
              {
                prompt: 'Which Fast Reroute (FRR) mechanism in Segment Routing provides sub-50ms failover with 100% path coverage for any network topology without manual tuning?',
                options: [
                  'Topology-Independent Loop-Free Alternate (TI-LFA)',
                  'Classic Loop-Free Alternate (RFC 5286 standard) ',
                  'Remote Loop-Free Alternate (rLFA dynamic tunnels)',
                  'Spanning Tree Rapid Convergence Protocol (RSTP) '
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Topology-Independent Loop-Free Alternate (TI-LFA) leverages Segment Routing source routing to pre-calculate the exact post-convergence path and enforce it via a short segment list, guaranteeing 100% link and node protection within sub-50 milliseconds.',
                optionReasons: [
                  'Correct: TI-LFA calculates post-convergence backup paths using SR segment lists, guaranteeing 100% coverage.',
                  'Wrong: Classic LFA (RFC 5286) fails to provide backup paths in many common topologies (typical 50-70% coverage).',
                  'Wrong: Remote LFA improves on classic LFA via targeted LDP, but still does not achieve 100% topology coverage.',
                  'Wrong: Spanning Tree is a Layer 2 loop-prevention protocol, not a service provider IP/MPLS FRR mechanism.'
                ],
                source: 'RFC 8402 / draft-ietf-rtgwg-segment-routing-ti-lfa'
              },
              {
                prompt: 'In SRv6 (Segment Routing over IPv6), how are segment identifiers (SIDs) encoded in data plane packets?',
                options: [
                  'As 128-bit IPv6 addresses in a Segment Routing Header (SRH) list',
                  'As 20-bit MPLS labels prepended directly to the Ethernet payload',
                  'As HTTP cookie headers transmitted inside encrypted TLS packets',
                  'As Type of Service DSCP bits located inside legacy IPv4 headers'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'In SRv6 (RFC 8754), segment identifiers are formatted as standard 128-bit IPv6 addresses. Multiple SIDs forming a segment list are carried within the IPv6 Routing Extension Header designated as the Segment Routing Header (SRH).',
                optionReasons: [
                  'Correct: SRv6 instantiates SIDs as native 128-bit IPv6 addresses within the Segment Routing Header (SRH).',
                  'Wrong: 20-bit labels are used in SR-MPLS; SRv6 uses standard IPv6 addresses.',
                  'Wrong: HTTP cookies are application-layer tokens and play no role in network routing headers.',
                  'Wrong: DSCP markings define QoS scheduling priorities, not routing path identifiers.'
                ],
                source: 'RFC 8754: IPv6 Segment Routing Header (SRH)'
              }
            ]
          },
          {
            title: 'BGP EVPN and Service Provider Core Transport',
            position: 1,
            overview: 'Implement BGP EVPN for Layer 2/Layer 3 VPN services, EVPN-VPWS, and PCEP path computation engines.',
            content: `## What this is\nMultiprotocol BGP EVPN is the unified control-plane framework across service provider cores and data centers. In service provider backbones, EVPN replaces legacy targeted LDP for pseudowire services (EVPN-VPWS) and provides carrier-grade multi-homing with all-active load balancing.\n\n## What you will be able to do\n- Configure MP-BGP address-family l2vpn evpn peering on Cisco IOS XR routers\n- Deploy EVPN-VPWS for point-to-point pseudowire services with Ethernet Segment Identifier (ESI) multi-homing\n- Integrate Path Computation Elements (PCE) using PCEP (RFC 5440) for centralized SR-TE path optimization\n- Enforce disjoint paths using Shared Risk Link Groups (SRLGs) to protect against fiber conduit cuts`,
            est_minutes: 35,
            tasks: [
              'Configure an EVPN-VPWS service with AC-to-PW binding on a Cisco IOS XR router',
              'Inspect BGP EVPN Type-1 Auto-Discovery and Type-4 Ethernet Segment route advertisements',
              'Configure a PCEP connection from an IOS XR PCC to a Cisco Crosswork PCE controller'
            ],
            source_key: 'CCIE-SP-d1s2',
            questions: [
              {
                prompt: 'What protocol is utilized between a Path Computation Client (PCC, such as an ingress router) and an external Path Computation Element (PCE) controller to request traffic engineered paths?',
                options: [
                  'PCEP (Path Computation Element Communication Protocol)',
                  'RADIUS (Remote Authentication Dial-In User Service)  ',
                  'TFTP (Trivial File Transfer Protocol software sync)  ',
                  'NetFlow (Network Flow Analysis export stream format) '
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'The Path Computation Element Communication Protocol (PCEP, RFC 5440) allows Path Computation Clients (PCCs) to report TE tunnel state and request path computations from a centralized Path Computation Element (PCE).',
                optionReasons: [
                  'Correct: PCEP (RFC 5440) is the dedicated protocol for communication between PCCs and PCE controllers.',
                  'Wrong: RADIUS is an AAA security protocol used for network access authentication.',
                  'Wrong: TFTP is an unauthenticated UDP protocol used for transferring configuration and image files.',
                  'Wrong: NetFlow is an operational telemetry protocol for exporting flow statistics, not path calculation.'
                ],
                source: 'RFC 5440: Path Computation Element Communication Protocol (PCEP)'
              },
              {
                prompt: 'In BGP EVPN point-to-point services, what is the primary operational advantage of EVPN-VPWS (Virtual Private Wire Service) compared to legacy targeted LDP VPWS?',
                options: [
                  'EVPN-VPWS uses BGP for unified signaling and natively supports active-active',
                  'EVPN-VPWS requires manual full-mesh targeted LDP sessions among all PE nodes',
                  'EVPN-VPWS completely eliminates the need for customer Layer 2 encapsulation',
                  'EVPN-VPWS routes all customer frames across unencrypted public web proxies  '
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'EVPN-VPWS (RFC 8214) provides point-to-point Layer 2 services over an EVPN control plane. It eliminates targeted LDP signaling, supports active-active multi-homing using Ethernet Segments (ESI), and consolidates signaling onto MP-BGP.',
                optionReasons: [
                  'Correct: EVPN-VPWS (RFC 8214) replaces targeted LDP with BGP and supports all-active multi-homing.',
                  'Wrong: Eliminating targeted LDP peerings in favor of BGP is the exact purpose of EVPN-VPWS.',
                  'Wrong: EVPN-VPWS carries customer Ethernet or VLAN frames across the provider MPLS/SR core.',
                  'Wrong: EVPN-VPWS is a private service provider transport service, not a public proxy service.'
                ],
                source: 'RFC 8214: Virtual Private Wire Service Support in BGP EVPN'
              },
              {
                prompt: 'What is the definition and operational purpose of a Shared Risk Link Group (SRLG) in service provider core network design?',
                options: [
                  'A group of links sharing common physical fiber conduits or risk of failure',
                  'A cluster of service provider engineers sharing on-call shift rotation log',
                  'A software subscription license agreement shared between carrier cloud dcs',
                  'A BGP routing community that deprioritizes transit routes in daytime hours'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'A Shared Risk Link Group (SRLG) assigns a common identifier to multiple optical or IP links that share a common physical resource (such as a fiber cable or conduit). Constrained path algorithms (CSPF) use SRLGs to ensure backup paths do not traverse the same failure point.',
                optionReasons: [
                  'Correct: SRLGs identify links that share physical fate (e.g. same duct or trench) to avoid routing backup paths through them.',
                  'Wrong: SRLG is a physical network constraint model, not human resource staff scheduling.',
                  'Wrong: SRLG is unrelated to software licensing or carrier billing structures.',
                  'Wrong: SRLGs do not throttle or drop traffic; they inform path calculation algorithms.'
                ],
                source: 'RFC 4202: Generalized Multi-Protocol Label Switching (GMPLS) Architecture'
              },
              {
                prompt: 'How does an ingress Provider Edge (PE) router steer customer traffic into an explicit Segment Routing Traffic Engineering (SR-TE) policy?',
                options: [
                  'By matching a BGP Color Extended Community or redirecting to a Binding SID',
                  'By rewriting the customer source MAC address in hardware switching queues',
                  'By sending ICMP redirect messages to the originating customer workstation ',
                  'By restarting the Border Gateway Protocol process across all core routers  '
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Traffic is steered onto an SR-TE policy using several mechanisms: matching a BGP Color Extended Community advertised with the customer prefix, routing directly to the policy\'s Binding SID (BSID), or using policy routing (PBR).',
                optionReasons: [
                  'Correct: Ingress PEs steer traffic onto SR policies via BGP Color Extended Communities, next-hops, or Binding SIDs.',
                  'Wrong: Source MAC rewrite does not steer traffic into Segment Routing policy tunnels.',
                  'Wrong: ICMP redirects are used by hosts on shared subnets, not for steering traffic into SR-TE policies.',
                  'Wrong: Restarting routing processes causes network outages and does not steer traffic.'
                ],
                source: 'RFC 9256: Segment Routing Policy Architecture'
              }
            ]
          }
        ]
      }
    ]
  }
};
