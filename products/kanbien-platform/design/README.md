<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.kanbien-selection.readme
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-22"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture]
kind: readme
purpose: Explain Kanbien-owned selected design sources, outputs and app inheritance.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.product-owned-designs-v1
  path: .agentic/03.product/design/standards/product-owned-designs.v1.md
-->

# Kanbien design selection

## Selected region sizing

All eight current sources explicitly use product-design/v5. It inherits v4's
colour/themes and adds `regions.hero` selecting template `hero-half-screen`,
version1, overrides{}. The compiler emits only the resolved hero policy in
runtime-design-registry-v2 and records template/version provenance in manifest.
Earlier v1..v4 sources keep their old shapes; a product with no region capability
still emits registry-v1. No catalogue descriptions/other recipes enter production.

The brochure's hero consumes public LayoutRegion. Its viewport-minimum grows with
content; fonts, colour selections and existing token CSS stay unchanged. Other
selected templates can use only their declared parameter overrides—never arbitrary
mode changes or CSS. Run the existing product generator after source changes.
See the [region guide](../../../packages/design-system/05.primitives/LayoutRegion/README.md).
References below to source-v4 describe the retained colour capability; current
v5 sources add region selection without changing that capability.

This directory owns which designs Kanbien apps may consume. Shared components
stay in packages/design-system; font assessments and suggested recipes stay in
packages/design-catalogue. A product explicitly selects a recipe and supported
overrides, compiles them once, then supplies the results to its apps.

| File | Meaning |
| --- | --- |
| [package.json](package.json) | Separate `@kanbien/product-kanbien-platform-design` workspace: selected runtime design exports, pinned fonts and build-only catalogue dependency. Not a server dependency. |
| [registry.json](registry.json) | kanbien.product-design-registry/v1: productId, explicit defaultDesign and allowed labelled IDs/source files. |
| [designs/kanbien-default.json](designs/kanbien-default.json) | Neutral starting recipe, shared starting layout values, no overrides. |
| [designs/kanbien-editorial.json](designs/kanbien-editorial.json) | Emotional/editorial recipe,40px gutter and72rem wide maximum. Same shared behaviour. |
| designs/kanbien-{direction}.json | Six complete compositions listed below: registered typography, same-direction colour and bounded layout. No app-side recipe logic. |
| generated/registry.ts | Browser-safe registered IDs/labels/default only. |
| generated/colours.ts | Only selected validated runtime policies/defaults; browser primary variation without the catalogue. |
| generated/tokens.css | Complete product+design-qualified layout/typography/colour variables. |
| generated/fonts.css + font-licenses.txt | Only selected families' allowed native faces and original notices. |
| generated/manifest.json | Source hash, selected recipe IDs, pinned families/faces and asset hashes. Not the assessments catalogue. |

Edit source, never generated files. From the repository root, npm run
design:product:tokens explicitly writes generated outputs; npm run
design:product:tokens:check detects stale output without writing it.
The [compiler guide](../../../packages/design-catalogue/02.resolvers/README.md)
describes accepted inputs, strict bounds and safe failures.

[frontend/product.manifest.ts](../frontend/product.manifest.ts) registers the
brochure through `@kanbien/product-kanbien-platform-frontend`. Its public
`./brochure` entry starts the browser app. The parent
`@kanbien/product-kanbien-platform` keeps only its Node root export; server
callers do not acquire React, design or font dependencies.

[frontend/brochure/main.tsx](../frontend/brochure/main.tsx) imports these artifacts
and passes the registry to the public brochure app. This explicit composition is
the current inheritance mechanism—folder nesting and product registration alone
do not inject CSS. A later Kanbien app can receive the same product registry and
select a supported ID without depending on the authoring catalogue.

Default-only sources use `kanbien.product-design/v2`: `typographyRecipe`, `layout`,
`typography`, and `colour` containing recipe/version/primary/nullable secondary/
light theme. Default explicitly selects neutral--same-hue v4 with requested blue;
editorial selects emotional--nearby-hue v4 with requested purple and amber secondary.
The compiled manifest v2 retains requested/resolved colours, selected family,
recipe/engine provenance, adjustments and measured pairs.
Colourless v1 sources remain explicitly supported; unknown shapes reject.

Six version4 colour relationships are selectable through this same source
contract: for example `colour.recipe: "neutral--inverse-contrast"` with
`colour.version: 4`. Product source schema stays v2; recipe version is independent.
The compiler validates policy/version and emits selected accent/inverse roles plus
runtime definitions, not the catalogue. Runtime schema v3 includes only each
selected direction's three hue families and twelve approved compositions, without source references
or other directions. The browser can therefore remap a new primary preference
without loading the authoring catalogue. Inverse uses resolved primary as page
background and adapts foregrounds. Engine v4 requires regenerated selected outputs.
The first hue-family choice stays direction-led; the original request then selects
an approved composition inside that family, including custom non-preset requests.
The default/editorial source selections were explicitly migrated in this slice;
typography, layout, original colour requests and font assets are unchanged. See the
[engine guide](../../../packages/design-system/colour/README.md).

All eight selected designs explicitly use source-v4, adding
`"themes":{"supported":["light","dark","desert"],"default":"light"}` and retaining
`colour.theme:"light"`. The compiler requires default and colour selection to
agree, checks all three selected theme defaults before writes and emits runtime-v5
with a policy-v6 wrapper/engine-v7. Recipe version remains4. Dark now uses
near-black page/section/card/hero surfaces with restrained palette tint, even for
inverse/high-contrast relationships. Recompile stale engine-v5 theme definitions.
The wrapper contains
only that selected direction's numeric Default/Dark/Desert palettes, never theme
rationale, references or other directions. A dark or desert default is supported by naming
that theme in both source fields; unsupported/missing/inconsistent theme sets reject.
Old v1/v2/v3 source interpretation remains unchanged. Edit sources and run the
existing product generator; never patch generated policies.

Desert uses authored warm sand/parchment page, section and raised surfaces while
the hero retains the chosen composition's colour. It takes precedence over an
inverse page fill, not typography or pairing identity. Old source-v3 continues
to compile only Default/Dark with runtime-v4/engine-v6; adding Desert requires
the explicit source-v4 declaration above, not an app-only menu option.

Typography/layout and compiled colours are supported. The brochure
also receives the selected runtime definitions for a local primary picker and
reset; this does not save or rewrite product source. General per-app override
merging, text-direction control, persistence and deployment
remain unsupported.
Adding a selected family also requires its exact locked Fontsource package in
this design workspace's production dependencies; the ownership check enforces
the match. Its public `./registry` and `./colours` exports provide the generated
runtime definitions; `./tokens.css`, `./fonts.css` and `./font-licenses.txt`
provide the selected assets. The sibling frontend declares this dependency even
where its imports use a relative path. These names expose generated files, not
handwritten replacements or access to the authoring catalogue.

## Six complete article compositions

The brochure selector now includes these six designs alongside the unchanged
default and editorial selections. Each source supplies all three decisions;
choosing one ID changes the same article's typography, colour and layout together.

| Source | Heading / reading fonts | Colour treatment / primary request | Gutter / reading maximum |
| --- | --- | --- | --- |
| [Minimalist](designs/kanbien-minimalist.json) | Inter / Inter | Muted accent / #2563EB | 32px /40rem |
| [Authoritative](designs/kanbien-authoritative.json) | Literata / Source Sans3 | Contrasting accent / #0891B2 | 40px /44rem |
| [Historical](designs/kanbien-historical.json) | EB Garamond / Literata | Nearby hue / #DC2626 | 32px /42rem |
| [Futuristic](designs/kanbien-futuristic.json) | Electrolize / Exo2 | High-contrast accent / #0D9488 | 24px /46rem |
| [Playful](designs/kanbien-playful.json) | Bubblegum Sans / Figtree | Contrasting accent / #65A30D | 24px /42rem |
| [Romantic](designs/kanbien-romantic.json) | Bellefair / Petrona | Muted accent / #DB2777 | 40px /40rem |

For example, Futuristic selects the existing `futuristic--extended-systems`
typography recipe and `futuristic--high-contrast-accent` colour recipe v4.
Compilation supplies Electrolize headings, Exo2 prose, a46rem reading maximum
and the direction-led palette to the existing provider/scope. The app does not
look up that direction or copy a font/color rule. The brochure's separate hero
now renders the configured Banner role as its page h1. The reading article keeps
its Title font as h2 and its own reading/body roles; the more expressive Banner
font is never substituted for them. No product token or font selection changes
are needed to expose this already-configured role.

The other new pairings are `minimalist`, `authoritative`, `historical`,
`playful--storybook-confection` and `romantic--lyrical-serif`. They remain authored
catalogue proposals, not new assessments or psychological-fit guarantees.
The same-direction association is explicit in these product files, not an
automatic font-to-colour matching service. Font packages are existing locked
catalogue entries, now declared as selected production dependencies too.

The compiler emits18 selected families and their notices, not all240 catalogue
families. Its tests check the six configurations together; the brochure tests
check actual font loading, mapped colour scopes, layout, unchanged article/focus
and accessibility states. Default/Dark/Desert is supported for all eight selected designs;
additional themes, richer interactive-state tokens and new components remain
separate future slices.
