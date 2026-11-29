<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.frontend-contract.readme
version: 2
status: active
created_on: "2026-11-07"
updated_on: "2026-11-27"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture]
kind: readme
purpose: Explain metadata-only browser app registration separately from server app mounts.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.product-owned-designs-v1
  path: .agentic/03.product/design/standards/product-owned-designs.v1.md
-->

# Browser frontend registration

[frontend-app.ts](frontend-app.ts) is the browser-safe public
@kanbien/platform-contracts/frontend entry. It imports no server, React, app or
provider implementation. It does not change the existing root PlatformApp API.

FrontendAppManifest/defineFrontendApp describe exactly schema
kanbien.frontend-app/v1, kind browser, appId, packageName, displayName and
browserModule. The last field must be the public <package>/browser export.
IDs/labels are bounded; unknown fields, server kinds and private paths reject.
Validated metadata is copied/frozen. It cannot register jobs, routes or secrets.

ProductFrontend/defineProductFrontend associate productId, app metadata and
entryModule. The entry is a product-owned public
@kanbien/product-<productId>/<export> or
@kanbien/product-<productId>-frontend/<export>, not another product, a URL,
an arbitrary package suffix or private implementation path. The second form
allows a browser workspace to remain separate from the Node product package.
FrontendCompositionError exposes the fixed frontend.registration error without
rejected values. frontendFieldGuide is the structured explanation of both shapes.

The previous catalogue and brochure registrations were removed with those apps.
The contract remains available for future product browser entry points, which
import public app modules and supply configuration. Server manifests remain
separate and do not import browser metadata.
Registration alone does not mount a DOM root, inject CSS, declare a deployed
route or establish hosting. Public-export/file existence and dependency direction
are checked by npm run design:ownership; contract rejection cases run through
npm run design:contracts:test. No server runtime is started by those checks.
