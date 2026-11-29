<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.google-fonts-tag-audit
version: 2
status: active
created_on: "2026-11-05"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Audit pinned Google tag evidence and explain all 108 endpoint-specific confidence gaps.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.review.font-personality.readme
  path: docs/03.product/design/font-personality/README.md
-->

# Google Fonts tags and the 108-rating evidence gaps

Reviewed 2026-11-05 by Codex under the
[assessment workflow](../../../../.agentic/03.product/design/workflows/assess-font-personality.md)
and [calibration method](../../../../.agentic/03.product/design/standards/font-personality-calibration.v1.md).
This audit covers the nine existing normal-400 pilot families and all twelve
independent endpoints per family. It does not reassess scores, admit a dataset,
train a predictor or establish independent audience agreement.


Subsequent status: this report and its inventories are a frozen audit-stage
snapshot. The later [targeted reassessment](targeted-reassessment-2026-11-06.md)
records actual changes to twelve reviewed keys; current confidence totals are
12 high, 96 medium and zero low. Earlier hold decisions/source bindings below
remain evidence of that stage, not the current live collection.

## Outcome and how to use the gap record

Open [google-fonts-evidence-gaps.csv](google-fonts-evidence-gaps.csv) in a CSV/table
viewer. It contains 108 unique family/endpoint rows, with existing fit/confidence,
current reasoning, pinned external references, correspondence limits, contrary
cues, missing evidence, priority and an explicit hold decision.

Filter priority to see the next work:

| Priority | Rows | Meaning |
| --- | --- | --- |
| reassess-first | 4 | Megrim and Quantico, both era endpoints: investigate the balance of speculative and historical-industrial cues. |
| scope-first | 2 | DM Sans Playful and Maximalist: candidate annotations cover other weights rather than the inspected 400. |
| direct-review | 8 | Other same-name tag candidates; verify construct and instance equivalence before treating them as corroboration. |
| mapping-first | 94 | Define/test the relationship to proxy tags or collect missing evidence. |

All 108 decisions are hold. The collection remains **101 medium, two low and five
high assessor-confidence labels**; 111 families remain unassessed. No rating is
empirically validated by this audit. Source values, assets, generated outputs,
recipes and the preview are unchanged.

The user's 70% target means at least 76 high labels within the fixed 108-rating
pilot, requiring 71 justified additional promotions if its existing five high
labels are retained. That is separate from independently validated high
confidence, for which no qualifying evaluation has been established. The ten
same-name candidates below include two already-high judgments; promoting only
these candidates would at most yield 13 assessor-high labels, not 76. This is a
coverage illustration, not a recommendation or promise of any promotion.
Keep difficult cases in the denominator and report empirical status separately.

## Frozen source and provenance

The [Google tagging process](https://googlefonts.github.io/gf-guide/tags.html)
describes comparative scoring during onboarding. The
[pinned tags README](https://github.com/google/fonts/blob/88940e69fabb54bbd160fb9a87fca464a65a612c/tags/all/README.md)
distinguishes human-assessed families.csv from machine-measured quant.csv.
This is curated annotation evidence, not a supplied participant-response study.

| Bound input | Identity |
| --- | --- |
| Google commit used | 88940e69fabb54bbd160fb9a87fca464a65a612c |
| Latest families.csv change in this snapshot | 2026-11-02T07:01:05Z; file history concerned a Bodoni classification change, not a fresh review of every family. |
| Pinned [families.csv](https://github.com/google/fonts/blob/88940e69fabb54bbd160fb9a87fca464a65a612c/tags/all/families.csv) SHA-256 | d9879904d18e825a6c5e5b43e838c2c87bf44e40308ebd572c69b45c1e57097a |
| Full parsed snapshot | 34,354 rows, 1,950 family names. |
| Nine pilot families | 166 rows; all nine present by display name. |
| Local authored source SHA-256 | 74cfaf6d10b4a21bcfc5e0320e20e999630a9f09041eaa416b316fc999461b31 |
| Source of current judgments | [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json) |
| Exact local instance binding | Each family's existing instance version/weight/style/WOFF2 hash in that source; all are normal 400, package 5.3.0. |

The name mapping is explicit: bodoni-moda/Bodoni Moda, caveat/Caveat,
kablammo/Kablammo, oi/Oi, uncial-antiqua/Uncial Antiqua, zen-dots/Zen Dots,
quantico/Quantico, megrim/Megrim and dm-sans/DM Sans. No fuzzy matching was used.

Pinned source line references use GitHub's one-based lines. The CSV has no header
in the external source. All selected rows have four fields: family, optional
axis settings, tag path and numeric tag score. The tag definitions in
[tags_metadata.csv](https://github.com/google/fonts/blob/88940e69fabb54bbd160fb9a87fca464a65a612c/tags/tags_metadata.csv)
describe labels/ranges but do not validate equivalence to our brand questions.

The process description does not establish a named assessor, multiple independent
raters, source independence from the designer, specimen protocol, population or
agreement for each individual row. A commit author is not assumed to be that
row's assessor. The snapshot commit is a file identity, not a per-rating review
date or proof that its tags concern our pinned font versions.

## Intended-use and admission finding

Inspected the pinned root and tags/all directory listings, the
[root README](https://github.com/google/fonts/blob/88940e69fabb54bbd160fb9a87fca464a65a612c/README.md), tags/all README and
[contribution guide](https://github.com/google/fonts/blob/88940e69fabb54bbd160fb9a87fca464a65a612c/CONTRIBUTING.md). Direct tags/README.md and tags/LICENSE
lookups returned 404; directory discovery found the actual tags/all/README.md.
These notices did not establish an explicit downstream data-use grant covering
our intended commercial adoption of the tag dataset. The contribution guide's
CLA discussion and the fonts' own OFL notices were not treated as that grant.

**Admission: reference-only audit; intended-use clearance unresolved.** This is
not a legal opinion that reuse is prohibited. Appropriate rights confirmation
or another clearly permitted source is needed before vendoring, bulk importing,
training or adopting these values in repo tooling. No contact/request was sent.

The external CSV and supporting files remain only in the temporary research
directory /tmp/google-font-tag-audit.HUhEqL. No raw or filtered numeric tag dataset
is vendored here. The gap CSV contains our existing ratings, authored analysis
and source locators, not imported Google tag values or converted recommendations.
The limited factual comparisons below explain why particular questions deserve
review; they are not an adopted scoring table.

## Family and instance coverage

Counts include all tags for each family, not just personality candidates.

| Family | Rows | Explicit wght@400 | Scope unspecified | Other weights |
| --- | --- | --- | --- | --- |
| Bodoni Moda | 25 | 7 | 9 | 9 |
| Caveat | 29 | 10 | 9 | 10 |
| Kablammo | 20 | 0 | 20 | 0 |
| Oi | 17 | 0 | 17 | 0 |
| Uncial Antiqua | 13 | 0 | 13 | 0 |
| Zen Dots | 14 | 0 | 14 | 0 |
| Quantico | 13 | 0 | 13 | 0 |
| Megrim | 14 | 0 | 14 | 0 |
| DM Sans | 21 | 2 | 9 | 10 |

Blank scope is retained as family-unspecified, not silently promoted to exact
400-normal evidence. Even an explicit 400 weight does not identify style,
optical/morph settings, font version/hash, text sizes or script/population.

DM Sans's Playful annotations are at 100 and 1000; its Loud annotations are at
600 and 900. Neither set can be interpolated into a 400-normal Playful or
Maximalist assessment. Missing annotations are not zero. Kablammo's unspecified
scope does not prove that all morph instances have the same personality.

## Endpoint correspondence

The gap CSV records these mutually exclusive classifications:

| Correspondence | Rows | Interpretation |
| --- | --- | --- |
| same-name-candidate | 10 | Playful/Futuristic label at family-unspecified or 400 weight; semantic and exact-instance coverage still unverified. |
| other-weight-only | 1 | DM Sans Playful has the same label only at other weights. |
| proxy-only | 85 | At least one related candidate at family-unspecified/400 scope, without endpoint equivalence. |
| proxy-other-weight-only | 1 | DM Sans Maximalist has only other-weight Loud proxy evidence in the inspected candidate set. |
| no-candidate-tag | 11 | No candidate in this declared crosswalk; not proof that the trait is absent or the font has zero fit. |

Same-name candidates cover four Futuristic and six Playful judgments. Only
Bodoni Moda's Playful candidate explicitly names 400; the other nine are
family-unspecified. The other 98 judgments do not have same-name applicable
evidence in this audit. None of the twelve endpoints is inferred by subtracting
another tag from 100.

The following crosswalk records hypotheses for this audit, not validated rules.
For each endpoint, the CSV cites all matching candidate rows, including excluded
weights, so scope gaps are visible. It does not compute aggregates or translate
tag scores to our 0/25/50/75/100 fit anchors.

| Axis | Candidate information examined | Unresolved distinction |
| --- | --- | --- |
| convention | Business, Innovative, Awkward and unusual construction themes. | Category prevalence and departures require an actual category baseline. |
| motivation | Competent, Business, Stiff, Geometric versus Happy, Excited, Sincere, Artistic. | Competence/geometry are not Rational; happiness/sincerity are not Emotional identification. |
| expression | Calm, Loud, Fancy, Wacky, Blobby. | Volume, calmness and weight do not establish reduced or abundant formal variation. |
| relationship | Business, Competent, Stiff, Formal versus Informal, Handwritten, Cute, Happy, Sincere, Awkward. | Expert distance and peer invitation are distinct from these related traits. |
| era | Vintage, period/style tags, Futuristic, Techno and Innovative. | Vintage is broader than our Historical question; same-word Futuristic still needs construct/instance validation. |
| tone | Playful, Childlike, Cute, Wacky and Calm/Stiff countercues. | Playful is a candidate direct label, but Serious cannot be manufactured as its inverse. |

Quality, spacing and seasonal tags are not repurposed as personality scores.
The selected crosswalk is explicit and conservative; a no-candidate result means
no candidate under these declared choices, not exhaustive proof about every
possible future interpretation.

## What should be investigated first

### Megrim era balance

Our two era fits are both 50/100, low assessor confidence. Google's family-level
annotations give Futuristic 80 and Vintage 20. That prompts investigation of our
equal balance; Vintage remains only a Historical proxy, and the numeric scales
are not interchangeable.
[Source rows](https://github.com/google/fonts/blob/88940e69fabb54bbd160fb9a87fca464a65a612c/tags/all/families.csv#L16564-L16577).

Compare the same Megrim instance with a period-referenced retro-geometric
comparator and Zen Dots at display sizes. Historical must not require manuscript
forms merely because Uncial Antiqua was a reference. Assess each endpoint
independently; do not copy 80 or convert Vintage 20 into a Historical score.

### Quantico era strength

Our historical/futuristic fits are 25/100 and 50/100. Google's family-level
annotations express strong Futuristic and Vintage associations, which makes
the strength of both existing judgments worth rechecking alongside the documented
packaging/military influence.
[Source rows](https://github.com/google/fonts/blob/88940e69fabb54bbd160fb9a87fca464a65a612c/tags/all/families.csv#L26848-L26860).

Independent historical-industrial and speculative-world comparisons are needed.
A documented older influence can coexist with perceived futurism; it does not
establish either score or resolve audience interpretation.

### Direct-name corroboration and countercues

The remaining same-name candidates are review opportunities, including both
strong and weak Playful annotations; confidence can be high in a low fit.
Do not choose only supportive examples or assume that a low Playful tag proves
Serious. A number near our existing score is not agreement unless definitions,
instances and scales are genuinely comparable.

## CSV field guide and shared evidence gaps

This is a dated report snapshot, not a runtime contract or second source of
live ratings. The local source hash above binds its current_fit, assessor_confidence,
current_reason and counterevidence columns. If the source changes, this snapshot
must be reviewed/refreshed before being described as current.

| Column | Meaning |
| --- | --- |
| font_id / endpoint / axis | Exact unique registered family and canonical endpoint/axis; nine times twelve rows. |
| current_fit / assessor_confidence | Existing authored 0–100 score and qualitative label, not a proposed revision. |
| current_reason | Existing explanation, retained so the missing evidence has font-specific context. |
| source_refs | Space-separated pinned Google row URLs for candidate information; empty when none. No tag value import. |
| correspondence | One of the five classifications above; scope failure is not a negative trait result. |
| instance_limit | Actual weight/family alignment and remaining instance mismatch. |
| finding | Authored support/challenge/coverage interpretation; not a measured outcome. |
| counterevidence | Existing caveat retained alongside the new source limitations. |
| high_confidence_gap | Endpoint-specific missing comparison/measurement or clarification before a justified assessor-confidence increase. |
| validation_gap | V1, expanded below: independent empirical evidence still missing. |
| provenance_gap | P1, expanded below: assessor/protocol independence still missing. |
| data_admission | Reference-only; no clearance to adopt external numeric tags established. |
| priority | Ordering for investigation, not font ranking or a promise of promotion. |
| decision | hold for every row; no source rating or confidence change. |

V1: obtain intended-use-cleared independent response evidence relevant to the
endpoint, population, exact face and usage. Register the comparison question,
baseline, sample/uncertainty rationale and separate held-out evaluation before
fitting/adopting a mapping. Independent benchmark results may challenge the
current score instead of increasing confidence. No such evaluation ran here.

P1: establish the annotation/review provenance and distinguish it from our
author-source evidence. The upstream human-assessed description is useful but
does not establish independent raters, protocol or audience agreement per row.
Repeated AI assessments or copied descriptions do not fill this gap.

These common gaps are referenced by code rather than duplicated as long text in
108 rows. Each row still has its own current explanation, candidate references,
instance restriction, conclusion and endpoint-specific next work.

## Proof and limits

A bounded in-memory check verifies the 108 unique source keys, all six axes and
twelve endpoints per family; round-trips the CSV; compares every current value/
reason/caveat with the source; checks pinned references against the downloaded
family and candidate rows; and reconciles scope/classification/priority counts.
It also checks local links and unchanged source/generated fingerprints.

This establishes report completeness and traceability, not truthful personality
inference, legal clearance or a high-confidence promotion. No feature extractor,
new benchmark runner, importer, schema migration, browser change or automated
recommendation was implemented. Execution outcomes are recorded in the
[existing tracker](../../../../.agentic/03.product/design/plans/implementation/brand-art-direction-v1.md).
