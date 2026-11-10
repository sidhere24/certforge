// CertForge SC-200 read-only labs — original authored content.
// KQL queries and Azure CLI calls documented on Microsoft Learn only.
// Example workspace id is all zeros: placeholders, never a real tenant.

export const LABS = {
  "SC-200-d1s1": {
    "title": "Lab 1.1: Survey the Sentinel + XDR automation surface",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Confirm the subscription context",
      "List the Log Analytics workspaces",
      "List Logic Apps (playbook) workflows",
      "Confirm the responders group"
    ],
    "code": "# Lab 1.1 - automation surface inventory (read-only)\n# automation rules orchestrate alerts; playbooks = Logic App workflows\naz account show --query \"{name:name,tenantId:tenantId,state:state}\" -o json\n\n# Step 2: find the Sentinel workspace(s)\naz monitor log-analytics workspace list --query \"[].{name:name,rg:resourceGroup,retention:retentionInDays}\" -o table\n\n# Step 3: list playbook candidates in the SECOPS resource group\naz logic workflow list -g rg-secops-demo --query \"[].{name:name,state:state}\" -o table\n\n# Step 4: confirm the responders group exists for automation assignments\naz ad group list --display-name 'SOC Responders' --query \"[].{name:displayName,id:id}\" -o table",
    "output": "{\n  \"name\": \"Contoso Security\",\n  \"tenantId\": \"11111111-2222-3333-4444-555555555555\",\n  \"state\": \"Enabled\"\n}\n\nName             Group           Retention\n--------------   --------------  -----------\nsentinel-demo    rg-secops-demo  90\n\nname                       state\n-------------------------  -------\nsentinel-enrich-playbook   Enabled\nsentinel-notify-playbook   Enabled\n\nName             id\n--------------   ------------------------------------\nSOC Responders   aaaa0000-bbbb-cccc-dddd-eeeeeeeeeeee"
  },

  "SC-200-d1s2": {
    "title": "Lab 1.2: Check SIEM roles, retention tiers and workbooks",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Confirm the Sentinel contributor role",
      "List tables and their retention",
      "List workbooks in the workspace",
      "Audit SOC Responder assignments"
    ],
    "code": "# Lab 1.2 - SIEM platform configuration review (read-only)\naz role definition list --name 'Microsoft Sentinel Contributor' --query \"[].{role:roleName,actions:permissions[0].actions[:2]}\" -o table\n\n# Step 2: per-table retention — hot tier defaults to 90 days, up to 730\naz monitor log-analytics workspace table list --workspace-name sentinel-demo -g rg-secops-demo --query \"[].{table:name,plan:totalRetentionInDays}\" -o table\n\n# Step 3: interactive workbooks bound to the workspace\naz resource list --resource-type Microsoft.Insights/workbooks -g rg-secops-demo --query \"[].{name:name,location:location}\" -o table\n\n# Step 4: who holds the Responder role — separation of duties check\naz role assignment list --assignee analyst@contoso.example --query \"[].{role:roleDefinitionName,scope:scope}\" -o table",
    "output": "RoleName                     Actions\n---------------------------  ---------------------------------\nMicrosoft Sentinel Contributor  [\"Microsoft.SecurityInsights/\"]\n\nTable                 Plan\n--------------------  ----\nSigninLogs            90\nSecurityAlert         730\nCommonSecurityLog     365\n\nName                    Location\n----------------------  --------\nsentinel-triage-dash    eastus\n\nRole                     Scope\n----------------------  ----------------------------------------------\nMicrosoft Sentinel Responder  /subscriptions/0000.../sentinel-demo"
  },

  "SC-200-d1s4": {
    "title": "Lab 1.4: Review a custom detection rule and its KQL",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Locate the detection rule",
      "Show its configuration",
      "Test a failed-signin hunting query",
      "Confirm severity and scheduling"
    ],
    "code": "# Lab 1.4 - detection rule review (read-only)\n# custom detections are KQL over advanced hunting tables\naz monitor log-analytics workspace list -g rg-secops-demo --query \"[].{name:name,id:id}\" -o table\n\n# Step 2: list the scheduled query rules\naz monitor scheduled-query list -g rg-secops-demo --query \"[].{name:name,enabled:enabled,severity:severity}\" -o table\n\n# Step 3: run the underlying failed-signin query — top failure sources\naz monitor log-analytics query --workspace 00000000-0000-0000-0000-000000000000 --analytics-query \"SigninLogs | where ResultType != 0 | summarize failures=count() by UserPrincipalName | order by failures desc | take 10\"\n\n# Step 4: inspect the rule details before tuning severity\naz monitor scheduled-query show --name custom-signin-failures -g rg-secops-demo --query \"{name:name,severity:severity,enabled:enabled,frequency:evaluationFrequency}\" -o json",
    "output": "Name           Id\n-------------  ------------------------------------\nsentinel-demo  00000000-0000-0000-0000-000000000000\n\nName                     Enabled  Severity\n-----------------------  -------  --------\ncustom-signin-failures   True     3\ncustom-impossible-travel  True     2\n\nTable rows (10):\nuser              failures\n----------        --------\njdoe@contoso.example   41\nakhan@contoso.example  17\n\n{\n  \"name\": \"custom-signin-failures\",\n  \"severity\": 3,\n  \"enabled\": true,\n  \"evaluationFrequency\": \"PT1H\"\n}"
  },

  "SC-200-d2s2": {
    "title": "Lab 2.2: Reconstruct a device compromise timeline",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Confirm workspace reachability",
      "Query the device event timeline",
      "Pull M365 incident records",
      "Check a known-bad process"
    ],
    "code": "# Lab 2.2 - Defender for Endpoint incident response (read-only)\naz account show --query \"{name:name,state:state}\" -o json\n\n# Step 2: the chronological timeline — process, file, network, registry\naz monitor log-analytics query --workspace 00000000-0000-0000-0000-000000000000 --analytics-query \"DeviceEvents | where DeviceName == 'ws-fin-07' | order by Timestamp desc | take 10\"\n\n# Step 3: incidents that include this device\naz monitor log-analytics query --workspace 00000000-0000-0000-0000-000000000000 --analytics-query \"SecurityIncident | where ProviderNames contains 'Defender' | take 5\"\n\n# Step 4: check for encoded-powershell signal on the host\naz monitor log-analytics query --workspace 00000000-0000-0000-0000-000000000000 --analytics-query \"DeviceProcessEvents | where FileName == 'powershell.exe' and ProcessCommandLine contains '-enc' | take 5\"",
    "output": "{\n  \"name\": \"Contoso Security\",\n  \"state\": \"Enabled\"\n}\n\nDeviceEvents rows (10):\nTimestamp            ActionType        DeviceName  FileName\n-------------------  ----------------  ----------  -------\n2026-11-09 02:14:01  FileCreated       ws-fin-07   invoice.exe\n2026-11-09 02:14:04  ProcessCreated    ws-fin-07   powershell.exe\n\nSecurityIncident rows (5):\nIncidentNumber  Severity  Status\n--------------  --------  --------\n88112           High      Active\n\nDeviceProcessEvents rows (5):\nFileName       CommandLine\n-------------  -----------\npowershell.exe powershell.exe -enc JABzAD...\""
  },

  "SC-200-d2s3": {
    "title": "Lab 2.3: Trace M365 activity with Purview audit data",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Confirm the directory auditor role",
      "Query the unified audit log",
      "Pull directory audit events via Graph",
      "Pull sign-in audit events via Graph"
    ],
    "code": "# Lab 2.3 - M365 investigation (read-only, Purview audit)\naz role assignment list --assignee analyst@contoso.example --query \"[].roleDefinitionName\" -o table\n\n# Step 2: MailItemsAccessed is the crown-jewel audit event — who read mail\naz monitor log-analytics query --workspace 00000000-0000-0000-0000-000000000000 --analytics-query \"OfficeActivity | where Operation == 'MailItemsAccessed' | take 5\"\n\n# Step 3: directory audit events — role changes, app grants, resets\naz rest --method get --uri \"https://graph.microsoft.com/v1.0/auditLogs/directoryAudits?\\$top=5\" --query value -o json\n\n# Step 4: sign-in audit events around the same window\naz rest --method get --uri \"https://graph.microsoft.com/v1.0/auditLogs/signIns?\\$top=5\" --query value -o json",
    "output": "RoleDefinitionName\n------------------\nPrivileged Role Administrator\nSecurity Reader\n\nOfficeActivity rows (5):\nOperation           UserId                  TimeGenerated\n------------------  ----------------------  -------------------\nMailItemsAccessed   jdoe@contoso.example    2026-11-09 02:11:07\n\n[\\n  {\\n    \\\"activityDisplayName\\\": \\\"Add member to role\\\",\\n    \\\"result\\\": \\\"success\\\",\\n    \\\"category\\\": \\\"RoleManagement\\\"\\n  }\\n]\n\n[\\n  {\\n    \\\"userPrincipalName\\\": \\\"jdoe@contoso.example\\\",\\n    \\\"appDisplayName\\\": \\\"OfficeHome\\\",\\n    \\\"ipAddress\\\": \\\"203.0.113.17\\\"\\n  }\\n]"
  },

  "SC-200-d3s2": {
    "title": "Lab 3.2: Hunt with KQL against the hunting tables",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Confirm the workspace resolves",
      "Sample the process-events table",
      "Run a failed-auth hypothesis query",
      "List hunting-relevant workbooks"
    ],
    "code": "# Lab 3.2 - Sentinel threat hunting (read-only)\n# hunting starts with a hypothesis, not an alert\naz monitor log-analytics workspace list -g rg-secops-demo --query \"[].{name:name,id:id}\" -o table\n\n# Step 2: device process baseline — your hunting table\naz monitor log-analytics query --workspace 00000000-0000-0000-0000-000000000000 --analytics-query \"DeviceProcessEvents | take 10\"\n\n# Step 3: hypothesis — compromised service account authenticating from an unusual location\naz monitor log-analytics query --workspace 00000000-0000-0000-0000-000000000000 --analytics-query \"SigninLogs | where ResultType != 0 | summarize failures=count() by UserPrincipalName | order by failures desc | take 10\"\n\n# Step 4: confirm hunting content is registered in the workspace\naz resource list --resource-type Microsoft.Insights/workbooks -g rg-secops-demo --query \"[].{name:name}\" -o table",
    "output": "Name           Id\n-------------  ------------------------------------\nsentinel-demo  00000000-0000-0000-0000-000000000000\n\nDeviceProcessEvents rows (10):\nTimestamp        FileName        DeviceName\n---------------  --------------  ----------\n2026-11-09 01:02  powershell.exe  ws-fin-07\n\nSigninLogs rows (10):\nUserPrincipalName     failures\n--------------------  --------\nsvc-backup@contoso    63\njdoe@contoso.example   12\n\nName\n--------------------\nsentinel-triage-dash\nhunting-baseline"
  }
};
