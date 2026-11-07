<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.megrim
version: 5
status: active
created_on: "2026-11-05"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record actual specimen evidence and agent calibration for megrim.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# megrim — normal 400 pilot assessment

Latest: [collection review, 2026-11-06](#collection-review--2026-11-06). Earlier tables and captures are preserved as history.

Latest decision: see the [targeted reassessment](#targeted-reassessment--2026-11-06)
and [batch evidence](targeted-reassessment-2026-11-06.md). The original tables
and repeat observations below are retained as earlier review history.

## Identity, context and state

Agent review: reviewed proposal, 2026-11-05. Human approval: none recorded.
The authoritative editable ratings are in
[font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json);
the table below is a dated review snapshot, not a second live configuration.

Registered ID megrim; exact package version 5.3.0, normal 400,
Latin, default bundled instance only. WOFF2 SHA-256: c161cb25627927f4d686d2b2fff1686101c2719edcfb9d77830fe15c59620bfe.
Rubric v1, brief revision 2; context/specimen/brief basis SHA-256:
32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82. Other weights, styles and custom axes are not assessed.

Audience/category: English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumption, not market research.

## Sources and observable evidence

Primary font-author source: [description](https://raw.githubusercontent.com/google/fonts/main/ofl/megrim/DESCRIPTION.en_us.html), reviewed
2026-11-05. Installed pinned assets, not website capability claims, own requests.

- Hairline, largely capital-like construction, triangular substitutions and interrupted strokes turn words into geometric puzzles.
- At 16/14px the sparse strokes and unusual shapes weaken ordinary word and number recognition.
- On repeat viewing the same geometry could suggest retro decorative lettering or a speculative construction; no defensible dominant era emerged.

Both passes used identical font-personality-v1 copy, normal 400 and five recorded
sizes: brand 48px, banner 64px, heading 32px, reading 16px, interface 14px.
The viewport was 1280×1100; specimen width 1203.21875px. FontFaceSet loading
reported ready; computed family/weight/style matched the selected face in every
role. Document overflow: 0px; page errors: none.

[First capture](history/evidence/megrim-pass-1.png) and
[repeat capture](history/evidence/megrim-pass-2.png) are retained with byte hashes in the
collection. These are real isolated font specimens, not accepted visual baselines.

## Twelve independent endpoint judgments

| Axis | Extreme | Match | Confidence | Visible reason |
| --- | --- | --- | --- | --- |
| convention | conventional | 0% | medium | Experimental substitutions do not resemble the selected familiar mixed-case SaaS baseline. |
| convention | disruptive | 100% | medium | Triangular and interrupted glyph construction makes the departure itself the main display impression. |
| motivation | rational | 25% | medium | Geometric repetition offers limited order, but ambiguous glyphs do not strongly support explanatory precision. |
| motivation | emotional | 25% | medium | Unusual graphic forms add atmosphere, without a strong intimate or expressive pen gesture. |
| expression | minimalist | 75% | medium | Sparse hairline construction and a tightly limited formal vocabulary support reduction, despite high novelty. |
| expression | maximalist | 25% | medium | Construction is unusual but offers little ornamental mass or accumulated formal abundance. |
| relationship | authoritative | 25% | medium | Fine capital-like forms give a weak formal accent, without decisive expert stature. |
| relationship | approachable | 0% | medium | Puzzle-like shapes and fragile strokes provide little immediate peer-level ease. |
| era | historical | 50% | low | Fine capital-like geometry and decorative triangular substitutions support a retro display reading at 48/64px, but lack the unmistakable manuscript construction of Uncial Antiqua. |
| era | futuristic | 50% | low | Interrupted strokes and triangle-based glyph substitutions suggest experimental engineered lettering at 48/64px, but lack Zen Dots' more emphatic manufactured, speculative silhouette. |
| tone | serious | 50% | medium | Repeated fine geometric forms provide some composure, tempered by the glyph experiment. |
| tone | playful | 50% | medium | Letter substitutions create graphical wordplay, although this is not an illustrated cartoon extreme. |

Cross-axis caveat: Both era associations are plausible supporting contributions,
not defining signals. The equal values are independent applications of the 50%
anchor, not a required sum, neutral brief or statistical likelihood. Low
confidence records competing interpretations. Display personality does not make
the 16px reading or 14px interface specimens suitable.

## Role decisions and companions

| Role | Decision | Evidence and permitted conditions |
| --- | --- | --- |
| brand | restricted | Short experimental identity at 48px; inspect actual-name recognition and rendering. |
| banner | restricted | Short graphic headlines at 64px, with clear fallback information elsewhere. |
| heading | restricted | Only expressive short 32px display; not a routine product hierarchy. |
| reading | unsuitable | Hairlines, case-like uniformity and unconventional forms hinder steady 16px reading. |
| interface | unsuitable | The fragile 14px ambiguous-glyph/numeric sample is not a dependable functional label. |

Companion candidates: Inter and DM Sans are comparison baselines, not newly
reviewed pairings in this pilot. Existing coordinated recipes remain unchanged.
This isolated assessment does not prove any new companion combination.

## Calibration, decision and freshness

Same assistant inspected actual loaded 400-normal specimens twice, first in pilot order and then Megrim, Caveat, DM Sans, Oi, Bodoni Moda, Zen Dots, Kablammo, Quantico, Uncial Antiqua. Strongest visible cues and role restrictions were retained; Megrim era was left unresolved at that time. This was not a blind or independent human review.

Original decision: retain this proposal for human critique, with both era
entries null. The repeat did not establish independent agreement or a probability.
That initial decision incorrectly treated lack of a dominant era as inability
to assess either contribution; it is retained here as history, not current data.

### Coverage correction after user feedback — 2026-11-05

The same assistant reinspected both retained Megrim captures and compared the
[Uncial Antiqua](uncial-antiqua.md) and [Zen Dots](zen-dots.md) specimens. Fine
capital-like geometry and triangular decoration make a retro display treatment
plausible, without Uncial's defining manuscript construction. Interrupted,
triangle-based experimental forms also support a speculative treatment, without
Zen Dots' more emphatic manufactured silhouette. Each independently fits the
existing 50% supporting-contribution anchor. Confidence is low because the same
features admit competing associations; this is not a forced 50/50 division.
No claim about the actual age or historical provenance of Megrim is made.

Decision at that earlier stage: revise those two judgments and retain the other ten scores
and all role restrictions. No new capture, independent reviewer or human
approval is claimed. The table above records that intermediate revision; the follow-up below records the subsequent current judgments.
All nine reviewed pilot records now have numeric judgments across all six axes;
genuine missing evidence remains null in draft/unassessed records.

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
| historical | 50/100 · low | 25/100 · medium | Revise |
| futuristic | 50/100 · low | 75/100 · high | Revise |
| playful | 50/100 · medium | 50/100 · medium | Retain |

### historical

Fine capital-like geometry and triangular substitutions offer a weak retro-decorative association at 48/64px, but both copy sets lack Limelight's coherent period vocabulary; manuscript construction is not the only historical comparator.

Confidence: Adding an actual Art Deco comparator exposes the earlier 50 as too generous for unspecified retro resemblance; remaining ambiguity prevents promotion to high.

Countercue/scope: This is a visual association, not a claim of Art Deco origin. The primary author describes experimentation, not historical influence; residual period ambiguity keeps confidence medium.

### futuristic

Triangular substitutions, interrupted arcs and skeletal capital-like construction persist at 48/64px across both copy sets, strongly supporting experimental speculative lettering; Zen Dots remains the more defining manufactured extreme.

Confidence: Consistent specific construction across changed copy and period/neutral/defining-future contrasts supports 75 with high assessor confidence, without relying on author intent or complementary arithmetic.

Countercue/scope: Experimental geometry is not exclusively futuristic; a weak retro association survives independently. Reading and interface remain unsuitable at 16/14px.

### playful

Triangular substitutions and interrupted letter shapes make both display copy sets into graphical word puzzles, supporting play even without comic mass, bounce or illustrated ornament.

Confidence: Retain 50/medium: the added samples confirm wordplay but do not resolve serious experimentation versus play strongly enough for high.

Countercue/scope: The same formal experiment can read as serious design exploration. Play need not be cartoonish, but its prominence remains ambiguous in this instance.

All other endpoint judgments and all five role decisions are unchanged.
Original captures remain retained; humanApproval is still null. The live
collection and regenerated public metadata carry these current judgments.

## Collection review — 2026-11-06

Agent review: retain prior scores and role decisions, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered megrim; package @fontsource/megrim 5.3.0; Latin, normal 400;
WOFF2 SHA-256 c161cb25627927f4d686d2b2fff1686101c2719edcfb9d77830fe15c59620bfe. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/megrim/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary:


Visible observations, separate from source facts:

- Hairline, largely capital-like construction, triangular substitutions and interrupted strokes turn words into geometric puzzles.
- At 16/14px the sparse strokes and unusual shapes weaken ordinary word and number recognition.
- In the retained display specimens, fine capital-like geometry and decorative substitutions support a retro association; interrupted strokes and triangle-based construction also support a speculative association. Neither is as defining as the corresponding Uncial Antiqua or Zen Dots specimen.
- Targeted reassessment on 2026-11-05–06 inspected baseline and alternative neutral copy against tone/era contrasts at 48/64/32px. Supplementary capture identities and endpoint-specific decisions are recorded in targeted-reassessment-2026-11-06.md and this font's report; original two captures are retained.
- Collection consistency review, 2026-11-06: fresh baseline and alternative neutral copy inspected alongside the expanded collection; retain all twelve prior scores, confidence judgments and five role limits. Earlier captures and the pre-backfill collection are preserved in history.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×640.1875px;
pass 2 specimen 1216×640.1875px.

- [Baseline capture](evidence/megrim-pass-1.png), SHA-256 8336ee06346d737a3d89bdb4667268bc1a555191ec6e5bcc413bf199a4122485.
- [Changed-copy capture](evidence/megrim-pass-2.png), SHA-256 89b94dd18fdccbd26c365e01cbbbf9ac230da55555969451ca25a2edd7e99daa.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 0/100 | medium | Experimental substitutions do not resemble the selected familiar mixed-case SaaS baseline. | Display personality does not confer reading or interface suitability; the inspected 16px/14px samples remain unsuitable. |
| disruptive | 100/100 | medium | Triangular and interrupted glyph construction makes the departure itself the main display impression. | Display personality does not confer reading or interface suitability; the inspected 16px/14px samples remain unsuitable. |
| rational | 25/100 | medium | Geometric repetition offers limited order, but ambiguous glyphs do not strongly support explanatory precision. | Display personality does not confer reading or interface suitability; the inspected 16px/14px samples remain unsuitable. |
| emotional | 25/100 | medium | Unusual graphic forms add atmosphere, without a strong intimate or expressive pen gesture. | Display personality does not confer reading or interface suitability; the inspected 16px/14px samples remain unsuitable. |
| minimalist | 75/100 | medium | Sparse hairline construction and a tightly limited formal vocabulary support reduction, despite high novelty. | Display personality does not confer reading or interface suitability; the inspected 16px/14px samples remain unsuitable. |
| maximalist | 25/100 | medium | Construction is unusual but offers little ornamental mass or accumulated formal abundance. | Display personality does not confer reading or interface suitability; the inspected 16px/14px samples remain unsuitable. |
| authoritative | 25/100 | medium | Fine capital-like forms give a weak formal accent, without decisive expert stature. | Display personality does not confer reading or interface suitability; the inspected 16px/14px samples remain unsuitable. |
| approachable | 0/100 | medium | Puzzle-like shapes and fragile strokes provide little immediate peer-level ease. | Display personality does not confer reading or interface suitability; the inspected 16px/14px samples remain unsuitable. |
| historical | 25/100 | medium | Fine capital-like geometry and triangular substitutions offer a weak retro-decorative association at 48/64px, but both copy sets lack Limelight's coherent period vocabulary; manuscript construction is not the only historical comparator. | This is a visual association, not a claim of Art Deco origin. The primary author describes experimentation, not historical influence; residual period ambiguity keeps confidence medium. |
| futuristic | 75/100 | high | Triangular substitutions, interrupted arcs and skeletal capital-like construction persist at 48/64px across both copy sets, strongly supporting experimental speculative lettering; Zen Dots remains the more defining manufactured extreme. | Experimental geometry is not exclusively futuristic; a weak retro association survives independently. Reading and interface remain unsuitable at 16/14px. |
| serious | 50/100 | medium | Repeated fine geometric forms provide some composure, tempered by the glyph experiment. | Display personality does not confer reading or interface suitability; the inspected 16px/14px samples remain unsuitable. |
| playful | 50/100 | medium | Triangular substitutions and interrupted letter shapes make both display copy sets into graphical word puzzles, supporting play even without comic mass, bounce or illustrated ornament. | The same formal experiment can read as serious design exploration. Play need not be cartoonish, but its prominence remains ambiguous in this instance. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | restricted | Short experimental identity at 48px; inspect actual-name recognition and rendering. |
| banner | restricted | Short graphic headlines at 64px, with clear fallback information elsewhere. |
| heading | restricted | Only expressive short 32px display; not a routine product hierarchy. |
| reading | unsuitable | Hairlines, case-like uniformity and unconventional forms hinder steady 16px reading. |
| interface | unsuitable | The fragile 14px ambiguous-glyph/numeric sample is not a dependable functional label. |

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
asset SHA-256 c161cb25627927f4d686d2b2fff1686101c2719edcfb9d77830fe15c59620bfe. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/megrim-pass-1.png) and
[changed neutral copy](evidence/megrim-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Thin geometric strokes, missing joins and triangular substitutions produce a fragile constructed alphabet.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 25/100 | medium | Thin geometric strokes, missing joins and triangular substitutions produce a fragile constructed alphabet. A weak invented-emblem possibility, not manuscript lore. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| sci-fi | 75/100 | medium | Thin geometric strokes, missing joins and triangular substitutions produce a fragile constructed alphabet. Strong speculative-logo potential independent of its Deco-like era overlap. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| horror | 25/100 | medium | Thin geometric strokes, missing joins and triangular substitutions produce a fragile constructed alphabet. Fragile incomplete forms offer minor unease, not overt horror. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| romantic | 0/100 | high | Thin geometric strokes, missing joins and triangular substitutions produce a fragile constructed alphabet. Thinness is not intimate lyrical movement. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| rural | 0/100 | high | Thin geometric strokes, missing joins and triangular substitutions produce a fragile constructed alphabet. No country-lettering cue. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| urban | 75/100 | medium | Thin geometric strokes, missing joins and triangular substitutions produce a fragile constructed alphabet. Strong architectural/editorial logo route through unusual geometric construction. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
