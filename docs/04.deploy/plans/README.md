<!-- agentic-artifact:
schema: agentic-artifact/v3
id: deploy.plans.readme
version: 4
status: active
created_on: "2026-09-26"
updated_on: "2026-10-25"
layer: 04.deploy
domain: infra.ci-cd
disciplines:
- architecture
- security
- sre
kind: plan-readme
purpose: Index deploy-owned implementation programmes before their infrastructure mutations are authorised.
portability:
  class: reusable
  targets:
  - entity-builder
used_by:
- id: deploy.corpus.readme
  path: docs/04.deploy/README.md
-->
# Deployment Implementation Plans

For Kanbien/staging PostgreSQL Stage 6 only, the [bounded applicability clause](../../../.agentic/aws/standards/operational-realization-applicability.md#bounded-postgresql-stage-6-applicability)
is effective only after explicit adoption and approval of its concrete
execution plan. Until then the current requirements remain effective.
The generic programme prerequisites below remain the default for other work.
No plan index entry grants provider execution authority.

This folder holds deploy-owned programmes that turn an architectural decision
into controlled, staged work. A plan states what can be implemented in source,
what needs a separate AWS approval, the expected cost and permissions, rollback,
and the evidence needed to close each stage.

Plans do not authorise AWS mutations on their own. The governing execution
workflow remains `.agentic/aws/workflows/execute-approved-aws-change.md`.

| Plan | Purpose |
| --- | --- |
| [`operational-realization-gate-programme.md`](operational-realization-gate-programme.md) | Require a complete provider-neutral execution graph and evidence sequence before any live capability operation. |
