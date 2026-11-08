// Batch 1: original scenario items for the four thinnest Okta-OCP lessons.
// Every item is written fresh from the lesson's published content (the vendor
// doc page linked in `source`); no item reproduces a live exam question.
// Shape matches seed/courses/*.json: prompt, options[4], correct (0-3),
// difficulty 1-5, explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes
// are stripped at seed time), source (vendor doc URL).
export const BATCH = {
  "OKTA-OCP-d2s2": [
    {
      "prompt": "A claims platform is assigned to a group, and users can see it on their dashboard. On first sign-in each user is told the application has no account for them. Single sign-on is working. What is missing?",
      "options": [
        "Provisioning has not been configured on the app integration, so no account is created inside the application.",
        "The users need to be added to the Okta Administrators group before sign-on can create accounts.",
        "The System Log must be enabled before the application will accept created accounts.",
        "Group Push must be enabled so the application can accept provisioned accounts."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A dashboard tile proves assignment, not an account. Provisioning is the separate job that creates the account inside the application; without it a user reaches the app and has no account there.",
      "optionReasons": [
        "Correct: provisioning creates the in-application account; assignment only offers the tile.",
        "Wrong: administrator group membership is about management rights, not account creation.",
        "Wrong: the System Log records events; it does not provision accounts.",
        "Wrong: Group Push synchronises group membership, not user account creation."
      ],
      "source": "https://help.okta.com/oie/en-us/content/topics/apps/provisioning_deprovisioning_overview.htm"
    },
    {
      "prompt": "The help desk reports that removing someone from a group removes their access to a provisioning-enabled application within minutes, but a deactivated user's account inside that same application is still active a week later. Which statement explains both observations?",
      "options": [
        "Group membership changes propagate instantly; account deactivation is never propagated.",
        "Removing group membership ends assignment; deprovisioning is the separate step that removes the in-application account, and it must be switched on.",
        "The application ignores all Okta changes until a SCIM import is run manually.",
        "Deactivation only removes SSO access; the application must be removed from the group instead."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Deprovisioning is a distinct configuration from assignment. Membership removal ends the offer of the app; deprovisioning is what actually removes the account from the application, and only when it is enabled.",
      "optionReasons": [
        "Wrong: deprovisioning does propagate when configured — it is not absent from the product.",
        "Correct: assignment and deprovisioning are separate controls; the second must be enabled.",
        "Wrong: no manual SCIM import is required; propagation is automatic once configured.",
        "Wrong: deactivation plus enabled deprovisioning is the documented offboarding path."
      ],
      "source": "https://help.okta.com/oie/en-us/content/topics/apps/provisioning_deprovisioning_overview.htm"
    },
    {
      "prompt": "A supplier's ticketing system exposes a REST interface for creating and updating users, and the buyer wants Okta to keep accounts in sync without any agent installed. Which approach fits best?",
      "options": [
        "Just-in-time provisioning at first sign-in, because it needs no interface of any kind.",
        "Password synchronisation, because a REST interface means passwords can be copied.",
        "SCIM provisioning, because it is the REST-based standard for account lifecycle management.",
        "Org2Org, because the supplier is a separate organisation."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "SCIM is the REST standard for provisioning: Okta is the client, the application publishes endpoints, and create/update/deactivate flow over them with no agent.",
      "optionReasons": [
        "Wrong: JIT creates an account at first sign-in only; it does not keep accounts in sync afterwards.",
        "Wrong: password synchronisation copies credentials back to a directory, not app accounts.",
        "Correct: SCIM is the documented approach for a REST-capable application needing lifecycle sync.",
        "Wrong: Org2Org federates two Okta organisations, not an external supplier system."
      ],
      "source": "https://help.okta.com/oie/en-us/content/topics/apps/provisioning_deprovisioning_overview.htm"
    },
    {
      "prompt": "An organisation deactivates a contractor in Okta. In the target application the contractor's account is deactivated too — but a month later the same person is reactivated in Okta and expects the application account to come back by itself. What does the provisioning configuration need for that to happen?",
      "options": [
        "Reactivation must be enabled on the provisioning side so Okta reactivates the in-application account when the Okta account is reactivated.",
        "Nothing: reactivation of the Okta account automatically restores any in-application account.",
        "Group Push must be re-enabled after every deactivation.",
        "The user must sign in once with the old password before the account is restored."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Provisioning covers a lifecycle, not just creation: with reactivation enabled, an Okta reactivation reactivates the in-application account; without it the account stays dormant until someone fixes it.",
      "optionReasons": [
        "Correct: reactivation is a separately enabled part of the provisioning lifecycle.",
        "Wrong: the round trip is not automatic by default — it depends on the provisioning setting.",
        "Wrong: Group Push is about group membership, not account state.",
        "Wrong: no password ritual restores the account; the state change is driven by provisioning."
      ],
      "source": "https://help.okta.com/oie/en-us/content/topics/apps/provisioning_deprovisioning_overview.htm"
    },
    {
      "prompt": "A niche expense system is used by six people, once a quarter. The supplier offers no user API and no SCIM endpoints. When a user signs in for the first time each quarter, Okta has a fresh SAML assertion in hand. Which provisioning approach is appropriate?",
      "options": [
        "SCIM via a new endpoint the supplier adds before the next quarter.",
        "Just-in-time provisioning, which creates the account at first sign-in from the assertion and suits occasional use.",
        "Deprovisioning-only provisioning, since the system is barely used.",
        "Manual account creation by each user in the expense system."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Just-in-time provisioning exists for exactly this shape: no interface for ongoing sync, a working SAML assertion at sign-in, and accounts needed only for people who actually show up.",
      "optionReasons": [
        "Wrong: requiring a new supplier endpoint defeats the purpose for an occasionally used system.",
        "Correct: JIT provisions from the assertion at first sign-in — built for infrequent use.",
        "Wrong: deprovisioning handles removal; something still has to create the account.",
        "Wrong: manual creation abandons centralised account management entirely."
      ],
      "source": "https://help.okta.com/oie/en-us/content/topics/apps/provisioning_deprovisioning_overview.htm"
    },
    {
      "prompt": "During a security review, the auditor asks the administrator to demonstrate the difference between an application assignment and a provisioning change. Which pair of actions demonstrates the two correctly?",
      "options": [
        "Add the app to a group, then enable Group Push on the same group.",
        "Change the app's sign-on method, then edit an attribute mapping.",
        "Assign the app to a group to offer it, and enable deprovisioning so the in-app account is removed when a user is deactivated.",
        "Sync group membership into the app, then assign the app to the same group."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Assignment decides who is offered the application; deprovisioning decides what happens to the account inside it. Those are the two controls the review separates.",
      "optionReasons": [
        "Wrong: Group Push on the same group as assignment is the combination Okta says not to do.",
        "Wrong: sign-on method and attribute mapping are neither of the two controls asked about.",
        "Correct: assignment offers the app; enabled deprovisioning removes the in-app account.",
        "Wrong: the same-group combination is the documented error, not the demonstration."
      ],
      "source": "https://help.okta.com/oie/en-us/content/topics/apps/provisioning_deprovisioning_overview.htm"
    },
    {
      "prompt": "After enabling SCIM provisioning, a user is created in Okta and appears in the application — but their role inside the application has not been set, and they cannot see the records they should. Group Push was enabled to a different group without issue. What is the most likely explanation?",
      "options": [
        "SCIM provisioning failed silently for role fields only.",
        "The user's role is carried by a group-based entitlement the application reads; provisioning created the account, and group membership must be pushed or the role assigned in the application.",
        "The System Log needs a role-mapping filter before roles appear.",
        "Roles are assigned by the sign-on policy, which must be re-saved."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Account creation and role/entitlement are separate layers: provisioning made the account; the role comes from the application's own group/entitlement data, which Group Push or an in-app assignment provides.",
      "optionReasons": [
        "Wrong: SCIM carries attribute data; a missing role is a data-layer gap, not a silent partial failure.",
        "Correct: the account exists; the entitlement comes from the application's group or role data.",
        "Wrong: the System Log records events; filters do not apply roles.",
        "Wrong: the sign-on policy governs authentication, not application roles."
      ],
      "source": "https://help.okta.com/oie/en-us/content/topics/apps/provisioning_deprovisioning_overview.htm"
    },
    {
      "prompt": "An administrator enables provisioning and then checks the application to confirm a test user exists. The account is there, but the administrator wants to prove the sync is ongoing rather than a one-time creation. What is the right check?",
      "options": [
        "Look for the Application dashboard tile after a password change.",
        "Change the user's display name in Okta and confirm the application reflects it, proving attribute sync flows.",
        "Export the user list from Okta and compare it with the application's user count that week.",
        "Check that Group Push errors are zero for the week."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "An account existing proves creation; an attribute change appearing proves continuous synchronisation, which is what provisioning is actually for.",
      "optionReasons": [
        "Wrong: the dashboard tile proves assignment, not ongoing provisioning sync.",
        "Correct: an Okta-side attribute change landing in the app demonstrates live sync.",
        "Wrong: a count comparison proves nothing about flows and breaks on normal churn.",
        "Wrong: Group Push health is about group membership, not provisioning."
      ],
      "source": "https://help.okta.com/oie/en-us/content/topics/apps/provisioning_deprovisioning_overview.htm"
    }
  ],
  "OKTA-OCP-d2s3": [
    {
      "prompt": "The 40-person finance team is moved into a new Okta group. The administrator assigns the ledger application to the group and every member sees it the same day. A finance employee on leave then notices their tile has disappeared. Why?",
      "options": [
        "The employee was removed from the group, so the assignment no longer applies.",
        "The application was deprovisioned because the employee was inactive.",
        "Group Push removed the employee from the application.",
        "The org's sign-on policy blocked the tile for inactive users."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Assignment follows membership: add the person and the application appears; remove them and it goes away. The tile tracks the group, not the person's activity.",
      "optionReasons": [
        "Correct: group membership drives the offer of the application, in both directions.",
        "Wrong: deprovisioning removes accounts; it does not hide dashboard tiles for inactive users.",
        "Wrong: Group Push synchronises groups into the application, not tiles on dashboards.",
        "Wrong: the sign-on policy governs authentication strength, not dashboard assignment."
      ],
      "source": "https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-assign-app-group.htm"
    },
    {
      "prompt": "An administrator assigns an application to a group and, in the same change, enables Group Push on the very same group. The application errors and refuses the configuration. What is the correct setup?",
      "options": [
        "Group Push must use a separate group dedicated to the pushed population.",
        "The group must be made a rule-based group before Group Push will accept it.",
        "Assign the application to users individually instead of to any group.",
        "Enable provisioning first; Group Push unlocks once provisioning is on."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Okta expects a separate group for Group Push because one group cannot do both jobs — the assignment offer and the membership sync into the application are different arrangements.",
      "optionReasons": [
        "Correct: assignment and Group Push each need their own group; one group cannot serve both.",
        "Wrong: rule-based membership is unrelated to the constraint.",
        "Wrong: individual assignment avoids the feature rather than fixing it.",
        "Wrong: provisioning state does not unlock Group Push."
      ],
      "source": "https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-assign-app-group.htm"
    },
    {
      "prompt": "A help-desk ticket says a user can see an application tile but gets told inside the application that no account exists. The administrator checks the assignment and confirms the user is in the group the application is assigned to. What is the next check?",
      "options": [
        "Confirm the user appears in the application's group push list.",
        "Check whether provisioning is configured on the app integration; if not, that absence explains the missing account.",
        "Re-save the sign-on policy with a longer session lifetime.",
        "Check the System Log for rate-limit violations before touching anything else."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Assignment is verified — the tile proves it. The missing piece is account creation: provisioning is what makes the account inside the application, and its absence is the classic cause of this symptom.",
      "optionReasons": [
        "Wrong: Group Push membership does not create the account; that is provisioning's job.",
        "Correct: assignment does not create the account; check the provisioning configuration.",
        "Wrong: the sign-on policy does not create application accounts.",
        "Wrong: rate limits are a System Log topic, not an account-existence check."
      ],
      "source": "https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-assign-app-group.htm"
    },
    {
      "prompt": "Three weeks after assigning an application to a group, a new starter joins that group in the HR system. The next morning the starter sees the application on their dashboard without anyone touching Okta. What made that happen?",
      "options": [
        "A scheduled SCIM import picked up the new member.",
        "Group rules maintain the membership automatically when the underlying attribute changes.",
        "The browser cached the tile from a previous user.",
        "Provisioning created the dashboard tile at hire."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "The membership is maintained by Okta: when the attribute the rule matches changes, the person joins the rule-built group on their own, and the assignment follows.",
      "optionReasons": [
        "Wrong: SCIM would still need an import from the HR side; the automatic leg is the group rule.",
        "Correct: a group rule maintains membership from attributes, so the join is automatic.",
        "Wrong: tiles are per-user and server-driven, not cached across people.",
        "Wrong: provisioning manages accounts inside applications, not dashboard tiles."
      ],
      "source": "https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-assign-app-group.htm"
    },
    {
      "prompt": "An administrator wants to verify that assigning an application to a group actually worked, for a group of sixty people. Which sequence of checks is the most complete?",
      "options": [
        "Confirm the group is listed on the Assignments tab, confirm a sample member sees the tile, and confirm the account exists in the application.",
        "Confirm one administrator can see the tile and declare the assignment done.",
        "Check that the group has exactly sixty members and nothing else.",
        "Export the System Log and search for the group name."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The routine checks all three layers: Okta-side assignment (Assignments tab), the user-visible tile, and the in-application account — any one alone misses a failure mode.",
      "optionReasons": [
        "Correct: assignment, tile and account are the three layers that can each fail independently.",
        "Wrong: one administrator's view proves nothing about the other fifty-nine users.",
        "Wrong: membership count says nothing about assignment or accounts.",
        "Wrong: the System Log is for events, not for verifying assignment state."
      ],
      "source": "https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-assign-app-group.htm"
    },
    {
      "prompt": "A regional group is assigned a vendor application. A manager moves a person from Finance to Logistics; the HR feed updates their department. The next day the person still has the finance application tile. What most likely happened?",
      "options": [
        "Dashboard tiles only update weekly.",
        "The membership came from a manual assignment or an import, not a rule the attribute change can reach.",
        "The manager needs Okta group-admin rights to trigger the refresh.",
        "SCIM paused the membership sync for that user."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Only rule-built membership tracks attribute changes on its own. Manual or imported membership stays until something changes it — the department move never reaches a membership that was not rule-driven.",
      "optionReasons": [
        "Wrong: tile changes propagate when membership changes, not on a weekly timer.",
        "Correct: manual or import-sourced membership is not maintained by attribute changes.",
        "Wrong: membership sources, not admin rights, decide whether the change flows.",
        "Wrong: SCIM syncs accounts, not group membership logic."
      ],
      "source": "https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-assign-app-group.htm"
    },
    {
      "prompt": "The administrator needs to add a new application to a group and confirm the Members can each reach it, but the application supports only OIDC and the org has only ever used SAML. Which step belongs in the setup?",
      "options": [
        "Enable Group Push on the receiving group before assigning.",
        "Create the app integration with the OIDC sign-on method, since the application expects OIDC tokens.",
        "Convert the group's Okta profile to SAML first.",
        "Enable just-in-time provisioning so the application can accept OIDC."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The sign-on method is a property of the app integration: an OIDC-only application gets an OIDC integration, whatever the rest of the org uses.",
      "optionReasons": [
        "Wrong: Group Push is unrelated to sign-on method.",
        "Correct: the integration's sign-on method must match what the application validates.",
        "Wrong: groups have no sign-on method to convert.",
        "Wrong: JIT is about account creation timing, not token protocol."
      ],
      "source": "https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-assign-app-group.htm"
    },
    {
      "prompt": "A user is removed from a group that had an application assigned to it. The tile disappears from the dashboard within the hour, but the user's account is still active inside the application tomorrow. Which statement is accurate?",
      "options": [
        "Both behaviours are expected: assignment removal hides the tile; deprovisioning is the separate control that removes the in-app account.",
        "The tile should reappear once the account is gone.",
        "The account will be removed the moment the tile disappears.",
        "The user was actually removed from the wrong group."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Membership removal ends the offer; account removal is deprovisioning's job. The two change on separate controls, so the tile can go while the account stays.",
      "optionReasons": [
        "Correct: the tile tracks membership; the account tracks deprovisioning — different controls.",
        "Wrong: the tile tracks membership, not account existence.",
        "Wrong: nothing ties account removal to tile removal automatically.",
        "Wrong: both observations can be perfectly normal at once."
      ],
      "source": "https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-assign-app-group.htm"
    }
  ],
  "OKTA-OCP-d6s2": [
    {
      "prompt": "A security reviewer asks which administrators hold which roles across the organisation, this quarter. Which standard report answers the question?",
      "options": [
        "The user account report, which lists lifecycle status for every account.",
        "The admin role assignments report, which lists the roles each administrator holds.",
        "The application usage report, which shows which applications are in use.",
        "The suspicious activity report, which shows risky sign-ins."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Privilege audits need role assignments per administrator — that is the question the admin role assignments report exists to answer.",
      "optionReasons": [
        "Wrong: the user account report covers lifecycle status, not administrator roles.",
        "Correct: the admin role assignments report lists roles per administrator.",
        "Wrong: application usage covers app activity, not privilege.",
        "Wrong: suspicious activity covers sign-in risk, not role holdings."
      ],
      "source": "https://help.okta.com/en-us/content/topics/reports/report-types.htm"
    },
    {
      "prompt": "An auditor needs to prove a leaver's access actually went away last month. Which report provides the evidence?",
      "options": [
        "The group membership report.",
        "The MFA enrollment user report.",
        "The deprovision details report, which records what was removed for users who left.",
        "The application usage report."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Deprovisioning evidence is the historical record of removals — the deprovision details report is built for exactly that audit question.",
      "optionReasons": [
        "Wrong: group membership shows current state, not a removal history.",
        "Wrong: MFA enrollment covers second factors, not deprovisioning.",
        "Correct: the deprovision details report records removals when users left.",
        "Wrong: application usage shows activity, not removal evidence."
      ],
      "source": "https://help.okta.com/en-us/content/topics/reports/report-types.htm"
    },
    {
      "prompt": "The security team wants to know whether the organisation's second-factor coverage is real — which users have enrolled which authenticators. Which report answers that?",
      "options": [
        "The user account report.",
        "The MFA enrollment user report, which lists users and the authenticators they have enrolled.",
        "The group membership report.",
        "The user app access report."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Factor coverage is an enrolment question, and the MFA enrollment user report is the one that lists enrollees with their authenticators.",
      "optionReasons": [
        "Wrong: the user account report describes account state, not enrolled factors.",
        "Correct: the MFA enrollment user report pairs users with their authenticators.",
        "Wrong: group membership covers group composition.",
        "Wrong: user app access covers application holdings."
      ],
      "source": "https://help.okta.com/en-us/content/topics/reports/report-types.htm"
    },
    {
      "prompt": "An administrator runs the user app access report to answer which users hold which applications — and separately, a colleague runs the user account report for a factor-coverage review and gets lifecycle states instead. What is the most likely confusion?",
      "options": [
        "The two reports were swapped: account state versus application holdings are different questions with different reports.",
        "The reports are generated for the wrong vendor.",
        "Application access only appears in the System Log.",
        "The user account report requires the MFA enrollment report to be run first."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The user account report answers 'what is the state of this account'; entitlement questions belong to the app-access family. Mixing up account state with factor coverage is the classic report swap.",
      "optionReasons": [
        "Correct: account state and app holdings are different questions; two report families answer them.",
        "Wrong: both reports are from the same catalogue.",
        "Wrong: user app access is a standard report, not a System Log search.",
        "Wrong: the reports are independent; neither depends on the other."
      ],
      "source": "https://help.okta.com/en-us/content/topics/reports/report-types.htm"
    },
    {
      "prompt": "An organisation wants to retire an application nobody uses. Which report gives the evidence before they remove the assignment?",
      "options": [
        "The application usage report, which shows which applications are genuinely in use.",
        "The suspicious activity report.",
        "The admin role assignments report.",
        "The deprovision details report."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Usage, not assignment, is the evidence for retirement: the application usage report shows what is actually used so the removal decision is grounded.",
      "optionReasons": [
        "Correct: the application usage report measures genuine use, which is the retirement evidence.",
        "Wrong: suspicious activity covers sign-in risk scores.",
        "Wrong: admin roles cover privilege, not application usage.",
        "Wrong: deprovision details record historical removals, not current usage."
      ],
      "source": "https://help.okta.com/en-us/content/topics/reports/report-types.htm"
    },
    {
      "prompt": "A new administrator needs the members of a specific group for a quarterly access review. Which report is designed for that?",
      "options": [
        "The user app access report.",
        "The group membership report, which lists the members of the groups.",
        "The System Log with a target filter.",
        "The application usage report."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Group composition is the group membership report's entire purpose — a current-state listing for access reviews.",
      "optionReasons": [
        "Wrong: user app access reports application holdings, not group members.",
        "Correct: the group membership report lists group members for exactly this review.",
        "Wrong: a System Log search reconstructs events; it is not the membership listing.",
        "Wrong: application usage measures activity, not membership."
      ],
      "source": "https://help.okta.com/en-us/content/topics/reports/report-types.htm"
    },
    {
      "prompt": "An administrator needs this week's sign-in events for one specific person with timestamps and targets, to investigate a complaint. Which tool is right?",
      "options": [
        "The suspicious activity report, filtered to the person.",
        "The System Log, filtered by actor — events are the right tool when the question is what happened.",
        "The user account report.",
        "The MFA enrollment user report."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Reports are state snapshots; the System Log is the event record. 'What happened, when, to what' is a System Log question, not a report question.",
      "optionReasons": [
        "Wrong: the suspicious activity report surfaces risk-scored sign-ins, not a person's event history.",
        "Correct: the System Log records events with actor and target — the record of what happened.",
        "Wrong: the user account report lists account lifecycle state, not events.",
        "Wrong: MFA enrollment lists second factors, not sign-in history."
      ],
      "source": "https://help.okta.com/en-us/content/topics/reports/report-types.htm"
    },
    {
      "prompt": "The access-review team keeps asking for two things that turn out to be the same report run twice: who holds which applications, and which of those holds were granted through groups. Which pair covers both?",
      "options": [
        "User app access report for holdings, and the System Log for how each hold originated.",
        "Group membership report for holdings, and user account report for origin.",
        "Application usage report for holdings, and deprovision details for origin.",
        "Admin role assignments report for holdings, and MFA enrollment for origin."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Holdings are a report; provenance of a hold is an event question. Pairing the user app access report with System Log searches covers both without re-running reports for history.",
      "optionReasons": [
        "Correct: holdings from the report, origin from the events — state versus history.",
        "Wrong: neither report answers application holdings.",
        "Wrong: neither report answers application holdings.",
        "Wrong: neither report answers application holdings."
      ],
      "source": "https://help.okta.com/en-us/content/topics/reports/report-types.htm"
    }
  ],
  "OKTA-OCP-d6s3": [
    {
      "prompt": "Every user in the organisation cannot sign in this morning, and the administrator's first instinct is a policy change last night. What is the correct first check?",
      "options": [
        "Open the System Log and filter for policy events from last night.",
        "Check the Okta Status page, which reports service state and incident history for platform-wide problems.",
        "Re-save the global session policy to clear the lockout.",
        "Ask the Community what changed overnight."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "A platform-wide symptom is a platform question first: the Status page reports service state and, crucially, whether this has happened before — before anyone touches configuration.",
      "optionReasons": [
        "Wrong: the System Log is for org-level events, not platform health.",
        "Correct: the Status page is the first check for a platform-wide problem.",
        "Wrong: re-saving the policy on a hunch makes a possible incident worse.",
        "Wrong: Community answers come after checking official status."
      ],
      "source": "https://support.okta.com/help/"
    },
    {
      "prompt": "An administrator found the answer to a configuration pattern on the Okta Community in five minutes, written by another admin who runs the same setup. They wonder why they didn't find it in the docs. What is the Community for?",
      "options": [
        "Replacing support cases for configuration help.",
        "Sharing configuration patterns and practice that other administrators have already answered.",
        "Reporting platform outages.",
        "Requesting licence changes."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The Community is a place of practice: patterns, wording and workarounds other administrators have already worked out — not escalation and not status.",
      "optionReasons": [
        "Wrong: cases are for things only Okta can act on; Community answers are peer patterns.",
        "Correct: the Community is where answered configuration patterns live.",
        "Wrong: outages belong on the Status page.",
        "Wrong: licence requests are support-case territory."
      ],
      "source": "https://support.okta.com/help/"
    },
    {
      "prompt": "A support case says 'sign-in is broken' with no other detail, and support replies asking for more. Which set of details makes a case answerable?",
      "options": [
        "The org URL, affected user or group, exact event time with time zone, request/correlation ID, expected versus actual behaviour, and reproduction steps.",
        "A screenshot of the error and the administrator's phone number.",
        "The names of everyone affected and their manager.",
        "The current sign-on policy in full."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Okta acts on what it can reproduce and trace: org, subject, precise time, correlation ID, expectation gap and steps are the ingredients that turn 'broken' into an answerable case.",
      "optionReasons": [
        "Correct: those six ingredients are what the support process needs to act.",
        "Wrong: a screenshot without time and correlation data is almost nothing to work from.",
        "Wrong: names and managers are context, not actionable case content.",
        "Wrong: policy dumps without the event context do not locate the defect."
      ],
      "source": "https://support.okta.com/help/"
    },
    {
      "prompt": "The same symptom — a sign-in error for one app — keeps appearing in the org every few weeks and reverting. The administrator's research finds the Status page history lists two similar incidents in the past year. What should they take from that?",
      "options": [
        "The Status history is irrelevant; only current configuration matters.",
        "Recurring incidents in the history suggest the symptom is a known platform behaviour pattern worth quoting in a support case.",
        "They should file a case for each past incident again.",
        "The history proves the app integration is misconfigured."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "The history's value is pattern recognition: if the platform has seen this before, the symptom may not be your configuration — and saying so, with references, sharpens a support case.",
      "optionReasons": [
        "Wrong: history exists precisely so recurring platform patterns are recognised.",
        "Correct: a known pattern changes the case from 'my config' to 'known behaviour'.",
        "Wrong: re-filing old incidents adds nothing.",
        "Wrong: history alone proves nothing about your integration."
      ],
      "source": "https://support.okta.com/help/"
    },
    {
      "prompt": "An administrator needs to explain to an auditor where the official documentation for an Okta feature lives, so they can cite it. Which library is the citable one?",
      "options": [
        "The Okta Community threads.",
        "The Okta documentation library (help.okta.com), the official product documentation.",
        "The System Log exports.",
        "The support case history."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Citable means official: the documentation library is the product's published reference, distinct from peer discussion or internal records.",
      "optionReasons": [
        "Wrong: Community threads are peer discussion, not citable documentation.",
        "Correct: help.okta.com is the official documentation library.",
        "Wrong: System Log exports are internal evidence, not product documentation.",
        "Wrong: case history is private correspondence."
      ],
      "source": "https://support.okta.com/help/"
    },
    {
      "prompt": "A sign-in failure affects exactly one application; every other app works, and the Status page is green. Where should the administrator look next?",
      "options": [
        "The global session policy.",
        "The app integration settings for that one application and the System Log for that app's events.",
        "The Community, as the first stop.",
        "The vendor's status page for the application."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Scope localises: one app failing points at the app integration, not the platform. Status green plus one-app failure means the integration — and its System Log events — are next.",
      "optionReasons": [
        "Wrong: the global session policy would affect all apps, not one.",
        "Correct: one-app failure localises to that integration; the System Log gives its events.",
        "Wrong: Community comes after official checks.",
        "Wrong: the app vendor is not the first suspect when Okta-side data is available."
      ],
      "source": "https://support.okta.com/help/"
    },
    {
      "prompt": "A manager asks why Okta support is slower on the weekend and whether the Community would be faster for a configuration question that has been asked before. What is the honest answer?",
      "options": [
        "Community is always faster, because it is peer answered.",
        "For a previously answered configuration pattern, the Community is the right first stop; for a defect or licence question, a case is the only route.",
        "Support closes on weekends, so nothing can be done.",
        "The Status page answers configuration questions."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "The three resources split by kind, not by speed: patterns → Community, platform health → Status, things only Okta can act on → case. Matching the kind to the resource is the skill.",
      "optionReasons": [
        "Wrong: speed is not the deciding factor; kind is.",
        "Correct: previously answered patterns are Community territory; defects and licences need a case.",
        "Wrong: nothing in the model says support stops at weekends.",
        "Wrong: the Status page reports service health, not configuration answers."
      ],
      "source": "https://support.okta.com/help/"
    },
    {
      "prompt": "An administrator is preparing to raise a case about a suspected defect and asks what to gather before opening it. Which list is the professional habit?",
      "options": [
        "Org URL, affected user/group, event time with time zone, request or correlation ID, expected versus actual, reproduction steps.",
        "As many screenshots as possible and a promise to check back daily.",
        "The names of the engineers who will read it.",
        "A copy of the entire user list."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The habit is gathering the six ingredients up front — org, subject, precise time, correlation ID, expectation gap, reproduction — so the case is answerable on arrival.",
      "optionReasons": [
        "Correct: those six are the documented ingredients of an actionable case.",
        "Wrong: volume of screenshots is no substitute for precise, traceable detail.",
        "Wrong: engineer names are not case inputs.",
        "Wrong: a user list dump is irrelevant and a privacy problem."
      ],
      "source": "https://support.okta.com/help/"
    }
  ]
};
