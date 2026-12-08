# Lab backlog progress

Unattended work log. One line per completed item; `BLOCKED` means it was tried twice and left for a human.

- 2026-12-07 22:46 · REPAIRED az104-labs.mjs AZ-104-d5s2 (folded the SUB/WS assignments into the first command; 9 commands, 9 chunks) · applied to seed/courses/az-104.json
- 2026-12-07 23:10 · SWARM launched for the remaining repairs - one continuous agent per exam, each owns only its batch and seed file: AZ-104 (ses_dae7b53e0ffeIa9TNb2Qr2cr1o), AZ-140 (ses_dae7b53c1ffd3LJtbze9BqXI4j), CKA (ses_dae7b53c0ffeHqM0Ud9QMDV4Qt), PL-400 (ses_dae7b53c0ffdi7LkmRUYNJd0CZ), RHCE (ses_dae7b53afffeLOLCp5DK1dgKll), SC-300 (ses_dae7b53adffespyw41usNR09VC). The 30-minute automation is paused while they run.
- 2026-12-07 23:10 · The swarm did not come from nowhere: 7 labs were already repaired by hand (az140 x3, pl400, ccnp-ent, rhce x2) and az104 d5s2, all applied.
- 2026-12-07 23:24 · SWARM AZ-140 DONE · 6/6 labs pass the gate, independently re-verified (d1s3, d1s4, d1s5, d2s1, d2s2, d3s1) · applied to seed/courses/az-140.json
- 2026-12-07 23:32 · SWARM PL-400 DONE · 3/3 labs pass the gate, independently re-verified (d2s1 repaired; d1s1, d3s1 already valid) · applied to seed/courses/pl-400.json
- 2026-12-07 23:41 · SWARM SC-300 DONE · 4/4 labs pass the gate, independently re-verified (d2s2, d2s3, d2s4, d4s2) · applied to seed/courses/sc-300.json · the gate no longer flags real all-caps shell variables as placeholders
- 2026-12-07 23:52 · SWARM CKA DONE · 8/8 labs pass the gate, independently re-verified (d2s1, d2s2, d2s3, d2s4, d2s5, d3s3, d4s1, d4s2) · seed/courses/cka.json checked lab-for-lab against the batch (8 in sync, 0 not)
- 2026-12-08 00:02 · SWARM AZ-104 DONE · 8/8 labs pass the gate, independently re-verified · seed/courses/az-104.json checked lab-for-lab (8 in sync, 0 not)
- 2026-12-08 00:12 · SWARM RHCE DONE · 8/8 across both batch files, independently re-verified · seed/courses/rhce.json checked lab-for-lab (8 in sync, 0 not)
- 2026-12-08 00:12 · REPAIR PHASE COMPLETE · every batch file passes: 64/64 labs valid (was 31/64)
- 2026-12-08 00:30 · AUTHORING WAVE launched: SUSE SCA, OSCP, CISSP (one continuous agent per exam; no timers).
- 2026-12-08 00:38 · AUTHORED isc2-cissp: 0 labs · 64/64 lessons SKIPPED, pure theory with no code fences or commands (independently checked: 0 fences, 0 command mentions). Nothing applied.
- 2026-12-08 00:52 · AUTHORED oscp: 3 labs in oscp-labs-1.mjs (d1s1, d2s2, d4s1) · gate 3/3, independently re-verified · seed/courses/oscp.json in sync (3/3) · 62 lessons SKIPPED (theory, no commands).
- 2026-12-08 01:12 · AUTHORED suse-sca: 43 labs across 10 batch files (suse-sca-labs-1..10) · gate 43/43, independently re-verified · all 10 batches in sync with seed/courses/suse-sca.json · 30 lessons SKIPPED (Vim/interactive modules and depth question drills).
- 2026-12-08 01:35 · WAVE 2 launched: RHCSA, LFCS, CKS.
- 2026-12-08 01:52 · AUTHORED lfcs: 27 labs across 6 batch files (lfcs-labs-1..6) · gate 27/27, independently re-verified · all 6 batches in sync with seed/courses/lfcs.json · 0 SKIPPED, every lesson now has a lab.
- 2026-12-08 02:20 · AUTHORED rhcsa: 29 labs across 6 batch files (rhcsa-labs-c..h) · gate 29/29, independently re-verified · all 6 batches in sync with seed/courses/rhcsa.json · 5 quiz-only Depth 2 lessons SKIPPED · RHCSA now 34/34 keyed lessons covered.
- 2026-12-08 02:45 · AUTHORED cks: 24 labs across 6 batch files (cks-labs-1..6) · gate 24/24, independently re-verified · all 6 batches in sync with seed/courses/cks.json · 5 depth question drills SKIPPED · all 24 keyed lessons covered. Wave 2 complete: +80 labs.
- 2026-12-08 03:05 · WAVE 3 launched: SailPoint ISE, GCP SOE, CompTIA A+.
- 2026-12-08 03:18 · AUTHORED sailpoint-sail-ise: 1 lab (SAIL-ISE-d7s2) in sailpoint-sail-ise-labs-1.mjs · gate 1/1, independently re-verified · seed in sync · 49 lessons SKIPPED (Admin Panel configuration and theory, no commands taught).
- 2026-12-08 03:40 · AUTHORED gcp-soe: 0 labs · 26/26 lessons SKIPPED, prose only with no commands (independently checked: 0 fences, 0 backticks, 0 CLI mentions). Nothing applied.
- 2026-12-08 03:52 · AUTHORED ct-a-plus: 2 labs in ct-a-plus-labs-1.mjs (d6s2, d6s3) · gate 2/2, independently re-verified · seed in sync · 53 lessons SKIPPED (hardware/process theory and depth drills). Wave 3 complete: +3 labs.
- 2026-12-08 04:00 · QUEUE ASSESSMENT: after the waves, the unprocessed courses carry almost no shell material - the top remaining is gh-900 with 3 command-bearing lessons, then ct-linux-plus and sf-cert-adv with 2 each. The queue's large counts are theory courses, which are skipped by policy rather than padded with invented commands.
- 2026-12-08 04:20 · FINAL SWEEP launched: GH-900, CompTIA Linux+, Salesforce Advanced Admin.
- 2026-12-08 04:38 · AUTHORED ct-linux-plus: 15 labs across 3 batch files (ct-linux-plus-labs-1..3) · gate 15/15, independently re-verified · all 3 batches in sync with seed/courses/ct-linux-plus.json · 19 quiz-only lessons SKIPPED · all command-bearing lessons covered.
- 2026-12-08 04:52 · AUTHORED gh-900: 5 labs in gh-900-labs-1.mjs (d1s1, d1s2, d5s1, d6s1, d7s2) · gate 5/5, independently re-verified · seed in sync · source_key added to those 5 lessons (unique, dNsM pattern) · 18 lessons SKIPPED (UI-only or question drills).
- 2026-12-08 05:10 · AUTHORED sf-cert-adv: 12 labs across 3 batch files · gate 12/12, independently re-verified · all 3 batches in sync · 4 lessons SKIPPED. NOTE: seed/courses/sf-cert-adv.json is actually the Snowflake DEA-C02 course (exam SNOW-DEA-C02, slug sf-cert-adv-snowflake-certified-advanced) - the file name says Salesforce; that naming drift predates this work.
- 2026-12-08 06:20 · CONTENT AUDIT · videos: 145 non-playable links (YouTube search pages, vendor docs) removed, 226 in-course duplicates de-duplicated; 1,467 real videos remain (tools/audit-videos.mjs).
- 2026-12-08 06:50 · CONTENT AUDIT · act-exam: all 137 lessons rewritten and now pass the teaching gate (was 137/137 failing); 860 questions verified untouched.
- 2026-12-08 07:10 · CONTENT AUDIT · mcat: all 151 lessons rewritten and now pass the teaching gate (was 151/151 failing); 920 questions verified untouched.
- 2026-12-08 07:40 · CONTENT AUDIT · mbe-bar-exam: all 134 lessons rewritten and now pass the teaching gate (was 134/134 failing); 800 questions verified untouched. First lesson-quality wave complete: 422 lessons across 3 courses.
- 2026-12-08 08:05 · CONTENT AUDIT · wave 2 launched: teas, usmle-step-1, bitsat. Each agent also adds a video to a rewritten lesson after it passes the gate, under strict rules (only a URL actually seen in search/fetch, official or recognised channel, page verified to resolve, max 2 searches, skip if doubtful, never replace an existing video). Rationale: the agent already read the lesson, so pairing the video pass with the rewrite avoids a second read.
