<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.layout-profiles.readme
version: 2
status: active
created_on: "2026-11-09"
updated_on: "2026-11-27"
layer: 03.product
domain: direction-layout
disciplines: [frontend, architecture]
kind: readme
purpose: Explain curated layout profiles, allowed values, generation and selection.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.catalogue-package.readme
  path: packages/design-catalogue/README.md
-->
# Direction-led page layouts

Application retirement (2026-11-22): brochure/preview consumer examples and their
browser results below are historical. Those apps have been removed; the shared
APIs, catalogue data and package-level tests remain.

Selecting Minimalist should change spatial rhythm, not just the font. This folder
provides19 registered reference directions with two proposed treatments each:
Editorial and Campaign. It does not assess fonts, generate colours or change the
shared24-track grid, panel ordering, scrolling or overlay interaction rules.

## Files and ownership

[index.ts](index.ts) forwards generated `layoutProfiles` and implements
`resolveLayoutTreatment(selection)` against them. This is the browser-safe public
`@kanbien/design-catalogue/layouts` entry used by the showcase.

[profile.ts](profile.ts) implements `validateLayoutProfiles` and
`selectLayoutTreatment`. Its `LayoutDirection` type describes id, label,
intent, allowed values and variants; `LayoutVariant` describes id, label,
rationale and complete policy. `layoutProfileFieldGuide` explains source fields.
The schema [facade](../01.tokens/schema/page-layout-profiles.schema.ts) forwards
these names rather than creating another validator.

[direction-profiles.json](../01.tokens/07.layout/direction-profiles.json) is the
hand-authored source. Every direction declares1..8 allowed literal choices for
each of the nine [shared policy fields](../../design-system/06.patterns/PageLayout/README.md).
Both variants must supply a complete policy within those choices. Direction IDs
must cover the existing typography references exactly; these are creative
proposals, not measured personality probabilities.

[buildLayoutProfiles.ts](../02.resolvers/buildLayoutProfiles.ts) reads that source,
validates it, checks direction coverage and deterministically emits
[layout-profiles.ts](../01.tokens/generated/layout-profiles.ts). Never hand-edit
that output. Run npm run design:layout:tokens to write; append :check for a
read-only freshness check. Its layoutProfileSource returns checked source data;
buildLayoutProfiles defaults to check and returns directions, variants and changed.
Build validation uses fixed layout.profile errors; no raw input is logged.

## Worked selection

Illustrative authoring code outside this module:

```ts
import {resolveLayoutTreatment} from "@kanbien/design-catalogue/layouts";
const selected = resolveLayoutTreatment({
  direction: "neutral", variant: "campaign", overrides: {}
});
```

The entry finds Neutral, then Campaign, merges the empty overrides, rechecks the
whole shared policy and verifies every value against Neutral's allowed choices.
A projection of the result is direction neutral, variant campaign, policy.gutter
2rem, sectionSpace4rem, cardPadding2rem and hero.percent45. Its rationale is
returned for authoring tools, not compiled into production.

The overrides object is required, even when empty. It accepts only policy field
names, never schema or CSS variables. For example gutter4rem is safe shared CSS
but not an allowed Neutral value, so it rejects with layout.page. Independently
allowed fields must still form a valid whole policy: cardPadding cannot exceed
sectionSpace. Unknown directions/variants, duplicate source IDs, incomplete
policies or malformed dimensions also reject. Returned policies/data are frozen.

## Product and preview consumers

Product-source-v7 adds `layoutTreatment:{direction,variant,overrides}`. It requires
an empty legacy layout map and matches typographyRecipe and colour recipe to the
same direction. An empty shells map is allowed; v6's nonempty requirement remains.
Compilation emits selected layouts.ts plus scope CSS and manifest provenance,
not this catalogue's allowed lists, rationales or other profiles. Earlier product
versions and Kanbien's existing selected output remain unchanged.

The showcase (retired app example)
uses the same selector in the browser, then constructs a matching shared runtime
definition. It preserves content while changing typography, colour and space.
This first slice does not synthesize all mixed/leaning spectrum combinations,
persist sidebar edits or migrate the brochure to these layouts.

The [tracker](../../../.agentic/03.product/design/plans/implementation/direction-layout-showcase-v1.md)
records delivery and proof. The focused command npm run design:layout:check covers
source/selection errors, generator freshness, selected compilation, unchanged
legacy output and shared boundaries. Passing it does not establish artistic fit.
