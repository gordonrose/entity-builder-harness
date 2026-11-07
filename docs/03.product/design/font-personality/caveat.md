<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.caveat
version: 4
status: active
created_on: "2026-11-05"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record actual specimen evidence and agent calibration for caveat.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# caveat — normal 400 pilot assessment

Latest: [collection review, 2026-11-06](#collection-review--2026-11-06). Earlier tables and captures are preserved as history.

Latest decision: see the [targeted reassessment](#targeted-reassessment--2026-11-06)
and [batch evidence](targeted-reassessment-2026-11-06.md). The original tables
and repeat observations below are retained as earlier review history.

## Identity, context and state

Agent review: reviewed proposal, 2026-11-05. Human approval: none recorded.
The authoritative editable ratings are in
[font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json);
the table below is a dated review snapshot, not a second live configuration.

Registered ID caveat; exact package version 5.3.0, normal 400,
Latin, default bundled instance only. WOFF2 SHA-256: 891951df5e8b5b0f0bc760d31375405e795c666b5add70437de12d4a6482b33f.
Rubric v1, brief revision 2; context/specimen/brief basis SHA-256:
32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82. Other weights, styles and custom axes are not assessed.

Audience/category: English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumption, not market research.

## Sources and observable evidence

Primary font-author source: [description](https://raw.githubusercontent.com/google/fonts/main/ofl/caveat/DESCRIPTION.en_us.html), reviewed
2026-11-05. Installed pinned assets, not website capability claims, own requests.

- Loose slant, connected-looking pen gestures and varied handwritten rhythm make display words feel personally written.
- At 16px the normal paragraph becomes light and note-like; the 14px task label is noticeably less robust than DM Sans.
- The author describes natural handwriting and contextual variations. This is a normal-style handwritten face, not a requested italic font.

Both passes used identical font-personality-v1 copy, normal 400 and five recorded
sizes: brand 48px, banner 64px, heading 32px, reading 16px, interface 14px.
The viewport was 1280×1100; specimen width 1203.21875px. FontFaceSet loading
reported ready; computed family/weight/style matched the selected face in every
role. Document overflow: 0px; page errors: none.

[First capture](history/evidence/caveat-pass-1.png) and
[repeat capture](history/evidence/caveat-pass-2.png) are retained with byte hashes in the
collection. These are real isolated font specimens, not accepted visual baselines.

## Twelve independent endpoint judgments

| Axis | Extreme | Match | Confidence | Visible reason |
| --- | --- | --- | --- | --- |
| convention | conventional | 25% | medium | Handwritten accents are familiar, but they are not the general SaaS baseline's main identity construction. |
| convention | disruptive | 50% | medium | A personally written main banner visibly departs from routine corporate SaaS display without radical glyph puzzles. |
| motivation | rational | 0% | medium | Loose pen rhythm does not contribute a strong analytical or evidence-led presentation. |
| motivation | emotional | 75% | medium | Personal pen gestures and irregular handwriting strongly support human feeling and an intimate invitation. |
| expression | minimalist | 50% | medium | A single spare pen line supports some visual economy, while gesture keeps it from becoming austere. |
| expression | maximalist | 25% | medium | Varied strokes provide a light accent rather than abundant ornament or theatrical formal layering. |
| relationship | authoritative | 0% | medium | Casual handwriting directly weakens ceremonial expert distance. |
| relationship | approachable | 75% | medium | The personally written note-like voice strongly supports a peer-level invitation. |
| era | historical | 25% | medium | Pen writing provides a weak traditional accent, without a recognisable classical-period vocabulary. |
| era | futuristic | 0% | medium | Organic handwriting offers no useful speculative engineered construction here. |
| tone | serious | 25% | medium | Natural note-like rhythm can carry sincere copy, but does not make solemnity dominant. |
| tone | playful | 50% | medium | Loose handwritten variation supplies lively informality and mild mischief rather than a cartoon extreme. |

Cross-axis caveat: Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text.

## Role decisions and companions

| Role | Decision | Evidence and permitted conditions |
| --- | --- | --- |
| brand | restricted | Short personal/note-like identity at 48px; actual-name recognition still matters. |
| banner | restricted | Short intimate invitations at 64px; not every emotional message needs handwriting. |
| heading | restricted | Expressive short 32px headings or annotations, not a general product hierarchy. |
| reading | restricted | Short personal notes at 16px; the light irregular sample is not validated for sustained SaaS task reading. |
| interface | unsuitable | Handwritten rhythm and light 14px details reduce routine label/number scanning dependability. |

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
| playful | 50/100 · medium | 25/100 · high | Revise |

### playful

Across both copy sets at 48/64/32px, pen variation and a slightly wandering baseline add a weak lively accent; unlike Oi and Kablammo, graphical mischief does not become a supporting display theme.

Confidence: The weak-contribution anchor fits both samples against quiet DM Sans and overt Oi/Kablammo; the earlier 50 over-weighted informality.

Countercue/scope: Natural handwriting primarily supports personal tone here, not automatic playfulness. Other alternates, weights, copy or layout could be more playful.

All other endpoint judgments and all five role decisions are unchanged.
Original captures remain retained; humanApproval is still null. The live
collection and regenerated public metadata carry these current judgments.

## Collection review — 2026-11-06

Agent review: retain prior scores and role decisions, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered caveat; package @fontsource-variable/caveat 5.3.0; Latin, normal 400;
WOFF2 SHA-256 891951df5e8b5b0f0bc760d31375405e795c666b5add70437de12d4a6482b33f. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/caveat/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: The author describes natural handwriting and contextual variations. This is a normal-style handwritten face, not a requested italic font.


Visible observations, separate from source facts:

- Loose slant, connected-looking pen gestures and varied handwritten rhythm make display words feel personally written.
- At 16px the normal paragraph becomes light and note-like; the 14px task label is noticeably less robust than DM Sans.
- The author describes natural handwriting and contextual variations. This is a normal-style handwritten face, not a requested italic font.
- Targeted reassessment on 2026-11-05–06 inspected baseline and alternative neutral copy against tone/era contrasts at 48/64/32px. Supplementary capture identities and endpoint-specific decisions are recorded in targeted-reassessment-2026-11-06.md and this font's report; original two captures are retained.
- Collection consistency review, 2026-11-06: fresh baseline and alternative neutral copy inspected alongside the expanded collection; retain all twelve prior scores, confidence judgments and five role limits. Earlier captures and the pre-backfill collection are preserved in history.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×640.1875px;
pass 2 specimen 1216×616.1875px.

- [Baseline capture](evidence/caveat-pass-1.png), SHA-256 e7504111fa76f99409423a201a9da52f2edbf0269fa8681d66b9cd13f6c81d1a.
- [Changed-copy capture](evidence/caveat-pass-2.png), SHA-256 68d04850319c04a1cc87ca3daed10703c29611058f2e891f618f168f3eba3500.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 25/100 | medium | Handwritten accents are familiar, but they are not the general SaaS baseline's main identity construction. | Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text. |
| disruptive | 50/100 | medium | A personally written main banner visibly departs from routine corporate SaaS display without radical glyph puzzles. | Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text. |
| rational | 0/100 | medium | Loose pen rhythm does not contribute a strong analytical or evidence-led presentation. | Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text. |
| emotional | 75/100 | medium | Personal pen gestures and irregular handwriting strongly support human feeling and an intimate invitation. | Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text. |
| minimalist | 50/100 | medium | A single spare pen line supports some visual economy, while gesture keeps it from becoming austere. | Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text. |
| maximalist | 25/100 | medium | Varied strokes provide a light accent rather than abundant ornament or theatrical formal layering. | Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text. |
| authoritative | 0/100 | medium | Casual handwriting directly weakens ceremonial expert distance. | Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text. |
| approachable | 75/100 | medium | The personally written note-like voice strongly supports a peer-level invitation. | Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text. |
| historical | 25/100 | medium | Pen writing provides a weak traditional accent, without a recognisable classical-period vocabulary. | Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text. |
| futuristic | 0/100 | medium | Organic handwriting offers no useful speculative engineered construction here. | Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text. |
| serious | 25/100 | medium | Natural note-like rhythm can carry sincere copy, but does not make solemnity dominant. | Emotional and approachable are stronger than playful; handwriting should not be treated as automatically historical or suitable for task text. |
| playful | 25/100 | high | Across both copy sets at 48/64/32px, pen variation and a slightly wandering baseline add a weak lively accent; unlike Oi and Kablammo, graphical mischief does not become a supporting display theme. | Natural handwriting primarily supports personal tone here, not automatic playfulness. Other alternates, weights, copy or layout could be more playful. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | restricted | Short personal/note-like identity at 48px; actual-name recognition still matters. |
| banner | restricted | Short intimate invitations at 64px; not every emotional message needs handwriting. |
| heading | restricted | Expressive short 32px headings or annotations, not a general product hierarchy. |
| reading | restricted | Short personal notes at 16px; the light irregular sample is not validated for sustained SaaS task reading. |
| interface | unsuitable | Handwritten rhythm and light 14px details reduce routine label/number scanning dependability. |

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
asset SHA-256 891951df5e8b5b0f0bc760d31375405e795c666b5add70437de12d4a6482b33f. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/caveat-pass-1.png) and
[changed neutral copy](evidence/caveat-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Loose pen strokes, slant and uneven handwritten rhythm remain light.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 25/100 | medium | Loose pen strokes, slant and uneven handwritten rhythm remain light. Handwritten notes add a modest storybook accent. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| sci-fi | 0/100 | high | Loose pen strokes, slant and uneven handwritten rhythm remain light. No fabricated technology. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| horror | 0/100 | high | Loose pen strokes, slant and uneven handwritten rhythm remain light. Informality lacks threatening distortion. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| romantic | 50/100 | medium | Loose pen strokes, slant and uneven handwritten rhythm remain light. Personal pen gesture supports intimacy below ceremonial scripts. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| rural | 25/100 | medium | Loose pen strokes, slant and uneven handwritten rhythm remain light. A weak handmade accent, not a regional country anchor. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| urban | 25/100 | medium | Loose pen strokes, slant and uneven handwritten rhythm remain light. Handwriting can serve city notes too; limited street identity. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
