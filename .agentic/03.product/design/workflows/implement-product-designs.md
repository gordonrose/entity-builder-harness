<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.workflow.product-design-composition
version: 3
status: active
created_on: "2026-11-07"
updated_on: "2026-11-29"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture, agentic]
kind: workflow
purpose: Govern catalogue extraction, product-scoped design compilation and local frontend composition.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->
# Implement product-owned designs

Current application status (2026-11-22): the catalogue UI in `apps/design-system-authoring/frontend` and its `products/design-system-catalogue/frontend` bootstrap have been restored at the user’s request. The brochure remains retired. Preview-only routes and checks apply again; brochure transfer/deployment claims remain historical. See the [recovery record](../plans/migration/retire-brochure-and-preview-apps.md).

Use for the catalogue/rendering separation, product design configuration and
browser frontend composition. This is not the server-runtime bootstrap workflow
and does not grant deployment, Git publication or backend feature authority.

## Required context

For browser composition and preview work, apply the shared
[frontend performance standard](../../standards/frontend-performance.v1.md).

For named ZIP preset portability follow the portable-settings section of
[product-owned designs](../standards/product-owned-designs.v1.md) and the named
bundle milestone in the migration tracker. Keep archive tooling separate from
runtime imports and prove actual preview/brochure transfer, not just ZIP creation.

For independent named-colour/classification/palette tooling use
`packages/colour-catalogue`; its catalogue preview UI is restored. The extraction inventory
and compatibility obligations are in the existing migration tracker. The preview
consolidation and session Save/Reset boundary are owned by product-owned designs;
the separate colour-preview app and reference-palette UI are retired. Keep
design-specific direction/theme recipes with design-catalogue and generic
conversion/rendering with design-system. Use their existing scoped colour checks.

For colour compilation use the [colour standard](../standards/colour-foundations.v1.md).
Migrate explicit source versions, retain colourless v1 compatibility and selected
provenance. Use colour checks and real product consumption, not font matrices.

Apply the [accessibility standard](../standards/accessibility.v1.md) to selected
product configurations, app composition and temporary inspection chrome. Preserve
content/focus on configuration changes and add proof at the responsible owner.
Use its [baseline tracker](../plans/implementation/accessibility-baseline-v1.md)
for the first brochure acceptance evidence and remaining manual review.

Read [product-owned designs](../standards/product-owned-designs.v1.md), the
[existing design workflow](implement-design-system.md), applicable layout and
typography standards, current product/app boundaries, shared change completion,
and the [migration tracker](../plans/migration/product-design-catalogue.md).
For governance edits also use change-harness. Resolve missing diagnostic workflow
coverage through its existing stop/exception process before runtime edits.

## Procedure

1. Record source/consumer/predicate inventory and migration compatibility before
   moves. Preserve unrelated changes, assessment bytes, evidence and history.
2. Establish runtime registry and browser-registration contracts. Keep browser
   metadata separate from server mount APIs; use strict validation and safe errors.
3. Extract catalogue-owned material and delegate generic schema/resolver helpers
   to the shared package's public compiler entry. Update actual consumers and
   current guides; retain historical report/source identifiers unchanged.
4. Compile selected product sources through shared contracts and catalogue
   capability checks. Generation supports check versus explicit write and
   validates every output before replacing files. Do not edit generated results.
5. Wire product-owned browser bootstraps to public app modules. The catalogue
   stays usable; the brochure consumes only its product's compiled designs.
6. Add the smallest ownership/registration/compiler/browser checks and negative
   boundary fixtures. Register scoped inputs/commands with the existing selector.
   Do not run full unchanged catalogue/profile matrices for inspection chrome.
7. Freeze public compiled package inputs, perform normal scoped preparation and
   run connected checks serially where WSL memory requires it. Retain failures;
   fix the owner and rerun only affected proof. No resource-heavy retries in parallel.
8. Leave both local previews available and record actual URLs/results/remaining
   limits in the tracker and session log. Passing software proof is not visual
   acceptance, deployment evidence or objective font-personality validation.

## Migration and recovery

The approved first migration uses a dry-run move/reference inventory before
applying mechanical moves. It must refuse a pre-existing destination or changed
source snapshot. Scripts that move/overwrite support dry-run first. Preserve a
hash inventory so assessment/data equality can be established after relocation.
Use the existing artifact-path workflow for committed-path migrations. Existing
untracked chat-owned additions still require explicit recorded compatibility.
Do not restore whole directories over user changes. Retain before-bytes and use
the specific failed input/log to repair only this task's files. Unknown conflicts,
missing contracts or ungoverned recovery use the missing-governance stop condition.

For occupied ports keep the existing process and select an available local port.
Use installed locked dependencies; add workspace links using the package manager
without upgrading font/tool versions or running unrelated lifecycle hooks.
Keep the previously approved browser-library workaround local to test processes.

Cold CI must compile shared rendering before the catalogue and before browser
proof; update the existing delivery census guard alongside that preparation.
The delivery standard's bounded literal Vite --config form covers product-owned
frontend configurations. Preserve unrelated delivery changes and exercise only
the connected tracing/preparation fixtures, not provider/deployment operations.

Declare every installed font package in catalogue proof's Node identity. The
selector's bounded512-package traversal accommodates240 families plus tooling;
prove both the admitted bound and overflow with disposable synthetic packages.
Do not omit families or weaken identity checks to fit the older256 bound.
