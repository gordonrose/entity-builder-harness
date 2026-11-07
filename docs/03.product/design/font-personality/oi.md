<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.oi
version: 4
status: active
created_on: "2026-11-05"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record actual specimen evidence and agent calibration for oi.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# oi — normal 400 pilot assessment

Latest: [collection review, 2026-11-06](#collection-review--2026-11-06). Earlier tables and captures are preserved as history.

Latest decision: see the [targeted reassessment](#targeted-reassessment--2026-11-06)
and [batch evidence](targeted-reassessment-2026-11-06.md). The original tables
and repeat observations below are retained as earlier review history.

## Identity, context and state

Agent review: reviewed proposal, 2026-11-05. Human approval: none recorded.
The authoritative editable ratings are in
[font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json);
the table below is a dated review snapshot, not a second live configuration.

Registered ID oi; exact package version 5.3.0, normal 400,
Latin, default bundled instance only. WOFF2 SHA-256: 6417013e90278f69ecbb7d1ac2c9a08ba780d31dae388b22d276ea8495ae4d70.
Rubric v1, brief revision 2; context/specimen/brief basis SHA-256:
32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82. Other weights, styles and custom axes are not assessed.

Audience/category: English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumption, not market research.

## Sources and observable evidence

Primary font-author source: [description](https://raw.githubusercontent.com/google/fonts/main/ofl/oi/DESCRIPTION.en_us.html), reviewed
2026-11-05. Installed pinned assets, not website capability claims, own requests.

- Bulging slab-derived shapes, tiny counters and irregular heavy silhouettes crowd the line with conspicuous visual mass.
- At 16px the paragraph becomes a dense uneven band; the 14px identifier/number sample loses easy separation.
- The author names slab-serif historical influences and deliberate exaggeration; this is a contemporary interpretation, not a literal period font.

Both passes used identical font-personality-v1 copy, normal 400 and five recorded
sizes: brand 48px, banner 64px, heading 32px, reading 16px, interface 14px.
The viewport was 1280×1100; specimen width 1203.21875px. FontFaceSet loading
reported ready; computed family/weight/style matched the selected face in every
role. Document overflow: 0px; page errors: none.

[First capture](history/evidence/oi-pass-1.png) and
[repeat capture](history/evidence/oi-pass-2.png) are retained with byte hashes in the
collection. These are real isolated font specimens, not accepted visual baselines.

## Twelve independent endpoint judgments

| Axis | Extreme | Match | Confidence | Visible reason |
| --- | --- | --- | --- | --- |
| convention | conventional | 0% | medium | Swollen irregular slab construction is far from the chosen restrained SaaS baseline. |
| convention | disruptive | 100% | medium | Unusually broad, bulging silhouettes make a strong category-breaking impression on unchanged headline copy. |
| motivation | rational | 0% | medium | Dense counters and uneven mass do not usefully signal analytical utility. |
| motivation | emotional | 50% | medium | Exaggerated exuberance can support celebration and attention, though that is not necessarily emotional identification. |
| expression | minimalist | 0% | medium | Crowded black shapes and exaggerated proportions directly resist visual quietness. |
| expression | maximalist | 100% | high | Tiny counters, swelling slabs and uneven silhouettes create theatrical abundance, not merely a heavier conventional heading. |
| relationship | authoritative | 25% | medium | Heavy mass can add some command, but irregular exuberance undermines formal expert distance. |
| relationship | approachable | 50% | medium | Buoyant forms can feel welcoming, though their loudness may also feel overwhelming. |
| era | historical | 50% | medium | Recognisable slab-derived construction supplies historical resonance, softened by conspicuous contemporary exaggeration. |
| era | futuristic | 0% | medium | The swollen organic forms do not contribute an engineered speculative-world reference. |
| tone | serious | 0% | medium | Exaggeration and exuberant mass oppose the composed solemnity of this endpoint. |
| tone | playful | 75% | medium | Bouncing bulging shapes strongly support visual humour without the illustrated internal ornament of Kablammo. |

Cross-axis caveat: Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme.

## Role decisions and companions

| Role | Decision | Evidence and permitted conditions |
| --- | --- | --- |
| brand | restricted | Very short exuberant identity at 48px; dense counters and word length need inspection. |
| banner | restricted | Short theatrical banners at 64px with deliberately generous space. |
| heading | restricted | Short emphatic 32px headings only, not repeated dense product hierarchies. |
| reading | unsuitable | The 16px paragraph forms a dense irregular band that impedes steady reading. |
| interface | unsuitable | Bulky counters and packed 14px numbers are not suitable for general SaaS controls. |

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
| playful | 75/100 · medium | 100/100 · high | Revise |

### playful

Bulging slab forms, compressed counters and cartoon-like swelling dominate both 48/64/32px copy sets; their visual humour is defining beside DM Sans and Caveat even without Kablammo's interior illustration.

Confidence: Both samples show defining graphical exaggeration. The earlier 75 incorrectly treated Kablammo-like internal decoration as necessary for the 100 anchor.

Countercue/scope: Mass alone is not humour: the judgment rests on distorted contours and swelling. Short display only; no new small-text suitability or general friendliness claim.

All other endpoint judgments and all five role decisions are unchanged.
Original captures remain retained; humanApproval is still null. The live
collection and regenerated public metadata carry these current judgments.

## Collection review — 2026-11-06

Agent review: retain prior scores and role decisions, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered oi; package @fontsource/oi 5.3.0; Latin, normal 400;
WOFF2 SHA-256 6417013e90278f69ecbb7d1ac2c9a08ba780d31dae388b22d276ea8495ae4d70. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/oi/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: The author names slab-serif historical influences and deliberate exaggeration; this is a contemporary interpretation, not a literal period font.


Visible observations, separate from source facts:

- Bulging slab-derived shapes, tiny counters and irregular heavy silhouettes crowd the line with conspicuous visual mass.
- At 16px the paragraph becomes a dense uneven band; the 14px identifier/number sample loses easy separation.
- The author names slab-serif historical influences and deliberate exaggeration; this is a contemporary interpretation, not a literal period font.
- Targeted reassessment on 2026-11-05–06 inspected baseline and alternative neutral copy against tone/era contrasts at 48/64/32px. Supplementary capture identities and endpoint-specific decisions are recorded in targeted-reassessment-2026-11-06.md and this font's report; original two captures are retained.
- Collection consistency review, 2026-11-06: fresh baseline and alternative neutral copy inspected alongside the expanded collection; retain all twelve prior scores, confidence judgments and five role limits. Earlier captures and the pre-backfill collection are preserved in history.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×736.1875px;
pass 2 specimen 1216×736.1875px.

- [Baseline capture](evidence/oi-pass-1.png), SHA-256 31fd8ea27631071d2ba3295de6fed0be4f3d60097cf861c0fa4bd651e60fe075.
- [Changed-copy capture](evidence/oi-pass-2.png), SHA-256 9332a66dbcf85bdb26cb1ce00d3a1457d57118ac9af74890567087b9ae17caee.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 0/100 | medium | Swollen irregular slab construction is far from the chosen restrained SaaS baseline. | Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme. |
| disruptive | 100/100 | medium | Unusually broad, bulging silhouettes make a strong category-breaking impression on unchanged headline copy. | Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme. |
| rational | 0/100 | medium | Dense counters and uneven mass do not usefully signal analytical utility. | Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme. |
| emotional | 50/100 | medium | Exaggerated exuberance can support celebration and attention, though that is not necessarily emotional identification. | Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme. |
| minimalist | 0/100 | medium | Crowded black shapes and exaggerated proportions directly resist visual quietness. | Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme. |
| maximalist | 100/100 | high | Tiny counters, swelling slabs and uneven silhouettes create theatrical abundance, not merely a heavier conventional heading. | Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme. |
| authoritative | 25/100 | medium | Heavy mass can add some command, but irregular exuberance undermines formal expert distance. | Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme. |
| approachable | 50/100 | medium | Buoyant forms can feel welcoming, though their loudness may also feel overwhelming. | Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme. |
| historical | 50/100 | medium | Recognisable slab-derived construction supplies historical resonance, softened by conspicuous contemporary exaggeration. | Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme. |
| futuristic | 0/100 | medium | The swollen organic forms do not contribute an engineered speculative-world reference. | Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme. |
| serious | 0/100 | medium | Exaggeration and exuberant mass oppose the composed solemnity of this endpoint. | Abundance and humour are clearer than authority or warmth; historical influence is not the same as a dominant historical extreme. |
| playful | 100/100 | high | Bulging slab forms, compressed counters and cartoon-like swelling dominate both 48/64/32px copy sets; their visual humour is defining beside DM Sans and Caveat even without Kablammo's interior illustration. | Mass alone is not humour: the judgment rests on distorted contours and swelling. Short display only; no new small-text suitability or general friendliness claim. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | restricted | Very short exuberant identity at 48px; dense counters and word length need inspection. |
| banner | restricted | Short theatrical banners at 64px with deliberately generous space. |
| heading | restricted | Short emphatic 32px headings only, not repeated dense product hierarchies. |
| reading | unsuitable | The 16px paragraph forms a dense irregular band that impedes steady reading. |
| interface | unsuitable | Bulky counters and packed 14px numbers are not suitable for general SaaS controls. |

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
asset SHA-256 6417013e90278f69ecbb7d1ac2c9a08ba780d31dae388b22d276ea8495ae4d70. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/oi-pass-1.png) and
[changed neutral copy](evidence/oi-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Extremely swollen slab forms and tight counters create a cartoon poster mass.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 50/100 | medium | Extremely swollen slab forms and tight counters create a cartoon poster mass. Bulbous cartoon shapes support an invented story-world moderately. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| sci-fi | 0/100 | high | Extremely swollen slab forms and tight counters create a cartoon poster mass. No speculative instrument vocabulary. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| horror | 0/100 | high | Extremely swollen slab forms and tight counters create a cartoon poster mass. Bulk and tight counters do not imply menace. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| romantic | 0/100 | high | Extremely swollen slab forms and tight counters create a cartoon poster mass. No lyrical intimacy. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| rural | 0/100 | high | Extremely swollen slab forms and tight counters create a cartoon poster mass. No named country construction. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| urban | 50/100 | medium | Extremely swollen slab forms and tight counters create a cartoon poster mass. Graphic commercial-poster stance offers a moderate city route. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
