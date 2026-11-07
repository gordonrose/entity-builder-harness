<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.layout-v1
version: 1
status: active
created_on: "2026-11-02"
updated_on: "2026-11-02"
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

