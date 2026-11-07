<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.template.font-personality-assessment
version: 4
status: active
created_on: "2026-11-05"
updated_on: "2026-11-07"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, frontend, architecture]
kind: template
purpose: Supply a reusable evidence and decision record for a single font assessment.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# Font personality assessment template

Use with the [workflow](../workflows/assess-font-personality.md) and
[standard](../standards/font-personality-assessment.v1.md) and
[practical method](../standards/font-personality-calibration.v1.md). This is an authoring
template, not a JSON schema, assessed font or executable validator. Replace all
placeholders in a report, give it its own artifact metadata, and resolve links
relative to its destination. Keep prior decisions when revising.

---

# [Registered family ID] — [inspected face/instance]

## Identity, context and state

- Report ID/revision; rubric v1 and exact brief/axis revision:
- Registered font ID; catalogue reference/revision:
- Exact package/version, asset/hash reference, weights/styles/axis settings:
- Evaluated roles for these endpoint scores; separate observations if usage differs:
- State: draft / reviewed / rejected / stale:
- Assessor/pass, date; review decision and reviewer/pass:
- Human approval: none recorded / explicit decision reference and scope:
- Audience/category, language/script; assumed versus user-supplied context:
- Category convention and actual comparison families/treatments:

## Sources and visible evidence

- Primary author description URL, reviewed date and relevant factual observations:
- Loaded-face evidence; specimen copy, sizes, weights/styles and dimensions:
- Saved capture/evidence references; loading outcome and inspected glyph coverage:
- Observable features before personality interpretation:
- Uninspected instances, unavailable faces and evidence gaps:

## Reasoning before scores

Describe recognizable proportions, terminals, contrast, rhythm, ornament,
silhouette and historical/genre references. Distinguish observations and
primary-source facts from inferred impressions. Name useful contrasting
families and material counterevidence. Explain the intended display/reading/
interface context; measurements are optional, not a required evidence packet.

Use the eighteen-row table below for endpoint-specific reasons rather than
repeating a separate research/evaluation record eighteen times. An author's
description need not use an endpoint's adjective to permit informed assessment.
The product owner supplies preferences, not required expert confirmation.

## Eighteen independent endpoint judgments

Fill every row. Fit is an authored index of 0/25/50/75/100, displayed as /100; a genuine evidence gap may remain
unscored (null in the collection) while the record is draft. Reviewed requires
eighteen numeric judgments. Mixed signals call for independent reasons and
appropriate confidence, not an automatic null. Confidence is low/medium/high with a reason, or not-assessed for null.
Both endpoints are assessed independently; do not subtract from 100 or default
missing evidence to zero. Scores describe suitability, not measured percentages
of people or calibrated certainty. Historical report snapshots may retain the
original percentage notation without changing their numeric anchors.

| Axis | Extreme position ID | Fit /100 | Assessor confidence and reason | Visible comparison, evidence and caveat |
| --- | --- | --- | --- | --- |
| convention | conventional | [score / null] | [reason] | [named category context] |
| convention | disruptive | [score / null] | [reason] | [named convention challenged] |
| motivation | rational | [score / null] | [reason] | [cue and limits] |
| motivation | emotional | [score / null] | [reason] | [cue and limits] |
| expression | minimalist | [score / null] | [reason] | [face versus composition] |
| expression | maximalist | [score / null] | [reason] | [face versus composition] |
| relationship | authoritative | [score / null] | [reason] | [cue and limits] |
| relationship | approachable | [score / null] | [reason] | [not accessibility certification] |
| era | historical | [score / null] | [reason] | [cue, not release date] |
| era | futuristic | [score / null] | [reason] | [cue, not release date] |
| tone | serious | [score / null] | [reason] | [not just absence of play] |
| tone | playful | [score / null] | [reason] | [visible play, not just friendliness] |
| world | fantasy | [score / null] | [reason] | [lore construction, not copied history] |
| world | sci-fi | [score / null] | [reason] | [fabricated systems, not copied futurism] |
| atmosphere | horror | [score / null] | [reason] | [visible menace, not weight/Gothic alone] |
| atmosphere | romantic | [score / null] | [reason] | [lyrical intimacy, not every script] |
| setting | rural | [score / null] | [reason] | [named country/material reference and regional limit] |
| setting | urban | [score / null] | [reason] | [named city-sign/street/editorial reference] |

## Role decisions and companions

| Role | Supported / restricted / unsuitable / unknown | Observed evidence and permitted conditions |
| --- | --- | --- |
| banner | [decision] | [actual face, size, length, restrictions] |
| heading | [decision] | [actual face, size, length, restrictions] |
| reading | [decision] | [sustained copy and needed emphasis] |
| interface | [decision] | [compact labels, numbers and glyph distinctions] |

- Proposed companion IDs and inspected roles/instances:
- Observed relationship, hierarchy and cross-axis conflicts:
- Untested companion suggestions (not reviewed pairings):

## Recommendation cross-check

- Why do the strong matches stand out from quiet or boundary comparisons?
- Does alternative neutral copy/intended size materially change the judgment?
- What conflicting axes or role constraints could make the recommendation wrong?
- Are any sources, uses or instances uninspected? State the actual gap.
- No ML benchmark, audience study, owner vote or high-confidence quota is required.

## Cross-check, decision and freshness

- Repeated samples/pass order and agreement or unresolved differences:
- Decision: retain / revise / unresolved; evidence and requested correction:
- Changes invalidating this assessment; next action and batch coverage reference:
- Revision history and prior disagreements; do not erase an inconvenient result:
