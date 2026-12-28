<!-- agentic-artifact:
schema: agentic-artifact/v3
id: infra.04-deploy.03-product.targets.readme
version: 4
status: active
created_on: "2026-09-08"
updated_on: "2026-10-21"
layer: 04.deploy
domain: infra.observability
disciplines:
- architecture
- sre
kind: target-catalogue
purpose: Index product deployment targets and their canonical alert policies without duplicating policy values.
portability:
  class: internal
  targets: []
used_by:
- id: deploy.source-material.03-product.platform-target-alerting-policy
  path: docs/04.deploy/source-material/03.product/platform-target-alerting-policy.md
-->
# Product Deployment Targets

This is the human-scannable index of product deployment targets. It links to
each target's canonical policy rather than copying thresholds or provider
settings into a second, drifting catalogue.

## Alert Policy Catalogue

| Target | Canonical policy | Current policy IDs | IaC implementation | Operator response |
| --- | --- | --- | --- | --- |
| Kanbien core platform / planned | [target profile](kanbien-core-platform/00-target/target-profile.yml) | None selected | Not created; E0 provider inspection remains required | Not yet applicable; no live target exists |

When a target is added, add one row linking its `target-profile.yml`, its
implementation source, and its runbook. Keep the policy values only in that
target profile.

The reusable definition standard is
[Platform Target Alerting Policy](../../../../docs/04.deploy/source-material/03.product/platform-target-alerting-policy.md).

The planned core-platform target is intentionally not a live-policy or
readiness claim. Its declaration records unresolved E0 decisions separately
and must pass the report-only
`lifecycle/00-target-alignment/core-platform-target-declaration/` check before
an AWS inspection can be proposed.
