<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.region.readme
version: 1
status: active
created_on: "2026-11-09"
updated_on: "2026-11-09"
layer: 03.product
domain: region-sizing
disciplines: [frontend, architecture]
kind: readme
purpose: Explain region sizing contracts, product-selected policies and reusable LayoutRegion consumption.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.package.readme
  path: packages/design-system/README.md
-->
# LayoutRegion and region sizing

A hero may need at least half a screen while a dashboard body fills the space
below a header. A height number alone cannot express both. Region sizing combines
a policy with bounded values; the product design selects it and shared code
implements it. It does not implement menu/modal interactions or a global page height.

## Files and public API

[LayoutRegion.tsx](LayoutRegion.tsx) implements `LayoutRegion`.
[LayoutRegion.types.ts](LayoutRegion.types.ts) declares `LayoutRegionProps`:
`region` names a role on the active design; `as` selects div/section/header/aside,
defaulting to div. Native attributes/children are forwarded, except caller style
is forbidden. Unknown roles, unsupported tags, positive tabindex and unnamed
scrolling reject with fixed `LayoutInputError` code `layout.region`.

The package root exports the component/types and these names implemented in
[region-sizing.ts](../../contracts/src/design/region-sizing.ts):

- `RegionSizingPolicy` and `RegionSizingMap`: literal policy and named-role types.
- `regionSizingModes` and `regionSizingFieldGuide`: available modes, fields/limits.
- `validateRegionSizing(raw)`: validate/detach a closed literal policy. Reject
  unknown keys, unsafe CSS, unsupported units/bounds and invalid floor/cap values.
- `regionSizingVariables(policy)`: return exactly four internal variables for
  size, minimum, maximum and block padding. CSS expressions are constructed from
  checked fields, never accepted as caller strings. No JS viewport measurement.

Runtime-design-registry-v2 adds a regions map to every design. The existing
`defineDesignRegistry` validates/detaches/freezes it; v1 remains closed.
`DesignProvider` supplies selected-design context, including nested scopes.
A missing role cannot inherit another design's definition. The shared
[CSS](../../06.patterns/layout/region-sizing.css) consumes the variables; import
`@kanbien/design-system/styles.css` once as usual.

## Using compiled product selection

Illustrative consumer with a product-supplied `selectedRegistry`:

```tsx
import {DesignProvider, LayoutRegion} from "@kanbien/design-system";

<DesignProvider registry={selectedRegistry} design="kanbien-default">
  <LayoutRegion as="header" region="hero"><h1>Your content</h1></LayoutRegion>
</DesignProvider>
```

Kanbien's hero uses50% of the small viewport, floor20rem, target cap60rem and
padding2rem. At1000px viewport/16px root its minimum is500px; at240px it is320px.
Longer content may exceed that target and cap: the cap is not a content maximum.

Content/minimum/viewport-minimum grow. Fixed/fill-parent/bounded scroll: supply
aria-label or aria-labelledby; the component supplies tabindex0 and region role
by default. Parent-fill requires definite allocated space; a parent grid with
`auto minmax(0,1fr) auto` allocates header/body/footer without guessed subtraction.
Bounded uses the lesser of its cap and viewport proportion minus twice its gutter.

## Build-time ownership

[region-sizing.schema.ts](../../01.tokens/schema/region-sizing.schema.ts) forwards
the same runtime contract. Compiler export `resolveRegionSizing(rawPolicy,
rawTokens?)` is implemented in [resolveRegionSizing.ts](../../02.resolvers/resolveRegionSizing.ts).
It replaces one-level `{region.height.navigation}` references against a region-only
token map, then returns `{policy,variables}`. Token values must be literal px/rem.
Missing references, recursive aliases and invalid policies give fixed
`DesignConfigurationError` code region.invalid at a static location.

The catalogue authors proposed templates; products select template/version and
allowed parameter overrides. Product-source-v5 emits selected literal policies
into registry-v2. Apps never resolve source JSON/aliases or import the catalogue.
Internal closed variable application is like ColourScope, not an arbitrary style
escape on DesignProvider. Existing layout.schema.ts and its dimension rules stay
unchanged. See the [standard](../../../../.agentic/03.product/design/standards/region-sizing.v1.md)
and [contract tests](../../tests/region-sizing.test.tsx). The iframe lab and brochure
provide real viewport/growth/scroll evidence. Automated scans are not complete
WCAG conformance, assistive-technology evaluation or visual acceptance.
