<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.bodoni-moda
version: 4
status: active
created_on: "2026-11-05"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record actual specimen evidence and agent calibration for bodoni-moda.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# bodoni-moda — normal 400 pilot assessment

Latest: [collection review, 2026-11-06](#collection-review--2026-11-06). Earlier tables and captures are preserved as history.

Latest decision: see the [targeted reassessment](#targeted-reassessment--2026-11-06)
and [batch evidence](targeted-reassessment-2026-11-06.md). The original tables
and repeat observations below are retained as earlier review history.

## Identity, context and state

Agent review: reviewed proposal, 2026-11-05. Human approval: none recorded.
The authoritative editable ratings are in
[font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json);
the table below is a dated review snapshot, not a second live configuration.

Registered ID bodoni-moda; exact package version 5.3.0, normal 400,
Latin, default bundled instance only. WOFF2 SHA-256: 192ae876c21d9258d096a526dad5bddf37f0daa69cfe943cae5f6be5a52adda2.
Rubric v1, brief revision 2; context/specimen/brief basis SHA-256:
32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82. Other weights, styles and custom axes are not assessed.

Audience/category: English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumption, not market research.

## Sources and observable evidence

Primary font-author source: [description](https://raw.githubusercontent.com/google/fonts/main/ofl/bodonimoda/DESCRIPTION.en_us.html), reviewed
2026-11-05. Installed pinned assets, not website capability claims, own requests.

- Strong thick/thin stroke contrast, fine hairlines and upright serif rhythm create a formal editorial display.
- At 16px and especially 14px the thin strokes are much less robust than in DM Sans; the plain paragraph is readable but delicate.
- The author identifies a digital Bodoni interpretation with weights and optical sizes; only the bundled normal 400 default is examined here.

Both passes used identical font-personality-v1 copy, normal 400 and five recorded
sizes: brand 48px, banner 64px, heading 32px, reading 16px, interface 14px.
The viewport was 1280×1100; specimen width 1203.21875px. FontFaceSet loading
reported ready; computed family/weight/style matched the selected face in every
role. Document overflow: 0px; page errors: none.

[First capture](history/evidence/bodoni-moda-pass-1.png) and
[repeat capture](history/evidence/bodoni-moda-pass-2.png) are retained with byte hashes in the
collection. These are real isolated font specimens, not accepted visual baselines.

## Twelve independent endpoint judgments

| Axis | Extreme | Match | Confidence | Visible reason |
| --- | --- | --- | --- | --- |
| convention | conventional | 25% | medium | Editorial serif branding is familiar in some categories but not the plain general SaaS baseline. |
| convention | disruptive | 50% | medium | High contrast and formal serif rhythm depart from the selected SaaS convention, without experimental glyph construction. |
| motivation | rational | 25% | medium | Controlled vertical rhythm offers a little discipline, but visual refinement dominates explanatory utility. |
| motivation | emotional | 25% | medium | Stroke contrast offers a modest expressive accent, not an intimate or gestural emotional extreme. |
| expression | minimalist | 50% | medium | A small repertoire and unornamented arrangement can support restraint, while sharp contrast keeps a strong display voice. |
| expression | maximalist | 25% | medium | Theatrical contrast supplies a limited accent, but no ornamental or layered abundance is visible. |
| relationship | authoritative | 75% | medium | Upright high-contrast forms and deliberate serif rhythm project formal status and composure. |
| relationship | approachable | 25% | medium | Fine curves offer some softness, but the polished formal register maintains distance. |
| era | historical | 75% | medium | The pronounced historical-print vocabulary is a strong classical/editorial reference, less overtly period-specific than Uncial. |
| era | futuristic | 0% | medium | No speculative modular or synthetic future-world construction is present. |
| tone | serious | 75% | medium | Controlled posture and restrained gestures strongly support a solemn, formal display register. |
| tone | playful | 0% | medium | The sample has no useful comic distortion, bounce or visual joke. |

Cross-axis caveat: Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks.

## Role decisions and companions

| Role | Decision | Evidence and permitted conditions |
| --- | --- | --- |
| brand | restricted | Formal editorial identity at 48px; inspect hairlines in the intended rendering environment. |
| banner | restricted | Refined short display at 64px; the high contrast is the intended visual cue. |
| heading | restricted | The inspected 32px heading works as editorial display; smaller levels remain unassessed. |
| reading | restricted | Normal 16px editorial copy is readable but delicate; long-task reading and other optical instances need more evidence. |
| interface | unsuitable | Fine strokes and delicate numbers make this 14px default a poor general control-text choice. |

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
| playful | 0/100 · medium | 0/100 · high | Revise |

### playful

Across both copy sets at 48/64/32px, controlled upright serifs, stable rhythm and restrained curves contribute no useful graphical joke or bounce; contrast with Caveat, Oi and Kablammo makes the absence consistent.

Confidence: Repeated absence is visible against mild and defining play comparators, rather than inferred from the Serious score.

Countercue/scope: High is scoped to this 400-normal display specimen, not every Bodoni treatment. Contrast or elegance alone is not play; expressive composition could change the result.

All other endpoint judgments and all five role decisions are unchanged.
Original captures remain retained; humanApproval is still null. The live
collection and regenerated public metadata carry these current judgments.

## Collection review — 2026-11-06

Agent review: retain prior scores and role decisions, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered bodoni-moda; package @fontsource-variable/bodoni-moda 5.3.0; Latin, normal 400;
WOFF2 SHA-256 192ae876c21d9258d096a526dad5bddf37f0daa69cfe943cae5f6be5a52adda2. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/bodonimoda/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: The author identifies a digital Bodoni interpretation with weights and optical sizes; only the bundled normal 400 default is examined here.


Visible observations, separate from source facts:

- Strong thick/thin stroke contrast, fine hairlines and upright serif rhythm create a formal editorial display.
- At 16px and especially 14px the thin strokes are much less robust than in DM Sans; the plain paragraph is readable but delicate.
- The author identifies a digital Bodoni interpretation with weights and optical sizes; only the bundled normal 400 default is examined here.
- Targeted reassessment on 2026-11-05–06 inspected baseline and alternative neutral copy against tone/era contrasts at 48/64/32px. Supplementary capture identities and endpoint-specific decisions are recorded in targeted-reassessment-2026-11-06.md and this font's report; original two captures are retained.
- Collection consistency review, 2026-11-06: fresh baseline and alternative neutral copy inspected alongside the expanded collection; retain all twelve prior scores, confidence judgments and five role limits. Earlier captures and the pre-backfill collection are preserved in history.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×640.1875px;
pass 2 specimen 1216×616.1875px.

- [Baseline capture](evidence/bodoni-moda-pass-1.png), SHA-256 4acc7c5431297cf9a715cf31d0689c391d85cd8456d7a5b207e8f5786d8e162e.
- [Changed-copy capture](evidence/bodoni-moda-pass-2.png), SHA-256 8fadfe1745b55ba451a776fd6fbdbe3e4d258026a7665710cc2a3e2da0ff66eb.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 25/100 | medium | Editorial serif branding is familiar in some categories but not the plain general SaaS baseline. | Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks. |
| disruptive | 50/100 | medium | High contrast and formal serif rhythm depart from the selected SaaS convention, without experimental glyph construction. | Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks. |
| rational | 25/100 | medium | Controlled vertical rhythm offers a little discipline, but visual refinement dominates explanatory utility. | Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks. |
| emotional | 25/100 | medium | Stroke contrast offers a modest expressive accent, not an intimate or gestural emotional extreme. | Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks. |
| minimalist | 50/100 | medium | A small repertoire and unornamented arrangement can support restraint, while sharp contrast keeps a strong display voice. | Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks. |
| maximalist | 25/100 | medium | Theatrical contrast supplies a limited accent, but no ornamental or layered abundance is visible. | Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks. |
| authoritative | 75/100 | medium | Upright high-contrast forms and deliberate serif rhythm project formal status and composure. | Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks. |
| approachable | 25/100 | medium | Fine curves offer some softness, but the polished formal register maintains distance. | Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks. |
| historical | 75/100 | medium | The pronounced historical-print vocabulary is a strong classical/editorial reference, less overtly period-specific than Uncial. | Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks. |
| futuristic | 0/100 | medium | No speculative modular or synthetic future-world construction is present. | Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks. |
| serious | 75/100 | medium | Controlled posture and restrained gestures strongly support a solemn, formal display register. | Formal editorial is not automatically authoritative or historically extreme; fine hairlines need actual small-size and rendering checks. |
| playful | 0/100 | high | Across both copy sets at 48/64/32px, controlled upright serifs, stable rhythm and restrained curves contribute no useful graphical joke or bounce; contrast with Caveat, Oi and Kablammo makes the absence consistent. | High is scoped to this 400-normal display specimen, not every Bodoni treatment. Contrast or elegance alone is not play; expressive composition could change the result. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | restricted | Formal editorial identity at 48px; inspect hairlines in the intended rendering environment. |
| banner | restricted | Refined short display at 64px; the high contrast is the intended visual cue. |
| heading | restricted | The inspected 32px heading works as editorial display; smaller levels remain unassessed. |
| reading | restricted | Normal 16px editorial copy is readable but delicate; long-task reading and other optical instances need more evidence. |
| interface | unsuitable | Fine strokes and delicate numbers make this 14px default a poor general control-text choice. |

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
asset SHA-256 192ae876c21d9258d096a526dad5bddf37f0daa69cfe943cae5f6be5a52adda2. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/bodoni-moda-pass-1.png) and
[changed neutral copy](evidence/bodoni-moda-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Vertical stress and very fine hairlines make a sharp upright display.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 25/100 | medium | Vertical stress and very fine hairlines make a sharp upright display. A minor literary accent, not mythic construction. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| sci-fi | 0/100 | high | Vertical stress and very fine hairlines make a sharp upright display. Didone contrast is not speculative engineering. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| horror | 0/100 | high | Vertical stress and very fine hairlines make a sharp upright display. Hairline fragility is not horror. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| romantic | 50/100 | medium | Vertical stress and very fine hairlines make a sharp upright display. Delicate dramatic contrast supports a lyrical treatment. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| rural | 0/100 | high | Vertical stress and very fine hairlines make a sharp upright display. No regionally grounded country cue. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| urban | 50/100 | medium | Vertical stress and very fine hairlines make a sharp upright display. Fashion-like editorial contrast supports metropolitan display. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
