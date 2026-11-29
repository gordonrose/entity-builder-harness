<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.guide.font-personality-v1
version: 8
status: active
created_on: "2026-11-05"
updated_on: "2026-11-29"
layer: 03.product
domain: packages.design-catalogue
disciplines: [frontend, architecture]
kind: guide
purpose: Explain the implemented score collection, evidence binding and public inspection boundary.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.schema.font-personality-v1
  path: packages/design-catalogue/01.tokens/schema/font-personality.schema.ts
-->

# Font personality collection v3

Application retirement (2026-11-22): brochure/preview consumer examples and their
browser results below are historical. Those apps have been removed; the shared
APIs, catalogue data and package-level tests remain.

The established .v1.guide.md path and artifact ID remain stable for links;
the live source contract is explicitly v3, bound to nine-axis brief4.
Rubric 1 retains the same five independent fit anchors.

The identity/signature Brand role is retired. Four surviving roles retain their
inspected evidence and all4320 endpoint judgments. The
[retirement review](../../../../docs/03.product/design/font-personality/brand-role-retirement-2026-11-06.md)
links the original records/captures and scope-only basis migration. This does not
claim a new review pass or permit arbitrary rehashing of changed context/assets.
Brand-role fields now reject rather than alias to Banner.

A font can be a strong Playful banner candidate and a poor reading face. This
collection stores those judgments separately, with reasons and the exact face
that was inspected. The [assessment standard](../../../../.agentic/03.product/design/standards/font-personality-assessment.v1.md)
owns their meaning; this guide explains the implemented source/consumer contract.

## Ownership and data flow

Author [font-personality.json](../01.foundation/font-personality.json), not its
generated copy. [validateFontPersonality](font-personality.schema.ts) checks
structure, capabilities and freshness. The normal
[generator](../../02.resolvers/buildTokens.ts) validates it against the installed
asset manifest, then [verifies evidence](../../02.resolvers/verifyPersonalityEvidence.ts)
before writing any output. It emits one additional
[font-personality.ts](../generated/font-personality.ts) metadata file. Fourteen
persisted artifacts now exist; resolved reference data is kept in memory rather
than a committed JSON copy. The initial addition preserved fourteen previous outputs; the
nine-axis migration intentionally updates art direction, calibration IDs/metadata/CSS
and personality metadata. The ten other outputs remain unchanged.

The [public contract](../../font-personality.types.ts) owns deeply readonly
FontPersonality and FontPersonalityEntry types. The
[package entry](../../index.ts) forwards those types and fontPersonality, the
generated collection value. No validator, file reader or runtime font resolver
enters that browser API.

The Typography workbench lazy-loads the
individual inspector (retired app example)
only in Font assessments view. It shows one actual face at four role sizes,
the eighteen fit values/reasons, role decisions, context and evidence state.
It labels fit /100 and confidence as assessor judgment, explicitly not empirical
calibration. The [practical method](../../../../.agentic/03.product/design/standards/font-personality-calibration.v1.md)
owns source use and recommendation checks. Typographic knowledge, actual
specimens and reasoned comparisons support the judgment; neither an ML benchmark
nor a user-expert vote is required. No benchmark engine is implemented.
It does not choose a pairing, rewrite tokens or save approval.

## Source fields

| Field | Meaning and implemented constraint |
| --- | --- |
| schema / rubricRevision / briefRevision | Exact kanbien.font-personality/v3, rubric 1 and brief 4; unsupported versions reject. |
| context | Explicit assumed audience/category, named convention baseline and registered comparison IDs; no culture-independent meaning. |
| specimen | Shared reference copy and four integer 12..96px sizes; the inspector converts them to rem so root-text enlargement still works. |
| fonts | Exactly one record per bundled family, currently 240, at most 256. Device-local fallbacks are excluded; a missing/extra/duplicate ID rejects. |
| assessment: null | Unassessed family. No personality score or role eligibility may be inferred; it is not a zero-percent match. |
| assessment.instance | Actual package version, declared weight/style and WOFF2 SHA-256. Other instances are not automatically assessed. |
| assessment.basisSha256 | SHA-256 of JSON.stringify({brief: validated artDirection, context, specimen}) in that property order. Context/specimen/brief edits therefore invalidate old reviewed records. |
| assessment.matches | Exactly eighteen endpoint IDs. Each has anchored numeric 0/25/50/75/100 or null, separate confidence, reason and caveat. Opposite ends need not sum to 100. |
| assessment.roles | Exactly banner/heading/reading/interface, each supported/restricted/unsuitable/unknown with a reason. Known decisions require the role in evaluatedRoles. |
| assessment.evidence | Confined primary source URL/date, observations, report path, repeat notes and capture paths/hashes. |
| assessment.review / humanApproval | Named same-assistant agent decision; humanApproval remains null in this slice. No UI writes review state. |
| assessment.state | Draft/reviewed/rejected/stale. Reviewed requires eighteen numeric judgments, two captures, observations and review; explicit stale retains old evidence but is labelled unusable. |

Reviewed PNGs must exist, have the PNG signature, fit the 2MiB bound and match
their hashes. The exact report path must exist and identify the family/agent
review. These checks protect evidence identity, not the truth of prose or visual
quality. A semantic rubric change requires a version bump/reassessment; do not
change the rubric's meaning while retaining revision 1.

## Worked examples and failures

A projection of Kablammo's actual proposed record is Playful 100/100, assessor confidence
high, with cartoon/ornament observations. Its interface decision is unsuitable.
This is not a recommendation to apply that font to every role.

Megrim's [targeted reassessment](../../../../docs/03.product/design/font-personality/targeted-reassessment-2026-11-06.md)
records Historical 25/100 with medium assessor confidence and Futuristic 75/100
with high assessor confidence. Alternative-copy contrasts and a period comparator
support different independent strengths, not a complementary split. Its report
preserves the prior null and 50/50 decisions. Inter now has a complete assessment:
Minimalist 100/100 and Playful 0/100 are judged fits, not missing values.
A future record with assessment null still displays Unscored, never an invented zero.

Primary source URLs are confined to the assessed family's Google Fonts folder:
DESCRIPTION.en_us.html or METADATA.pb. Nine families have absent or empty usual descriptions;
their reports distinguish official catalogue metadata from separately reviewed
author-project information. Other domains, other families, traversal paths and
query suffixes reject; there is no new network checker in token generation.

83, a string "75", missing endpoint keys, null in a reviewed record, null with
high confidence, duplicate
families and unsafe prose reject. Unsupported face requests reject separately
from stale asset/context hashes. Missing/tampered reviewed captures reject
before any generated file is written. Generic object/key errors may use the
existing tokens.shape/tokens.key codes; owned failures use personality.shape,
coverage, reference, capability, stale or evidence at a fixed font-personality
location. Source read/parse failures retain their existing safe codes.
Rejected payloads and native exceptions are not echoed.

## Current coverage and proof limits

All 240 bundled families have two-pass same-assistant review records: normal 400
except the native normal 700 UnifrakturCook. No bold/italic/custom-axis extension or independent human/perceptual study is
claimed. The [reports](../../../../docs/03.product/design/font-personality/README.md)
contain dated snapshots, 480 current captures and the preserved earlier nine decisions/captures.

[Unit/type proof](../../tests/font-personality.test.ts) covers source coverage,
anchored/null scores, independent ends, capabilities/freshness, safe rejection,
evidence integrity, failure-before-write and readonly contracts.
Browser proof (retired app example)
covers all 240 actual selected faces, displayed values/reasons, lazy
loading, switching/keyboard, failed-face recovery and enlarged RTL containment.
Execution outcomes belong to the existing tracker, not to a test file's presence.
The single-endpoint ranking/filter UI now consumes this collection through
selectFontCandidates; the [public API guide](../../README.md#assessment-based-candidates-and-broader-pairings)
explains native-role eligibility, optional restricted display and independent
secondary signals. General mixed-profile matching, mixed/leaning recipes and
approval persistence remain future work.
