<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.kanbien-platform.frontend.readme
version: 1
status: active
created_on: "2026-11-22"
updated_on: "2026-11-22"
layer: 03.product
domain: product-design-composition
disciplines: [architecture, frontend]
kind: documentation
purpose: Explain the browser product workspace separately from Node composition.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.product-owned-designs-v1
  path: .agentic/03.product/design/standards/product-owned-designs.v1.md
-->
# Kanbien browser assembly

The brochure needs React, selected design settings and fonts. A server composing
the same product's backend apps must not acquire those browser dependencies.
This folder is therefore its own workspace, not another server mount.

[package.json](package.json) names `@kanbien/product-kanbien-platform-frontend`.
Its root export exposes [product.manifest.ts](product.manifest.ts), which calls
the public `defineProductFrontend` contract with the brochure app's metadata.
The returned registration identifies product `kanbien-platform` and the public
`@kanbien/product-kanbien-platform-frontend/brochure` browser entry. Registration
does not start a server or render anything by itself.

The `brochure/` folder supplies HTML, Vite configuration and
[main.tsx](brochure/main.tsx). That public `./brochure` entry imports the brochure
app and the sibling [design workspace](../design/README.md), supplies its
generated registry/colours and mounts the app. Vite bundles the selected CSS
and fonts. For example, choosing an allowed design in the brochure changes the
rendered article through that supplied registry; it does not edit product source.
The existing root `design:brochure:build`, `design:brochure:dev` and preview
commands retain their paths and roles.

The parent product package retains its Node-only `src/index.ts` export and app
composition. The former browser subpaths on that parent were private-repo
registrations; their catalogue consumer now imports this workspace directly.
No forwarding export remains that would reconnect Node to browser dependencies.

The [product standard](../../../.agentic/03.product/design/standards/product-owned-designs.v1.md)
owns this separation. Existing product boundary, workspace project-selection,
design ownership and product-registration tests check it. Browser build and
interaction tests remain separate proof; package registration alone establishes
neither accessibility conformance nor hosting/deployment.
