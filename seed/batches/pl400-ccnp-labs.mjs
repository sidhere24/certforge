export const LABS = {
  "PL-400-d1s1": {
    "title": "Lab 1.1: Design the Power Platform technical architecture",
    "shell_type": "Power Platform CLI • bash",
    "arch_flow": ["Connect environment", "List auth profiles", "Initialize solution", "List solution files"],
    "code": "// 1. pac auth create --name contoso-dev --url https://contoso-dev.crm.dynamics.com\n// 2. pac auth list\n// 3. pac solution init --publisher-name \"Contoso Ltd\" --publisher-prefix contoso\n// 4. ls contoso_Solution",
    "output": "Profile 'contoso-dev' created and set as default.\nNAME            URL                                        DEFAULT\ncontoso-dev     https://contoso-dev.crm.dynamics.com       *\nSolution initialized in contoso_Solution\n[Content_Types].xml  Solution.xml  contoso_Solution.zip"
  },
  "PL-400-d2s1": {
    "title": "Lab 2.1: Add client script to a model-driven app form",
    "shell_type": "Power Platform CLI • bash",
    "arch_flow": ["Connect environment", "List auth profiles", "Initialize solution", "Write client script"],
    "code": "// 1. pac auth create --name contoso-dev --url https://contoso-dev.crm4.dynamics.com\n// 2. pac auth list\n// 3. pac solution init --publisher-name \"Contoso Ltd\" --publisher-prefix contoso\n// 4. cat > SetDiscount.js <<'EOF'\n// function setDiscount(executionContext) {\n//   const formContext = executionContext.getFormContext();\n//   formContext.ui.setFormNotification(\"Discount set\", \"INFO\", \"contosoDiscount\");\n// }\n// EOF\n// ls SetDiscount.js",
    "output": "Profile 'contoso-dev' created and set as default.\nNAME            URL                                        DEFAULT\ncontoso-dev     https://contoso-dev.crm4.dynamics.com      *\nSolution initialized in contoso_Solution\nSetDiscount.js"
  },
  "PL-400-d3s1": {
    "title": "Lab 3.1: Create and reference a Dataverse plug-in project",
    "shell_type": "Power Platform CLI • bash",
    "arch_flow": ["Connect environment", "List auth profiles", "Initialize solution", "Add plug-in project"],
    "code": "// 1. pac auth create --name contoso-dev --url https://contoso-dev.crm.dynamics.com\n// 2. pac auth list\n// 3. pac solution init --publisher-name \"Contoso Ltd\" --publisher-prefix contoso\n// 4. pac solution add-reference --path ./Contoso.PlugIns.csproj",
    "output": "Profile 'contoso-dev' created and set as default.\nNAME            URL                                        DEFAULT\ncontoso-dev     https://contoso-dev.crm.dynamics.com       *\nSolution initialized in contoso_Solution\nReference './Contoso.PlugIns.csproj' added to solution contoso_Solution"
  },
  "CCNP-ENT-d6s1": {
    "title": "Lab 6.1: Inspect Azure network automation targets",
    "shell_type": "Azure CLI • bash",
    "arch_flow": ["Show account", "List resource groups", "List virtual networks", "List network security groups"],
    "code": "// 1. az account show\n// 2. az group list\n// 3. az network vnet list --resource-group rg-netauto\n// 4. az network nsg list --resource-group rg-netauto",
    "output": "{\n  \"environmentName\": \"AzureCloud\",\n  \"homeTenantId\": \"11111111-1111-1111-1111-111111111111\",\n  \"user\": { \"name\": \"admin@contoso-dev.onmicrosoft.com\" }\n}\n[\n  { \"name\": \"rg-netauto\", \"location\": \"eastus\" }\n]\n[\n  { \"name\": \"vnet-netauto\", \"addressSpace\": [\"10.0.0.0/16\"] }\n]\n[\n  { \"name\": \"nsg-web-tier\", \"securityRules\": 4 }\n]"
  },
  "CCNP-ENT-d6s2": {
    "title": "Lab 6.2: Verify device telemetry for AI-assisted operations",
    "shell_type": "Cisco IOS-XE • bash",
    "arch_flow": ["Show software version", "Show IP route table", "Show interface summary", "Show running configuration"],
    "code": "// 1. show version\n// 2. show ip route\n// 3. show ip interface brief\n// 4. show running-config",
    "output": "Cisco IOS XE Software, Version 17.12.0a\nGateway of last resort is 10.0.0.1 to network 0.0.0.0\n  10.0.0.0/24 is subnetted, 1 subnets\nC        10.0.0.0 is directly connected, GigabitEthernet0/0\nInterface              IP-Address      OK? Method Status   Protocol\nGigabitEthernet0/0     10.0.0.2        YES DHCP   up       up\nhostname contoso-access\ninterface GigabitEthernet0/0\n ip address 10.0.0.2 255.255.255.0\nno ip routing"
  },
  "CCNP-ENT-d7s1": {
    "title": "Lab 7.1: Review device state before the exam",
    "shell_type": "Cisco IOS-XE • bash",
    "arch_flow": ["Show software version", "Show IP protocols", "Show OSPF neighbors", "Show ARP table"],
    "code": "// 1. show version\n// 2. show ip protocols\n// 3. show ip ospf neighbor\n// 4. show ip arp",
    "output": "Cisco IOS XE Software, Version 17.12.0a\nRouting for Networks:\n  10.0.0.0 0.0.0.255 area 0.0.0.0\nNeighbor ID      Pri  State       Dead Time   Address         Interface\n10.0.0.1           1  FULL/DR     00:00:39    10.0.0.1        GigabitEthernet0/0\nProtocol  Address          Age (min)  Hardware Addr   Type   Interface\nARPA      10.0.0.1           63       aabb.ccdd.ee00  ARPA   GigabitEthernet0/0"
  }
};
