<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.uncial-antiqua
version: 4
status: active
created_on: "2026-11-05"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record actual specimen evidence and agent calibration for uncial-antiqua.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# uncial-antiqua — normal 400 pilot assessment

Latest: [collection review, 2026-11-06](#collection-review--2026-11-06). Earlier tables and captures are preserved as history.

Latest decision: see the [targeted reassessment](#targeted-reassessment--2026-11-06)
and [batch evidence](targeted-reassessment-2026-11-06.md). The original tables
and repeat observations below are retained as earlier review history.

## Identity, context and state

Agent review: reviewed proposal, 2026-11-05. Human approval: none recorded.
The authoritative editable ratings are in
[font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json);
the table below is a dated review snapshot, not a second live configuration.

Registered ID uncial-antiqua; exact package version 5.3.0, normal 400,
Latin, default bundled instance only. WOFF2 SHA-256: 4aad6ac5e6726069edbaafc10323af511baca1f1c9cc2b29c3f4ec601ba06284.
Rubric v1, brief revision 2; context/specimen/brief basis SHA-256:
32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82. Other weights, styles and custom axes are not assessed.

Audience/category: English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumption, not market research.

## Sources and observable evidence

Primary font-author source: [description](https://raw.githubusercontent.com/google/fonts/main/ofl/uncialantiqua/DESCRIPTION.en_us.html), reviewed
2026-11-05. Installed pinned assets, not website capability claims, own requests.

- Uncial-derived rounded and bowed shapes, distinctive capitals and manuscript-like terminals are dominant at 48/64px.
- The 16px paragraph is recognisable but unfamiliar letter shapes impose a period texture on every word; 14px labels lose ordinary scanning rhythm.
- The author identifies a hybrid of Uncial and Half-Uncial construction; this supports the historical-form observation, not a universal personality claim.

Both passes used identical font-personality-v1 copy, normal 400 and five recorded
sizes: brand 48px, banner 64px, heading 32px, reading 16px, interface 14px.
The viewport was 1280×1100; specimen width 1203.21875px. FontFaceSet loading
reported ready; computed family/weight/style matched the selected face in every
role. Document overflow: 0px; page errors: none.

[First capture](history/evidence/uncial-antiqua-pass-1.png) and
[repeat capture](history/evidence/uncial-antiqua-pass-2.png) are retained with byte hashes in the
collection. These are real isolated font specimens, not accepted visual baselines.

## Twelve independent endpoint judgments

| Axis | Extreme | Match | Confidence | Visible reason |
| --- | --- | --- | --- | --- |
| convention | conventional | 0% | medium | A manuscript-derived identity is outside the named contemporary SaaS sans baseline. |
| convention | disruptive | 75% | medium | Signature Uncial construction creates a conspicuous category departure, although it would be conventional in a historical category. |
| motivation | rational | 25% | medium | Repeated pen-derived rhythm supplies some order but is not an immediately analytical voice. |
| motivation | emotional | 25% | medium | Curving pen strokes provide a modest human gesture, without a strongly intimate or dramatic display. |
| expression | minimalist | 25% | medium | Distinctive terminals and case shapes resist pure reduction even in a one-weight treatment. |
| expression | maximalist | 50% | medium | There is considerable formal detail, but no profusion of competing ornaments like Kablammo. |
| relationship | authoritative | 50% | medium | Composed, ceremonial word shapes can support formal status; history alone does not establish expertise. |
| relationship | approachable | 25% | medium | Bowed forms soften the voice slightly, but manuscript ceremony keeps social distance. |
| era | historical | 100% | high | Uncial shapes and the manuscript-like word silhouette provide a clear historical reference rather than a mildly bookish serif. |
| era | futuristic | 0% | medium | The inspected shapes evoke manuscript traditions rather than a speculative engineered future. |
| tone | serious | 75% | medium | The display rhythm remains ceremonial and composed without comic distortion. |
| tone | playful | 25% | medium | Some unusual curved shapes lend liveliness, but deliberate humour is not a defining cue. |

Cross-axis caveat: Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone.

## Role decisions and companions

| Role | Decision | Evidence and permitted conditions |
| --- | --- | --- |
| brand | restricted | Historical identities at 48px; confirm unfamiliar letter shapes in the actual name. |
| banner | restricted | Short period-oriented display at 64px; avoid imposing it on every marketing sentence. |
| heading | restricted | Historical section headings at 32px; smaller hierarchy levels were not assessed. |
| reading | restricted | Short historical excerpts only; period letter shapes alter steady SaaS paragraph recognition at 16px. |
| interface | unsuitable | Unfamiliar manuscript shapes add unnecessary recognition work to the 14px functional label. |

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
| playful | 25/100 · medium | 25/100 · high | Revise |

### playful

Across both display copy sets, curved calligraphic shapes supply a weak lively accent, but an orderly formal rhythm persists; unlike Oi or Kablammo, graphical play is not a supporting theme.

Confidence: The weak-contribution anchor is consistent across neutral copy and contrasts with quiet DM Sans, mild Caveat and defining Oi/Kablammo.

Countercue/scope: Unfamiliar or historical shapes are not automatically playful or serious. This weak contribution is independently assessed, not subtracted from Historical.

All other endpoint judgments and all five role decisions are unchanged.
Original captures remain retained; humanApproval is still null. The live
collection and regenerated public metadata carry these current judgments.

## Collection review — 2026-11-06

Agent review: retain prior scores and role decisions, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered uncial-antiqua; package @fontsource/uncial-antiqua 5.3.0; Latin, normal 400;
WOFF2 SHA-256 4aad6ac5e6726069edbaafc10323af511baca1f1c9cc2b29c3f4ec601ba06284. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/uncialantiqua/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: The author identifies a hybrid of Uncial and Half-Uncial construction; this supports the historical-form observation, not a universal personality claim.


Visible observations, separate from source facts:

- Uncial-derived rounded and bowed shapes, distinctive capitals and manuscript-like terminals are dominant at 48/64px.
- The 16px paragraph is recognisable but unfamiliar letter shapes impose a period texture on every word; 14px labels lose ordinary scanning rhythm.
- The author identifies a hybrid of Uncial and Half-Uncial construction; this supports the historical-form observation, not a universal personality claim.
- Targeted reassessment on 2026-11-05–06 inspected baseline and alternative neutral copy against tone/era contrasts at 48/64/32px. Supplementary capture identities and endpoint-specific decisions are recorded in targeted-reassessment-2026-11-06.md and this font's report; original two captures are retained.
- Collection consistency review, 2026-11-06: fresh baseline and alternative neutral copy inspected alongside the expanded collection; retain all twelve prior scores, confidence judgments and five role limits. Earlier captures and the pre-backfill collection are preserved in history.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×616.1875px;
pass 2 specimen 1216×616.1875px.

- [Baseline capture](evidence/uncial-antiqua-pass-1.png), SHA-256 875cfe8d7b1869f8e1d356f9add5b0b458f94d319e39a1629437d209e698cfde.
- [Changed-copy capture](evidence/uncial-antiqua-pass-2.png), SHA-256 c1f387065c85fd101cc77cd8cbed094d2cb26ceb62c0b5e4c5d4eeaf45a7cdc1.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 0/100 | medium | A manuscript-derived identity is outside the named contemporary SaaS sans baseline. | Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone. |
| disruptive | 75/100 | medium | Signature Uncial construction creates a conspicuous category departure, although it would be conventional in a historical category. | Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone. |
| rational | 25/100 | medium | Repeated pen-derived rhythm supplies some order but is not an immediately analytical voice. | Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone. |
| emotional | 25/100 | medium | Curving pen strokes provide a modest human gesture, without a strongly intimate or dramatic display. | Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone. |
| minimalist | 25/100 | medium | Distinctive terminals and case shapes resist pure reduction even in a one-weight treatment. | Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone. |
| maximalist | 50/100 | medium | There is considerable formal detail, but no profusion of competing ornaments like Kablammo. | Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone. |
| authoritative | 50/100 | medium | Composed, ceremonial word shapes can support formal status; history alone does not establish expertise. | Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone. |
| approachable | 25/100 | medium | Bowed forms soften the voice slightly, but manuscript ceremony keeps social distance. | Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone. |
| historical | 100/100 | high | Uncial shapes and the manuscript-like word silhouette provide a clear historical reference rather than a mildly bookish serif. | Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone. |
| futuristic | 0/100 | medium | The inspected shapes evoke manuscript traditions rather than a speculative engineered future. | Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone. |
| serious | 75/100 | medium | The display rhythm remains ceremonial and composed without comic distortion. | Historical is the clearest signal; authority, seriousness and category disruption depend on context and must not be inferred from age alone. |
| playful | 25/100 | high | Across both display copy sets, curved calligraphic shapes supply a weak lively accent, but an orderly formal rhythm persists; unlike Oi or Kablammo, graphical play is not a supporting theme. | Unfamiliar or historical shapes are not automatically playful or serious. This weak contribution is independently assessed, not subtracted from Historical. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | restricted | Historical identities at 48px; confirm unfamiliar letter shapes in the actual name. |
| banner | restricted | Short period-oriented display at 64px; avoid imposing it on every marketing sentence. |
| heading | restricted | Historical section headings at 32px; smaller hierarchy levels were not assessed. |
| reading | restricted | Short historical excerpts only; period letter shapes alter steady SaaS paragraph recognition at 16px. |
| interface | unsuitable | Unfamiliar manuscript shapes add unnecessary recognition work to the 14px functional label. |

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
asset SHA-256 4aad6ac5e6726069edbaafc10323af511baca1f1c9cc2b29c3f4ec601ba06284. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/uncial-antiqua-pass-1.png) and
[changed neutral copy](evidence/uncial-antiqua-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Rounded uncial shapes and distinctive manuscript capitals survive both neutral copies.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 100/100 | high | Rounded uncial shapes and distinctive manuscript capitals survive both neutral copies. Clear manuscript story-world construction; fantasy interpretation is ours, not an author magic claim. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| sci-fi | 0/100 | high | Rounded uncial shapes and distinctive manuscript capitals survive both neutral copies. No fabricated technology. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| horror | 25/100 | medium | Rounded uncial shapes and distinctive manuscript capitals survive both neutral copies. Unusual forms offer slight mystery, not overt threat. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| romantic | 25/100 | medium | Rounded uncial shapes and distinctive manuscript capitals survive both neutral copies. Rounded pen movement gives limited lyrical support. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| rural | 25/100 | medium | Rounded uncial shapes and distinctive manuscript capitals survive both neutral copies. Manuscript craft is only a weak countryside association. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| urban | 0/100 | high | Rounded uncial shapes and distinctive manuscript capitals survive both neutral copies. No affirmative metropolitan sign/street vocabulary. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
