<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.catalogue-product.readme
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-07"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture]
kind: readme
purpose: Explain the authoring catalogue product and its browser composition root.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.product-owned-designs-v1
  path: .agentic/03.product/design/standards/product-owned-designs.v1.md
-->

# Design-system catalogue product

This product owns the development/review catalogue experience. It composes
[the preview app](../../apps/design-system-preview/README.md) with the full
[authoring catalogue](../../packages/design-catalogue/README.md). Its fixture
designs are examples, not customer-approved product selections.

The package root exports designCatalogueProductManifest from
[src/product.manifest.ts](src/product.manifest.ts): product identity plus a
browser registration. The public ./browser entry is [frontend/main.tsx](frontend/main.tsx).
It imports public app/CSS modules and injects the registry from
[design/registry.ts](design/registry.ts), where this product explicitly chooses
its fixture IDs and default. The app does not import this composition root.

frontend/index.html owns the document; frontend/vite.config.ts owns local
hosting/build output. They are not server PlatformApp mounts or deployment
declarations. tsconfig.json checks the manifest, registry and browser entry.

From the repository root:

```bash
npm run build --workspace @kanbien/design-system
npm run design:catalogue:build
npm run design:dev
```

Open [typography](http://127.0.0.1:5185/typography). npm run
design:preview:build checks/bundles this public consumer. npm run
design:catalogue:browser exercises its product registration and compact font
navigation without running the entire unchanged catalogue/profile matrices.
The Kanbien brochure is a separate app/product composition on5186.
