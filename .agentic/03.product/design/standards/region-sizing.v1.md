<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.region-sizing-v1
version: 1
status: active
created_on: "2026-11-09"
updated_on: "2026-11-09"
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
