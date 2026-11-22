<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.workflows.readme
version: 1
status: active
created_on: "2026-08-30"
updated_on: "2026-11-21"
layer: 03.product
domain: governance
disciplines:
- agentic
kind: workflow-index
purpose: List workflows for product and platform runtime work.
portability:
  class: source-only
  targets: []
used_by:
- id: artifact.agentic.routing-policy
  path: .agentic/routing-policy.yaml
-->
# 03.product Workflows

- [Product-owned designs and frontends](../design/workflows/implement-product-designs.md) —
  catalogue extraction, product registry compilation and browser app composition;
  separate from server-runtime bootstrap and deployment.

- [Design-system implementation](../design/workflows/implement-design-system.md) -
  shared UI, selectable configurations and browser specimens; runtime work retains
  the diagnostic-coverage prerequisites recorded in the design tracker.
- `default.md` - placeholder workflow used by legacy task classification tests;
  do not use for real implementation work.
- `platform-runtime-implementation.md` - govern platform runtime shell
  implementation slices before real product app work begins.
- `untrusted-input-and-bounded-agent-safety.md` - govern changes that add
  untrusted-input interpreter boundaries, LLM/agent/retrieval capability, or
  model-facing tools before implementation proceeds.
- `../feature/workflows/create-feature.md` - govern real app features and
  their staged handoff to product composition and deployment proof.
- `../entity/workflows/create-entity.md` - govern durable entities as features
  and reserve declarative generation for its own implemented stage.
