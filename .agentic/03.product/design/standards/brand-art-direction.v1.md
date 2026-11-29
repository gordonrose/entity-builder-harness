<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.brand-art-direction-v1
version: 7
status: active
created_on: "2026-11-04"
updated_on: "2026-11-21"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: standard
purpose: Define the shared nine-axis brand brief, separate usage constraints and explicit coordinated typography review boundary.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->
# Visual art direction — revision 4

## Purpose and version boundary

One brand brief informs typography, colour, shape, layout and motion. The live
art-direction v4/revision4 sources retain nine independent five-position axes,
three usage policies and nineteen proposed single-extreme reference directions.
This established file path remains stable. Old v1/v2 source shapes reject rather
than silently acquiring new meanings. Proposed creative treatments are not
automatically accepted or scientifically validated.

The separate legacy four-axis/625-profile typography API and its IDs remain
compatible. Nine axes do not imply 1,953,125 authored mixed/leaning recipes.
The public workbench selects explicit coordinated treatments. Its separate
single-endpoint candidate view uses the assessment standard's query; it does not
rank mixed briefs, interpolate styles, save approval or install future subset values.

## Nine independent questions

| Axis | Question | Insufficient shortcut |
| --- | --- | --- |
| Conventional / disruptive | Follow or challenge category conventions? | Historical age or unfamiliarity alone. |
| Rational / emotional | Lead with utility/evidence or feeling/identification? | Monospace proves rational; script proves persuasion. |
| Minimalist / maximalist | Restrain or amplify visual variation and spectacle? | Weight or task-data density alone. |
| Authoritative / approachable | Formal expert distance or welcoming peer-level voice? | Legibility proves social warmth or accessibility compliance. |
| Historical / futuristic | Historical form vocabulary or speculative future-world vocabulary? | Actual font release date or generic geometry. |
| Serious / playful | Solemn purposeful composure or visible play/humour? | Not cartoon-like means extreme seriousness. |
| Fantasy / sci-fi | Mythic/invented lore or imagined technological systems? | Copy Historical/Futuristic scores into narrative fit. |
| Horror / romantic | Unsettling menace or lyrical intimacy/affection? | Every Gothic face is horror; every script is romance. |
| Rural / urban | Named country/material vernacular or metropolitan sign/street/editorial culture? | Handmade equals rural; sans or a family name equals urban. |

[axes.json](../../../../packages/design-catalogue/01.tokens/05.brand-profiles/art-direction/axes.json)
owns all 45 position definitions, encouraged treatments, exclusions and assumed
English/Latin SaaS/product/marketing context. The
[genre/setting standard](genre-and-setting-spectra.v1.md) owns the added questions,
overlap limits and regional references. Neutral is explicit non-dominance, not
an unknown font or automatic 50/100 fit. Leaning positions moderate a cue but have
no authored coordinated recipes yet. The original six axis objects remain equal
to their preserved v2 definitions; era was not silently narrowed during migration.

The older labels Traditional and Accessible became Conventional and Approachable
only in this review vocabulary, not in legacy IDs. Science-fantasy, Gothic
romance, rural technology and handmade city signs remain valid counterexamples.

## Usage constraints: one personality, different expression

Classify typography by its job, not by whether the page is called marketing:

- Display: short large banners and hero text may carry ornamental,
  invented, graphic or cartoon-like constructions. The requested cue must be
  visible; neither ordinary friendly sans nor an explanatory label supplies it.
- Reading: paragraphs, articles and long marketing explanations need a quieter
  recognizable companion with stable spacing and sustained reading rhythm.
- Interface: labels, helpers, navigation, errors and numbers preserve scanning,
  recognition, task meaning and keyboard/focus behaviour.

The ordered rolePolicies array owns purpose/examples/allow/require/forbid.
Every reference separately owns display/reading/interface mustShow/mayUse/mustNot.
These are authored review constraints, not a universal font-eligibility classifier.
Strong display fit never overrides role restrictions, actual glyph/face support
or readable wrapping. Preserve semantics, required information, focus, keyboard
operation and reduced-motion needs. The shared 24-track structure stays unchanged.

## Nineteen anchors and honest sample states

[references.json](../../../../packages/design-catalogue/01.tokens/05.brand-profiles/art-direction/references.json)
contains neutral plus each of eighteen single-axis extremes, all other coordinates
neutral. Each owns intent, encouraged/avoided construction, three usage briefs,
conceptual typography/colour/shape/layout/motion guidance and a review question.
The coordinates are the target brief, not a claim that a selected face has no
secondary associations. Rationale must name important cross-axis readings.

Nine references retain an explicit legacy-four-axis comparison bridge. Validation
maps Conventional to traditional and Approachable to accessible, checks all four
coordinates and rejects a false match. The ten era/tone/world/atmosphere/setting
extremes instead require uncalibrated with a reason for that legacy mode: they
cannot borrow neutral fonts and pretend the old engine resolves a new axis.
The public paired treatments below are a separate explicit selection mechanism.

## Validation, generation and consumers

[art-direction.schema.ts](../../../../packages/design-catalogue/01.tokens/schema/art-direction.schema.ts)
owns the exact v4 envelopes/revision4, bounded safe prose, nine ordered axes,
45 positions, three policies, 19 unique references and legacy bridge boundary.
Missing/malformed inputs use existing safe source errors; rejected values are
not echoed. All validation precedes generated writes. Structural validity does
not establish personality, readability, audience agreement or accepted design.

The generator emits readonly art-direction.ts metadata. Public artDirection,
ArtDirection, ArtDirectionAxis and ArtDirectionReference expose generated values
and exact types, not build validators or raw JSON. Browser consumers select closed
IDs; ordinary design providers do not interpret a nine-axis brief at runtime.

## Explicit coordinated typography calibrations

[calibration.json](../../../../packages/design-catalogue/01.tokens/05.brand-profiles/art-direction/calibration.json)
uses kanbien.typography-calibration/v5, proposed status and briefRevision 4.
The [identity retirement](marketing-typography.v1.md#current-boundary-identity-role-retirement-2026-11-06)
removes only the Brand text role. Banner remains; all axis definitions, surviving
role choices/metrics and recipe IDs are preserved with archived evidence. Product
identity assets belong outside this package; profile names remain stable
visual-direction API names. Previous source envelopes reject explicitly.
Exactly one record per reference owns an original and 2..7 complete alternatives;
current data has five selections each, 95 scopes total. Local alternative IDs
compile to anchor--alternative-id. All preceding 57 selections retain their IDs,
source roles, resolved metrics and CSS values. The candidate-breadth slice adds
38 separately authored treatments, not cloned mixed-axis profiles. The previous
v3 envelope rejects rather than silently widening its exact-two contract.

Each recipe names an existing size preset, banner/heading/reading/interface
families, native numeric weights/styles, bounded tracking/leading, rationale and
watchFor. Original/alternate/contrast retain their historical curated family
approvals. New recipe names require the assessment standard's exact-instance
eligibility for every role; restricted display explicitly declares
usage:short-large-display and keeps its observed conditions visible. No restricted
functional role is admitted. Reading/interface use normal style, 400..600, tracking within
-0.02..0.02em; reading leading 1.55..1.8 and interface 1.4..1.7.
Connected scripts used in these treatments retain zero tracking. Code remains
JetBrains Mono 400. Missing weights/styles are not synthesized.

compileCalibrations reuses resolveTypography and validateTypographyCapabilities
for all 15 native semantic roles before emitting complete CSS scopes. Public
calibration IDs, metadata and CSS are generated; calibration CSS follows ordinary
tokens in the same layer. DesignProvider's optional calibration prop is mutually
exclusive with its legacy typography tuple, rejects unknown IDs and controls
data-ds-calibration. Nested/adjacent scopes, removal and ordinary-design resets
retain their existing complete-value behaviour. No arbitrary style prop is added.

## Preview and review

The public /typography workbench combines the brief and full specimen. Its
dropdown lists 19 directions and currently each has five Font pairing choices. Nine native
three-stop sliders select one extreme or neutral; other eight axes reset neutral.
Case changes restore the original pairing; switching pairings retains coordinates.
Explicit direction/pairing URL parameters may select known generated choices;
invalid values fall back safely. Other sidebar choices are unsaved local state. The header
sticks while scrolling; rationale/role disclosures start collapsed.

/art-direction aliases /typography. Legacy catalogue and comparison renderers
remain explicit internal regression fixtures, not extra public navigation pages.
Legacy uncalibrated states describe only the four-axis comparison, not missing
coordinated treatment data. No selection saves creative approval.

Compare actual loaded faces with the same neutral copy, requested metrics and
loading status. Inspect short display separately from ordinary headings, long
prose and compact controls. Test narrow/enlarged/RTL containment and font failure
recovery. Record observations rather than redefining axes to defend chosen fonts.
Owner feedback supplies product direction, not required expert validation.

## Font assessment procedure and provenance

The [assessment standard](font-personality-assessment.v1.md),
[practical method](font-personality-calibration.v1.md),
[workflow](../workflows/assess-font-personality.md) and template govern existing
and new fonts. The v2 personality collection binds brief 4 and unchanged rubric 1:
240 actual faces,18 independent0/25/50/75/100 judgments each,5 separate role limits,
source facts, two real copy passes and named assessor review. Null stays unknown;
fit and confidence are authored judgment, not audience probabilities. Do not
copy axis scores, subtract opposites from100 or promote confidence to a quota.

The catalogue now contains240 bundled OFL families plus3 local entries within
its 256 bound;250 ordered stacks include seven standalone generics within their
separate256 bound. Exact package pins, original notices, native capabilities and
hashes remain asset-builder authorities. No source fetching or font repair occurs
during generation. Forty-entry curation metadata remains descriptive, not a
classifier or all-family rating inventory.

The [reference review](../../../../docs/03.product/design/font-personality/genre-and-setting-reference-review-2026-11-06.md)
records source facts separately from interpretation. The
[migration review](../../../../docs/03.product/design/font-personality/nine-axis-migration-2026-11-06.md)
preserves the previous collection, report texts and brief/calibration records,
documents actual applicability review and names focused verification results.
All fifteen generated outputs remain bounded; this migration deliberately changes
five while retaining assets, layout and legacy tables. The
[tracker](../plans/implementation/brand-art-direction-v1.md) owns task status.

The original art-direction slice introduced no automatic ranker, trained model,
perception study, owner-expert vote, colour/shape/motion token installation or
universal geographic/personality claim. Selected colour recipes now follow the
separate [colour standard](colour-foundations.v1.md); mixed briefs remain unsupported.
Future matching needs explicit role/capability, confidence, unknown,
neutral-target and conflict rules in its own approved implementation.

