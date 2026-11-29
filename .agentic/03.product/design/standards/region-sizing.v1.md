<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.region-sizing-v1
version: 3
status: active
created_on: "2026-11-09"
updated_on: "2026-11-27"
layer: 03.product
domain: region-sizing
disciplines: [frontend, architecture]
kind: standard
purpose: Govern shared region sizing, catalogue templates and selected product consumption.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->
# Region sizing v1

## Shared height-limit foundation

The existing region-sizing public entry also exposes one height-limit token
contract, defined in contracts/src/design/height-limits.ts. Its five canonical
values are content, viewport, available-viewport, available-layout and
available-container. Minimum and maximum each
select from that same set; defaults are content / available-viewport. Content is
natural content height, viewport is the full owning viewport, and available
viewport is its visible bottom minus the containing allocation's top, bounded
to the visible viewport. If a minimum cannot fit its maximum, maximum wins.

Available layout uses the explicitly allocated shell body, excluding reserved
top/bottom navigation and footer bars but not reserving outer padding. Available
container uses that same allocation inside the surrounding top/bottom padding.
Shared measurement reads existing computed spacing, never hardcoded gaps or the
bottom of content-grown ancestors. The actual element start already includes
normal top padding; do not subtract it twice. ShellLayoutView registers its body
through HeightLayoutScope without another DOM wrapper. Other layouts can register
their already definite allocation through that same public scope. Nested scopes
intersect their bounds; padding is counted only inside the nearest allocation,
so an outer layout's already reserved space is not subtracted again. Outside an
explicit scope the owning document viewport is the allocation. Scopes from
another document are ignored by iframe/portal consumers.

Keep selections separate from pixels. Pure validation/resolution owns allowed
values, defaults and construction recipes. One shared layout measurement hook
observes the owning document's allocation, natural content, viewport changes,
scroll and relevant layout changes. It returns variables for the component's
own node, never mutates discovered ancestors, and releases observers/listeners
on unmount or owning-node changes. Fullscreen overlays explicitly use viewport
origin/bounds. A page's layout allocation inherits the shared available-viewport
default independently of the panel's own bounds. Explicit new layout/container
maximum choices also constrain the page frame using heightAllocationLimits;
existing choices keep the earlier page-allocation behavior. A content-sized panel must not
collapse its main page/inspection canvas. The panel itself still follows its
independent minimum and maximum, including an explicitly larger viewport choice.

HeightRegion, panel and side menu consume this same contract/calculation, not
copied predicates or per-component viewport subtraction. Scrollable HeightRegion
requires an accessible label and an explicit major/minor shared scrollbar
selection. Legacy RegionSizingPolicy modes remain unchanged; this is an additive
foundation, not a reinterpretation of named region recipes. Capability discovery
advertises this implemented layout foundation only, not migration of all layouts.

Layout foundations exposes a height-limit specimen in a real independent iframe,
with minimum/maximum choices, long content, a taller area above, viewport presets,
toggleable/resizable bottom navigation, governed surrounding padding
and live shared-resolution measurements. These are inspection inputs, never a
browser-specific saved design. Editing controls belong in a governed properties
panel, separate from navigation. Compare full viewport against available
viewport below the taller header, layout above reserved bottom navigation and
container inside padding, including overflowing content and all pairs. Inspector
changes never rewrite existing component selections, drafts or published rows.

## Existing region modes

Keep layout.schema.ts and its existing contract unchanged. Region sizing has
closed content, fixed, minimum, viewport-minimum, fill-parent and bounded modes.
Literal lengths are bounded px/rem; viewport fields explicitly select small or
dynamic and a finite proportion. No arbitrary CSS expressions. Matching-unit
floor/cap bounds constrain a viewport minimum target, not growing content.
Bounded regions cap content using viewport gutters and a maximum size.
Content/minimum/viewport-minimum grow; fixed/fill-parent/bounded scroll and require
keyboard focus and a meaningful accessible name. Never hide overflow or claim
menu/modal interactions. Parent-fill requires allocated definite space, not a
guessed header subtraction. Retain logical block sizing and 24-track behaviour.

Pure runtime region-sizing.ts owns the literal validator/closed CSS-variable
resolver; region-sizing.schema.ts forwards the same contract. Build-only
resolveRegionSizing resolves one-level named region-token references, never
loading token JSON in production. Catalogue owns named recipes and numeric
presets. Independent generation validates all before writes and checks freshness.
Product-source-v5 explicitly adds region template/version/parameter selections
to v4. Preserve v1..v4 input/output meaning. Runtime-registry-v2 supplies selected
literal policies per design; v1 stays closed. Provider supplies selected scope;
LayoutRegion rejects unknown regions and caller style overrides and applies only
the shared closed variable map, like the established ColourScope boundary.

The preview uses a real same-origin iframe viewport and bounded origin/source-
checked messages. Changing a template retains specimen content. Distinguish
viewport dimensions, parent allocation, applied region size and scroll extent.
The brochure hero consumes product-selected sizing with natural v1 fallback.
First slice does not implement menu/modal/dashboard interaction components.

Require negative shape/unit/bounds/alias/version/override/runtime/style/name cases,
deeply frozen registries, scope isolation, short/tall viewports, natural growth,
keyboard scrolling,320px/200% spacing and whole-page scans including the frame.
Keep existing font/colour/layout values and product token CSS unchanged. Record
incomplete scanner results/manual review honestly; passing is not conformance.
Use focused region checks, not unchanged font/profile/colour matrices.

Reviewed2026-11-09: [viewport units](https://www.w3.org/TR/css-values-4/#viewport-relative-lengths)
and [accessibility](accessibility.v1.md). Small viewport references are stable;
dynamic ones can resize during scroll. Neither promises keyboard accommodation.
