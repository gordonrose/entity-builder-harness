<!-- agentic-artifact:
schema: agentic-artifact/v3
id: infra.04-deploy.03-product.targets.kanbien-core-platform.readme
version: 2
status: active
created_on: "2026-10-20"
updated_on: "2026-10-21"
layer: 04.deploy
domain: deployment.bootstrap-runtime
disciplines:
- architecture
- security
- sre
kind: target-guide
purpose: Explain the repository declaration for the isolated Kanbien core-platform target and its accepted bootstrap release.
portability:
  class: internal
  targets: []
used_by: []
-->
# Kanbien Core Platform Target

This target has a private foundation, the core server and entity-smoke. It is
not proof that a future candidate is aligned: each mutation requires fresh
alignment and the routed release workflow.

`target-profile.yml` records the accepted-baseline state. Only fresh read-only
provider evidence may report an update or restoration aligned.

- `../10-foundation/` owns shared target facilities and the outstanding cost condition.
- `../20-scopes/` owns each workload, its configuration names and its recorded results.
- `../40-package-custody/github-actions/` records the package-publication route. It does
  not grant deployment authority.

Do not place secrets, raw provider responses, or uncontrolled runtime facts in
these declarations.
