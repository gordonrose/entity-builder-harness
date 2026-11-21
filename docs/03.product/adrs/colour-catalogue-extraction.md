<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.adr.colour-catalogue-extraction
version: 1
status: active
created_on: "2026-11-11"
updated_on: "2026-11-21"
layer: 03.product
domain: design-colour
disciplines: [frontend, architecture]
kind: adr
purpose: Separate independent colour tools from design configuration and preview ownership.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.plan.product-design-catalogue
  path: .agentic/03.product/design/plans/migration/product-design-catalogue.md
-->
# Independent colour catalogue and preview

Status: accepted for the requested local extraction, 2026-11-11.

## Context

The named-colour catalogue, classifiers and palette experiments are useful
without typography, layout configuration or a selected product design. Their
previous location coupled independent colour exploration to the design preview.

## Decision

Place those data, algorithms, generators and tests in packages/colour-catalogue.
Place the named-colour, palette-generator and reference pages in apps/colour-preview.
The existing design-system-catalogue product registers a second frontend and
owns its Vite entry (default localhost port 5190); no new deployed product is implied.

Keep generic colour conversion/rendering in design-system. Keep design-specific
direction/theme recipes and selected-product compilation in design-catalogue.
Dependencies flow from design-catalogue to colour-catalogue to design-system;
the independent colour app cannot import the design catalogue or its preview.

## Consequences and compatibility

Old public classifier/palette exports delegate to the new package. JSON asset
exports move to colour-catalogue; no symlink or duplicated dataset is retained. Existing
design-preview URLs mount the public colour app; independent entry navigation
contains only the three colour tools. Existing CLI/check names target new owners.
Cold design-catalogue builds first build their new workspace dependency.

No rating/algorithm change, data reassessment, font migration, backend or hosting
deployment is part of this decision. Palette-index provenance is regenerated
because its fingerprint includes source paths; actual colour data must stay equal.
The [migration tracker](../../../.agentic/03.product/design/plans/migration/product-design-catalogue.md)
records inventory, compatibility and proof; the ownership guard enforces imports.
