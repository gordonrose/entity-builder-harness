<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.product-owned-designs-v1
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-07"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture, agentic]
kind: standard
purpose: Separate shared rendering, catalogue authoring and product-owned compiled designs with browser app composition.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.product-design-composition
  path: .agentic/03.product/design/workflows/implement-product-designs.md
-->
# Product-owned designs v1

This standard supersedes the earlier single-package ownership of catalogue data
and selected designs. Native typography, 24-track layout, safe token syntax and
font capability rules remain unchanged. It does not add colours, themes, an
RTL-switch contract, viewport simulation, deployment or a backend.

## Ownership and dependencies

- packages/design-system owns domain-neutral rendering, semantic contracts,
  generic compilation and a registry-injected provider. Its browser entry point
  must not import catalogue metadata, Node tooling, products or apps.
- packages/design-catalogue owns font assets/licences/assessments, spectra,
  authored suggested recipes and authoring-specific compilers. Its example
  design-one/design-two sources are unapproved catalogue/compiler fixtures,
  not selected customer designs. Shared validators delegate to public compiler
  exports rather than fork their implementation.
- products/<id>/design owns a product's explicit default, allowed designs,
  recipe selections, bounded overrides and generated CSS/runtime registry.
  Build-time tools may consult the catalogue; emitted browser definitions must
  contain only selected design metadata and required font faces, not assessments
  or the entire recipe catalogue. No handwritten generated outputs.
- products/design-system-catalogue composes the existing preview app and its
  catalogue configuration. products/kanbien-platform composes the brochure.
- apps own page content, state and inspection chrome. Public browser app modules
  receive product configuration; they do not import their product composition
  root. Product-owned HTML/browser bootstrap supplies that configuration.

Browser registrations are separate from server PlatformApp mounts. Register
public app metadata and a product-owned browser entry, with no fabricated HTTP
routes/jobs/health checks. Existing server exports remain browser/React-free.
Browser product bootstraps may import public app/browser modules and selected
compiled design modules, never app internals. Product roots must not introduce
an app/product import cycle. Registration does not imply deployed hosting.

## Compilation and runtime

Validate closed shapes, bounded IDs, explicit registered defaults, duplicate
IDs, known recipes/subsets, confined source paths and native font instances.
Resolve complete layout/typography values before writes. Preserve fixed safe
errors without rejected values. Emit deterministic CSS and a bounded runtime
registry; use product-qualified scopes so another product cannot supply values.
The renderer accepts a validated supplied registry and rejects unsupported IDs.
Selecting another design retains content and shared component identity.

Product-local defaults may override shared starting values through supported
semantic fields only. Multi-parent configuration inheritance is not introduced.
Apps receive the product registry explicitly; folder nesting grants nothing.
Font assets must carry original licences and pinned native capability metadata.
The browser must not resolve raw tokens or fetch the authoring catalogue.

## Brochure v1 and temporary chrome exception

The initial Kanbien brochure demonstrates typography and design switching.
Its app-local collapsible sidebar may use ordinary React/CSS until shared
controls exist. Limit that exception to sidebar/shell files; the specimen uses
public design-system components and generated product CSS. Chrome may not
override specimen tokens or masquerade as compliant shared controls.
Migrate each sidebar control when its supported shared equivalent is adopted.

Primary colour, RTL/LTR selection, viewport simulation and dark/desert themes
are visibly disabled/not supported. Default appearance is the only initial theme.
Ordinary browser resizing is not a viewport-simulator implementation. No fake
colour/theme token values or backend persistence may imply supported behaviour.

## Enforcement and proportional proof

The executable ownership check must reject forbidden imports and misplaced
catalogue/product data, with negative fixtures proving the check itself fails.
Register real commands and exact owning inputs in the existing check selector.
Separate chrome checks, catalogue validation, product compilation, runtime
contracts and browser consumption; do not attach every surface to every check.
Chrome-only edits use affected interaction/layout checks, not catalogue rebuilds
or complete font/profile matrices. Contract/boundary changes need connected
build/type/boundary proof and representative real browser consumption once.
Unchanged font assessments/assets/history retain their bytes; moving them is
not reassessment or a new visual approval. Historical reports remain history.

Ordinary diagnostic coverage remains required through the owning shared workflow.
The existing user-approved chat-only exception applies to this migration's local
closed design/frontend validation errors; record it in the task/session, never
make it a permanent waiver or introduce platform/Core diagnostics under it.

See [the implementation workflow](../workflows/implement-product-designs.md)
and [migration tracker](../plans/migration/product-design-catalogue.md).
