<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.readme
version: 8
status: active
created_on: "2026-11-02"
updated_on: "2026-11-21"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, architecture, frontend]
kind: readme
purpose: Explain design governance, its contracts and the first layout implementation boundary.
portability: {class: source-only, targets: []}
used_by:
- id: product.readme
  path: .agentic/03.product/README.md
-->

# Product design

The active [catalogue foundations and controls plan](plans/implementation/catalogue-foundations-and-controls.md)
records the current sequence: reusable layout props and breakpoints, then
Spacing & Surfaces, then control families. It names existing capabilities,
unfinished work, ownership and acceptance. Use it to resume this work rather
than treating historical completed lab slices as the remaining roadmap.
The [surface standard](standards/surfaces.v1.md) owns the first Spacing & Surfaces
slice and its shared appearance, lighting migration and saved-only capture.
The [capability standard](standards/capability-authoring.v1.md) and
[contract guide](../../../packages/design-system/capabilities/README.md) explain
the first side-panel description, organised by catalogue family. It describes
existing settings and boundaries; editor/authoring-engine migration is pending.

Independent colour sources, classifications and palette experiments belong to
[colour-catalogue](../../../packages/colour-catalogue/README.md). The composer and
named-colour browser now live in [the design preview](../../../apps/design-system-preview/README.md),
sharing its validated tab-session palette with the combined Showcase. Direction/theme recipes
remain design-catalogue integrations. The [migration record](plans/migration/product-design-catalogue.md#colour-tool-extraction--2026-11-11)
defines the compatibility boundary and focused proof.

Reusable height templates follow [region sizing](standards/region-sizing.v1.md)
and its [implementation tracker](plans/implementation/region-sizing-v1.md).

A page should be able to change its spacing and proportions by selecting a
design configuration while continuing to use the same React layout components.
This area governs that separation. Runtime code belongs in
`packages/design-system/`; authoring belongs in `packages/design-catalogue/`.
The catalogue product hosts `apps/design-system-preview/`; Kanbien hosts
`apps/design-system-brochure/` using its own compiled design selection.
The first layout implementation is present; its
automated verification and human review status are recorded in the tracker.

## Where to start

Direction-led layout choices and the combined typography/colour/layout showcase
follow the [layout standard](standards/layout-foundations.v1.md#direction-led-page-treatments)
and [tracker](plans/implementation/direction-layout-showcase-v1.md). The first
slice provides19 reference directions with Editorial/Campaign treatments, not
all mixed-spectrum combinations. Review at /showcase in the catalogue app.

For colour families and semantic roles, use the
[colour standard](standards/colour-foundations.v1.md),
[recipe template](templates/colour-pairing.md) and
[tracker](plans/implementation/colour-foundations-v1.md).
The `/colour` workbench explores twelve seeds and three proposed treatments per
existing direction; products compile selected light-theme values only.

For accessible foundations, components and real product pages, follow the
[accessibility standard](standards/accessibility.v1.md) and
[baseline tracker](plans/implementation/accessibility-baseline-v1.md).
The standard separates shared/product/app responsibilities and automated proof
from the human review needed before a conformance claim.

For shared rendering versus catalogue authoring and product-owned browser design
composition, use [implement-product-designs](workflows/implement-product-designs.md),
its [ownership standard](standards/product-owned-designs.v1.md) and
[migration tracker](plans/migration/product-design-catalogue.md).

Start the shared personality calibration with the
[art-direction contract](standards/brand-art-direction.v1.md) and
[step-one tracker](plans/implementation/brand-art-direction-v1.md).
The public /typography workbench combines nineteen nine-axis reference directions
with 95 proposed coordinated pairings and separate display/reading/interface
constraints. /art-direction redirects there. Earlier comparison pages remain
internal regression fixtures; the four-axis/625-profile selection IDs remain stable.

For consistent font selection, use the
[assessment workflow](workflows/assess-font-personality.md),
[authored-fit rubric](standards/font-personality-assessment.v1.md),
[practical method](standards/font-personality-calibration.v1.md) and
[report template](templates/font-personality-assessment.md).
The agent uses typographic knowledge, actual specimens, primary descriptions
and contrasting examples to judge all eighteen extremes. Fit /100 and confidence
are authored design judgments, not scientific probabilities. Neither a trained
model nor owner voting/expert sign-off is required.

The [validated collection](../../../packages/design-catalogue/01.tokens/schema/font-personality.v1.guide.md)
contains 240 reviewed families and no pending entries; Font assessments view
renders the actual selected face, reasons and role decisions. The
[reports](../../../docs/03.product/design/font-personality/README.md) retain captures
and prior decisions. A playful banner fit does not approve the same face for
paragraphs or controls. Existing preview choices remain authored recipes;
a general assessment-based mixed-profile ranker is not yet implemented. Font
candidates view implements the narrower single-endpoint query, with role/native
eligibility, visible secondary signals and links to actual specimens. Of 240
families, 132 now appear in the authored pairings after identity-role retirement;
unused is not rejected.

The three added dimensions have a separate
[genre and setting standard](standards/genre-and-setting-spectra.v1.md)
and [contrasting specimen review](../../../docs/03.product/design/font-personality/genre-and-setting-reference-review-2026-11-06.md).
They define Fantasy / Sci-fi, Horror / Romantic and Rural / Urban. The
[nine-axis migration](../../../docs/03.product/design/font-personality/nine-axis-migration-2026-11-06.md)
adds six independent judgments per family under an explicit new contract and
preserves the prior twelve judgments, role limits and all 39 original pairings.

The [identity retirement](../../../docs/03.product/design/font-personality/brand-role-retirement-2026-11-06.md)
now removes Brand as an active text/assessment role. Banner and the other screen
roles remain; identity assets belong to products. Current schema versions and
the explicit history-preserving migration are owned by the marketing standard.

The [marketing extension](standards/marketing-typography.v1.md) established static
faces and independent brand/banner roles. Subsequent pairing-breadth work grew
the catalogue to 120 bundled families; the subsequent 240-family extension and
the definition-first genre/setting work are recorded in the step-one tracker.
The [marketing tracker](plans/implementation/marketing-typography-v1.md)
retains the earlier slice's implementation and visual review history.

The preceding five-position brand exploration is tracked in
[five-position typography v2](plans/implementation/brand-spectra-five-step-v2.md).
The [profile standard](standards/brand-profiles.v2.md) owns five discrete choices
on four spectra, 625 described combinations and at least three bundled
recommendations per profile. The
[font contract](standards/font-catalogue.v2.md) owns reviewed local/bundled assets,
exact pins, capabilities, notices and loading proof.

The original [binary profile tracker](plans/implementation/brand-typography-profiles-v1.md)
and [first bundled-font tracker](plans/implementation/bundled-font-pairings-v1.md)
retain historical proof. Their original defaults are not the new recommended
defaults. All sixteen extreme IDs and their former selections remain valid.
Unprofiled registered designs and layout remain unchanged.


The authorized font-profile and role-settings extension is tracked in
[font foundations v2](plans/implementation/font-foundations-v2.md) and governed
by [typography v2](standards/typography-foundations.v2.md). Earlier typography
plans and v1 documentation retain their original scope and proof history.

The layout has received user visual review. The original typography slice is
tracked in [typography foundations](plans/implementation/typography-foundations-v1.md);
its earlier contract remains available as [typography v1](standards/typography-foundations.v1.md).
Typography and font visual review remain independent of layout acceptance.

Use the [implementation workflow](workflows/implement-design-system.md) for
design-system code, token configuration and specimen changes. The
[layout standard](standards/layout-foundations.v1.md) owns the 24-track layout
contract. The [configuration standard](standards/design-configuration.v1.md)
owns named designs, subsets, validation and selection.

The [implementation tracker](plans/implementation/layout-foundations-v1.md)
records task status, provisional measurements, decisions, consumer impact and
verification. Read it to resume work; a prospective file inventory is not an
implemented capability.

## Responsibilities

Reusable application-shell composition is governed by the
[shell standard](standards/application-shell.v1.md) and
[implementation tracker](plans/implementation/application-shell-v1.md).

| Area | Responsibility |
| --- | --- |
| This README | Explain entry points, ownership and current limits. |
| `workflows/` | Order development, verification, review and supported recovery. |
| `standards/` | Define the durable layout and configuration promises. |
| `plans/implementation/` | Coordinate bounded work and preserve its evidence. |
| `packages/design-system/` | Implement tokens, generation and public React/CSS APIs. |
| `apps/design-system-preview/` | Demonstrate the package and own inspection controls. |

For example, design one can use a 24px page gutter and design two a 40px gutter.
Both select the same layout contract. A shared container reads the generated
gutter variable; application code supplies content through the same API.
Those measurements are initial review fixtures, not approved visual baselines.

Existing [design-system rules](../../../docs/03.product/rules/design-system/layers/design-system.yml)
and [design-label rules](../../../docs/03.product/rules/design-system/concerns/design-label-theming.yml)
remain the architectural authority. They are not migrated by this slice.

## Current implementation boundary

Use the [package guide](../../../packages/design-catalogue/README.md) for public
exports and token generation, the [preview guide](../../../apps/design-system-preview/README.md)
for local start/stop and browser commands, and the
[verification wrappers](../../../scripts/03.product/design/README.md) for registered checks.

The user approved a diagnostic-adoption exception for this chat session. Closed
validation errors and local/browser tests remain in scope; the missing newer
Core record APIs and adoption machinery are a named follow-up. Do not treat
the exception as a rule for later chats or as diagnostic compliance evidence.

Layout, typography and direction-led colours are implemented. The
[colour plan](plans/implementation/colour-foundations-v1.md) tracks the first
Historical/Futuristic Default/Dark theme capability and remaining direction
expansion. Desert, tenant storage and deployment remain outside these slices. Use the existing layer owners for
those concerns when they enter scope.

## Optional tools and retired research

[Outline measurement](../../../packages/design-catalogue/02.resolvers/measureFontGeometry.ts)
remains a private development utility, with no semantic classifier, normal
token-build dependency or public evidence export. It describes outlines, not taste.

The [research index](../../../docs/03.product/design/font-personality/README.md)
retains the earlier audits, frozen source facts and failed model result. FontCLIP
execution, automatic intent-status rules and their commands/checks are retired.
Those findings are history, not assessment prerequisites.

The anonymous-comparison page has been removed. Its
[frozen data helpers](../../../apps/design-system-preview/src/calibration/README.md)
remain for legacy exports; existing browser-local responses are untouched.
Neither those responses nor the retired page are required recommendation inputs
or evidence of independent accuracy.
