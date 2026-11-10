// Original AZ-104 lab batch, written from the published lesson content in
// seed/courses/az-104.json. Every command is a documented Azure CLI command
// run against a disposable example subscription; no exam material is copied.
// Shape is consumed by tools/apply-labs.mjs: title, shell_type, arch_flow[4],
// multi-line code and a compact terminal transcript in output.
export const LABS = {
  "AZ-104-d1s3": {
    title: "Lab 1.3: Place a subscription in a management group and build the resource group below it",
    shell_type: "Azure CLI • bash",
    arch_flow: [
      "Tenant (single hierarchy)",
      "Management group mg-platform",
      "Subscription (billing and access boundary)",
      "Resource group rg-app-prod-eastus"
    ],
    code: `# Lab 1.3 - scope, inheritance and resource-group lifecycle
# Example values only: substitute your own sandbox subscription ID.
SUB="00000000-0000-0000-0000-000000000000"

# 1. Confirm the subscription and tenant the session is signed in to
az account show --query "{subscription:name, subscriptionId:id, tenant:tenantId, state:state}" -o table

# 2. List the subscriptions this identity can see
az account list --query "[].{Name:name, SubscriptionId:id, State:state}" -o table

# 3. Create the governance container above the subscriptions
az account management-group create --name "mg-platform" --display-name "Platform"

# 4. Attach the sandbox subscription so policy and RBAC flow down to it
az account management-group subscription add --name "mg-platform" --subscription "$SUB"

# 5. Read the hierarchy back, including children
az account management-group show --name "mg-platform" --expand --recurse

# 6. Create the resource group that shares one workload lifecycle, with tags
az group create --name "rg-app-prod-eastus" --location "eastus" --tags env=prod owner=platform-team costCenter=1234

# 7. Prove the group is tied to one subscription and one location
az group show --name "rg-app-prod-eastus" --query "{name:name, location:location, state:properties.provisioningState, tags:tags}" -o json

# 8. Query the estate by tag (tags are queried, never inherited)
az group list --tag env=prod --query "[].{Name:name, Location:location}" -o table`,
    output: `Subscription      SubscriptionId                        TenantId                              State
----------------  ------------------------------------  ------------------------------------  ---------
Contoso Sandbox   00000000-0000-0000-0000-000000000000  a1b2c3d4-5e6f-4a7b-8c9d-0e1f2a3b4c5d  Enabled

Name             SubscriptionId                        State
---------------  ------------------------------------  ---------
Contoso Sandbox  00000000-0000-0000-0000-000000000000  Enabled
Contoso Dev      11111111-1111-1111-1111-111111111111  Enabled

Name
-----------
mg-platform

Subscription 00000000-0000-0000-0000-000000000000 added to management group mg-platform.

{
  "location": "eastus",
  "name": "rg-app-prod-eastus",
  "state": "Succeeded",
  "tags": {
    "costCenter": "1234",
    "env": "prod",
    "owner": "platform-team"
  }
}

Name                 Location
-------------------  --------
rg-app-prod-eastus   eastus`
  },

  "AZ-104-d1s4": {
    title: "Lab 1.4: Deny an untagged resource with Policy, lock the group and set a budget",
    shell_type: "Azure CLI • bash",
    arch_flow: [
      "Subscription scope",
      "Policy definition (deny effect)",
      "Resource group assignment",
      "CanNotDelete lock + monthly budget"
    ],
    code: `# Lab 1.4 - policy, locks, tags and cost control
SUB="00000000-0000-0000-0000-000000000000"

# 1. Create the resource group the guardrails will apply to
az group create --name "rg-governance-demo" --location "eastus" --tags env=prod costCenter=1234

# 2. Write a policy definition: no env tag means the request is denied
az policy definition create --name "require-env-tag" --display-name "Require env tag on resources" --description "Denies resources that do not carry an env tag." --mode Indexed --rules '{"if":{"field":"tags[env]","exists":"false"},"then":{"effect":"deny"}}'

# 3. Assign the definition at the resource group scope
az policy assignment create --name "require-env-tag-rg" --display-name "Require env tag - governance RG" --policy "require-env-tag" --scope "/subscriptions/$SUB/resourceGroups/rg-governance-demo"

# 4. Read the compliance state the assignment produced
az policy state list --resource-group "rg-governance-demo" --filter "policyAssignmentName eq 'require-env-tag-rg'" --query "[].{Resource:resourceId, Compliance:complianceState}" -o table

# 5. Add a lock that overrides even Owner permissions on the group
az lock create --name "protect-rg-governance" --resource-group "rg-governance-demo" --lock-type CanNotDelete --notes "Change window approval required before deletion"

# 6. Confirm the lock level and scope
az lock show --name "protect-rg-governance" --resource-group "rg-governance-demo" --query "{name:name, level:level, notes:notes}" -o table

# 7. Apply the tags the cost report groups by (tags are not inherited)
az tag create --resource-id "/subscriptions/$SUB/resourceGroups/rg-governance-demo" --tags env=prod costCenter=1234 owner=platform-team

# 8. Read the tags back from the resource group
az tag list --resource-id "/subscriptions/$SUB/resourceGroups/rg-governance-demo" --query "properties.tags" -o json

# 9. Create a monthly budget: it notifies, it does not stop anything
az consumption budget create --budget-name "rg-governance-monthly" --amount 500 --category cost --time-grain Monthly --start-date "2026-11-01" --end-date "2027-10-31"

# 10. Confirm the budget amount and period
az consumption budget show --budget-name "rg-governance-monthly" --query "{name:name, amount:amount, grain:timeGrain}" -o table

# 11. Pull the cost recommendations Advisor makes for this subscription
az advisor recommendation list --category Cost --query "[].{Impact:impact, Problem:shortDescription.problem}" -o table`,
    output: `Policy definition 'require-env-tag' created.

{
  "enforcementMode": "Default",
  "name": "require-env-tag-rg",
  "policyDefinitionId": "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.Authorization/policyDefinitions/require-env-tag",
  "scope": "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg-governance-demo"
}

Resource                                               Compliance
-----------------------------------------------------  ------------
/subscriptions/.../storageAccounts/stgovdemo01         Compliant
/subscriptions/.../virtualNetworks/vnet-gov-demo       NonCompliant

Name                      Level         Notes
------------------------  ------------  ------------------------------------------------
protect-rg-governance     CanNotDelete  Change window approval required before deletion

{
  "costCenter": "1234",
  "env": "prod",
  "owner": "platform-team"
}

Budget 'rg-governance-monthly' created for subscription 00000000-0000-0000-0000-000000000000.

Name                    Amount  Grain
----------------------  ------  -------
rg-governance-monthly   500     Monthly

Impact    Problem
--------  ------------------------------------------------------------
Medium    Right-size or shut down underutilised virtual machines
Low       Consider a reserved instance for steady-state compute`
  },

  "AZ-104-d5s2": {
    title: "Lab 5.2: Trace VM, storage and network behaviour with Monitor Insights and Network Watcher",
    shell_type: "Azure CLI • bash",
    arch_flow: [
      "VM / storage account / VNet",
      "Diagnostic setting + flow log",
      "Log Analytics workspace (law-monitor-eastus)",
      "Insights, IP flow verify and next hop"
    ],
    code: `# Lab 5.2 - monitoring and network diagnosis
# Prerequisites: rg-monitor-eastus already holds vm-app01, stmonitorlab01
# and vnet-app-eastus with subnets 10.20.1.0/24 and 10.20.2.0/24.
SUB="00000000-0000-0000-0000-000000000000"
WS="/subscriptions/$SUB/resourceGroups/rg-monitor-eastus/providers/Microsoft.OperationalInsights/workspaces/law-monitor-eastus"

# 1. Create the workspace that receives platform and guest telemetry
az monitor log-analytics workspace create --resource-group "rg-monitor-eastus" --workspace-name "law-monitor-eastus" --location "eastus"

# 2. Send the VM platform metrics to the workspace
az monitor diagnostic-settings create --name "diag-vm-app01" --resource "/subscriptions/$SUB/resourceGroups/rg-monitor-eastus/providers/Microsoft.Compute/virtualMachines/vm-app01" --workspace "$WS" --metrics '[{"category":"AllMetrics","enabled":true}]'

# 3. Read the last hour of CPU from the platform metrics store
az monitor metrics list --resource "/subscriptions/$SUB/resourceGroups/rg-monitor-eastus/providers/Microsoft.Compute/virtualMachines/vm-app01" --metric "Percentage CPU" --interval PT1M --aggregation Average --offset 1h --query "value[0].timeseries[0].data[].average" -o table

# 4. Query the Perf table that VM Insights populates with guest counters
az monitor log-analytics query --workspace "$WS" --analytics-query "Perf | where ObjectName == 'Processor' and CounterName == '% Processor Time' | summarize AvgCPU = round(avg(CounterValue), 2) by Computer" -o table

# 5. Send blob read and write logs from the storage account to the same workspace
az monitor diagnostic-settings create --name "diag-storage-blob" --resource "/subscriptions/$SUB/resourceGroups/rg-monitor-eastus/providers/Microsoft.Storage/storageAccounts/stmonitorlab01/blobServices/default" --workspace "$WS" --logs '[{"category":"StorageRead","enabled":true},{"category":"StorageWrite","enabled":true}]'

# 6. Record packets with a virtual network flow log (the NSG flow log replacement)
az network watcher flow-log create --name "flow-vnet-app" --resource-group "rg-monitor-eastus" --location "eastus" --vnet "vnet-app-eastus" --storage-account "stmonitorlab01" --workspace "law-monitor-eastus" --traffic-analytics true --retention 30 --enabled true

# 7. Ask the platform which NSG rule decides a TCP 443 flow
az network watcher test-ip-flow --vm "vm-app01" --nic "nic-app01" --direction "Outbound" --protocol "TCP" --local "10.20.1.4:51234" --remote "10.20.2.4:443"

# 8. Confirm the route the flow takes next
az network watcher show-next-hop --vm "vm-app01" --source-ip "10.20.1.4" --dest-ip "10.20.3.4"

# 9. Review the connection monitors watching the path over time
az network watcher connection-monitor list --location "eastus" -o table`,
    output: `{
  "location": "eastus",
  "name": "law-monitor-eastus",
  "provisioningState": "Succeeded",
  "sku": { "name": "PerGB2018" }
}

Diagnostic setting 'diag-vm-app01' created for virtualMachines/vm-app01.

Timestamp             Average
--------------------  -------
2026-11-10T08:15:00Z  16.8
2026-11-10T08:30:00Z  18.2
2026-11-10T08:45:00Z  21.5
2026-11-10T09:00:00Z  17.4

Computer    AvgCPU
----------  ------
vm-app01    18.62

Diagnostic setting 'diag-storage-blob' created for blobServices/default.

Flow log flow-vnet-app created: enabled=true, retention=30, target=vnet-app-eastus.

{
  "access": "Allow",
  "ruleName": "AllowVnetOutBound",
  "sourceIPAddress": "10.20.1.4",
  "destinationIPAddress": "10.20.2.4",
  "destinationPort": "443"
}

{
  "nextHopType": "VnetLocal",
  "routeTableId": ""
}

Name            Monitoring Status
--------------  -----------------
cm-web-to-app   Enabled`
  },

  "AZ-104-d3s1": {
    title: "Lab 3.1: Compile a Bicep file, preview the change and deploy the ARM template twice",
    shell_type: "Azure CLI • bash",
    arch_flow: [
      "main.bicep source",
      "az bicep build → main.json",
      "az deployment group what-if",
      "Incremental deployment + outputs"
    ],
    code: `# Lab 3.1 - infrastructure as code with Bicep and ARM templates
SUB="00000000-0000-0000-0000-000000000000"

# 1. Create the deployment target
az group create --name "rg-arm-demo-eastus" --location "eastus"

# 2. Write a minimal Bicep file: a parameterised storage account
cat > main.bicep <<'EOF'
param storageName string
param location string = resourceGroup().location

resource st 'Microsoft.Storage/storageAccounts@2023-01-01' = {
  name: storageName
  location: location
  sku: { name: 'Standard_LRS' }
  kind: 'StorageV2'
  properties: { minimumTlsVersion: 'TLS1_2' }
}

output storageId string = st.id
EOF

# 3. Compile Bicep down to the ARM template JSON
az bicep build --file main.bicep --outfile main.json

# 4. Validate the template against the resource group before deploying
az deployment group validate --resource-group "rg-arm-demo-eastus" --template-file main.json --parameters storageName=starmdemo01 location=eastus

# 5. Preview exactly what the deployment would create
az deployment group what-if --resource-group "rg-arm-demo-eastus" --template-file main.json --parameters storageName=starmdemo01 location=eastus

# 6. Deploy incrementally and read the template output
az deployment group create --name "deploy-storage" --resource-group "rg-arm-demo-eastus" --template-file main.json --parameters storageName=starmdemo01 location=eastus --query "properties.outputs.storageId.value" -o tsv

# 7. Re-run the same template to prove the deployment is idempotent
az deployment group create --name "deploy-storage-retry" --resource-group "rg-arm-demo-eastus" --template-file main.json --parameters storageName=starmdemo01 location=eastus --query "properties.provisioningState" -o tsv

# 8. Export the deployed group as JSON and decompile it back towards Bicep
az group export --resource-group "rg-arm-demo-eastus" > exported.json
az bicep decompile --file exported.json`,
    output: `(no output - main.json written next to main.bicep)

{
  "properties": {
    "mode": "Incremental",
    "provisioningState": "Succeeded"
  },
  "type": "Microsoft.Resources/deployments"
}

Resource changes: 1 to create, 0 to modify, 0 to delete.

  + Microsoft.Storage/storageAccounts/starmdemo01
      kind: StorageV2
      location: eastus
      sku.name: Standard_LRS

/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg-arm-demo-eastus/providers/Microsoft.Storage/storageAccounts/starmdemo01
Succeeded
Exported template written to exported.json
WARNING: Decompilation is best-effort. Review exported.bicep before use.`
  },

  "AZ-104-d1s1": {
    title: "Lab 1.1: Create a member and a security group, then check licence and SSPR readiness",
    shell_type: "Azure CLI • bash",
    arch_flow: [
      "Microsoft Entra tenant",
      "Member user + guest invitation",
      "Security group membership",
      "Licence inventory + SSPR methods"
    ],
    code: `# Lab 1.1 - users, groups, licences and self-service password reset
# Replace the example tenant domain and object IDs with your own lab values.

# 1. Create a member account for a new starter
az ad user create --display-name "Priya Nair" --user-principal-name "priya.nair@contoso-lab.onmicrosoft.com" --password "Temporary-Passw0rd!2026" --mail-nickname "priya.nair"

# 2. Read the object back and capture its object ID
az ad user show --id "priya.nair@contoso-lab.onmicrosoft.com" --query "{displayName:displayName, upn:userPrincipalName, objectId:id, accountEnabled:accountEnabled}" -o table

# 3. Create a security group (access control only - no mailbox)
az ad group create --display-name "Finance-Analysts" --mail-nickname "finance-analysts" --description "Access group for the finance reporting workspace"

# 4. Add the member by object ID
az ad group member add --group "Finance-Analysts" --member-id "6f1c2d3e-4a5b-6c7d-8e9f-0a1b2c3d4e5f"

# 5. List the members of the group
az ad group member list --group "Finance-Analysts" --query "[].{Name:displayName, Upn:userPrincipalName}" -o table

# 6. Confirm the membership answer the platform returns
az ad group member check --group "Finance-Analysts" --member-id "6f1c2d3e-4a5b-6c7d-8e9f-0a1b2c3d4e5f" --query "value" -o tsv

# 7. Invite an external collaborator as a guest, not a member
az rest --method POST --url "https://graph.microsoft.com/v1.0/invitations" --headers "Content-Type=application/json" --body '{"invitedUserDisplayName":"Sam Okafor (Vendor)","invitedUserEmailAddress":"sam.okafor@fabrikam.example","sendInvitationMessage":true,"inviteRedirectUrl":"https://myapps.microsoft.com"}'

# 8. Inventory the licences the tenant owns and how many are consumed
az rest --method GET --url "https://graph.microsoft.com/v1.0/subscribedSkus" --query "value[].{Sku:skuPartNumber, Enabled:prepaidUnits.enabled, Consumed:consumedUnits}" -o table

# 9. Check which authentication methods the user has registered for SSPR
az rest --method GET --url "https://graph.microsoft.com/v1.0/users/6f1c2d3e-4a5b-6c7d-8e9f-0a1b2c3d4e5f/authentication/methods" --query "value[].'@odata.type'" -o table`,
    output: `{
  "accountEnabled": true,
  "displayName": "Priya Nair",
  "id": "6f1c2d3e-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
  "userPrincipalName": "priya.nair@contoso-lab.onmicrosoft.com"
}

DisplayName  Upn                                     ObjectId
-----------  --------------------------------------  ------------------------------------
Priya Nair   priya.nair@contoso-lab.onmicrosoft.com  6f1c2d3e-4a5b-6c7d-8e9f-0a1b2c3d4e5f

{
  "displayName": "Finance-Analysts",
  "id": "9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d",
  "mailNickname": "finance-analysts",
  "securityEnabled": true
}

Name         Upn
-----------  --------------------------------------
Priya Nair   priya.nair@contoso-lab.onmicrosoft.com

true

{
  "invitedUserDisplayName": "Sam Okafor (Vendor)",
  "invitedUserEmailAddress": "sam.okafor@fabrikam.example",
  "status": "PendingAcceptance"
}

Sku              Enabled  Consumed
---------------  -------  --------
ENTERPRISEPACK   250      184
AAD_PREMIUM      250      240

@odata.type
------------------------------------------------
#microsoft.graph.microsoftAuthenticatorAuthenticationMethod
#microsoft.graph.phoneAuthenticationMethod`
  },

  "AZ-104-d4s3": {
    title: "Lab 4.3: Publish a DNS record and put a Standard load balancer behind it",
    shell_type: "Azure CLI • bash",
    arch_flow: [
      "Public DNS zone contoso-labs.com",
      "Private DNS zone + VNet link",
      "Standard public IP + load balancer frontend",
      "Health probe + load-balancing rule"
    ],
    code: `# Lab 4.3 - Azure DNS, Private DNS and Azure Load Balancer
SUB="00000000-0000-0000-0000-000000000000"

# 1. Create the public zone that will answer for the lab domain
az network dns zone create --resource-group "rg-net-eastus" --name "contoso-labs.com"

# 2. Create the A record set and point it at the public frontend address
az network dns record-set a create --resource-group "rg-net-eastus" --zone-name "contoso-labs.com" --name "www" --ttl 300
az network dns record-set a add-record --resource-group "rg-net-eastus" --zone-name "contoso-labs.com" --record-set-name "www" --ipv4-address "203.0.113.10"

# 3. Use a CNAME for a name that points at another name (never at the zone root)
az network dns record-set cname set-record --resource-group "rg-net-eastus" --zone-name "contoso-labs.com" --record-set-name "portal" --cname "www.contoso-labs.com"

# 4. List the records in the public zone
az network dns record-set list --resource-group "rg-net-eastus" --zone-name "contoso-labs.com" --query "[?type=='Microsoft.Network/dnszones/A' || type=='Microsoft.Network/dnszones/CNAME'].{Name:name, Type:type, TTL:ttl}" -o table

# 5. Create the private zone used by the internal application
az network private-dns zone create --resource-group "rg-net-eastus" --name "contoso.internal"

# 6. Link the application virtual network so names resolve inside it
az network private-dns link vnet create --resource-group "rg-net-eastus" --zone-name "contoso.internal" --name "link-vnet-app" --virtual-network "vnet-app-eastus" --registration-enabled false

# 7. Create the internal A record for the API
az network private-dns record-set a create --resource-group "rg-net-eastus" --zone-name "contoso.internal" --name "api" --ttl 300
az network private-dns record-set a add-record --resource-group "rg-net-eastus" --zone-name "contoso.internal" --record-set-name "api" --ipv4-address "10.20.1.10"

# 8. Create the Standard public IP and the load balancer frontend
az network public-ip create --resource-group "rg-net-eastus" --name "pip-lb-app" --sku Standard --allocation-method Static
az network lb create --resource-group "rg-net-eastus" --name "lb-app" --sku Standard --public-ip-address "pip-lb-app" --frontend-ip-name "fe-app" --backend-pool-name "be-app"

# 9. Add the health probe and route port 80 through it
az network lb probe create --resource-group "rg-net-eastus" --lb-name "lb-app" --name "probe-http" --protocol "Tcp" --port 80 --interval 5 --threshold 2
az network lb rule create --resource-group "rg-net-eastus" --lb-name "lb-app" --name "rule-http" --protocol "Tcp" --frontend-port 80 --backend-port 80 --frontend-ip-name "fe-app" --backend-pool-name "be-app" --probe-name "probe-http"

# 10. Show the record target and the load balancer shape
az network dns record-set a show --resource-group "rg-net-eastus" --zone-name "contoso-labs.com" --name "www" --query "{name:name, addresses:aRecords[].ipv4Address}" -o table
az network lb show --resource-group "rg-net-eastus" --name "lb-app" --query "{name:name, sku:sku.name, probe:probes[0].name, rule:loadBalancingRules[0].name}" -o table`,
    output: `{
  "name": "contoso-labs.com",
  "numberOfRecordSets": 4,
  "type": "Microsoft.Network/dnszones"
}

Name    Type  TTL
------  ----  -----
portal  CNAME 3600
www     A     300

{
  "name": "contoso.internal",
  "numberOfRecordSets": 1
}

Link link-vnet-app created for zone contoso.internal.

{
  "name": "www",
  "addresses": [ "203.0.113.10" ]
}

{
  "name": "lb-app",
  "sku": "Standard",
  "probe": "probe-http",
  "rule": "rule-http"
}`
  },

  "AZ-104-d4s2": {
    title: "Lab 4.2: Filter with NSG and ASG, then reach storage through Bastion and Private Link",
    shell_type: "Azure CLI • bash",
    arch_flow: [
      "VNet subnets (app, AzureBastionSubnet)",
      "NSG rules using application security groups",
      "Azure Bastion host (no public IP on VMs)",
      "Service endpoint + private endpoint"
    ],
    code: `# Lab 4.2 - NSG, ASG, Bastion, service endpoint and private endpoint
# Prerequisites: vnet-app-eastus with snet-app 10.20.1.0/24, vm-app01/nic-app01,
# and storage account stsecurelab01 already exist in rg-secure-eastus.
SUB="00000000-0000-0000-0000-000000000000"

# 1. Create the two application security groups and the NSG
az network asg create --resource-group "rg-secure-eastus" --name "asg-web" --location "eastus"
az network asg create --resource-group "rg-secure-eastus" --name "asg-app" --location "eastus"
az network nsg create --resource-group "rg-secure-eastus" --name "nsg-app" --location "eastus"

# 2. Allow HTTPS from the web tier to the app tier before the default rules
az network nsg rule create --resource-group "rg-secure-eastus" --nsg-name "nsg-app" --name "allow-web-to-app-443" --priority 200 --direction "Inbound" --access "Allow" --protocol "Tcp" --source-asgs "asg-web" --destination-asgs "asg-app" --source-port-range "*" --destination-port-range "443"

# 3. Show the rule in priority order
az network nsg rule list --resource-group "rg-secure-eastus" --nsg-name "nsg-app" --query "[].{Priority:priority, Name:name, Direction:direction, Access:access, Port:destinationPortRange}" -o table

# 4. Create the dedicated Bastion subnet, public IP and host
az network vnet subnet create --resource-group "rg-secure-eastus" --vnet-name "vnet-app-eastus" --name "AzureBastionSubnet" --address-prefixes "10.20.10.0/26"
az network public-ip create --resource-group "rg-secure-eastus" --name "pip-bastion" --sku Standard --allocation-method Static
az network bastion create --resource-group "rg-secure-eastus" --name "bastion-app" --vnet-name "vnet-app-eastus" --public-ip-address "pip-bastion" --location "eastus" --sku "Standard"

# 5. Keep storage traffic on the Azure backbone with a service endpoint
az network vnet subnet update --resource-group "rg-secure-eastus" --vnet-name "vnet-app-eastus" --name "snet-app" --service-endpoints "Microsoft.Storage"

# 6. Add a private endpoint for blob, then close the public path
az network private-endpoint create --resource-group "rg-secure-eastus" --name "pe-storage-blob" --vnet-name "vnet-app-eastus" --subnet "snet-app" --private-connection-resource-id "/subscriptions/$SUB/resourceGroups/rg-secure-eastus/providers/Microsoft.Storage/storageAccounts/stsecurelab01" --group-id "blob" --connection-name "conn-storage-blob"
az storage account update --resource-group "rg-secure-eastus" --name "stsecurelab01" --public-network-access "Disabled"

# 7. Confirm the private link connection was approved
az network private-endpoint show --resource-group "rg-secure-eastus" --name "pe-storage-blob" --query "{name:name, state:privateLinkServiceConnections[0].privateLinkServiceConnectionState.status}" -o table

# 8. Read the effective rules that apply to the application NIC
az network nic list-effective-nsg --resource-group "rg-secure-eastus" --name "nic-app01" --query "value[0].effectiveSecurityRules[].{Priority:priority, Name:name, Access:access}" -o table`,
    output: `{
  "name": "asg-web",
  "provisioningState": "Succeeded",
  "resourceGuid": "6c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f"
}

{
  "name": "asg-app",
  "provisioningState": "Succeeded",
  "resourceGuid": "7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a"
}

Priority  Name                  Direction  Access  Port
--------  --------------------  ---------  ------  ----
200       allow-web-to-app-443  Inbound    Allow   443

Bastion host bastion-app created with sku Standard (provisioningState: Succeeded).
Subnet snet-app serviceEndpoints: Microsoft.Storage

Private endpoint pe-storage-blob created (connection state: Approved).

Name              State
----------------  ---------
pe-storage-blob   Approved

{
  "storageAccount": "stsecurelab01",
  "publicNetworkAccess": "Disabled",
  "privateEndpointConnections": 1
}

Priority  Name                  Access
--------  --------------------  ------
200       allow-web-to-app-443  Allow
65000     AllowVnetInBound      Allow
65500     DenyAllInbound        Deny`
  },

  "AZ-104-d5s3": {
    title: "Lab 5.3: Protect a VM with a Recovery Services vault and add a Backup vault",
    shell_type: "Azure CLI • bash",
    arch_flow: [
      "Recovery Services vault rsv-prod-eastus",
      "Backup policy (daily, long retention)",
      "Protected VM + on-demand recovery point",
      "Backup vault for storage data"
    ],
    code: `# Lab 5.3 - Azure Backup vaults, policy, recovery points and Backup vault
# Prerequisites: rg-backup-eastus exists; vm-app01 runs in rg-app-eastus.
SUB="00000000-0000-0000-0000-000000000000"

# 1. Create the classic vault that protects the VM workloads
az backup vault create --resource-group "rg-backup-eastus" --name "rsv-prod-eastus" --location "eastus"

# 2. Read the soft delete and cross-region restore settings
az backup vault backup-properties show --resource-group "rg-backup-eastus" --name "rsv-prod-eastus" --query "{softDelete:softDeleteFeatureState, crossRegionRestore:crossRegionRestoreFlag}" -o table

# 3. Turn on cross-region restore so a restore in the paired region is on demand
az backup vault backup-properties set --resource-group "rg-backup-eastus" --name "rsv-prod-eastus" --cross-region-restore-flag "true"

# 4. Protect the VM with the built-in daily policy
az backup protection enable-for-vm --resource-group "rg-backup-eastus" --vault-name "rsv-prod-eastus" --vm "vm-app01" --policy-name "DefaultPolicy"

# 5. Read the container and item names the vault assigned
az backup item list --resource-group "rg-backup-eastus" --vault-name "rsv-prod-eastus" --backup-management-type "AzureIaasVM" --query "[].{Container:containerName, Item:name, Status:properties.protectionStatus}" -o table

# 6. Take an on-demand recovery point before the change window
az backup protection backup-now --resource-group "rg-backup-eastus" --vault-name "rsv-prod-eastus" --container-name "IaasVMContainer;iaasvmcontainerv2;rg-app-eastus;vm-app01" --item-name "VM;iaasvmcontainerv2;rg-app-eastus;vm-app01" --retain-until "10-12-2026"

# 7. List the recovery points now held for the item
az backup recoverypoint list --resource-group "rg-backup-eastus" --vault-name "rsv-prod-eastus" --container-name "IaasVMContainer;iaasvmcontainerv2;rg-app-eastus;vm-app01" --item-name "VM;iaasvmcontainerv2;rg-app-eastus;vm-app01" --query "[].{Name:name, Time:properties.recoveryPointTime, Tier:properties.recoveryPointTierDetails[0].type}" -o table

# 8. Create the newer Backup vault for the vaulted backup of modern data services
az dataprotection backup-vault create --resource-group "rg-backup-eastus" --vault-name "bv-storage-eastus" --location "eastus" --storage-setting "[{type:LocallyRedundant,datastore-type:VaultStore}]"

# 9. Review the jobs the Recovery Services vault has run
az backup job list --resource-group "rg-backup-eastus" --vault-name "rsv-prod-eastus" --query "[].{Job:properties.entityFriendlyName, Status:properties.status, Operation:properties.operation}" -o table`,
    output: `{
  "name": "rsv-prod-eastus",
  "location": "eastus",
  "properties": { "provisioningState": "Succeeded" }
}

SoftDelete  CrossRegionRestore
----------  ------------------
Enabled     False

Vault rsv-prod-eastus updated.

{
  "crossRegionRestoreFlag": true,
  "softDeleteFeatureState": "Enabled"
}

Enabling protection for VM vm-app01 with policy DefaultPolicy...
Protection enabled. Item: VM;iaasvmcontainerv2;rg-app-eastus;vm-app01

Container                                          Item                                        Status
-------------------------------------------------  ------------------------------------------  --------
IaasVMContainer;iaasvmcontainerv2;rg-app-eastus...  VM;iaasvmcontainerv2;rg-app-eastus;vm-app01  Protected

Backup job started: jobId=8c7d6e5f-4a3b-2c1d-0e9f-8a7b6c5d4e3f, status=InProgress

Name                                      Time                  Tier
----------------------------------------  --------------------  ---------
8c7d6e5f-4a3b-2c1d-0e9f-8a7b6c5d4e3f      2026-11-10T09:24:11Z  Snapshot

Backup vault bv-storage-eastus created (storage setting: VaultStore, LocallyRedundant).

Job                                  Status      Operation
-----------------------------------  ----------  ------------------
vm-app01                             Completed   Backup
vm-app01                             Completed   ConfigureBackup`
  }
};
