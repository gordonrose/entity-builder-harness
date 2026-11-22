<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.adrs.readme
version: 1
status: active
created_on: "2026-08-31"
updated_on: "2026-11-21"
layer: 03.product
domain: architecture
disciplines:
- architecture
kind: adr-readme
purpose: Define the owner-aligned ADR home for product and runtime contract decisions.
portability:
  class: reusable
  targets:
  - llm-workbench
  - entity-builder
  - design-system-builder
used_by:
- id: harness.adr.0032-use-owner-aligned-adr-roots
  path: docs/01.harness/adrs/0032-use-owner-aligned-adr-roots.md
- id: rag-rulebook.migration-plan.prototype-corpus-domain-split
  path: .agentic/02.rag-rulebook/plans/migration/prototype-corpus-domain-split.md
-->
# 03.product ADRs

This directory records durable architecture decisions owned by the product
layer: product composition, app integration boundaries, provider-neutral
runtime contracts, packages/core contracts, and platform contract surfaces.

Use this root for product-owned ADRs that are corpus history. Product
workflows, standards, and implementation plans stay under `.agentic/03.product/`.
Product source material, structured rules, and rule packs stay under the
matching `docs/03.product/` corpus subdirectories.

The old prototype ADR pointers have been retired. Use this owner-aligned ADR
root directly for product-owned decision history.

The design-system scaling decision is recorded in
[ADR 0033: factor brand typography at build time](0033-factor-brand-typography-at-build-time.md).

Product ownership and browser composition are recorded in
[ADR0034](0034-separate-design-catalogue-and-product-designs.md).

- [ADR 0043 Own diagnostic contracts in runtime code](0043-own-diagnostic-contracts-in-runtime-code.md)
  records schema ownership, internal reporting, generated exports and incremental adoption.
