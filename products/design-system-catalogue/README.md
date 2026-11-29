<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.catalogue-product.readme
version: 2
status: active
created_on: "2026-11-07"
updated_on: "2026-11-27"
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

Colour composer and named-colour browsing belong to the
[authoring frontend](../../apps/design-system-authoring/frontend/README.md#colour-composer).
Its /colour routes use this product’s existing preview entry and injected registry;
saved session palettes can be combined with typography/layout in /showcase. This
product no longer registers the separate colour-preview app or a ./colour browser
entry. The former brochure is retired. Entity-smoke is the read-only published-panel consumer.

This product owns the development/review catalogue experience. It composes
[the authoring frontend](../../apps/design-system-authoring/frontend/README.md) with the full
[authoring catalogue](../../packages/design-catalogue/README.md). Its fixture
designs are examples, not customer-approved product selections.

Design one now starts from your **Design One - Buttons - Design One** preset, stored as
[design/design-one.settings.json](design/design-one.settings.json). This is a
product-owned default: Poiret One banner, DM Sans reading text, JetBrains Mono
code, green/navy colours with three themes, and your saved button/shadow/layout
policies. Design two and the separate Kanbien brochure are unchanged.
The 2026-11-21 audit repair also pins the previously implicit fields,
layoutPrimitives and surfaces policies to their then-effective repository values:
comfortable fields (0.375rem radius), 0.25rem spacing unit at scaling1 with the
five existing role steps, 0.75rem surface radius, existing borders/dividers,
role-bound card/menu padding, attached panels, modal, resize, native scrollbars
and native cursors. No pre-existing colour, typography, button, shadow or layout
setting changed. This promotion uses the repo baseline, not inaccessible browser
tab drafts/saves. Those still override it locally and require an exported ZIP to
promote separately. The original archive provenance below remains historical;
the current JSON additionally contains these explicit foundation policies.
The latest `design-one-buttons-design-one (1).zip` passed the existing bounded
archive/settings/font checks; its SHA-256 is
`d720cd7ab26ebba5c2a1707409b84c37d586af8e50b36421cfd871cf167e4daf`.
It removes the default inset edge, sets a 1px hover outline and updates the
quiet button's normal, hover and pressed colour roles.
The three font files match the already pinned catalogue assets, so no fonts or
licences were duplicated and the Downloads ZIP was not modified.

[frontend/main.tsx](frontend/main.tsx) passes the JSON through the preview's
public `App` property, `designTemplates`. The preview validates the complete
settings and checks their registered product/design identity before applying
them through the shared settings scope. It does not import this product's files.
An explicitly imported preset replaces that default layer; local controls and
explicit session saves remain overrides. A fresh tab with no imported/saved
settings shows the repository template. Saving in the UI still does not rewrite
this JSON; later promotions require an explicit repository change.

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

## Persisted panel authoring

The existing frontend now lives under `apps/design-system-authoring/frontend`.
Its panel editor uses the app-owned authoring API; other sections retain session
saves. Run `npm run design:local` for the editor, PostgreSQL API and independent
entity-smoke consumer. See [the walkthrough](../kanbien-platform/tests/test-infrastructure/local-design-proof/README.md).
