<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.workflow.font-personality-assessment
version: 8
status: active
created_on: "2026-11-05"
updated_on: "2026-11-29"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, frontend, architecture]
kind: workflow
purpose: Assess and recommend fonts consistently using typographic knowledge, actual specimens and sources.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Assess and recommend fonts

## Use and ownership

Use for existing fonts, new font assessments, disputed recommendations and
assessment-based suggestions. Read the [rubric](../standards/font-personality-assessment.v1.md),
[practical method](../standards/font-personality-calibration.v1.md),
[axis/role contract](../standards/brand-art-direction.v1.md) and current
[tracker](../plans/implementation/brand-art-direction-v1.md).
Use [design implementation](implement-design-system.md) for code/assets and
[change-harness](../../../01.harness/workflows/change-harness.md) for these rules.

The task is an informed design recommendation, not scientific measurement of
personality. The agent does the assessment; the owner supplies brand preferences,
not expert validation. No FontCLIP model, source-response hash checker, audience
study, voting session or target proportion of high-confidence ratings is required.

## Inputs and outputs

Inputs are registered families/exact faces, the nine canonical spectra, intended
audience/category, usage roles and comparable actual specimens. Use the existing
English/Latin SaaS/product/marketing assumption when no narrower context is given.

Output is the existing [collection](../../../../packages/design-catalogue/01.tokens/01.foundation/font-personality.json)
and dated [report](../templates/font-personality-assessment.md): eighteen independent
endpoint judgments, visible reasoning/caveats, four role decisions, sources and
actual capture references. Its [guide](../../../../packages/design-catalogue/01.tokens/schema/font-personality.v1.guide.md)
owns the implemented fields/checks. Do not invent a second live score table.

## Procedure

1. Record the bounded family batch and requested work in the existing tracker.
   Preserve unrelated recipes and scores. Assessment, backfill and implementation
   of a runtime matcher are separate tasks; do not claim one implements the others.
2. Identify exact bundled face, supported weights/styles, source and intended
   role. Read primary author descriptions where available and use established
   typographic knowledge. Record what the source says separately from what the
   agent infers. An author need not use every spectrum adjective before a font
   can be assessed against it. Source URLs/review dates matter; exact remote
   response bytes and a perception dataset are not recommendation prerequisites.
3. Inspect the actual loaded font using the individual-font preview, with same
   copy and comparable geometry. Include short display, heading, paragraph and
   compact interface/numeral specimens where relevant. Record actual size,
   weight/style and loading/capture evidence. Never assess a fallback as the
   intended family. Do not manufacture screenshots or observations.
4. Describe recognizable features, then judge all eighteen extremes independently
   against the rubric and named contrasting families. Explain positive and weak
   contributions, conflicting cues and contextual assumptions. Use 0/25/50/75/100
   authored fit, not scientific percentages. Never copy one axis to another,
   derive the opposite by subtraction, or mistake neutral/quiet for unassessed.
5. Decide banner/heading/reading/interface suitability separately. A very
   strong playful display match does not approve cartoon lettering for task
   labels. Actual assets, glyphs, weight/style and loading restrictions still
   apply. Inspect companions together before calling a pairing reviewed.
6. Cross-check the batch for coherent recommendations: clear references should
   stand out from quiet companions, different axes should not all receive the
   same answer, and changed copy should not reverse a strong judgment without
   explanation. Use recognizable examples and counterexamples, not a statistical
   benchmark gate. Resolve concrete contradictions rather than raise confidence
   to reach a quota. Product-owner voting is not a required check.
7. Store fit, assessor confidence, reason/caveat, role conditions and a named
   agent review/pass. High confidence means the visible cues and context make
   the recommendation clear; it is not a probability or empirical accuracy
   claim. Leave genuine gaps draft/unknown. Preserve earlier decisions through
   Git history rather than duplicate snapshot folders.
8. Validate the collection/evidence and generated freshness; run only affected
   consumer checks when code changes. Update assessed/pending coverage and the
   tracker. Explain the recommendation and its limits in plain language.

## Mechanical checks and limits

Current validators protect complete endpoint/family coverage, legal score anchors,
supported capabilities, asset/context identity, reviewed capture/report integrity
and readonly generation. They do not certify taste or scientific truth. Use the
existing focused collection tests; a report-only change does not require the
unchanged full browser/profile matrix.

Optional [outline measurements](../../../../packages/design-catalogue/02.resolvers/measureFontGeometry.ts)
describe geometry only. They are not exported/generated personality evidence,
not a semantic classifier and not a required token-build or assessment step.
Primary source facts and the unsuccessful model run remain archived research;
do not restore their logic as recommendation gates.

Stop an affected assessment for an unidentified/unloaded face, unavailable actual
evidence or unresolved capability/context conflict. Use the existing
[missing-governance procedure](../../../01.harness/standards/missing-governance-stop-condition.md)
for an actual process gap. Do not stop ordinary design recommendations merely
because independent audience research is absent.

## Current boundary

All 240 bundled families have reviewed assessments. The 95 authored
treatments and legacy 625-profile recipes still supply preview selections.
The [collection backfill](../../../../docs/03.product/design/font-personality/collection-review-2026-11-06.md)
preserves the earlier nine decisions and adds 111 assessments. The
[240-family expansion](../../../../docs/03.product/design/font-personality/collection-expansion-240-2026-11-06.md)
adds 120 more reviewed families while retaining the original 120 records. Neither implements
a mixed-profile ranker. The approved single-endpoint candidate slice now uses
these assessments with exact role/capability filters, explicit optional restricted
display conditions and visible cross-axis judgments. Its semantics belong to the
assessment standard. Never use an experimental model or duplicate status table.

The [genre and setting standard](../standards/genre-and-setting-spectra.v1.md)
and [reference review](../../../../docs/03.product/design/font-personality/genre-and-setting-reference-review-2026-11-06.md)
record the definition-first basis for the three additional axes. The
[nine-axis migration](../../../../docs/03.product/design/font-personality/nine-axis-migration-2026-11-06.md)
records explicit v3 brief/calibration and v2 personality sources, actual two-copy
applicability review, eighteen judgments per family and preserved prior decisions.
For future families, assess all eighteen endpoints; do not assign genre from era,
handwriting, names or serif/sans categories. Keep regional setting limits explicit.
