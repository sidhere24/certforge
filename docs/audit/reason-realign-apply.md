# Reason realignment, 2026-10-26: what ran and what survives

`tools/realign-option-reasons.mjs --apply` moved option-reason text onto the
option each reason describes, for **317 questions in 31 files**. The key was not
moved; only the reason order changed, so the reason labelled `Correct:` ended up
under the keyed option.

## Per-file counts

Taken from `docs/audit/reason-realign2-apply.log` (decoded to UTF-8 from the
UTF-16 the shell wrote; machine-readable copy in
`docs/audit/reason-realign-apply-counts.json`).

| Items | File |
| ----: | ---- |
| 95 | okta-ocp.json |
| 61 | aws-solutions-architect-associate.json |
| 37 | ccde.json |
| 22 | gcp-ace.json |
| 19 | cism.json |
| 18 | isc2-cissp.json |
| 14 | az-204.json |
| 14 | gcp-pca.json |
| 5 | ceh.json |
| 5 | sf-cert-adv.json |
| 3 | ct-datasys-plus.json |
| 3 | or-ocaap-1067.json |
| 2 | ct-cloud-plus.json |
| 2 | sc-100.json |
| 1 | ccie-ent.json |
| 1 | ccna.json |
| 1 | ccnp-col.json |
| 1 | ccnp-sec.json |
| 1 | ct-sec-plus-v8.json |
| 1 | dp-203.json |
| 1 | gcp-agentic-architect.json |
| 1 | gcp-cdl.json |
| 1 | gcp-pcne.json |
| 1 | gcp-pcs.json |
| 1 | iapp-cippe.json |
| 1 | ms-700.json |
| 1 | prince2-fdn.json |
| 1 | sc-200.json |
| 1 | sc-500.json |
| 1 | sf-appb.json |
| 1 | tf-assoc.json |
| **317** | **total** |

## What is not available

The per-item record (`data/question-review/reason-realign.json`) was written by
the apply run, then **overwritten by a later dry run of the same tool**, which
wrote its own (empty) preview to the same path. The tool has since been changed
so a dry run writes `docs/audit/reason-realign-preview.json` instead.

The exact file was deleted rather than kept as `[]`, because an empty array
reads as "no reasons were realigned", which is false.

The pre-realign working tree was never committed, so the 317 items cannot be
recovered exactly by replaying the tool against a commit. Replaying against the
`72b10be` reference produces a close but not identical set (the restore step
skipped 406 items whose reason strings had already changed, so their pre-realign
order is not in that commit). A replay is therefore evidence, not a record, and
was not published as one.

## What can still be checked

* The repair is idempotent: a dry run on the current seed reports
  `realignable: 0`, so no item is left in the state this tool fixes.
* `tools/check-question-consistency.mjs` reports 0 blocking errors, which
  includes the rule that the reason labelled `Correct:` must sit on the keyed
  option.
* `docs/audit/reason-realign2-apply.log` and
  `docs/audit/reason-realign-apply-counts.json` retain the authoritative counts.
