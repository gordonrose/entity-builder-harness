<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.catalogue-compiler.readme
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-07"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture]
kind: readme
purpose: Explain build-time selected product design compilation and its strict serialization boundary.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.product-owned-designs-v1
  path: .agentic/03.product/design/standards/product-owned-designs.v1.md
-->

# Catalogue authoring and product compilation

These are Node/build-time tools, not browser components. Existing resolvers
compile the authoring catalogue and delegate generic token/layout/typography
validation to @kanbien/design-system/compiler. The public
@kanbien/design-catalogue/compiler entry exposes [productDesigns.ts](productDesigns.ts)
for selected product compilation; do not import it from browser app source.

## Inputs and outputs

validateProductDesignRegistry accepts exactly schema, productId, defaultDesign,
designs. Schema is kanbien.product-design-registry/v1;1..32 unique labelled
designs are required, including the explicit default. Each source is exactly
designs/<id>.json. IDs are bounded lowercase/hyphenated values, labels are bounded
plain text and real paths must remain inside the product design directory.

Each source has exactly schema (kanbien.product-design/v1), recipe (a known
authored pairing ID), layout and typography override maps. Empty maps explicitly
inherit the selected starting values. Supported semantic fields, token types,
aliases, safe lengths and typography/native-face bounds still apply; arbitrary
CSS, unknown fields/subsets and unsupported native faces reject.

productDesignArtifacts(root) returns deterministic registry.ts, tokens.css,
fonts.css, font-licenses.txt and manifest.json contents. It resolves every source
before output writes. Only semantic-role-selected families are emitted; no
assessments, spectra or complete recipe registry enter the consumer registry.
The manifest binds selected resolved values, sources and asset hashes—not an
audience-perception claim or a universal font subsetting guarantee.

buildProductDesigns(root, mode) defaults to check. Check reports output.stale
without creating directories. Explicit write creates/updates generated files
using exclusive temporary files and per-file rename. Input validation failure
writes nothing. A filesystem failure may leave already-updated files; correct
the exact failure and rerun write, then check. This is not a multi-file transaction.
Generated-directory/source symlink escapes reject. Pre-existing temporary files
are never deleted by another invocation. DesignConfigurationError returns safe
closed codes; rejected values are not printed. productDesignFieldGuide contains
the corresponding compact structured explanations.

From the repository root:

```bash
npm run design:product:tokens
npm run design:product:tokens:check
npm run design:contracts:test
```

The CLI also accepts an explicit product design root followed by --check or
--write; it cannot target an arbitrary output directory. Current sources are
[Kanbien's selection](../../../products/kanbien-platform/design/README.md).
Compilation is development/build work, not runtime token loading, product
hosting, server composition, publishing or deployment.
