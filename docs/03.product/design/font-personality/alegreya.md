<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.alegreya
version: 2
status: active
created_on: "2026-11-06"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record source-informed actual-specimen assessment and role limits for alegreya.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# alegreya — normal 400 assessment

## Collection review — 2026-11-06

Agent review: retain authored draft, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered alegreya; package @fontsource-variable/alegreya 5.3.0; Latin, normal 400;
WOFF2 SHA-256 2431eca3ed8ed66e713cf7093d170d77a083a793a5f19a615506d63770abd973. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/alegreya/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: The author describes a literature-oriented family with varied dynamic rhythm and contemporary calligraphic references.


Visible observations, separate from source facts:

- Slightly irregular pen-derived serifs and lively word rhythm give paragraphs a narrative voice.
- Role limitation: Use a dedicated compact-control companion; no italic or black-weight personality is inferred from normal 400.
- Comparison: same-copy Inter and DM Sans establish the quiet category baseline; Cinzel, Orbitron, Kablammo and Limelight provide historical, engineered, playful and Deco contrasts.
- Second pass: alternative neutral copy preserves the principal construction; different word shapes and line breaks do not reverse the strong recommendations.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×640.1875px;
pass 2 specimen 1216×616.1875px.

- [Baseline capture](evidence/alegreya-pass-1.png), SHA-256 c6ac16e493f7dca00e248f8d2ddb3390c99b403d35112f750ba23b9f9fd6bd1f.
- [Changed-copy capture](evidence/alegreya-pass-2.png), SHA-256 e6849c884219a8856778f8aa1fbeced1445f6cc31ca92dcaf8b733b053168ff6.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 50/100 | medium | Recognizable literary serif grammar gives some conventionality beyond the exact baseline. | Category comparison is the stated Inter/DM Sans SaaS assumption, not market-frequency research. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| disruptive | 50/100 | medium | Noticeably varied pen-like rhythm provides a moderate category departure. | Category comparison is the stated Inter/DM Sans SaaS assumption, not market-frequency research. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| rational | 50/100 | medium | The sustained text scaffold supports explanation while active detail competes with strict neutrality. | Lettering can support a communication style; copy and product claims supply the actual persuasion. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| emotional | 75/100 | medium | Visible calligraphic rhythm strongly supports narrative feeling and identity. | Lettering can support a communication style; copy and product claims supply the actual persuasion. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| minimalist | 50/100 | high | The measured text scaffold provides some restraint despite lively detail. | This judges the face, not page density, content quantity or weight alone. High assessor confidence reflects a clear, consistent cue or absence across both copies and named contrasts. |
| maximalist | 50/100 | medium | Pen-derived shape variety gives moderate richness without layered display ornament. | This judges the face, not page density, content quantity or weight alone. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| authoritative | 50/100 | medium | Literary structure gives moderate standing rather than ceremonial distance. | This is a social-tone recommendation, not proof of status, accessibility or reader response. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| approachable | 50/100 | medium | Human rhythm and open curves provide moderate peer warmth. | This is a social-tone recommendation, not proof of status, accessibility or reader response. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| historical | 75/100 | high | Recognizable calligraphic book vocabulary strongly supports history. | This describes recognizable vocabulary, not release date; retro-future cues may coexist. High assessor confidence reflects a clear, consistent cue or absence across both copies and named contrasts. |
| futuristic | 0/100 | high | There is no speculative engineered construction. | This describes recognizable vocabulary, not release date; retro-future cues may coexist. High assessor confidence reflects a clear, consistent cue or absence across both copies and named contrasts. |
| serious | 50/100 | medium | Underlying upright reading rhythm gives moderate serious purpose. | This judges affirmative composure or visible play, not merely absence of the other direction. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| playful | 25/100 | medium | Lively details add mild play, not cartoon distortion. | This judges affirmative composure or visible play, not merely absence of the other direction. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | supported | 48px normal 400: Slightly irregular pen-derived serifs and lively word rhythm give paragraphs a narrative voice. The recorded brand copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| banner | supported | 64px normal 400: Slightly irregular pen-derived serifs and lively word rhythm give paragraphs a narrative voice. The recorded banner copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| heading | supported | 32px normal 400: Slightly irregular pen-derived serifs and lively word rhythm give paragraphs a narrative voice. The recorded heading copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| reading | supported | 16px normal 400: Slightly irregular pen-derived serifs and lively word rhythm give paragraphs a narrative voice. The recorded reading copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| interface | restricted | 14px normal 400: Slightly irregular pen-derived serifs and lively word rhythm give paragraphs a narrative voice. Use a dedicated compact-control companion; no italic or black-weight personality is inferred from normal 400. |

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
asset SHA-256 2431eca3ed8ed66e713cf7093d170d77a083a793a5f19a615506d63770abd973. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/alegreya-pass-1.png) and
[changed neutral copy](evidence/alegreya-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Lively calligraphic serifs and irregular turns add a clear literary cadence.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 50/100 | medium | Lively calligraphic serifs and irregular turns add a clear literary cadence. Distinctive bookish pen forms support a moderate story-world voice. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| sci-fi | 0/100 | high | Lively calligraphic serifs and irregular turns add a clear literary cadence. No fabricated-machine shapes. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| horror | 0/100 | high | Lively calligraphic serifs and irregular turns add a clear literary cadence. Lively rhythm lacks threat. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| romantic | 25/100 | medium | Lively calligraphic serifs and irregular turns add a clear literary cadence. Pen movement gives a slight lyrical accent. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| rural | 25/100 | medium | Lively calligraphic serifs and irregular turns add a clear literary cadence. A modest craft-book association, not countryside identity. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| urban | 25/100 | medium | Lively calligraphic serifs and irregular turns add a clear literary cadence. A weak literary/editorial association without city-sign specificity. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
