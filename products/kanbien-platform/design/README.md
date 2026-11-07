<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.kanbien-selection.readme
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-07"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture]
kind: readme
purpose: Explain Kanbien-owned selected design sources, outputs and app inheritance.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.product-owned-designs-v1
  path: .agentic/03.product/design/standards/product-owned-designs.v1.md
-->

# Kanbien design selection

This directory owns which designs Kanbien apps may consume. Shared components
stay in packages/design-system; font assessments and suggested recipes stay in
packages/design-catalogue. A product explicitly selects a recipe and supported
overrides, compiles them once, then supplies the results to its apps.

| File | Meaning |
| --- | --- |
| [registry.json](registry.json) | kanbien.product-design-registry/v1: productId, explicit defaultDesign and allowed labelled IDs/source files. |
| [designs/kanbien-default.json](designs/kanbien-default.json) | Neutral starting recipe, shared starting layout values, no overrides. |
| [designs/kanbien-editorial.json](designs/kanbien-editorial.json) | Emotional/editorial recipe,40px gutter and72rem wide maximum. Same shared behaviour. |
| generated/registry.ts | Browser-safe registered IDs/labels/default only. |
| generated/tokens.css | Complete product+design-qualified layout/typography variables. |
| generated/fonts.css + font-licenses.txt | Only selected families' allowed native faces and original notices. |
| generated/manifest.json | Source hash, selected recipe IDs, pinned families/faces and asset hashes. Not the assessments catalogue. |

Edit source, never generated files. From the repository root, npm run
design:product:tokens explicitly writes generated outputs; npm run
design:product:tokens:check detects stale output without writing it.
The [compiler guide](../../../packages/design-catalogue/02.resolvers/README.md)
describes accepted inputs, strict bounds and safe failures.

[frontend/product.manifest.ts](../frontend/product.manifest.ts) registers the
brochure through the product's public `./frontends` entry. The existing server
manifest and its app mounts remain separate and unchanged.

[frontend/brochure/main.tsx](../frontend/brochure/main.tsx) imports these artifacts
and passes the registry to the public brochure app. This explicit composition is
the current inheritance mechanism—folder nesting and product registration alone
do not inject CSS. A later Kanbien app can receive the same product registry and
select a supported ID without depending on the authoring catalogue.

Only typography/layout are supported. No per-app override merging, themes,
primary colour, text-direction control, persistence or deployment is implied.
Adding a selected family also requires its exact locked Fontsource package in
the product's production dependencies; the ownership check enforces the match.
