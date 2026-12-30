<!-- agentic-artifact:
schema: agentic-artifact/v3
id: shared.adrs.readme
version: 1
status: active
created_on: "2026-08-31"
updated_on: "2026-10-20"
layer: 06.shared
domain: architecture
disciplines:
- agentic
- architecture
kind: adr-readme
purpose: Define the owner-aligned ADR home for deliberately cross-layer shared decisions.
portability:
  class: reusable
  targets:
  - llm-workbench
  - entity-builder
  - design-system-builder
used_by:
- id: shared.corpus.readme
  path: docs/06.shared/README.md
- id: rag-rulebook.migration-plan.prototype-corpus-domain-split
  path: .agentic/02.rag-rulebook/plans/migration/prototype-corpus-domain-split.md
-->
# 06.shared ADRs

This directory records durable architecture decisions that are deliberately
cross-layer shared process rather than chat-only, harness-only, product-only,
RAG-only, deploy-only, or education-only decisions.

Use this root when the decision defines a reusable primitive that multiple
layers must apply. Prefer a narrower numbered ADR root when one layer can own,
validate, and evolve the decision.

The old prototype ADR pointers have been retired. Use this owner-aligned ADR
root directly for shared decision history.
