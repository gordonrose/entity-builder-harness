<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.layout-v1
version: 3
status: active
created_on: "2026-11-02"
updated_on: "2026-11-20"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, architecture, frontend]
kind: standard
purpose: Define the shared 24-track layout structure and configurable dimensions.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Layout foundations v1

## Presentation ownership across components

Each primitive/component owns its rendered nodes, not the presentation of
ancestors discovered through selectors or DOM traversal. Measuring a containing
allocation, looking up a form/dialog for semantics, and managing documented
focus are not permission to change that ancestor's styles or classes.

When a control and its surrounding surface must coordinate size, the layout
pattern owns that coordination. Owners explicitly supply refs/context/callbacks;
the control exposes its own node or size information. A child must not infer an
owner from CSS class names. Keep configured limits, temporary interaction state
and app content separate. No new design/preset schema is needed merely to
correct implementation ownership.

The existing design ownership check rejects direct/local-aliased ancestor style
and class mutations in shared runtime code. Its negative fixtures protect the
check itself. This bounded AST check is not a proof against arbitrary indirect
mutation: review must still name each node's owner and the explicit interface.
Behaviour proof must include the shared control without catalogue page CSS,
with and without its optional layout wrapper, plus applicable resizing/state/
direction checks. A successful visual fix alone does not establish ownership.

## Semantic spacing roles (2026-11-20 extension)

The optional layout-primitives/v1.roles map assigns surfaceInset, contentGap,
sectionGap, captionGap and controlGap to existing integer steps0–9. Omitted
roles use5/4/7/2/3 respectively. Each assignment may be a scalar or the existing
responsive initial+named-breakpoint shape; unknown keys, recursive role aliases
and undefined values reject with layout.primitives. Legacy policies normalize
without adding roles. The generic spacing module owns role definitions, defaults,
validation and CSS references; layout-breakpoints.ts is the single extracted
breakpoint/type owner, re-exported through the unchanged public layout API.

Logical Box/Flex/Grid spacing props admit these closed role references as well
as explicit steps, including existing responsive prop overrides. The existing
generator emits role media rules from the same breakpoint map; every explicit
scope resets all breakpoint slots to prevent ancestor overrides leaking in.
Scaling changes the underlying scale, not text metrics or interaction targets.

Shared surface recipes may follow roles or retain numeric overrides, as listed
in surfaces.v1.md. New defaults opt into roles; previously saved numeric values
remain explicit and are not rewritten. Catalogue chrome/layouts adopt roles;
intentional page-treatment and diagnostic dimensions retain their own owners.
The surrounding layout owns between-surface gaps; surface padding owns interior
insets; content stacks own child gaps and reset ordinary text margins once.
Typography continues to own font metrics; do not rely on paragraph margins to
create consistent separation between independent surfaces.

Spacing & Surfaces edits this same shared policy, with a role-bound specimen and
actual governed specimen-group/caption gaps. Save/Reset/session/ZIP reuse the
existing settings path; drafts and inspection viewports never export. Other
catalogue/product compositions adopt roles explicitly, not through a blanket
margin override. Old readers may reject role-bearing policies safely; new
readers retain all old explicit values. Responsive values must prove actual
viewport transitions, RTL/reflow, saved-only export and design isolation.

## Reusable layout props and spacing (2026-11-18 extension)

This additive extension leaves the original layout-v1 token schema, 24-track
baseline, region policies and shell contracts intact. Its implementation and
acceptance are tracked in
[catalogue foundations and controls](../plans/implementation/catalogue-foundations-and-controls.md).
The shared layout-primitives.ts owns typed responsive values, named viewport
breakpoints and spacing policy; its resolver generates the only new responsive
stylesheet. Do not hand-author competing breakpoint maps in catalogue pages.
Viewport props do not replace the grid/shell's containing-region transitions.

Box owns spacing/sizing; Flex owns one-dimensional arrangement; Grid remains
the existing grid with optional explicit columns and responsive item spans.
Named compositions cannot also select explicit columns. Container only limits
content width; PageContainer continues to own page gutters. Section owns major
block spacing. Public APIs use logical start/end/inline/block and preserve DOM
order; no reverse visual ordering escape is provided.

Space steps 0..9 resolve from bounded spaceUnit (0.125..0.5rem) and scaling
(0.85..1.25). Scaling is spacing-only, never text zoom or a permission to shrink
targets. Responsive objects require initial; unknown breakpoints/units, unsafe
CSS expressions, unsupported options and raw style escapes reject safely.
An explicit local scope overrides product/imported values; nested scopes inherit
unless explicitly overridden. Changing layout props must not replace native
input identity, alter business validation or introduce component forks.

Optional design-settings/v1.layoutPrimitives carries the resolved shared policy
through the existing ZIP format. Old presets remain valid without it. Catalogue
drafts stay local until Save; export reads saved metadata, never a local draft.
Preset reset and per-design session selection must remain isolated. Publication
to product source is not a side effect of browser Save.

Apply accessibility.v1.md in all supported themes/directions. Future surfaces
must distinguish styling from focus/dismissal/stacking interactions; future
control error states depend on meaningful component semantics. No automated
scan alone approves a configuration or establishes WCAG conformance.

## Direction-led page treatments

The additive page-layout/v1 literal contract governs page gutters, grid gaps,
reading/wide maxima, section space, card padding and content-growing hero minima.
It does not change the24-track grid, reading order, shell interactions or global
safety constraints. Catalogued direction profiles own approved values, two named
Editorial/Campaign variants, rationale and paired-value constraints. Do not infer
interaction behaviour from personality. These are proposed creative policies,
not measured psychological fit or accessibility certification.

Hero content with start/end or physical left/right text alignment must sit at
the bottom inside its section padding. Only explicitly horizontally centered text
may be vertically centered. Container placement is not text alignment. Preserve
content-growing height and readable reflow for every alignment.

An opt-in story composition uses a common outer wide frame for every section;
reading measures sit inside that frame rather than independently recentering.
Separate hero, intro, content and closing rhythm from local text spacing. Use
section-heading roles below the opening, not a second page-title treatment.
Shared composition owns responsive role-size limits and measure/spacing relations;
selected families, palettes and profile dimensions remain configuration inputs.
The composition is opt-in, so earlier uncomposed consumers keep their behaviour.

Shared validation/rendering owns bounds and a closed CSS-variable map. Catalogue
validation checks every profile/variant and rejects out-of-profile overrides.
Cross-field constraints remain effective after overrides. Generate browser data
only through the owning check/write generator. The shared PageLayout guide is
the companion explanation for literal/runtime schemas; catalogue guidance owns
allowed-value fields and product selection examples.

Product-source-v7 adds an explicit layoutTreatment selection to v6, without
reinterpreting earlier sources or changing their output bytes. The compiler checks
direction alignment against selected typography and colour, prunes authoring
data and emits selected runtime layout definitions/CSS/provenance. V7 may omit
unused shell roles via an empty shells map; v6 still requires its original map.
Raw layout overrides cannot bypass a direction profile in v7.

The catalogue showcase combines existing typography/colour with these profiles
through public shared components. It uses one registered direction, eligible
pairings, layout variants and current light/dark/desert policies. App chrome stays
isolated; no specimen token overrides or ad-hoc layout dimension rules in the app.
Preserve identical content, focus and form state on changes. Keep unregistered spectrum mixtures out of this first19-direction reference slice.
Apply the accessibility standard: full-page scans,320px/200% spacing, actual
viewport-driven hero growth, keyboard controls and honest incomplete findings.

This contract governs the first shared grid and page containers. It establishes
layout behaviour; it does not define typography, page colours or product meaning.

## Structure and ownership

The grid has exactly 24 equal tracks with explicit gaps. Track count and
composition meaning are shared structure. Design selection supplies dimensions
through the [configuration contract](design-configuration.v1.md).

The page container owns outer padding/gutters, available width and placement.
The grid owns gaps and track allocation. Items own their content and requested
span, without implicit outer margins. The shared grid remains transparent.
Preview outlines, labels, white background and track overlays belong to the app.

The configured column gap is a maximum. Its effective value is capped at
one forty-eighth of available grid width, leaving space for tracks even when
24 tracks fit a narrow container. Row gaps retain their configured value.
This shared sizing rule prevents the 23 internal gaps from overflowing the
container before any content is placed. The specimen reports measured gaps.

Reading and wide modes constrain content width; full mode fills available
space while retaining gutters. Width tokens describe the content area, excluding
outer gutters. Containers default to centred placement; an explicit start
placement uses the logical inline start. Text alignment is independent of
container placement. Padding and gaps use logical layout properties.

## Public implementation responsibilities

`PageContainer` selects reading/wide/full width and centre/start placement.
`Grid` establishes the tracks and optionally selects a named composition.
`GridItem` accepts an integer span from 1 through 24. Named composition rules
determine responsive spans; explicit-span grids retain their requested spans.
Reject unsupported public options before rendering misleading layouts.

These names are implemented in the shared package. Public exports and generated
declarations establish the actual
consumable interface. Browser consumers use that interface rather than deep
imports or duplicated markup.

## Responsive compositions

Composition responds to its available containing region, including a narrow
region inside a wide viewport. The first implementation uses shared fixed
transitions at 40rem and 64rem of available content width. These are versioned
initial choices, not per-design behaviour forks or approved visual baselines.

| Composition | Below 40rem | 40rem to below 64rem | At least 64rem |
| --- | --- | --- | --- |
| Single | 24 | 24 | 24 |
| Equal 2 | 24 each | 12 each | 12 each |
| Equal 3 | 24 each | 12 each, wrap remaining item | 8 each |
| Equal 4 | 24 each | 12 each | 6 each |
| Equal 6 | 24 each | 6 each, wrap remaining items | 4 each |
| Equal 8 | 24 each | 6 each | 3 each |
| Equal 12 | 24 each | 6 each | 2 each |
| Main/sidebar | 24 each | 12 + 12 | 16 + 8 |

Retain 24 underlying tracks at every size. Each region follows its original DOM
order when wrapping or stacking. No CSS reordering may contradict reading order.

Nested grids are independent 24-track grids within their own available region
in v1; inherited-track/subgrid behaviour is deferred. Constrain intrinsic sizing
so long content cannot silently expand the page. Where code-like content needs
local scrolling, that region owns and documents it; global clipping cannot hide
a layout defect. Dense column arrangements are diagnostic examples rather than
a claim that every region can hold readable paragraph text.

## Dimensions and initial configurations

Use finite nonnegative dimension lengths in px or rem. For the initial contract,
gutters and gaps are bounded by 128px or 8rem; content maxima are positive and
bounded by 4096px or 256rem. Reading and wide maxima use the same unit and reading
cannot exceed wide. Reject other CSS expressions/units in v1. The code-owned
schema implemented in M3 is the executable owner of these limits. Subsequent changes must
keep schema, documentation and affected consumer proof consistent.

Initial fixtures use these provisional values:

| Design | Page gutter | Row/column gap | Reading content maximum | Wide content maximum |
| --- | --- | --- | --- | --- |
| design-one | 24px | 16px | 48rem | 80rem |
| design-two | 40px | 8px | 52rem | 95rem |

Later visual review may change the token source and its proofs without changing
the shared composition API. Additional configuration parameters require a
contract/consumer review instead of arbitrary style escape props.

## Required proof

Configuration tests establish supported dimensions and rejection behaviour;
type tests establish supported public combinations. Browser tests establish
container maxima, gutter and gap geometry, region spans, transitions on both
sides of 40rem/64rem, nested sizing, long-content containment, enlarged content
and logical RTL layout. Test both designs at narrow/intermediate/wide widths.

Show that design switching changes measurements while retaining content, DOM
order and the shared renderer. Verify overlay alignment separately from grid
geometry. Deterministic screenshots supplement those assertions; human review
accepts visual measurements. Test commands and evidence are maintained in the
implementation tracker and existing check selector as the code lands.

