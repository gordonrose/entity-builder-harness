<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.syne
version: 2
status: active
created_on: "2026-11-06"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record source-informed actual-specimen assessment and role limits for syne.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# syne — normal 400 assessment

## Collection review — 2026-11-06

Agent review: retain authored draft, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered syne; package @fontsource-variable/syne 5.3.0; Latin, normal 400;
WOFF2 SHA-256 68b623f0e45b905041b2edb9b2e4f563a505f13db1cd06b5f1946eb2e1f47048. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/syne/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: The author distinguishes an archetypal regular geometric face from increasingly radical heavier weights.


Visible observations, separate from source facts:

- At 400 the banner remains a light, largely ordinary geometric sans with a few unusual joins.
- Role limitation: Only regular 400 is rated; do not transfer this result to the radically expanded heavy instances.
- Comparison: same-copy Inter and DM Sans establish the quiet category baseline; Cinzel, Orbitron, Kablammo and Limelight provide historical, engineered, playful and Deco contrasts.
- Second pass: alternative neutral copy preserves the principal construction; different word shapes and line breaks do not reverse the strong recommendations.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×640.1875px;
pass 2 specimen 1216×616.1875px.

- [Baseline capture](evidence/syne-pass-1.png), SHA-256 5aea2bc6a0692c87cd9205f24747ee862687b4a6d36bc54d5b61a227ef2ae085.
- [Changed-copy capture](evidence/syne-pass-2.png), SHA-256 2cd8f6aa9b7dc51b5a2967bf8dd011eb7653081efa6123675abb4a166601adf2.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 75/100 | medium | The inspected regular face is close to the familiar category construction. | Category comparison is the stated Inter/DM Sans SaaS assumption, not market-frequency research. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| disruptive | 25/100 | medium | A few geometric quirks offer a weak departure; bold-family publicity is not this evidence. | Category comparison is the stated Inter/DM Sans SaaS assumption, not market-frequency research. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| rational | 50/100 | medium | Controlled regular forms support orderly delivery without a strongly technical cadence. | Lettering can support a communication style; copy and product claims supply the actual persuasion. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| emotional | 25/100 | medium | Subtle quirks provide a little personality rather than expressive gesture. | Lettering can support a communication style; copy and product claims supply the actual persuasion. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| minimalist | 75/100 | high | Light, clean geometry makes the inspected instance quiet. | This judges the face, not page density, content quantity or weight alone. High assessor confidence reflects a clear, consistent cue or absence across both copies and named contrasts. |
| maximalist | 25/100 | medium | The regular face does not display the family's extreme heavy-width spectacle. | This judges the face, not page density, content quantity or weight alone. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| authoritative | 50/100 | medium | Upright geometric poise supports moderate professionalism. | This is a social-tone recommendation, not proof of status, accessibility or reader response. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| approachable | 25/100 | medium | The spare geometry gives limited personal invitation. | This is a social-tone recommendation, not proof of status, accessibility or reader response. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| historical | 25/100 | medium | Some geometric-modernist echo is plausible but not a strong period reference. | This describes recognizable vocabulary, not release date; retro-future cues may coexist. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| futuristic | 25/100 | medium | Contemporary geometry alone supplies only a weak future accent. | This describes recognizable vocabulary, not release date; retro-future cues may coexist. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| serious | 50/100 | medium | Controlled upright rhythm supports moderate seriousness. | This judges affirmative composure or visible play, not merely absence of the other direction. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| playful | 25/100 | medium | Minor irregular details add mild wit, not a comic extreme. | This judges affirmative composure or visible play, not merely absence of the other direction. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | supported | 48px normal 400: At 400 the banner remains a light, largely ordinary geometric sans with a few unusual joins. The recorded brand copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| banner | supported | 64px normal 400: At 400 the banner remains a light, largely ordinary geometric sans with a few unusual joins. The recorded banner copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| heading | supported | 32px normal 400: At 400 the banner remains a light, largely ordinary geometric sans with a few unusual joins. The recorded heading copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| reading | supported | 16px normal 400: At 400 the banner remains a light, largely ordinary geometric sans with a few unusual joins. The recorded reading copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| interface | supported | 14px normal 400: At 400 the banner remains a light, largely ordinary geometric sans with a few unusual joins. The recorded interface copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |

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
This is the first reviewed record for this family.
An asset/instance, brief, audience/category or specimen change requires freshness review.
No audience study, owner vote, machine classifier or high-confidence quota is claimed.


## Nine-axis applicability and genre-setting review — 2026-11-06

Agent review: retain twelve earlier judgments and five role decisions; add six
independently authored endpoint judgments. Rubric 1 is unchanged; brief 3 adds
world, atmosphere and setting without editing the original six axis definitions.
Earlier tables above describe their dated v1/brief2 assessment, not missing new data.

Actual instance remains 400 normal, package 5.3.0,
asset SHA-256 68b623f0e45b905041b2edb9b2e4f563a505f13db1cd06b5f1946eb2e1f47048. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/syne-pass-1.png) and
[changed neutral copy](evidence/syne-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Low-contrast sans forms show quirky proportions without ornament.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 0/100 | high | Low-contrast sans forms show quirky proportions without ornament. Quirk alone is not a mythic vocabulary. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| sci-fi | 25/100 | medium | Low-contrast sans forms show quirky proportions without ornament. Unusual geometry gives only a slight engineered accent. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| horror | 0/100 | high | Low-contrast sans forms show quirky proportions without ornament. No visual threat. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| romantic | 0/100 | high | Low-contrast sans forms show quirky proportions without ornament. Distinctiveness is not lyrical intimacy. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| rural | 0/100 | high | Low-contrast sans forms show quirky proportions without ornament. No material country-sign cue. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| urban | 50/100 | medium | Low-contrast sans forms show quirky proportions without ornament. Unconventional grotesque rhythm supports arts/editorial metropolitan use. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
