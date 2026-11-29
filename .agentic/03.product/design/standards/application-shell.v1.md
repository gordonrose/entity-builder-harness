<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.application-shell-v1
version: 3
status: active
created_on: "2026-11-09"
updated_on: "2026-11-27"
layer: 03.product
domain: application-shell
disciplines: [frontend, architecture]
kind: standard
purpose: Govern reusable shell slots, bounded layout policies and selected product consumption.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->
# Application shell v1

## Page scroll boundary

Shell policies optionally select scrollBoundary available-layout or viewport.
Omission preserves legacy input/output and rendering; explicit values opt the
main slot into an owned native scroll region. The shared scrollable-page default
selects available-layout with no bars/sides or implicit readability minima.
The setting is stored in settings.shells, not navigation appearance. Existing
whole-document admission, capture, save, publication and readers retain it.

Available-layout considers only attached surfaces whose actual animated bounds
span the complete owning allocation on its device pixel grid. Floating/inset
surfaces leave the native track full-height. Top/bottom bounds exclude the band
through each participating surface, without summing overlapping heights. A shadow
is not surface coverage. Viewport explicitly retains overlay/full-height scrolling.

BarLayout reports explicit node references and attachment through ScrollLayoutScope;
it never changes discovered ancestors. The layout owns the scrolling element,
content frame and natural canvas. Only contiguous reserved space or a sticky
bar's already-consumed leading content is trimmed. Unreserved unread content is
not discarded. Stable nodes, coordinated offsets and disabled native anchoring
avoid double compensation. Trigger distances use logical scroll coordinates,
independent of boundary changes; geometry uses the original content allocation.
The remaining native scroll region is registered with HeightLayoutScope so
available-layout/available-container consumers see the actual reduced allocation.

Current height and coverage are runtime measurements, never stored. The authoring
preview and read-only entity-smoke example reuse ApplicationShell, not local
scrollbar CSS or parallel execution machinery. Existing static shell bar slots
already sit outside the main allocation and must not be subtracted a second time.

## Additive shell-v4: ordered panel bands

V4 admits explicit zero main/side minima to disable a readability restriction.
Current bounds are shared contract values: main 0–32rem, side 0–16rem. Component
compositions supply their resolved limits instead of inventing renderer floors.
Older v1-v3 bounds and stored values remain unchanged. Threshold resolution still
uses the selected shared shell breakpoints; zero does not bypass track capacity,
ordering, viewport constraints or required mobile/accessibility behaviour.

V4 adds tertiary-panel and a panelOrder permutation containing primary-panel,
secondary-panel and tertiary-panel exactly once, including omitted panels. Order
is logical start-to-end reading order, mirrored physically in RTL; side still
selects the band around main. Rails/navigation remain outside each panel band.
Render actual DOM in resolved order, not CSS order alone. Preserve v1-v3 meanings.

Walk each band from its outer edge inward. Every visible panel advances the
visual cursor, independent of mode; squeeze panels also reserve their width from
main. Thus an interposed squeeze panel separates overlays without making overlays
shrink main. Panels may cover part of main when overlays extend their band beyond
its flow reservation; this is intentional non-modal overlay geometry. V4 overlays
default to in-order, or over-previous to share the outer neighbour's starting
edge. Over-previous requires an enabled outer panel, and later inward panels
paint above their neighbour. Reject combined band extents exceeding the parent;
retain the six-track reflow floor. Widths remain parent fractions, not recursive.

Below stacking, reflow panels stack in resolved DOM order. Overlay offsets count
only overlays; an overlay over a reflow neighbour falls back to adjacent overlay
placement. Keep bounded fractions, reachable dismissal and keyboard scrolling.
The lab may reset an orphaned overlap on hide/move/mode edits, but cannot relax
shared allocation validation. Provide button alternatives to dragging. Native
drag/reorder is authoring chrome, not a shared interaction component.

The current product selects Dashboard and Editorial v4; Workspace is retired
from current lab choices, not deleted from earlier versioned recipe history.

## Additive shell-v3

Keep v1/v2 policies and recipes usable without reinterpretation. V3 replaces
the rail1/16 choice with1/32 alongside1/24;96 internal quarter-tracks render
these exactly without changing the shared24-track Grid. The authoring lab selects
recipe version3. The six-track main floor is a quarter-parent allocation guard,
not a mobile width; independent readable rem minima determine stacking.

Only a v3 secondary overlay may optionally select overlayPlacement: shell-edge
(default, existing overlay adjacency), beside-primary or over-primary. The latter
two require a same-side reflow primary. Beside starts at its inner edge; over at
its outer edge, retaining navigation/rails outside it. Include those outer reflow
regions in the offset and reject offset plus overlay width exceeding24 tracks.
Mirror logical edges in RTL. Below the reflow breakpoint use shell-edge instead,
since a stacked primary occupies the full width. Never silently clip an invalid
wide allocation. Placement is non-modal geometry, not a disclosure interaction.

## Additive shell-v2

Retain the closed v1 policy and catalogue recipe versions. V2 adds toolbar-start
and toolbar-end, each null or a reflow rail of1/24 or1/16 parent width. Rails sit
outside the corresponding navigation; order reverses logically in RTL. Narrow
layouts stack rails as tool rows, without claiming ARIA toolbar interactions.
Native named navigation links retain ordinary keyboard behaviour.

V2 panels additionally permit third/half/two-thirds/three-quarters. Navigation
retains the original widths; reflow must leave six main tracks, and the total
overlay fraction cannot exceed the parent. Account for overlay minimum widths
without letting opposite or adjacent panels overlap. All fractions use the same
parent. V2 uses48 internal half-tracks so1/16 is exact (three half-tracks);
the public24-track Grid and v1 shell geometry remain unchanged. Derive readable
breakpoints using the existing side minimum for navigation/panels and a2rem rail
minimum. Product selection explicitly names recipe version2; keep version1 usable.

The layout lab uses its injected default scope without a design-system selector.
This does not remove product scoping, typography/colour directions or brochure
design switching. Limit proof to affected shell/layout responsibilities.

## Original v1 contract

Shells compose regions; they do not implement navigation, routing, permissions or
modal/drawer behaviour. Keep the existing layout and region contracts unchanged.
Expose title bar, sub-navigation, logical start/end navigation, two independently
placed panels, main, bottom navigation and footer. Optional bars grow with content;
their content/minimum sizing reuses region policy validation. Do not clip text to
a fixed menu height. The body fills its definite parent allocation, with a shared
12rem floor bounded by that allocation. If bars exhaust a short height, preserve
body reachability and vertical page scrolling rather than reducing it to zero.

All side widths use3/4/6 of the same24 parent tracks: eighth/sixth/quarter. Reflow
regions consume tracks; overlays do not. Reserve at least six main tracks. Derive
a conservative breakpoint from configured main/side readable minima using bounded
rem thresholds; below it stack reflow regions in logical DOM order. Overlay widths
remain bounded by the parent on narrow screens. Never hide global overflow to
mask a layout bug or use CSS ordering inconsistent with reading order.

Pure shared validation emits only closed layout variables. Catalogue recipes own
presets and allowed override fields; generation has separate check/write modes.
Product-source-v6 adds shell selections to v5; runtime-registry-v3 adds selected
literal shells to v2. Earlier versions remain closed and unchanged. Providers
select policies; ApplicationShell accepts named content slots, not arbitrary CSS
or raw catalogue sources. Keep app chrome and authoring overrides out of production
configuration unless explicitly compiled through the same contract.

Named scroll regions receive keyboard focus and visible focus indication. Apps
supply actual native navigation content and dismissal when needed. An overlay
specimen is non-modal, without aria-modal, focus trapping or a claimed complete
drawer interaction. A production drawer requires a separate interaction slice.

Require closed-shape/bounds/version/override/budget/name/style negative fixtures,
detached frozen registries, selected-only compilation and legacy-byte checks.
Browser proof covers same-parent fractions, both panel slots/modes/sides, RTL,
stacking, content growth/keyboard scrolling, scope switching and320px/200% spacing
with whole-page/frame scans. Use the shell tracker and scoped checks; passing
automation is not accessibility conformance or visual acceptance.
