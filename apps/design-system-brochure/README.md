<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.brochure.readme
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-07"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture]
kind: readme
purpose: Explain the product-configured typography brochure and its limited local controls.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.product-owned-designs-v1
  path: .agentic/03.product/design/standards/product-owned-designs.v1.md
-->

# Design-system brochure app

This is a consumer example, not a catalogue or another design system. Kanbien's
[browser bootstrap](../../products/kanbien-platform/frontend/brochure/main.tsx)
supplies its selected registry, compiled CSS, product name and licence URL.
The app never imports that product or the authoring catalogue.

## Start and review

From the repository root, run npm run design:brochure:dev and open
[the brochure](http://127.0.0.1:5186/). Initial dependency preparation is npm run
build --workspace @kanbien/design-system, then npm run design:catalogue:build
and npm run design:product:tokens. Existing generated product files need not be
regenerated for ordinary page/chrome edits.

Use Design system to switch between clear-product and editorial designs.
Typography and spacing change; the text and native components stay mounted.
Hide settings/Show settings collapses the sidebar without resetting selection.
Colour, direction, viewport simulation and themes are disabled—not implemented.
Resize the browser normally to inspect narrow layout; that is not a simulator.

## Source map and public surface

| File | Responsibility |
| --- | --- |
| [src/app.manifest.ts](src/app.manifest.ts) | Metadata-only package root; declares a browser app, not server mounts/routes/jobs. |
| [src/DesignSystemBrochure.tsx](src/DesignSystemBrochure.tsx) | Public ./browser export DesignSystemBrochure/DesignSystemBrochureProps. Accepts registry, productName and fontLicensesUrl. Owns selection/collapse state and sample content; uses shared components for the specimen. |
| [src/brochure.css](src/brochure.css) | Public ./styles.css: temporary shell/sidebar styling only. No specimen token or shared-class overrides. |
| [playwright.config.ts](playwright.config.ts) | Starts the production-built product consumer on5187 for focused browser proof. |
| [tests/brochure.spec.ts](tests/brochure.spec.ts) | Design change/native font hashes, retained content/focus, disabled controls and narrow containment. |

The sidebar is deliberately app-local React/CSS until shared controls exist.
It is not a parallel reusable component library; migrate controls as supported
shared equivalents arrive. There is no persistence, backend, hosting or deployment.

## Bounded checks

npm run design:brochure:build type-checks the product browser entry and bundles
the actual consumer. npm run design:brochure:browser then runs three focused
production browser cases. Use the installed browser/library prerequisites from
the [catalogue app guide](../design-system-preview/README.md). No font-catalogue
assessment or full profile matrix is needed for sidebar changes.
