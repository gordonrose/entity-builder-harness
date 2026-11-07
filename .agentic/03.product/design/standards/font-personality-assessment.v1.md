<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.font-personality-assessment-v1
version: 6
status: active
created_on: "2026-11-05"
updated_on: "2026-11-07"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, frontend, architecture]
kind: standard
purpose: Define evidence-based endpoint fit scores, role suitability and review limits.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# Font personality assessment v1

## Ownership and scope

Use one assessment method for the existing collection and future additions.
The [art-direction standard](brand-art-direction.v1.md) and
[axis definitions](../../../../packages/design-catalogue/01.tokens/05.brand-profiles/art-direction/axes.json)
own the nine questions and five positions. This standard owns how to judge a
font's contribution to the eighteen extremes of those questions; it does not
redefine them. The
[workflow](../workflows/assess-font-personality.md) owns the ordered procedure;
the [template](../templates/font-personality-assessment.md) supplies its report.
The [practical method](font-personality-calibration.v1.md) owns source use,
typographic comparisons and recommendation checks. The agent supplies informed
design judgment; product-owner expertise, model inference and independent
perception research are not prerequisites for a design recommendation.

Assessments are reviewable visual hypotheses for a stated audience/category,
not objective personality measurements, accessibility certificates or automatic
recommendations. A font may support several directions. Pairing, copy, scale,
spacing, colour and composition can strengthen or contradict its contribution.

The authorized pilot now implements a validated collection and individual-font
inspection view, described in the [collection guide](../../../../packages/design-catalogue/01.tokens/schema/font-personality.v1.guide.md).
All 240 families have agent-reviewed proposals: normal 400 except the actual
native normal 700 UnifrakturCook. The original nine decisions remain preserved.
There is no general ranker or new profile. The
[240-family expansion](../../../../docs/03.product/design/font-personality/collection-expansion-240-2026-11-06.md)
adds 120 OFL families using the same method and bounded 256-entry contracts;
that expansion preserved the original 120 records/assets and 39 recipes. The
[nine-axis migration](../../../../docs/03.product/design/font-personality/nine-axis-migration-2026-11-06.md)
now retains all old twelve judgments and roles while adding six judgments per
family and eighteen coordinated treatments. Rubric 1 anchors stay unchanged;
brief 4 and personality v3 retain that coverage after identity-role retirement.
Positive page feedback is
not a completed assessment of every font.

## Assessment unit and evidence

The [identity-role retirement](marketing-typography.v1.md#current-boundary-identity-role-retirement-2026-11-06)
projects the collection to personality3/brief4 and four active roles. Existing
endpoint judgments, surviving role evidence and review dates remain unchanged;
removed identity decisions remain archived. This is scope reduction, not a new
assessment or a general exception to freshness checks.

Identify the registered font ID, exact package version and inspected face
(weight, style and supported variation settings) and evaluated role(s). Do not
apply a banner's fit scores to paragraphs without inspecting that use.
Bind the report to catalogue
and brief revisions, source/asset identity and specimen evidence. Do not transfer
a bold display judgment automatically to regular, italic or another axis instance.
Unknown coverage remains explicit; system fallbacks have unknown device faces
and cannot receive an installed-family rating.

Record audience, language/script, category and category comparison examples.
Use the existing English/Latin SaaS assumption unless the task supplies another
context; record it as provisional, not user research. Conventional/disruptive
especially needs a named category convention. Name a reasonable typographic category comparison; a market-frequency
survey is not required. Leave a genuinely unidentified context unknown rather
than call unusual lettering universally disruptive.

Separate observable facts (stroke contrast, proportions, terminals, spacing,
ornament, silhouette, rhythm and numerals) from inferred impressions. Cite the
font author's primary description with review date and inspected version, but
do not use its advertising adjectives as the rating. Preserve actual image/
browser evidence paths, sample text, dimensions and loading outcome; do not invent
captures or claim that an alphabet or a family name proves a personality.

## Eighteen independent endpoint fit scores

The collection records a separate authored fit score for each of the eighteen extreme
position IDs in axes.json: conventional, disruptive, rational, emotional,
minimalist, maximalist, authoritative, approachable, historical, futuristic,
serious, playful, fantasy, sci-fi, horror, romantic, rural and urban. These are
the first/fifth positions of nine axes. The
brief's five-position coordinates remain unchanged; they are not font grades.

Each endpoint has score, assessor confidence, visible reason and cross-axis
caveat. Score is 0..100, or null for unassessed/unknown. It is an authored
suitability index for the stated face/context, not a measured percentage of
people, probability of perception or scientifically measured accuracy. Display
numeric fit as /100. This notation clarifies the existing rubric revision 1;
it does not change score values/anchors or claim empirical calibration.

| Authored fit /100 | Assessment anchor |
| --- | --- |
| 0/100 | Inspected evidence shows no useful contribution to this extreme in this context; not a missing rating or a mechanical role prohibition. |
| 25/100 | Weak or incidental contribution; the face alone would not make the direction recognisable. |
| 50/100 | Plausible supporting contribution, but not a convincing defining signal without other treatments. |
| 75/100 | Strong, visible contribution in same-copy contrasts; explain secondary signals and limitations. |
| 100/100 | An exceptionally clear reference candidate for this extreme in the recorded context; still not a universal, perfect or user-approved match. |
| Unscored (null) | Evidence or context is missing and a judgment cannot be made. Keep the record draft; never default to 0/100 or 50/100. |

Start with these five anchored values rather than inventing precision such as
83/100 versus 84/100. Finer increments need an explicit calibrated rubric revision.
Endpoint absence alone is insufficient evidence for a strong opposite match.
Rate both sides independently; they need not sum to 100. For example, quiet
lettering can be weak for both historical and futuristic without being unassessed.
Mixed visual signals are still assessable: no dominant era does not mean neither
endpoint has been inspected. Explain each contribution and lower confidence where
interpretation is uncertain. Do not use null solely because both directions are
plausible. Two strong opposing scores need an explained context/instance distinction or
further review, not an unexamined claim of versatility. Do not label 50/100 on both
sides as neutral automatically; neutrality is a brief target, not a stored font
default or a score inferred from missing evidence.

Confidence remains low, medium or high with a reason, separate from the fit
score; use not-assessed for null. These legacy labels mean assessor confidence,
not calibrated predictive accuracy. High assessor confidence requires
consistent observations across the recorded representative samples and contrasts;
it does not mean independently validated or user-approved. Record source facts separately from the inferred recommendation using the practical method. Do not
raise confidence just because an author description agrees with an inference.
Do not score by name, popularity, serif/sans
classification, release date or genre label alone.

| Axis ID | Look for evidence of each direction | Insufficient shortcut |
| --- | --- | --- |
| convention | Familiar category grammar versus a named departure in construction, proportion or rhythm. | Historical means conventional; unfamiliar means disruptive. |
| motivation | Disciplined analytical rhythm versus expressive gesture/contrast supporting feeling. Record where content must supply the meaning. | Monospace proves rational; script proves emotional. |
| expression | Restrained repertoire and quiet forms versus conspicuous ornamental/shape abundance. Separate the face's contribution from composition. | One heavy weight proves maximalism; sparse content proves a minimalist font. |
| relationship | Formal, composed or ceremonial distance versus informal, open, human invitation. | Serif proves authority; rounded means approachable or accessible. |
| era | Recognisable historical vocabulary versus speculative engineered/modular construction. | Actual font age, any serif, or any geometric sans establishes an extreme. |
| tone | Purposeful composed display character versus visible comic, buoyant, irregular or humorous construction. | Not cartoon-like proves extreme seriousness; friendly proves extreme playfulness. |
| world | Distinct manuscript/lore construction versus fabricated machine/instrument alphabets; see the genre/setting standard. | Copy Historical/Futuristic scores or equate every monospace with sci-fi. |
| atmosphere | Threatening drips, bitten/unstable contours versus flowing intimate or invitation-like gesture. | Gothic, heavy, emotional, handwritten or pink automatically supplies an extreme. |
| setting | Named country/material vernacular versus named metropolitan sign/street/editorial construction. | Handmade equals rural, sans equals urban, or one Western reference is universal. |

Do not copy one endpoint's score to another endpoint or axis. Historical/playful
and futuristic/serious are possible. Report secondary signals even when they complicate an attractive
selection. Neutral on the other eight axes is a target brief, not a property to
assign automatically to a font chosen for one endpoint.

## Role suitability is separate

For each of banner, heading, reading and interface, record supported,
restricted, unsuitable or unknown, with observed reasons and conditions.
Supported means supported by the recorded specimens, not universally legible.
Restricted names limits such as short copy, large size, normal-only, uppercase
or a particular weight. Unknown does not pass an eligibility check.

Inspect expressive banner at their actual intended large sizes, plus
headings, paragraphs and compact labels at their intended sizes. Record these
sizes rather than assuming the family behaves the same everywhere. Use the same
copy and geometry when comparing fonts; include real words, punctuation, numbers,
ambiguous glyphs and long content. Inspect actual normal/bold/italic requests
where those roles need them, and record unavailable faces rather than synthesise.

A strong display match must never compensate for unsuitable reading or controls.
The [font catalogue](font-catalogue.v2.md), [marketing extension](marketing-typography.v1.md)
and existing capability validators remain mechanical authorities. A favourable
assessment cannot bypass their assets, weight/style, licence or loading checks.

## Pairing and repeatability

Assess the individual face before the coordinated pairing. Companion suggestions
name shared or contrasting rhythm/proportions, role coverage, risks and the
combination actually inspected. An eligible reading face need not carry an
extreme signal; it must support the hierarchy without fighting the display.
Do not infer compatibility by averaging two fonts' endpoint match scores.

Calibrate on varied strong, quiet and ambiguous examples before bulk rating.
Use the nineteen reference directions to frame comparisons, not as already
proven per-font labels. Repeat a small contrasting sample in a different order
before continuing a batch. Record agreement and disagreements. Endpoint reversals
or zero-versus-unscored confusion require resolving the rubric/evidence before
bulk work; do not hide disagreement in an average. A second pass is not a claim
of an independent human reviewer.

## Collection ownership and future consumption

The structured collection is
[font-personality.json](../../../../packages/design-catalogue/01.tokens/01.foundation/font-personality.json). One family/inspected-instance record
binds identity, context, eighteen endpoint entries, four role decisions, evidence
and review/freshness state. This is separate from raw asset capabilities,
descriptive font-curation.json tags and explicit calibration recipes.
A family with materially different instances needs separate scoped observations,
not contradictory values silently averaged into one family score.

The single-endpoint catalogue query below can ask for reviewed banner-eligible
candidates at 75/100 or higher for playful, with all seventeen other judgments
and constraints. It is distinct from coordinated recipes. Mixed/leaning profiles
also need explicit aggregation, conflict and neutral-target rules; do not simply
average requested fit scores or turn null into zero.

The collection/schema, catalogue coverage, asset/basis binding, local reviewed
evidence integrity, generated metadata and individual inspection are implemented.
The single-endpoint filter/ranking UI is implemented by the candidate slice;
mixed-profile matching remains future work. Reusable
reports are dated review evidence; batch coverage explicitly names pending IDs. Do not create a second live score table in a
README or hand-edit generated output.

## Review and freshness

Reports have draft, reviewed, rejected or stale state. Draft is the default.
Reviewed means a named reviewer/pass and evidence-backed decision are recorded;
all eighteen endpoints must have evidence-backed numeric judgments. An actual
evidence gap keeps the record draft with explicit null entries, not reviewed.
This completes the existing independent-endpoint method; the five score anchors
and their meaning remain rubric revision 1.
Agent review and human approval must be distinguished. Human approval, if any,
has its own explicit record and scope. Preserve disagreements and earlier decisions.

Changes to inspected assets/instances, axis definitions, context or rubric make
affected assessments stale until rechecked. Revise reports without erasing
history. Rejecting a font's suitability for one role need not remove its assets.

New families may be installed for inspection under the existing asset workflow,
but need a reviewed assessment before entering a new assessment-based suggestion.
Existing fonts remain available through their explicit recipes while backfill is
pending. Do not silently rewrite the legacy engine or accept old tags as scores.

A future matcher must filter actual capability and role suitability before
considering personality; account for all eighteen endpoint scores, requested axes,
unknowns and confidence, and expose reasons/conflicts. Ranking weights, distance rules, mixed profiles,
assessment consumption and approval semantics require their own approved
implementation. Current build checks enforce mechanical coverage and evidence
identity, not the truth of subjective ratings. Mechanical checks do not prove fit.

## Authorized single-endpoint candidate query

The candidate slice consumes the validated current collection and registered
assets, not new inferred scores. A request names one of eighteen endpoints,
one of four roles and a minimum anchored fit (default 75). Reviewed assessments
with a named agent review, an evaluated supported role and an exact native
version/weight/style/asset identity are eligible. Restricted, unsuitable, unknown,
missing, rejected, stale and draft records are excluded by default. An explicit
includeRestrictedDisplay option may include restricted banner faces only,
returning their role status and conditions. It cannot admit restricted heading,
reading or interface instances. Null fit is excluded,
including when the minimum is zero. Supported remains scoped to the inspected
face, context and specimen; it is not a family-wide or accessibility certificate.

Order by authored target fit descending, then font ID ascending for stable ties.
Do not multiply by confidence or invent finer scores. Return confidence, target
reason/caveat, role conditions, exact instance and all seventeen other judgments.
Strong opposite or cross-axis signals are visible trade-offs, not silently
subtracted penalties; a neutral coordinate is not evidence of neutral appearance.
Invalid query shapes return a fixed safe error. Empty results are valid and
never relax role restrictions. No mixed-profile ranking is implemented.

A shortlist recommends individual candidates, not coordinated pairings. Inspect
companions together before publishing a newly named recipe. Calibration v4 may
hold 2..7 alternatives per reference; its original/alternate/contrast choices
retain their previous curated capability boundary. Every newly named recipe
requires reviewed exact-instance support for all four roles as well as native
capability and bounded metrics. A restricted banner role additionally
requires an explicit short-large-display usage declaration, visible conditions
and actual paired inspection; it does not become unrestricted support.
Historical approvals do not become fresh
assessment evidence. Actual paired capture and visual review remain separate
from mechanically valid compilation. Keep previous recipe IDs available.
