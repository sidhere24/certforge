// CertForge SC-300 read-only labs — original authored content, never copied from an item bank
// and never derived from leaked exam material.
// Every command is a real, documented Microsoft Graph PowerShell cmdlet (canonical parameter
// forms only). All steps are read-only inspection, safe for a careful administrator.
// Example identity values use the fictional tenant contoso.example.

export const LABS = {
  "SC-300-d2s2": {
    "title": "Lab 2.2: Audit Conditional Access policies and named locations",
    "shell_type": "PowerShell • Microsoft.Graph",
    "arch_flow": [
      "Sign in with Policy.Read.All",
      "Inventory every CA policy and its state",
      "Drill into a policy's conditions and grants",
      "List named locations and report-only policies"
    ],
    "code": "# Lab 2.2 - Conditional Access audit (read-only inspection)\n# Module: Microsoft.Graph (Microsoft.Graph.Identity.SignIns)\n# PowerShell: Connect-MgGraph -Scopes \"Policy.Read\"\nConnect-MgGraph -Scopes \"Policy.Read.All\"\nGet-MgContext | Select-Object TenantId, Account\n\n# Step 2: inventory every Conditional Access policy, its enforcement state,\n# assignments (who/what) and whether MFA is a grant control\n$Policies = Get-MgIdentityConditionalAccessPolicy -All\n$Policies | ForEach-Object {\n    [PSCustomObject]@{\n        DisplayName  = $_.DisplayName\n        State        = $_.State\n        IncludeUsers = ($_.Conditions.Users.IncludeUsers -join ',')\n        IncludeApps  = ($_.Conditions.Applications.IncludeApplications -join ',')\n        RequiresMFA  = ($_.GrantControls.BuiltInControls -contains 'mfa')\n    }\n} | Format-Table -AutoSize\n\n# Step 3: drill into the baseline admin-MFA policy to study conditions and\n# grant controls, exactly the way Microsoft Learn's CA documentation describes\n$MfaPolicy = $Policies | Where-Object { $_.DisplayName -eq 'Baseline - Require MFA for admins' }\n$MfaPolicy.Conditions | ConvertTo-Json -Depth 5\n$MfaPolicy.GrantControls | ConvertTo-Json\n\n# Step 4: named locations power the location condition; also confirm which\n# policies are still only in report-only mode</doc>Mode, not yet enforcing\nGet-MgIdentityConditionalAccessNamedLocation -All | Select-Object DisplayName, Id | Format-Table -AutoSize\n$Policies | Where-Object { $_.State -eq 'enabledForReportingButNotEnforced' } | Select-Object DisplayName | Format-Table -AutoSize"
  },