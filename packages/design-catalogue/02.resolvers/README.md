<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.catalogue-compiler.readme
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-10"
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

Source-v8 selects a complete authored colourway. colour is exactly recipe, version1
and theme, with no seeds. All three themes/default must agree; v7's aligned layout,
regions and shells requirements remain. It emits selected runtime-colourway/v1
definitions, exact role CSS and manifest-v5 provenance. Generated colours.ts uses
the new validator only when a selected colourway is present. Authoring references
and unused sets are pruned; older output bytes stay unchanged. See the
[catalogue example](../README.md#complete-colourway-trial) and
[shared contract](../../design-system/colour/README.md#complete-authored-colourways).

Source-v7 adds a required layoutTreatment selection(direction/variant/overrides),
an empty legacy layout map, and permits an empty shells map. It checks that the
selected typography pairing and colour recipe belong to that same direction.
V7/v8 additionally emit layouts.ts, exporting layoutDefinitions: an array of
checked runtime definitions, not all catalogue profiles. Manifest-v4 records each
selection. Earlier versions retain their existing outputs. See the
[profile guide](../layouts/README.md) for allowed values and failure behaviour.

validateProductDesignRegistry accepts exactly schema, productId, defaultDesign,
designs. Schema is kanbien.product-design-registry/v1;1..32 unique labelled
designs are required, including the explicit default. Each source is exactly
designs/<id>.json. IDs are bounded lowercase/hyphenated values, labels are bounded
plain text and real paths must remain inside the product design directory.

Colourless v1 sources have schema, recipe (typography pairing), layout and
typography. V2 sources instead have schema (kanbien.product-design/v2),
typographyRecipe, layout, typography and colour. Colour has exactly recipe,
version, primary, nullable secondary and theme (light). A known matching recipe
version is required; colours resolve through the shared browser-safe engine.
Unknown seeds, unsupported themes or failed pairs reject before writes; manifests
retain seeds/recipe/engine, adjustments and ratios, not the whole colour catalogue.
Source-v3 additionally requires `themes` with exactly supported light/dark and a
default matching `colour.theme`. It selects the direction's authored theme set
and validates both through the shared engine before emitting runtime-v4;
all19 directions now have those source treatments for all seven current pairings,
including Near-white's explicitly near-black counterpart. Old v2 stays
light-only, and v1 stays colourless. Theme capability has its own versioned
wrapper; the original colour recipe stays version4. Empty override maps explicitly
inherit the selected starting values. Supported semantic fields, token types,
aliases, safe lengths and typography/native-face bounds still apply; arbitrary
CSS, unknown fields/subsets and unsupported native faces reject.

productDesignArtifacts(root) returns deterministic registry.ts, colours.ts, tokens.css,
fonts.css, font-licenses.txt and manifest.json contents. It resolves every source
before output writes. Only semantic-role-selected families are emitted; no
assessments, spectra or complete recipe registry enter the consumer registry.
The manifest binds selected resolved values, sources and asset hashes—not an
audience-perception claim or a universal font subsetting guarantee. colours.ts
contains only selected validated runtime definitions/defaults and recipe policy,
not catalogue references or every recipe. A production app may pass one to the
shared ColourScope to vary a primary locally using the same engine.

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

`buildColours.ts` separately reads twelve presets and nineteen direction records,
validates their six version4 relationships,57 hue families,228 compositions, reference records
and three retained legacy treatments
against all2052 preset combinations, then checks or explicitly
writes the single generated colour catalogue.
[Coverage assessment](colourCoverage.ts) resolves the1368 v4 cases and returns
counts, duplicate case IDs and minimum applied-colour separation. Its inputs are
the validated catalogue; it performs no writes and does not certify emotional fit.
The builder rejects duplicates or preset separation below.04 maximum OKLab distance
across eight applied surface/action/accent roles. These are project diversity
limits, not a claimed universal visual threshold. `design:colour:tokens` and its
`:check` counterpart own this path; font generation is unchanged. The browser
uses `@kanbien/design-catalogue/colour`, not this Node entry.
