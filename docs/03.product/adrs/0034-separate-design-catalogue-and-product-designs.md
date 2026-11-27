<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.adr.product-owned-designs
version: 2
status: active
created_on: "2026-11-07"
updated_on: "2026-11-27"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture]
kind: adr
purpose: Separate rendering from catalogue authoring and product-owned browser design composition.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.product-owned-designs-v1
  path: .agentic/03.product/design/standards/product-owned-designs.v1.md
-->
# ADR0034: Separate catalogue authoring and product-owned designs

## Status

Accepted for the user-authorized local migration; no hosting/deployment decision.

2026-11-22 recovery: the catalogue preview app, its product browser bootstrap
and public registration have been restored at the user’s request. The brochure
and Kanbien frontend workspace remain removed. Shared packages, selected designs
and the server/PostgreSQL work are unchanged. See the
[recovery record](../../../.agentic/03.product/design/plans/migration/retire-brochure-and-preview-apps.md).

## Context

The first package combined generic React components with240 font assessments,
global design IDs, proposed recipes and preview data. Products could not own a
registry without modifying that shared package. Existing product registration
describes backend mounts, not browser entry points.

## Decision

Keep rendering/contracts/generic compilation in packages/design-system. Move
authoring data/recipes to packages/design-catalogue. Products own selected
configuration, compiled scopes and browser bootstraps. A product supplies data
to a public app/browser module; the app does not import the product root.
Register frontends separately from PlatformApp mounts. Node/server entries stay
free of React/browser imports. The catalogue product hosts the existing preview;
Kanbien hosts the brochure as a reference consumer of selected outputs only.

## Consequences

Adding a product design changes its configuration, not shared components. New
subsets need shared contracts. The brochure sidebar's isolated local CSS is
temporary until shared controls exist; unsupported capabilities stay disabled.
Catalogue imports migrate explicitly in this unpublished workspace. Keep
assessment bytes/evidence and historical reports unchanged. Checks enforce
ownership and scope; chrome edits do not trigger exhaustive catalogue matrices.
See the [standard](../../../.agentic/03.product/design/standards/product-owned-designs.v1.md)
and [tracker](../../../.agentic/03.product/design/plans/migration/product-design-catalogue.md).
