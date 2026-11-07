<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.quantico
version: 4
status: active
created_on: "2026-11-05"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record actual specimen evidence and agent calibration for quantico.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# quantico — normal 400 pilot assessment

Latest: [collection review, 2026-11-06](#collection-review--2026-11-06). Earlier tables and captures are preserved as history.

Latest decision: see the [targeted reassessment](#targeted-reassessment--2026-11-06)
and [batch evidence](targeted-reassessment-2026-11-06.md). The original tables
and repeat observations below are retained as earlier review history.

## Identity, context and state

Agent review: reviewed proposal, 2026-11-05. Human approval: none recorded.
The authoritative editable ratings are in
[font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json);
the table below is a dated review snapshot, not a second live configuration.

Registered ID quantico; exact package version 5.3.0, normal 400,
Latin, default bundled instance only. WOFF2 SHA-256: 93e051a858871edb3ae5f429957710e1fd61737f138600b5f7bef481b06f8cf6.
Rubric v1, brief revision 2; context/specimen/brief basis SHA-256:
32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82. Other weights, styles and custom axes are not assessed.

Audience/category: English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumption, not market research.

## Sources and observable evidence

Primary font-author source: [description](https://raw.githubusercontent.com/google/fonts/main/ofl/quantico/DESCRIPTION.en_us.html), reviewed
2026-11-05. Installed pinned assets, not website capability claims, own requests.

- Squared bowls, chamfered corners and a consistently angular rhythm produce an engineered, stamped display voice.
- Paragraph and label remain decipherable but visibly industrial; this is not a neutral compact-text assessment.
- The author identifies military lettering and packaging influences. Those references temper a simplistic futuristic classification.

Both passes used identical font-personality-v1 copy, normal 400 and five recorded
sizes: brand 48px, banner 64px, heading 32px, reading 16px, interface 14px.
The viewport was 1280×1100; specimen width 1203.21875px. FontFaceSet loading
reported ready; computed family/weight/style matched the selected face in every
role. Document overflow: 0px; page errors: none.

[First capture](history/evidence/quantico-pass-1.png) and
[repeat capture](history/evidence/quantico-pass-2.png) are retained with byte hashes in the
collection. These are real isolated font specimens, not accepted visual baselines.

## Twelve independent endpoint judgments

| Axis | Extreme | Match | Confidence | Visible reason |
| --- | --- | --- | --- | --- |
| convention | conventional | 25% | medium | Technical branding can use this vocabulary, but it departs from the selected general SaaS baseline. |
| convention | disruptive | 50% | medium | Repeated squared and clipped shapes visibly change ordinary SaaS word construction, without the radical puzzle forms of Megrim. |
| motivation | rational | 75% | medium | Consistent angular modules and disciplined rhythm strongly support precision and technical explanation. |
| motivation | emotional | 0% | medium | Mechanical construction provides no useful intimate, lyrical or celebratory gesture in this specimen. |
| expression | minimalist | 50% | medium | One repeated industrial construction gives some reduction, though clipped details remain conspicuous. |
| expression | maximalist | 25% | medium | Distinctive corners add a small accent, not typographic abundance. |
| relationship | authoritative | 75% | medium | Stamped-looking capitals and decisive repeated modules support a formal command-like voice. |
| relationship | approachable | 0% | medium | The rigid construction offers little immediate informality or welcoming social gesture. |
| era | historical | 25% | medium | Stamped and military-like forms allow a weak historical-industrial reading, not a clearly classical world. |
| era | futuristic | 50% | medium | Engineered modules plausibly support a constructed future, but military/industrial associations compete. |
| tone | serious | 75% | medium | Stable angular rhythm and command-like display support purposeful composure without whimsy. |
| tone | playful | 0% | medium | No useful comic, bouncy or irregular gesture is visible in the inspected words. |

Cross-axis caveat: Rational/authoritative/serious signals overlap here; engineered geometry is not exclusively futuristic, and military associations are not universal.

## Role decisions and companions

| Role | Decision | Evidence and permitted conditions |
| --- | --- | --- |
| brand | restricted | Short precision/industrial identity at 48px; verify it suits the intended category. |
| banner | restricted | Controlled technical headlines at 64px, not an automatic match for every rational brand. |
| heading | supported | The 32px normal technical heading is recognisable with a stable angular rhythm. |
| reading | restricted | Short technical passages at 16px; the industrial pattern is conspicuous over sustained copy. |
| interface | restricted | Short 14px technical labels may work; ambiguous IDs and dense numeric tasks need further review. |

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
| historical | 25/100 · medium | 50/100 · medium | Revise |
| futuristic | 50/100 · medium | 75/100 · high | Revise |

### historical

Stamped-looking angular forms and military/packaging references make a supporting historical-industrial contribution at 48/64px in both copy sets; historical need not mean manuscript or classical serif.

Confidence: The earlier 25 used an overly narrow classical comparison. The wider historical anchor fits 50, but period specificity remains interpretive, so confidence stays medium.

Countercue/scope: The primary description supports influences, not an exact period reading or audience score. Mechanical forms also support Futuristic; no complementary split is required.

### futuristic

Clipped corners, squared bowls and repeated angular modules persist at 48/64px with both copy sets, strongly supporting constructed technical/speculative lettering; the effect is less defining than Zen Dots' extended manufactured silhouette.

Confidence: Strong recurring construction remains visible against period Limelight/Uncial, neutral DM Sans and defining Zen Dots; historical provenance is a countercue, not a forced score ceiling.

Countercue/scope: Industrial and military historical references coexist; they do not cancel this independently assessed contribution. Not every engineered font or technical product is futuristic.

All other endpoint judgments and all five role decisions are unchanged.
Original captures remain retained; humanApproval is still null. The live
collection and regenerated public metadata carry these current judgments.

## Collection review — 2026-11-06

Agent review: retain prior scores and role decisions, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered quantico; package @fontsource/quantico 5.3.0; Latin, normal 400;
WOFF2 SHA-256 93e051a858871edb3ae5f429957710e1fd61737f138600b5f7bef481b06f8cf6. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/quantico/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: The author identifies military lettering and packaging influences. Those references temper a simplistic futuristic classification.


Visible observations, separate from source facts:

- Squared bowls, chamfered corners and a consistently angular rhythm produce an engineered, stamped display voice.
- Paragraph and label remain decipherable but visibly industrial; this is not a neutral compact-text assessment.
- The author identifies military lettering and packaging influences. Those references temper a simplistic futuristic classification.
- Targeted reassessment on 2026-11-05–06 inspected baseline and alternative neutral copy against tone/era contrasts at 48/64/32px. Supplementary capture identities and endpoint-specific decisions are recorded in targeted-reassessment-2026-11-06.md and this font's report; original two captures are retained.
- Collection consistency review, 2026-11-06: fresh baseline and alternative neutral copy inspected alongside the expanded collection; retain all twelve prior scores, confidence judgments and five role limits. Earlier captures and the pre-backfill collection are preserved in history.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×616.1875px;
pass 2 specimen 1216×616.1875px.

- [Baseline capture](evidence/quantico-pass-1.png), SHA-256 a0d169f945d7e1bd5f019c22aa61721b1c81858b4521f83c14e6df5e2696476f.
- [Changed-copy capture](evidence/quantico-pass-2.png), SHA-256 32a23f30a2c00bc32768dad9f2d53a0f803c38111f9e8dbf801f31dc6217bc51.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 25/100 | medium | Technical branding can use this vocabulary, but it departs from the selected general SaaS baseline. | Rational/authoritative/serious signals overlap here; engineered geometry is not exclusively futuristic, and military associations are not universal. |
| disruptive | 50/100 | medium | Repeated squared and clipped shapes visibly change ordinary SaaS word construction, without the radical puzzle forms of Megrim. | Rational/authoritative/serious signals overlap here; engineered geometry is not exclusively futuristic, and military associations are not universal. |
| rational | 75/100 | medium | Consistent angular modules and disciplined rhythm strongly support precision and technical explanation. | Rational/authoritative/serious signals overlap here; engineered geometry is not exclusively futuristic, and military associations are not universal. |
| emotional | 0/100 | medium | Mechanical construction provides no useful intimate, lyrical or celebratory gesture in this specimen. | Rational/authoritative/serious signals overlap here; engineered geometry is not exclusively futuristic, and military associations are not universal. |
| minimalist | 50/100 | medium | One repeated industrial construction gives some reduction, though clipped details remain conspicuous. | Rational/authoritative/serious signals overlap here; engineered geometry is not exclusively futuristic, and military associations are not universal. |
| maximalist | 25/100 | medium | Distinctive corners add a small accent, not typographic abundance. | Rational/authoritative/serious signals overlap here; engineered geometry is not exclusively futuristic, and military associations are not universal. |
| authoritative | 75/100 | medium | Stamped-looking capitals and decisive repeated modules support a formal command-like voice. | Rational/authoritative/serious signals overlap here; engineered geometry is not exclusively futuristic, and military associations are not universal. |
| approachable | 0/100 | medium | The rigid construction offers little immediate informality or welcoming social gesture. | Rational/authoritative/serious signals overlap here; engineered geometry is not exclusively futuristic, and military associations are not universal. |
| historical | 50/100 | medium | Stamped-looking angular forms and military/packaging references make a supporting historical-industrial contribution at 48/64px in both copy sets; historical need not mean manuscript or classical serif. | The primary description supports influences, not an exact period reading or audience score. Mechanical forms also support Futuristic; no complementary split is required. |
| futuristic | 75/100 | high | Clipped corners, squared bowls and repeated angular modules persist at 48/64px with both copy sets, strongly supporting constructed technical/speculative lettering; the effect is less defining than Zen Dots' extended manufactured silhouette. | Industrial and military historical references coexist; they do not cancel this independently assessed contribution. Not every engineered font or technical product is futuristic. |
| serious | 75/100 | medium | Stable angular rhythm and command-like display support purposeful composure without whimsy. | Rational/authoritative/serious signals overlap here; engineered geometry is not exclusively futuristic, and military associations are not universal. |
| playful | 0/100 | medium | No useful comic, bouncy or irregular gesture is visible in the inspected words. | Rational/authoritative/serious signals overlap here; engineered geometry is not exclusively futuristic, and military associations are not universal. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | restricted | Short precision/industrial identity at 48px; verify it suits the intended category. |
| banner | restricted | Controlled technical headlines at 64px, not an automatic match for every rational brand. |
| heading | supported | The 32px normal technical heading is recognisable with a stable angular rhythm. |
| reading | restricted | Short technical passages at 16px; the industrial pattern is conspicuous over sustained copy. |
| interface | restricted | Short 14px technical labels may work; ambiguous IDs and dense numeric tasks need further review. |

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
asset SHA-256 93e051a858871edb3ae5f429957710e1fd61737f138600b5f7bef481b06f8cf6. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/quantico-pass-1.png) and
[changed neutral copy](evidence/quantico-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Squared narrow sans forms use clipped corners and military-sign proportions.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 0/100 | high | Squared narrow sans forms use clipped corners and military-sign proportions. No mythic construction. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| sci-fi | 50/100 | medium | Squared narrow sans forms use clipped corners and military-sign proportions. Military/instrument vocabulary supports technology moderately, not necessarily fiction. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| horror | 25/100 | medium | Squared narrow sans forms use clipped corners and military-sign proportions. Hard clipped rhythm adds a weak threatening accent. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| romantic | 0/100 | high | Squared narrow sans forms use clipped corners and military-sign proportions. No lyrical intimate flow. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| rural | 0/100 | high | Squared narrow sans forms use clipped corners and military-sign proportions. No country provenance. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| urban | 75/100 | medium | Squared narrow sans forms use clipped corners and military-sign proportions. Strong institutional/industrial-sign association supports a metropolitan route. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
