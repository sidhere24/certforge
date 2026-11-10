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
    "code": "# Lab 2.2 - Conditional Access audit (read-only inspection)\n# Module: Microsoft.Graph (Microsoft.Graph.Identity.SignIns)\nConnect-MgGraph -Scopes \"Policy.Read.All\"\nGet-MgContext | Select-Object TenantId, Account\n\n# Step 2: inventory every Conditional Access policy, its enforcement state,\n# assignments (who/what), and whether MFA is one of the grant controls\n$Policies = Get-MgIdentityConditionalAccessPolicy -All\n$Policies | ForEach-Object {\n    [PSCustomObject]@{\n        DisplayName  = $_.DisplayName\n        State        = $_.State\n        IncludeUsers = ($_.Conditions.Users.IncludeUsers -join ',')\n        IncludeApps  = ($_.Conditions.Applications.IncludeApplications -join ',')\n        RequiresMFA  = ($_.GrantControls.BuiltInControls -contains 'mfa')\n    }\n} | Format-Table -AutoSize\n\n# Step 3: drill into the baseline admin-MFA policy to study its conditions\n# and grant controls, as documented on Microsoft Learn for CA policies\n$MfaPolicy = $Policies | Where-Object { $_.DisplayName -eq 'Baseline - Require MFA for admins' }\n$MfaPolicy.Conditions | ConvertTo-Json -Depth 5\n$MfaPolicy.GrantControls | ConvertTo-Json\n\n# Step 4: named locations back the location condition; also confirm which\n# policies are still running in report-only mode and not yet enforcing\nGet-MgIdentityConditionalAccessNamedLocation -All | Select-Object DisplayName, Id | Format-Table -AutoSize\n$Policies | Where-Object { $_.State -eq 'enabledForReportingButNotEnforced' } | Select-Object DisplayName | Format-Table -AutoSize",
    "output": "Welcome to Microsoft Graph!\n\nTenantId         Account\n--------         -------\naaaabbbb-...     admin@contoso.example\n\nDisplayName                         State              IncludeUsers            IncludeApps      RequiresMFA\n-----------                         -----              ------------            -----------      -----------\nBaseline - Require MFA for admins   enabled            [\"ab474c04-...\"]        [\"All\"]          True\nGuests - require MFA on unmanaged   enabled            [\"guests\"]              [\"All\"]          True\nCA - step-up on sign-in risk        enabledForRe...    [\"All\"]                 [\"office365\"]    False\n\n{\n  \"applications\": { \"includeApplications\": [\"All\"] },\n  \"users\": { \"includeUsers\": [\"ab474c04-...\"], \"excludeUsers\": null },\n  \"locations\": { \"includeLocations\": [\"All\"], \"excludeLocations\": [\"trusted-f7e4\"] }\n}\n\n{\n  \"builtInControls\": [ \"mfa\" ],\n  \"customAuthenticationFactors\": [],\n  \"operator\": \"OR\"\n}\n\nDisplayName            Id\n-----------            --\nTrusted - contoso HQ   7d3f1c2e-...\nBranch - Denver edges  8b1ae410-...\n\nDisplayName\n-----------\nCA - step-up on sign-in risk"
  },

  "SC-300-d2s3": {
    "title": "Lab 2.3: Investigate risky users, risk detections, and the MFA registration policy",
    "shell_type": "PowerShell • Microsoft.Graph",
    "arch_flow": [
      "Sign in with risk read scopes",
      "Inventory risky users by level and state",
      "Review the raw risk detections behind them",
      "Inspect the authentication methods policy"
    ],
    "code": "# Lab 2.3 - ID Protection risk investigation (read-only inspection)\n# Module: Microsoft.Graph (Microsoft.Graph.Identity.SignIns)\nConnect-MgGraph -Scopes \"IdentityRiskyUser.Read.All\", \"IdentityRiskEvent.Read.All\", \"Policy.Read.All\"\n\n# Step 2: inventory every user currently flagged by ID Protection. Risk level\n# shows detection confidence (low/medium/high); risk state shows lifecycle\n# (atRisk, confirmedCompromised, remediated, dismissed)\n$Risky = Get-MgRiskyUser -All\n$Risky | Select-Object UserPrincipalName, RiskLevel, RiskState, RiskLastRefreshedDateTime |\n    Sort-Object RiskLevel | Format-Table -AutoSize\n\n# Step 3: pull the raw risk detections - the individual signals (leaked\n# credentials, unfamiliar sign-in properties, atypical travel, ...) that drove\n# each user's risk level\nGet-MgRiskDetection -All |\n    Select-Object UserPrincipalName, RiskEventType, RiskLevel, RiskState, DetectedDateTime |\n    Sort-Object DetectedDateTime -Descending | Format-Table -AutoSize\n\n# Step 4: the tenant authentication methods policy also carries the MFA\n# registration campaign settings (who is prompted to set up MFA and how)\n$AMP = Get-MgPolicyAuthenticationMethodPolicy\n$AMP | Select-Object Id, DisplayName\n$AMP.AuthenticationMethodConfigurations | Select-Object Id, State | Format-Table -AutoSize\n$AMP.RegistrationEnforcement | ConvertTo-Json -Depth 3",
    "output": "Welcome to Microsoft Graph!\n\nUserPrincipalName       RiskLevel RiskState  RiskLastRefreshedDateTime\n-----------------       --------- ---------  -------------------------\ngdavis@contoso.example  high      atRisk     11/7/2026 3:12:04 PM\nacruz@contoso.example   low       confirmedCompromised 11/6/2026 9:41:55 AM\n\nUserPrincipalName       RiskEventType       RiskLevel RiskState DetectedDateTime\n-----------------       -------------       --------- --------- ----------------\ngdavis@contoso.example  leakedCredentials   high      atRisk    11/7/2026 3:12:01 PM\ngdavis@contoso.example  unlikelyTravel      medium    atRisk    11/7/2026 3:12:04 PM\nacruz@contoso.example   anonymousIPAddress  low       remediated 11/6/2026 9:41:52 AM\n\nId                          DisplayName\n--                          -----------\nauthenticationMethodsPolicy Authentication Methods Policy\n\nId            State\n--            -----\nmicrosoftAuth enabled\nfido2         disabled\n\n{\n  \"authenticationMethodsRegistrationCampaign\": {\n    \"enabledState\": \"default\",\n    \"snoozeDurationInDays\": 1,\n    \"includeTargets\": []\n  }\n}"
  },

  "SC-300-d2s4": {
    "title": "Lab 2.4: Inspect Global Secure Access tenant status, forwarding profiles, and remote networks",
    "shell_type": "PowerShell • Microsoft.Graph",
    "arch_flow": [
      "Sign in with NetworkAccess.Read.All",
      "Read tenant GSA onboarding status and settings",
      "List the three traffic forwarding profiles",
      "List remote networks and compare regions"
    ],
    "code": "# Lab 2.4 - Global Secure Access inspection (read-only)\n# Requires the beta NetworkAccess module for the /networkAccess Graph API:\n#   Install-Module Microsoft.Graph.Beta.NetworkAccess\nConnect-MgGraph -Scopes \"NetworkAccess.Read.All\"\n\n# Step 2: confirm the tenant is onboarded and that Conditional Access\n# GSA settings (e.g. preserve original source IP) are read\nGet-MgBetaNetworkAccessTenantStatus | Format-List Status\nGet-MgBetaNetworkAccessSettingConditionalAccess | Format-List\n\n# Step 3: enumerate the three traffic forwarding profiles. trafficForwardingType\n# tells you which profile is which (m365 / private / internet) and state shows\n# whether that traffic type is enabled for forwarding through GSA\n$Profiles = Get-MgBetaNetworkAccessForwardingProfile -All\n$Profiles | Select-Object Name, TrafficForwardingType, State, Priority |\n    Sort-Object TrafficForwardingType | Format-Table -AutoSize\n\n# Step 4: remote networks are the branch sites tunneling into GSA over IPsec.\n# Listing them verifies each branch is registered and shows its Microsoft region\n$RemoteNets = Get-MgBetaNetworkAccessConnectivityRemoteNetwork -All\n$RemoteNets | Select-Object Name, Region, Version | Format-Table -AutoSize\n$RemoteNets.Count",
    "output": "Welcome to Microsoft Graph!\n\nStatus : onboarded\n\nisEnabled : True\npreserveSourceIp : True\n\nName                TrafficForwardingType State   Priority\n----                --------------------- -----   --------\nM365 access         m365                  enabled     40\nInternet Access     internet              enabled     80\nPrivate Access      private               enabled     90\n\nName               Region          Version\n----               ------          -------\nHQ-Seattle         northAmerica    5f1c...\nBranch-Denver      northAmerica    8a02...\n\n2"
  },

  "SC-300-d4s2": {
    "title": "Lab 4.2: Inspect access review definitions, instances, and decisions",
    "shell_type": "PowerShell • Microsoft.Graph",
    "arch_flow": [
      "Sign in with AccessReview.Read.All",
      "List review definitions, scope, and recurrence",
      "Read the running instance of a review",
      "List decisions recorded against the instance"
    ],
    "code": "# Lab 4.2 - Access reviews inspection (read-only)\n# Module: Microsoft.Graph (Microsoft.Graph.Identity.Governance)\nConnect-MgGraph -Scopes \"AccessReview.Read.All\"\n\n# Step 2: enumerate every access review definition. The scope names what is\n# being reviewed (group members, app assignees, role assignees, access package)\n# and Schedule.Recurrence shows whether it is one-time, weekly, quarterly, ...\n$Defs = Get-MgIdentityGovernanceAccessReviewDefinition -All\n$Defs | ForEach-Object {\n    [PSCustomObject]@{\n        DisplayName = $_.DisplayName\n        State       = $_.State\n        ScopeType   = $_.Scope.ODataType\n        Recurrence  = $_.Schedule.Recurrence.Pattern.Type\n    }\n} | Format-Table -AutoSize\n\n# Step 3: open the instances of the quarterly group-membership review and see\n# where the current review cycle stands (InProgress, Completed, NotStarted)\n$Def = $Defs | Where-Object { $_.DisplayName -eq 'Quarterly review - AppOnboarding-WG members' }\n$Instances = Get-MgIdentityGovernanceAccessReviewDefinitionInstance -AccessReviewScheduleDefinitionId $Def.Id\n$Instances | Select-Object Id, Status, StartDateTime, EndDateTime | Format-Table -AutoSize\n\n# Step 4: read the decisions recorded so far (approve / deny / notReviewed per\n# principal) and count how many reviewers will revoke access when the review ends\n$Decisions = Get-MgIdentityGovernanceAccessReviewDefinitionInstanceDecision -AccessReviewScheduleDefinitionId $Def.Id -AccessReviewInstanceId $Instances[0].Id\n$Decisions | Select-Object Decision, PrincipalDisplayName | Format-Table -AutoSize\n($Decisions | Where-Object { $_.Decision -eq 'deny' }).Count",
    "output": "Welcome to Microsoft Graph!\n\nDisplayName                                    State       ScopeType                                     Recurrence\n-----------                                    ------      ---------                                     ----------\nQuarterly review - AppOnboarding-WG members    InProgress  #microsoft.graph.accessReviewScope            quarterly\nJIT role holders - monthly lookback            Completed   #microsoft.graph.accessReviewScope            monthly\n\nId                   Status      StartDateTime          EndDateTime\n--                   ------      -------------          -----------\n6f2a1c00-0002        InProgress  11/1/2026 12:00:00 AM  11/15/2026 12:00:00 AM\n\nDecision    PrincipalDisplayName\n--------    --------------------\napprove     bchen@contoso.example\ndeny        jdoe@contoso.example\nnotReviewed hpatel@contoso.example\n\n1"
  }
};
