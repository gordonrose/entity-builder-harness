<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.kablammo
version: 4
status: active
created_on: "2026-11-05"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record actual specimen evidence and agent calibration for kablammo.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# kablammo — normal 400 pilot assessment

Latest: [collection review, 2026-11-06](#collection-review--2026-11-06). Earlier tables and captures are preserved as history.

Latest decision: see the [targeted reassessment](#targeted-reassessment--2026-11-06)
and [batch evidence](targeted-reassessment-2026-11-06.md). The original tables
and repeat observations below are retained as earlier review history.

## Identity, context and state

Agent review: reviewed proposal, 2026-11-05. Human approval: none recorded.
The authoritative editable ratings are in
[font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json);
the table below is a dated review snapshot, not a second live configuration.

Registered ID kablammo; exact package version 5.3.0, normal 400,
Latin, default bundled instance only. WOFF2 SHA-256: 63672a05390a721d70c6fe7923467c06ce3b83e1897babe343e6d8d4b5f62674.
Rubric v1, brief revision 2; context/specimen/brief basis SHA-256:
32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82. Other weights, styles and custom axes are not assessed.

Audience/category: English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumption, not market research.

## Sources and observable evidence

Primary font-author source: [description](https://raw.githubusercontent.com/google/fonts/main/ofl/kablammo/DESCRIPTION.en_us.html), reviewed
2026-11-05. Installed pinned assets, not website capability claims, own requests.

- The static 400 sample has chunky irregular silhouettes, interior dots and curling ornaments; prominent words read as illustrated lettering.
- At 16px and 14px the ornament competes with counters and punctuation; the normal compact label is visibly busy.
- The author describes cartoon/toy and decorative late-twentieth-century references; this review uses only the bundled static default, not Morph animation.

Both passes used identical font-personality-v1 copy, normal 400 and five recorded
sizes: brand 48px, banner 64px, heading 32px, reading 16px, interface 14px.
The viewport was 1280×1100; specimen width 1203.21875px. FontFaceSet loading
reported ready; computed family/weight/style matched the selected face in every
role. Document overflow: 0px; page errors: none.

[First capture](history/evidence/kablammo-pass-1.png) and
[repeat capture](history/evidence/kablammo-pass-2.png) are retained with byte hashes in the
collection. These are real isolated font specimens, not accepted visual baselines.

## Twelve independent endpoint judgments

| Axis | Extreme | Match | Confidence | Visible reason |
| --- | --- | --- | --- | --- |
| convention | conventional | 0% | medium | Illustrated irregular capitals depart from the stated plain proportional-sans SaaS baseline. |
| convention | disruptive | 100% | medium | Curling interior marks and nonuniform letter construction dominate the same banner copy, unlike DM Sans. |
| motivation | rational | 0% | medium | Ornament competes with systematic scanning rather than making an analytical signal. |
| motivation | emotional | 75% | medium | Buoyant drawn gestures strongly support a celebratory invitation, though copy must supply feeling and purpose. |
| expression | minimalist | 0% | medium | Every prominent word contains competing internal decoration, so it is not a restrained display contribution. |
| expression | maximalist | 100% | high | Multiple curls, dots and irregular silhouettes create conspicuous richness beyond a merely heavy weight. |
| relationship | authoritative | 0% | medium | Toy-like gestures undermine the formal expert distance sought by this endpoint. |
| relationship | approachable | 50% | medium | Buoyant forms can invite social openness, but the toy register may feel childish rather than peer-level. |
| era | historical | 25% | medium | Decorative retro-play references are a weak period accent, not an unmistakable classical or manuscript vocabulary. |
| era | futuristic | 0% | medium | The organic curls and toy-like outlines provide no useful engineered future-world cue here. |
| tone | serious | 0% | medium | The deliberately comic silhouettes contradict solemn composure in this sample. |
| tone | playful | 100% | high | The illustrated, curling, toy-like glyphs make visual play immediately recognisable at both display sizes. |

Cross-axis caveat: Strong maximalist and playful spillover; do not mistake humorous lettering for general approachability or use it for task text.

## Role decisions and companions

| Role | Decision | Evidence and permitted conditions |
| --- | --- | --- |
| brand | restricted | Short playful identity at 48px; ornamental recognition and the actual name require review. |
| banner | restricted | Short campaigns at 64px; decoration becomes crowded in longer headlines. |
| heading | restricted | Expressive short heading at 32px only; not a general six-level product hierarchy. |
| reading | unsuitable | Interior dots and curls crowd the 16px paragraph and disrupt steady word recognition. |
| interface | unsuitable | The 14px label and number sample is too ornamented for routine control scanning. |

Companion candidates: Inter and DM Sans are comparison baselines, not newly
reviewed pairings in this pilot. Existing coordinated recipes remain unchanged.
This isolated assessment does not prove any new companion combination.

## Calibration, decision and freshness

Same assistant inspected actual loaded 400-normal specimens twice, first in pilot order and then Megrim, Caveat, DM Sans, Oi, Bodoni Moda, Zen Dots, Kablammo, Quantico, Uncial Antiqua. Strongest visible cues and role restrictions were retained; Megrim era remains unresolved. This was not a blind or independent human review.

Decision: retain this proposal for human critique. The repeat did not establish
independent agreement or a probability. Megrim's ambiguous era case is recorded
as null; it was not averaged into a fabricated neutral/percentage value.

Changes to the pinned face, context, specimen or brief invalidate the bound
assessment unless explicitly labelled stale. A semantic rubric change requires
a rubric revision and reassessment. Earlier observations and uncertainty must
remain in history rather than be erased.

Batch coverage and unresolved work:
[pilot tracker](../../../../.agentic/03.product/design/plans/implementation/brand-art-direction-v1.md).
See the [assessment procedure](../../../../.agentic/03.product/design/workflows/assess-font-personality.md)
for future additions. The other 111 bundled families remain unassessed.

## Targeted reassessment — 2026-11-06

Actual baseline/alternative-copy contrasts were inspected on 2026-11-05–06.
The [batch report](targeted-reassessment-2026-11-06.md) records exact copy,
comparison order, instance/context limits, six new capture hashes and sources.
These are same-assistant judgments, not independent audience validation.

| Endpoint | Previous fit/confidence | Current fit/confidence | Decision |
| --- | --- | --- | --- |
| futuristic | 0/100 · medium | 0/100 · high | Revise |
| playful | 100/100 · high | 100/100 · high | Retain |

### futuristic

Both display copy sets retain organic curls, interior dots and toy-like silhouettes without a coherent engineered or speculative-world vocabulary; contrast with Zen Dots, Quantico and Megrim confirms novelty alone is insufficient.

Confidence: Consistent lack of the defined future-world cues across samples and distinct future comparators supports high assessor confidence for zero, not a universal absence claim.

Countercue/scope: This is the bundled static 400-normal instance, not Morph animation or every synthetic treatment. A cartoon can depict the future without its lettering supplying this endpoint.

### playful

Illustrated curls, dots and irregular toy-like shapes dominate brand, banner and heading in both copy sets; visual play remains defining without relying on the words' meaning.

Confidence: The existing high judgment survives changed copy and direct comparison with weak, supporting and defining play examples.

Countercue/scope: Only the static default is inspected. Defining display play does not make decorated small reading or interface text suitable.

All other endpoint judgments and all five role decisions are unchanged.
Original captures remain retained; humanApproval is still null. The live
collection and regenerated public metadata carry these current judgments.

## Collection review — 2026-11-06

Agent review: retain prior scores and role decisions, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered kablammo; package @fontsource/kablammo 5.3.0; Latin, normal 400;
WOFF2 SHA-256 63672a05390a721d70c6fe7923467c06ce3b83e1897babe343e6d8d4b5f62674. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/kablammo/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: The author describes cartoon/toy and decorative late-twentieth-century references; this review uses only the bundled static default, not Morph animation.


Visible observations, separate from source facts:

- The static 400 sample has chunky irregular silhouettes, interior dots and curling ornaments; prominent words read as illustrated lettering.
- At 16px and 14px the ornament competes with counters and punctuation; the normal compact label is visibly busy.
- The author describes cartoon/toy and decorative late-twentieth-century references; this review uses only the bundled static default, not Morph animation.
- Targeted reassessment on 2026-11-05–06 inspected baseline and alternative neutral copy against tone/era contrasts at 48/64/32px. Supplementary capture identities and endpoint-specific decisions are recorded in targeted-reassessment-2026-11-06.md and this font's report; original two captures are retained.
- Collection consistency review, 2026-11-06: fresh baseline and alternative neutral copy inspected alongside the expanded collection; retain all twelve prior scores, confidence judgments and five role limits. Earlier captures and the pre-backfill collection are preserved in history.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×640.1875px;
pass 2 specimen 1216×640.1875px.

- [Baseline capture](evidence/kablammo-pass-1.png), SHA-256 587395093baf7fa4bfe3b6dcf0a72db97ea7f5bc0eafaeb30ba00540a457f6c7.
- [Changed-copy capture](evidence/kablammo-pass-2.png), SHA-256 8dfa1a403114ac56f7cd1ce9ab1bfe26e64bfc6d4aa27e362e3b2d3ed0df1237.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 0/100 | medium | Illustrated irregular capitals depart from the stated plain proportional-sans SaaS baseline. | Strong maximalist and playful spillover; do not mistake humorous lettering for general approachability or use it for task text. |
| disruptive | 100/100 | medium | Curling interior marks and nonuniform letter construction dominate the same banner copy, unlike DM Sans. | Strong maximalist and playful spillover; do not mistake humorous lettering for general approachability or use it for task text. |
| rational | 0/100 | medium | Ornament competes with systematic scanning rather than making an analytical signal. | Strong maximalist and playful spillover; do not mistake humorous lettering for general approachability or use it for task text. |
| emotional | 75/100 | medium | Buoyant drawn gestures strongly support a celebratory invitation, though copy must supply feeling and purpose. | Strong maximalist and playful spillover; do not mistake humorous lettering for general approachability or use it for task text. |
| minimalist | 0/100 | medium | Every prominent word contains competing internal decoration, so it is not a restrained display contribution. | Strong maximalist and playful spillover; do not mistake humorous lettering for general approachability or use it for task text. |
| maximalist | 100/100 | high | Multiple curls, dots and irregular silhouettes create conspicuous richness beyond a merely heavy weight. | Strong maximalist and playful spillover; do not mistake humorous lettering for general approachability or use it for task text. |
| authoritative | 0/100 | medium | Toy-like gestures undermine the formal expert distance sought by this endpoint. | Strong maximalist and playful spillover; do not mistake humorous lettering for general approachability or use it for task text. |
| approachable | 50/100 | medium | Buoyant forms can invite social openness, but the toy register may feel childish rather than peer-level. | Strong maximalist and playful spillover; do not mistake humorous lettering for general approachability or use it for task text. |
| historical | 25/100 | medium | Decorative retro-play references are a weak period accent, not an unmistakable classical or manuscript vocabulary. | Strong maximalist and playful spillover; do not mistake humorous lettering for general approachability or use it for task text. |
| futuristic | 0/100 | high | Both display copy sets retain organic curls, interior dots and toy-like silhouettes without a coherent engineered or speculative-world vocabulary; contrast with Zen Dots, Quantico and Megrim confirms novelty alone is insufficient. | This is the bundled static 400-normal instance, not Morph animation or every synthetic treatment. A cartoon can depict the future without its lettering supplying this endpoint. |
| serious | 0/100 | medium | The deliberately comic silhouettes contradict solemn composure in this sample. | Strong maximalist and playful spillover; do not mistake humorous lettering for general approachability or use it for task text. |
| playful | 100/100 | high | Illustrated curls, dots and irregular toy-like shapes dominate brand, banner and heading in both copy sets; visual play remains defining without relying on the words' meaning. | Only the static default is inspected. Defining display play does not make decorated small reading or interface text suitable. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | restricted | Short playful identity at 48px; ornamental recognition and the actual name require review. |
| banner | restricted | Short campaigns at 64px; decoration becomes crowded in longer headlines. |
| heading | restricted | Expressive short heading at 32px only; not a general six-level product hierarchy. |
| reading | unsuitable | Interior dots and curls crowd the 16px paragraph and disrupt steady word recognition. |
| interface | unsuitable | The 14px label and number sample is too ornamented for routine control scanning. |

No new pairing is approved by this individual-face review. Inter/DM Sans are
same-copy comparisons, not automatically reviewed companions. Existing recipes are unchanged.

### Repeat check and freshness

Baseline copy was inspected in catalogue order; alternative neutral copy was inspected in reverse order. Both use 48/64/32/16/14px at a 1600x1200 viewport. The principal silhouette and direction remain consistent; new words change wraps and fine-glyph detail, not the strong endpoint recommendations. This is one agent’s repeated inspection, not an independent reviewer or audience study.
The reference contrasts are actual catalogue specimens: Cinzel's inscriptional
capitals versus Inter, Orbitron's squared speculative construction versus the
quiet sans, and Kablammo's internal cartoon decoration versus lighter informal
handwriting. Limelight distinguishes historical Deco geometry from generic futurism.
The twelve endpoint-specific reasons retain secondary signals; role restrictions
override any attractive display score for reading/control suggestions.
Earlier decision tables remain below/above as history; their capture links now point to preserved historical images.
An asset/instance, brief, audience/category or specimen change requires freshness review.
No audience study, owner vote, machine classifier or high-confidence quota is claimed.


## Nine-axis applicability and genre-setting review — 2026-11-06

Agent review: retain twelve earlier judgments and five role decisions; add six
independently authored endpoint judgments. Rubric 1 is unchanged; brief 3 adds
world, atmosphere and setting without editing the original six axis definitions.
Earlier tables above describe their dated v1/brief2 assessment, not missing new data.

Actual instance remains 400 normal, package 5.3.0,
asset SHA-256 63672a05390a721d70c6fe7923467c06ce3b83e1897babe343e6d8d4b5f62674. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/kablammo-pass-1.png) and
[changed neutral copy](evidence/kablammo-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Curled cartoon outlines, internal marks and irregular shapes dominate the inspected default.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 75/100 | medium | Curled cartoon outlines, internal marks and irregular shapes dominate the inspected default. Strong invented-creature/storybook potential through organic cartoon construction. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| sci-fi | 0/100 | high | Curled cartoon outlines, internal marks and irregular shapes dominate the inspected default. Cartoon detail is not fabricated technology. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| horror | 25/100 | medium | Curled cartoon outlines, internal marks and irregular shapes dominate the inspected default. Some odd contours offer slight eerie potential, but comic play dominates. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| romantic | 0/100 | high | Curled cartoon outlines, internal marks and irregular shapes dominate the inspected default. No invitation-like intimacy. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| rural | 0/100 | high | Curled cartoon outlines, internal marks and irregular shapes dominate the inspected default. No country-specific craft cue. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| urban | 50/100 | medium | Curled cartoon outlines, internal marks and irregular shapes dominate the inspected default. Graphic illustrated-poster lettering supports a moderate city-cultural route. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
