<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.dm-sans
version: 3
status: active
created_on: "2026-11-05"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record actual specimen evidence and agent calibration for dm-sans.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# dm-sans — normal 400 pilot assessment

Latest: [collection review, 2026-11-06](#collection-review--2026-11-06). Earlier tables and captures are preserved as history.

## Identity, context and state

Agent review: reviewed proposal, 2026-11-05. Human approval: none recorded.
The authoritative editable ratings are in
[font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json);
the table below is a dated review snapshot, not a second live configuration.

Registered ID dm-sans; exact package version 5.3.0, normal 400,
Latin, default bundled instance only. WOFF2 SHA-256: 9fea608a947e67020c33cad9a6fe3d60c54119dfb8cff87768a8117a15ed7543.
Rubric v1, brief revision 2; context/specimen/brief basis SHA-256:
32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82. Other weights, styles and custom axes are not assessed.

Audience/category: English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumption, not market research.

## Sources and observable evidence

Primary font-author source: [description](https://raw.githubusercontent.com/google/fonts/main/ofl/dmsans/DESCRIPTION.en_us.html), reviewed
2026-11-05. Installed pinned assets, not website capability claims, own requests.

- Low-contrast strokes, familiar mixed-case construction and a steady rhythm remain recognisable at all five recorded sizes.
- Paragraph and label samples are much quieter than the ornamental pilot faces; the compact ambiguous-glyph sequence still warrants task-specific review.
- The author describes a geometric sans intended for smaller sizes. This pilot inspects only 400 normal, not bold, italic or other optical instances.

Both passes used identical font-personality-v1 copy, normal 400 and five recorded
sizes: brand 48px, banner 64px, heading 32px, reading 16px, interface 14px.
The viewport was 1280×1100; specimen width 1203.21875px. FontFaceSet loading
reported ready; computed family/weight/style matched the selected face in every
role. Document overflow: 0px; page errors: none.

[First capture](history/evidence/dm-sans-pass-1.png) and
[repeat capture](history/evidence/dm-sans-pass-2.png) are retained with byte hashes in the
collection. These are real isolated font specimens, not accepted visual baselines.

## Twelve independent endpoint judgments

| Axis | Extreme | Match | Confidence | Visible reason |
| --- | --- | --- | --- | --- |
| convention | conventional | 75% | medium | Familiar mixed-case sans construction closely matches the explicit mainstream SaaS comparison baseline. |
| convention | disruptive | 0% | medium | No conspicuous departure in structure, proportion or ornament challenges that baseline. |
| motivation | rational | 50% | medium | Controlled rhythm and clear hierarchy can support explanation, without strongly signalling the analytical extreme. |
| motivation | emotional | 25% | medium | Soft curves supply a modest human accent rather than a dominant emotional gesture. |
| expression | minimalist | 75% | medium | Low contrast, repeated proportions and little decorative variation support a restrained repertoire. |
| expression | maximalist | 0% | medium | The specimen supplies no useful ornamental abundance or theatrical formal variety. |
| relationship | authoritative | 25% | medium | Plain competence offers a weak authoritative contribution, without ceremony or expert distance. |
| relationship | approachable | 50% | medium | Open familiar forms support an easy invitation, without being strongly informal or peer-signalling. |
| era | historical | 0% | medium | No dominant period construction is apparent in the actual display words. |
| era | futuristic | 25% | medium | Contemporary geometry provides only a weak forward-looking accent, not a speculative future-world. |
| tone | serious | 50% | medium | Steady rhythm is composed and matter-of-fact rather than unmistakably solemn. |
| tone | playful | 25% | medium | Softness offers limited liveliness but no explicit graphical joke or cartoon exaggeration. |

Cross-axis caveat: A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks.

## Role decisions and companions

| Role | Decision | Evidence and permitted conditions |
| --- | --- | --- |
| brand | supported | Clean contemporary identity is recognisable at the inspected 48px normal weight, without extreme display expression. |
| banner | supported | The same-copy 64px banner remains clear and restrained. |
| heading | supported | The 32px normal heading is clear; this does not assess every heading size or heavier weight. |
| reading | supported | Steady normal 16px paragraph rhythm supports this plain-copy specimen; bold/italic emphasis remains uninspected. |
| interface | restricted | The 14px sample is clear, but ambiguous IDs, denser tables and emphasis need task-specific checks. |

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

## Collection review — 2026-11-06

Agent review: retain prior scores and role decisions, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered dm-sans; package @fontsource-variable/dm-sans 5.3.0; Latin, normal 400;
WOFF2 SHA-256 9fea608a947e67020c33cad9a6fe3d60c54119dfb8cff87768a8117a15ed7543. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/dmsans/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: The author describes a geometric sans intended for smaller sizes. This pilot inspects only 400 normal, not bold, italic or other optical instances.


Visible observations, separate from source facts:

- Low-contrast strokes, familiar mixed-case construction and a steady rhythm remain recognisable at all five recorded sizes.
- Paragraph and label samples are much quieter than the ornamental pilot faces; the compact ambiguous-glyph sequence still warrants task-specific review.
- The author describes a geometric sans intended for smaller sizes. This pilot inspects only 400 normal, not bold, italic or other optical instances.
- Collection consistency review, 2026-11-06: fresh baseline and alternative neutral copy inspected alongside the expanded collection; retain all twelve prior scores, confidence judgments and five role limits. Earlier captures and the pre-backfill collection are preserved in history.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×616.1875px;
pass 2 specimen 1216×616.1875px.

- [Baseline capture](evidence/dm-sans-pass-1.png), SHA-256 10b103dcaa1adc1447a558ac93a43190bfc88bafbeafb37e801d8494fb83b870.
- [Changed-copy capture](evidence/dm-sans-pass-2.png), SHA-256 45089b59b070bba18743d318d3eda3f44d7e3597da513f79538bd99de74d6327.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 75/100 | medium | Familiar mixed-case sans construction closely matches the explicit mainstream SaaS comparison baseline. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |
| disruptive | 0/100 | medium | No conspicuous departure in structure, proportion or ornament challenges that baseline. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |
| rational | 50/100 | medium | Controlled rhythm and clear hierarchy can support explanation, without strongly signalling the analytical extreme. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |
| emotional | 25/100 | medium | Soft curves supply a modest human accent rather than a dominant emotional gesture. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |
| minimalist | 75/100 | medium | Low contrast, repeated proportions and little decorative variation support a restrained repertoire. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |
| maximalist | 0/100 | medium | The specimen supplies no useful ornamental abundance or theatrical formal variety. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |
| authoritative | 25/100 | medium | Plain competence offers a weak authoritative contribution, without ceremony or expert distance. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |
| approachable | 50/100 | medium | Open familiar forms support an easy invitation, without being strongly informal or peer-signalling. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |
| historical | 0/100 | medium | No dominant period construction is apparent in the actual display words. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |
| futuristic | 25/100 | medium | Contemporary geometry provides only a weak forward-looking accent, not a speculative future-world. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |
| serious | 50/100 | medium | Steady rhythm is composed and matter-of-fact rather than unmistakably solemn. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |
| playful | 25/100 | medium | Softness offers limited liveliness but no explicit graphical joke or cartoon exaggeration. | A dependable quiet companion is not a strong endpoint exemplar; this 400-normal assessment does not validate other weights, emphasis or all compact tasks. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | supported | Clean contemporary identity is recognisable at the inspected 48px normal weight, without extreme display expression. |
| banner | supported | The same-copy 64px banner remains clear and restrained. |
| heading | supported | The 32px normal heading is clear; this does not assess every heading size or heavier weight. |
| reading | supported | Steady normal 16px paragraph rhythm supports this plain-copy specimen; bold/italic emphasis remains uninspected. |
| interface | restricted | The 14px sample is clear, but ambiguous IDs, denser tables and emphasis need task-specific checks. |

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
asset SHA-256 9fea608a947e67020c33cad9a6fe3d60c54119dfb8cff87768a8117a15ed7543. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/dm-sans-pass-1.png) and
[changed neutral copy](evidence/dm-sans-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Open proportional sans letters remain quiet and conventionally shaped.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 0/100 | high | Open proportional sans letters remain quiet and conventionally shaped. No invented-lore construction. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| sci-fi | 0/100 | high | Open proportional sans letters remain quiet and conventionally shaped. Contemporary simplicity is not sci-fi. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| horror | 0/100 | high | Open proportional sans letters remain quiet and conventionally shaped. No threat-specific damage. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| romantic | 0/100 | high | Open proportional sans letters remain quiet and conventionally shaped. No invitation-like gesture. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| rural | 0/100 | high | Open proportional sans letters remain quiet and conventionally shaped. No regional craft/country cue. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| urban | 25/100 | medium | Open proportional sans letters remain quiet and conventionally shaped. Only a weak contemporary corporate-city contribution. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
