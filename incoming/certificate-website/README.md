# certificate-website/

Material from <https://github.com/sidhere24/Certificate-Website>, kept here so the
step from raw export to seed content can be re-run instead of remembered.

The repo is a React/Vite study app generated from this project's own corpus. Its
223 course files are smaller than the ones here (64,679 questions against 67,630),
so the corpus was not taken. What it had and this project did not: **4 lesson labs**
(153 against 149), and a set of pure study engines (SM-2 scheduling, a 7-day plan,
pacing analysis) which were ported directly into `src/`.

## The labs

| Lab | Joined lesson |
| --- | --- |
| Route Private Subnet S3 Traffic via Gateway VPC Endpoint | `SAA-C03-d1s2` |
| Enable Multi-AZ Failover & Automated Backups on Production RDS | `SAA-C03-d2s2` |
| Diagnose OSPF Neighbor Adjacency Stuck in EXSTART & Fix Trunk VLANs | `CCNA-d3s3` |
| Bind Least-Privilege Workload Service Account & Verify IAM Policy | `GCP-ACE-d4s2` |

The source names a domain, not a lesson. The joins are topical (the lesson that
teaches the subject), not positional: the source's gcp-ace domain 1 does not
correspond to this project's domain 1, which is why the IAM lab lands on 4.2
"Managing service accounts" rather than 1.1.

## How the conversion works

- `raw/labs.json` is the four lab objects exactly as the repo serves them.
- `convert.mjs` maps each lab to a lesson `source_key` and flattens it to the
  `lesson_labs` shape: the script becomes `code`, and the expected output is the
  CORRECT option of each step, joined with blank lines - one chunk per command,
  which is what the lesson sandbox prints back.
- It writes one batch per seed file (`labs-batch.<course>.mjs`), because
  `apply-labs.mjs` resolves every key in a batch against the one file it is given.

## Applying it

```
node incoming/certificate-website/convert.mjs
node tools/apply-labs.mjs incoming/certificate-website/labs-batch.aws-solutions-architect-associate.mjs seed/courses/aws-solutions-architect-associate.json
node tools/apply-labs.mjs incoming/certificate-website/labs-batch.ccna.mjs seed/courses/ccna.json
node tools/apply-labs.mjs incoming/certificate-website/labs-batch.gcp-ace.mjs seed/courses/gcp-ace.json
```

`apply-labs.mjs` is additive and idempotent (a lesson that already has a lab is
skipped). Publishing to a live database is a separate step:
`node tools/publish-lab.mjs --file=seed/courses/<course>.json` - and on the real
instance that is the operator's call, not something to run unattended.

Captured from `f4b3d71` ("feat: implement course audit and adaptive study
engine"), 2026-12-07.
