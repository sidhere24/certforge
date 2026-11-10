// CertForge CCNP-ENT read-only labs — original authored content.
// IOS-XE commands are canonical "show" forms — read-only review, never config changes.

export const LABS = {
  "CCNP-ENT-d6s1": {
    "title": "Lab 6.1: Inspect a device for automation hooks and REST reachability",
    "shell_type": "Cisco IOS-XE • bash",
    "arch_flow": [
      "Confirm the software image and platform",
      "List reachable automation endpoints",
      "Check for registered EEM applets",
      "Verify the running config snippet that matters"
    ],
    "code": "# Lab 6.1 - network automation + programmability review (read-only)\nshow version\n\n# Step 2: interfaces the automation stack could target\nshow ip interface brief\n\n# Step 3: are any Embedded Event Manager applets already registered?\nshow event manager policy registered\n\n# Step 4: confirm the config pieces an automation toolchain depends on\nshow running-config | include applet|netconf|restconf",
    "output": "Cisco IOS XE Software, Version 17.12.03a\nCisco CSR1000V (VXE) processor\n\nInterface              IP-Address      OK? Method Status  Protocol\nGigabitEthernet1       10.0.0.2        YES DHCP   up      up\n\nNo event manager applets registered.\n\nnetconf-yang  (config)\nrestconf      (feature enabled)"
  },

  "CCNP-ENT-d6s2": {
    "title": "Lab 6.2: Read device telemetry the way an AI assistant would",
    "shell_type": "Cisco IOS-XE • bash",
    "arch_flow": [
      "Confirm platform and version",
      "Check CPU and memory pressure",
      "Check interface error counters",
      "Scan recent syslogs for patterns"
    ],
    "code": "# Lab 6.2 - telemetry for AI-assisted operations (read-only)\nshow version\n\n# Step 2: is the box healthy enough for assisted operations?\nshow processes cpu sorted\n\n# Step 3: interface health signals an assurance model would ingest\nshow interfaces summary\n\n# Step 4: recent syslog — the events an AI assistant patterns in\nshow logging | include %",
    "output": "Cisco IOS XE Software, Version 17.12.03a\npid=1\nuname=Linux\n\nCPU utilization for five seconds: 2%/0%; one minute: 3%; five minutes: 4%\n\nInterface RQ/s Tx/s Rx/s Tx/s  Gross/s\nGi0/0    999   100  9.5M  990K  10.4M\n\n*Oct 12 13:04:01: %LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0, changed state to up\n*Oct 12 13:05:33: %SEC_PKTINFO-5-PKTINFO: ..."
  },

  "CCNP-ENT-d7s1": {
    "title": "Lab 7.1: Review device state as a pre-exam sanity check",
    "shell_type": "Cisco IOS-XE • bash",
    "arch_flow": [
      "Note platform and clock state",
      "Confirm routes are learned",
      "Check OSPF neighbour health",
      "Resolve the ARP table"
    ],
    "code": "# Lab 7.1 - final review check: verify the device state story\nshow version\nshow clock\n\n# Step 2: routing table sanity — the path a scenario question lives on\nshow ip route\n\n# Step 3: OSPF neighbour adjacency (must be FULL/DR or FULL/BDR)\nshow ip ospf neighbor\n\n# Step 4: ARP table for the segment you're reviewing\nshow ip arp",
    "output": "Cisco IOS XE Software, Version 17.12.03a\nOct 12 16:42:11.023 UTC\n\nGateway of last resort is 10.0.0.1 to network 0.0.0.0\nC    10.0.0.0/24 is directly connected, GigabitEthernet0/0\nS*   0.0.0.0/0 [1/0] via 10.0.0.1\n\nNeighbor ID     Pri  State     Dead Time  Address       Interface\n10.0.0.1          1  FULL/DR   00:00:35    10.0.0.1      GigabitEthernet0/0\n\nProtocol  Address       Age (min)  Hardware Addr   Type   Interface\nARPA      10.0.0.1        63       aabb.ccdd.ee00  ARPA   GigabitEthernet0/0"
  }
};
