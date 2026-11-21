<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.region-sizing-v1
version: 1
status: active
created_on: "2026-11-09"
updated_on: "2026-11-21"
layer: 03.product
domain: region-sizing
disciplines: [frontend, architecture, agentic]
kind: implementation-plan
purpose: Track region contracts, catalogue generation, real viewport lab and product hero proof.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->
# Region sizing v1

## Unified lab follow-up

- [x] R6 Allocate the region's available content height through the lab wrappers
  to the shared grid, so columns/rows fill it. Keep template padding, intrinsic
  content growth and fixed-slot keyboard overflow. Move inspection furniture
  outside the measured region; no shared Grid/schema/product change.

R6 pre-edit inventory: RegionSizingFrame/region-sizing.css, optional specimen
stress content in LayoutSpecimen, connected region/nested browser assertions.
No new input/error predicate; stress content is a fixed app-authored ReactNode,
not a protocol/configuration field. Existing closed frontend diagnostic exception
continues. Use focused stretch/scroll/overlay/nested proof, not the full matrix.

R6 complete: app-scoped flex/grid allocation carries the selected region's inner
height through existing provider/container wrappers to the shared grid. Rows
share spare height while retaining intrinsic content minimums; fixed/bounded slots
still scroll. Grid readout is out of flow and nested inspection is in a collapsed
footer outside the measured region. Long-content samples now live inside columns;
the optional authored stressContent prop defaults absent for other specimens.
No shared Grid/CSS/token/product contract changed. Preview build/types, frozen
preparation and seven focused browser cases pass: desktop/mobile row/column fill,
comparison, retained content, resizing, overlay/RTL, nested scopes, natural growth,
viewport geometry and keyboard scrolling. Two final axe scans have zero violations;
one narrow clipped-text contrast incomplete remains recorded, not conformance.
Live5185 has no overlay/page/HTTP errors. Inspected screenshot and actual geometry:
463px region minus64px template padding gives399px grid and399px for all three
columns. Evidence:.cache/design-layout-stretch-2026-11-09/ . No unchanged matrix,
product generation, Git or deployment; both review servers remain available.

- [x] R5 Combine grid and height tools on one flush, viewport-filling canvas.
  Default to the live available viewport; retain optional independent iframe
  simulation. Make viewport minimum percentage/floor/cap explicit beside columns.
  Share column/design/placement/RTL/stress/overlay state with the same region.
  Preserve catalogue/product/shared contracts and typography consumers.

Pre-edit inventory: LayoutFoundationsPage, region controls/specimen/frame/CSS,
app inspection CSS and connected layout/region browser fixtures; bounded README
layout section. Extend checked internal frame messages with closed layout fields;
invalid composition/width/placement/direction/numeric bounds/booleans are ignored
without payload logging. Existing fixed frontend diagnostic exception applies;
no shared/runtime/backend contract or new thrown predicate. Proof is preview
types/build, scoped preparation, affected layout/region browser cases and live
canvas geometry. No font/colour matrix or product regeneration.

R5 completed: root layout page has one tool state and one iframe, no view switch
or outside canvas padding/margins. The live frame fills the actual grid allocation
below the header/beside the sidebar; narrow-screen tools overlay rather than
displace it. Optional simulation retains a separate real viewport. Height template
and percentage/floor/cap explanation sit beside composition/width/placement/RTL/
overlay/comparison/stress controls. Frame-private settings/v2 checks closed layout
fields and rejects malformed values. Nested scope detail remains available.

Build/types, normal scoped preparation, six ownership fixtures and40 README links
pass. All20 unique layout/region browser cases pass across the initial/corrected
runs; only affected cases were repeated. Failures retained: hidden-sidebar test
lookup needed includeHidden; a screen-reader-only paragraph extended RTL width
by1px and now has an explicit viewport origin; parent needs its own h1; oversized
simulated canvas needs tabindex0. A corrected batch terminated143 after reporting
six passing cases; its unreported final case was not treated as passed. Inspected
the exact owned orphan test Vite process53263 before terminating that process only,
then reran the single final case. No broad process/port cleanup or assertion waiver.
Six final whole-page/frame scans have zero violations; four retain contrast
incomplete results for clipped text. Review remains separate from conformance.

Evidence: `.cache/design-layout-unified-2026-11-09/`. Live Chromium5185 has no
overlay/page/HTTP errors; iframe starts exactly at header bottom/side-menu edge
and ends at viewport right/bottom. Actual1152×926px viewport gives463px at50%.
Inspected live.png; updated README/source review explains live versus simulated
viewport, minimum sizing versus clipping, design gutters versus lab padding and
catalogue/product boundaries. Servers5185/5186 remain running. Shared/design/
product/font/colour values are unchanged; no commit or deployment.

- [x] R1 Shared schema/resolver, registry-v2/provider capability and LayoutRegion;
  preserve layout.schema.ts and runtime-registry-v1.
- [x] R2 Seven catalogue templates/semantic values, independent generation,
  product-source-v5 selections and selected-only compilation.
- [x] R3 Real iframe viewport lab and brochure hero; retain original grid lab.
- [x] R4 Focused negative/generation/boundary/browser/a11y proof, guides and URLs.

Pre-edit inventory: pure shared runtime region-sizing.ts, schema facade,
build resolver, primitive/CSS and public/compiler exports. Explicit registry-v2
regions per design; old registries unchanged. Catalogue07.layout and semantic
sources/schema/independent generator/generated browser entry. Product v5 adds
closed regions selection map; eight sources select hero-half-screen while keeping
all current colours/fonts/layout values. Only registry/manifest should change;
capture existing product tokens/fonts/notices/colours hashes. Catalogue product
composition supplies registered templates for authoring. Preview iframe messages
are bounded and source/origin checked; no production app catalogue/formula imports.
Brochure fallback preserves old registries. No modal/menu interactions claimed.

Diagnostic predicate inventory: malformed mode/ID/shape/length/bounds/floor-cap,
unknown reference/version/override/role, caller style and unnamed scroll region
use fixed layout.region or region.invalid errors with static locations; invalid
messages are ignored without logging payloads. Existing user-approved chat-only
closed design/frontend diagnostic exception applies. No Core/backend work.

A11y: named/focusable scrolling, meaningful semantics/content/focus retention,
short/tall real viewports,320px/200% spacing and whole-page/frame scans. Shared
build -> generation -> catalogue build -> selected product compile -> app builds
-> frozen scoped preparation -> focused proof. Register commands/inputs and
negative fixtures in existing selector. Keep failures. No unchanged font/profile/
colour matrices, dependency changes, Git or deployment. README skill explains
actual APIs, compiled ownership and current/future limits.

## Resumption evidence

WSL interruption retained source but lost temporary logs and local servers.
The interrupted browser trace records a page crash; it is not a passing result.
Resumed contract/type/generation checks pass:18 runtime/catalogue/product cases,
five package-boundary cases, eight existing runtime/brochure compatibility cases
and six ownership fixtures. Product CSS/font/licence/colour hashes still match
the pre-slice values. Desktop/mobile brochure cases pass with zero axe violations
or incomplete results. Region behaviour cases pass; final frame accessibility
and original-grid proof remain pending at this checkpoint.

Retain `.cache/design-region-2026-11-09/resume/` evidence. Initial resumed browser
lookup failed because nested select option text affects the label lookup; the
test now uses the actual accessible combobox name. A later whole-page scan found
duplicate unnamed main landmarks across the iframe boundary; both main regions
now have distinct names. Keep failed runs alongside the corrected proof.

## Completion evidence

Final preview build and frozen-input preparation pass. All19 region/original-grid
browser cases and both production-bundle brochure cases pass. The narrow200%
spacing case exposed a7px overflow from the specimen's intrinsic header/footer;
its app-owned grid now has a shrinkable column and wrapping labels. Shared sizing
rules were not weakened. Eight whole-page/frame axe scans have zero violations;
three retain color-contrast incomplete findings for scroll-clipped sidebar/frame
text. Those are scanner-limited results requiring review, not passes for those
individual contrast assertions or a WCAG-conformance claim. Keyboard scrolling,
natural growth, exact viewport geometry, retained content, scope/legacy isolation,
message rejection and no horizontal overflow are covered by the focused proof.

Live Chromium checked both actual URLs, not just their HTML responses: no Vite
overlay, page errors or failed HTTP responses. Inspected screenshots are in
`resume/live-catalogue.png` and `resume/live-brochure.png` under the evidence root.
Review: http://localhost:5185/?layout=regions and http://localhost:5186/ .
Select a region template and adjust its viewport; use long/enlarged content to
compare growing regions with keyboard-scrollable slots. The original grid view
is still selectable. The LayoutRegion README explains shared contract, catalogue
recipes, product compilation and consumer responsibilities. No commit/deployment
or unrelated font/profile/colour matrix was run. Visual acceptance and assistive-
technology testing remain separate from this completed implementation proof.
