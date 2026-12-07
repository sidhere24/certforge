// Lab batch for the SailPoint ISE course: 7.2 Search and the activity records.
// Every query is written exactly as the lesson does: field:term for a
// first-level search, type:* for all audit data, type:"ACCESS_REQUEST" for
// access request activity and technicalName:"APP_*" for application audit
// events. The results are representative output - counts, identifiers and
// timestamps differ per tenant - but consistent with each other and with what
// the lesson says each query returns (active jobs, for instance, are not here:
// they live on the Admin dashboard under Monitor).
export const LABS = {
  "SAIL-ISE-d7s2": {
    "title": "Lab: 7.2 Search and the activity records",
    "shell_type": "Search · Identity Security Cloud query",
    "arch_flow": [
      "Find an identity by display name",
      "Filter identities by creation date",
      "Return all audit data",
      "Narrow audit by event type"
    ],
    "code": `# 1. An identity by display name - a first-level field search is field:term
displayName:john.smith

# 2. Identities created on one date
created:2018-06-01

# 3. All audit data - the default audit report
type:*

# 4. Only access request activity
type:"ACCESS_REQUEST"

# 5. Application audit events
technicalName:"APP_*"`,
    "output": `Identities (1)
displayName   uid        email                   lifecycleState
John Smith    jsmith01   john.smith@example.com  Active

Identities (2)
displayName   uid        created
Priya Nair    pnair02    2018-06-01T09:12:44Z
Tom Okafor    tokafor03  2018-06-01T14:37:10Z

Audit events (all) - default audit report
type                    technicalName         created               target
ACCESS_REQUEST          APP_ACCESS_REQUEST    2026-12-01T10:14:02Z  jsmith01
CERTIFICATION_DECISION  APP_CERTIFICATION     2026-12-01T11:45:39Z  pnair02
PROVISIONING            APP_PROVISIONING      2026-12-02T09:31:47Z  Active Directory

Audit events (42)
type             created               target
ACCESS_REQUEST   2026-12-01T10:14:02Z  jsmith01
ACCESS_REQUEST   2026-12-02T08:02:55Z  pnair02
ACCESS_REQUEST   2026-12-03T16:20:31Z  tokafor03

Application audit events (18)
technicalName            created               source
APP_ACCESS_REQUEST       2026-12-01T10:14:02Z  IdentityNow
APP_CERTIFICATION        2026-12-01T11:45:39Z  IdentityNow
APP_PROVISIONING         2026-12-02T09:31:47Z  Active Directory`
  }
};
