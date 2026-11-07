<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.zen-dots
version: 4
status: active
created_on: "2026-11-05"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record actual specimen evidence and agent calibration for zen-dots.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# zen-dots — normal 400 pilot assessment

Latest: [collection review, 2026-11-06](#collection-review--2026-11-06). Earlier tables and captures are preserved as history.

Latest decision: see the [targeted reassessment](#targeted-reassessment--2026-11-06)
and [batch evidence](targeted-reassessment-2026-11-06.md). The original tables
and repeat observations below are retained as earlier review history.

## Identity, context and state

Agent review: reviewed proposal, 2026-11-05. Human approval: none recorded.
The authoritative editable ratings are in
[font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json);
the table below is a dated review snapshot, not a second live configuration.

Registered ID zen-dots; exact package version 5.3.0, normal 400,
Latin, default bundled instance only. WOFF2 SHA-256: aaad72a24e4047bf39cac4bca3c5de075c83b11476b3b162e2a3939b9fe5fceb.
Rubric v1, brief revision 2; context/specimen/brief basis SHA-256:
32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82. Other weights, styles and custom axes are not assessed.

Audience/category: English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumption, not market research.

## Sources and observable evidence

Primary font-author source: [description](https://raw.githubusercontent.com/google/fonts/main/ofl/zendots/DESCRIPTION.en_us.html), reviewed
2026-11-05. Installed pinned assets, not website capability claims, own requests.

- Extended horizontal forms, squared curves and constructed joins dominate the same-copy display specimen.
- The 16px reading line is markedly wide and technological; compact labels retain that atypical width and geometry.
- The author explicitly names science-fiction references; actual geometric joins and word silhouettes, not that label alone, ground the future-world reading.

Both passes used identical font-personality-v1 copy, normal 400 and five recorded
sizes: brand 48px, banner 64px, heading 32px, reading 16px, interface 14px.
The viewport was 1280×1100; specimen width 1203.21875px. FontFaceSet loading
reported ready; computed family/weight/style matched the selected face in every
role. Document overflow: 0px; page errors: none.

[First capture](history/evidence/zen-dots-pass-1.png) and
[repeat capture](history/evidence/zen-dots-pass-2.png) are retained with byte hashes in the
collection. These are real isolated font specimens, not accepted visual baselines.

## Twelve independent endpoint judgments

| Axis | Extreme | Match | Confidence | Visible reason |
| --- | --- | --- | --- | --- |
| convention | conventional | 25% | medium | It is recognisable in technology branding, but atypical of the plain SaaS baseline used here. |
| convention | disruptive | 75% | medium | Wide constructed joins and squared curves noticeably overturn ordinary proportional-sans display rhythm. |
| motivation | rational | 50% | medium | Orderly engineered forms support a technical argument, but science-fiction styling alone is not evidence-led persuasion. |
| motivation | emotional | 25% | medium | The stylisation offers atmosphere, with little intimate or organic gesture in these words. |
| expression | minimalist | 50% | medium | A consistent construction keeps some restraint, though extended forms are conspicuous rather than visually quiet. |
| expression | maximalist | 25% | medium | There is a strong silhouette but little internal ornament or layered variety. |
| relationship | authoritative | 50% | medium | Decisive engineered shapes can support a technical expert voice, without establishing institutional authority. |
| relationship | approachable | 25% | medium | Open counters help recognition, but engineered distance offers little immediate peer-level invitation. |
| era | historical | 0% | medium | No manuscript, inscriptional or historical-print construction dominates this specimen. |
| era | futuristic | 100% | high | Extended squared forms and manufactured joins create a recognisable speculative-world display across both main lines. |
| tone | serious | 50% | medium | Controlled construction offers composure, without enough solemnity to define the serious extreme. |
| tone | playful | 25% | medium | Unusual joints add a small graphical accent but do not read as comic lettering. |

Cross-axis caveat: Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability.

## Role decisions and companions

| Role | Decision | Evidence and permitted conditions |
| --- | --- | --- |
| brand | restricted | Short future-world identity at 48px; wide silhouettes need enough room. |
| banner | restricted | Short speculative headlines at 64px; line breaks and width require inspection. |
| heading | restricted | Technical display headings at 32px; not validated across every product heading size. |
| reading | restricted | Brief technical/marketing passages only; expanded geometry dominates the sustained 16px paragraph. |
| interface | unsuitable | Atypical widths and numeral forms are a poor default for compact general SaaS controls at 14px. |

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
| futuristic | 100/100 · high | 100/100 · high | Retain |

### futuristic

Broad extended proportions and repeated engineered, segmented forms make a constructed speculative voice defining in both display copy sets, more emphatically than Quantico's industrial rhythm or Megrim's skeletal experiment.

Confidence: The previously high decision remains consistent across alternative wording and explicit historical-industrial, period and experimental contrasts.

Countercue/scope: Science-fiction author intent supports provenance, not measured audience agreement. This is one 400-normal instance and does not establish small-text suitability.

All other endpoint judgments and all five role decisions are unchanged.
Original captures remain retained; humanApproval is still null. The live
collection and regenerated public metadata carry these current judgments.

## Collection review — 2026-11-06

Agent review: retain prior scores and role decisions, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered zen-dots; package @fontsource/zen-dots 5.3.0; Latin, normal 400;
WOFF2 SHA-256 aaad72a24e4047bf39cac4bca3c5de075c83b11476b3b162e2a3939b9fe5fceb. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/zendots/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: The author explicitly names science-fiction references; actual geometric joins and word silhouettes, not that label alone, ground the future-world reading.


Visible observations, separate from source facts:

- Extended horizontal forms, squared curves and constructed joins dominate the same-copy display specimen.
- The 16px reading line is markedly wide and technological; compact labels retain that atypical width and geometry.
- The author explicitly names science-fiction references; actual geometric joins and word silhouettes, not that label alone, ground the future-world reading.
- Targeted reassessment on 2026-11-05–06 inspected baseline and alternative neutral copy against tone/era contrasts at 48/64/32px. Supplementary capture identities and endpoint-specific decisions are recorded in targeted-reassessment-2026-11-06.md and this font's report; original two captures are retained.
- Collection consistency review, 2026-11-06: fresh baseline and alternative neutral copy inspected alongside the expanded collection; retain all twelve prior scores, confidence judgments and five role limits. Earlier captures and the pre-backfill collection are preserved in history.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×616.1875px;
pass 2 specimen 1216×616.1875px.

- [Baseline capture](evidence/zen-dots-pass-1.png), SHA-256 701ddb470abebaafb3c6a1b3e4415fcf03b7d6ab9ccab83597b17afe1f0fdcb1.
- [Changed-copy capture](evidence/zen-dots-pass-2.png), SHA-256 a8416e98fbbfd590b8223b96efbde41d93375f2ae56ce71644bde63d84608138.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 25/100 | medium | It is recognisable in technology branding, but atypical of the plain SaaS baseline used here. | Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability. |
| disruptive | 75/100 | medium | Wide constructed joins and squared curves noticeably overturn ordinary proportional-sans display rhythm. | Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability. |
| rational | 50/100 | medium | Orderly engineered forms support a technical argument, but science-fiction styling alone is not evidence-led persuasion. | Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability. |
| emotional | 25/100 | medium | The stylisation offers atmosphere, with little intimate or organic gesture in these words. | Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability. |
| minimalist | 50/100 | medium | A consistent construction keeps some restraint, though extended forms are conspicuous rather than visually quiet. | Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability. |
| maximalist | 25/100 | medium | There is a strong silhouette but little internal ornament or layered variety. | Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability. |
| authoritative | 50/100 | medium | Decisive engineered shapes can support a technical expert voice, without establishing institutional authority. | Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability. |
| approachable | 25/100 | medium | Open counters help recognition, but engineered distance offers little immediate peer-level invitation. | Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability. |
| historical | 0/100 | medium | No manuscript, inscriptional or historical-print construction dominates this specimen. | Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability. |
| futuristic | 100/100 | high | Broad extended proportions and repeated engineered, segmented forms make a constructed speculative voice defining in both display copy sets, more emphatically than Quantico's industrial rhythm or Megrim's skeletal experiment. | Science-fiction author intent supports provenance, not measured audience agreement. This is one 400-normal instance and does not establish small-text suitability. |
| serious | 50/100 | medium | Controlled construction offers composure, without enough solemnity to define the serious extreme. | Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability. |
| playful | 25/100 | medium | Unusual joints add a small graphical accent but do not read as comic lettering. | Futuristic is stronger than rational or disruptive; geometry is not proof of analytical content or universal usability. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | restricted | Short future-world identity at 48px; wide silhouettes need enough room. |
| banner | restricted | Short speculative headlines at 64px; line breaks and width require inspection. |
| heading | restricted | Technical display headings at 32px; not validated across every product heading size. |
| reading | restricted | Brief technical/marketing passages only; expanded geometry dominates the sustained 16px paragraph. |
| interface | unsuitable | Atypical widths and numeral forms are a poor default for compact general SaaS controls at 14px. |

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
asset SHA-256 aaad72a24e4047bf39cac4bca3c5de075c83b11476b3b162e2a3939b9fe5fceb. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/zen-dots-pass-1.png) and
[changed neutral copy](evidence/zen-dots-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Broad tubular bowls, flat joins and distinctive squared curves form a machine-logo alphabet.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 0/100 | high | Broad tubular bowls, flat joins and distinctive squared curves form a machine-logo alphabet. No mythic manuscript cues. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| sci-fi | 100/100 | high | Broad tubular bowls, flat joins and distinctive squared curves form a machine-logo alphabet. Strong fabricated-system identity, visibly beyond Inter or geometric UI sans. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| horror | 0/100 | high | Broad tubular bowls, flat joins and distinctive squared curves form a machine-logo alphabet. No threat-specific damage. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| romantic | 0/100 | high | Broad tubular bowls, flat joins and distinctive squared curves form a machine-logo alphabet. Rigid logo geometry lacks lyrical intimacy. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| rural | 0/100 | high | Broad tubular bowls, flat joins and distinctive squared curves form a machine-logo alphabet. No country craft vocabulary. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| urban | 50/100 | medium | Broad tubular bowls, flat joins and distinctive squared curves form a machine-logo alphabet. Architectural/sign potential gives a moderate urban route secondary to sci-fi. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
