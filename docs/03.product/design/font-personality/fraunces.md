<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.fraunces
version: 2
status: active
created_on: "2026-11-06"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record source-informed actual-specimen assessment and role limits for fraunces.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# fraunces — normal 400 assessment

## Collection review — 2026-11-06

Agent review: retain authored draft, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered fraunces; package @fontsource-variable/fraunces 5.3.0; Latin, normal 400;
WOFF2 SHA-256 7f9d191d999336d3b9790afa72e1358e50a13b06d4f289341e92a311967a80f9. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: The author describes a soft, wonky old-style display design informed by early twentieth-century faces.


Visible observations, separate from source facts:

- Rounded serif joins, irregular curves and soft contrast make display words human and slightly eccentric.
- Role limitation: Reading is restricted to short passages at this default display instance; compact controls need a quieter companion.
- Comparison: same-copy Inter and DM Sans establish the quiet category baseline; Cinzel, Orbitron, Kablammo and Limelight provide historical, engineered, playful and Deco contrasts.
- Second pass: alternative neutral copy preserves the principal construction; different word shapes and line breaks do not reverse the strong recommendations.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×640.1875px;
pass 2 specimen 1216×616.1875px.

- [Baseline capture](evidence/fraunces-pass-1.png), SHA-256 a4e7f9f072c8023b98389c4c9e70442996af2f0c09a8edbd725e9a86b46fa247.
- [Changed-copy capture](evidence/fraunces-pass-2.png), SHA-256 57be93e847730f8e11133272fb3e03052f73c22098e977b2f5df1abdc951c759.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 50/100 | medium | Familiar serif grammar gives some continuity while soft eccentricities differ from the baseline. | Category comparison is the stated Inter/DM Sans SaaS assumption, not market-frequency research. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| disruptive | 50/100 | medium | Wonky shapes noticeably depart from the category without becoming a glyph puzzle. | Category comparison is the stated Inter/DM Sans SaaS assumption, not market-frequency research. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| rational | 25/100 | medium | Organic irregularity is a weak fit for strictly functional analytical delivery. | Lettering can support a communication style; copy and product claims supply the actual persuasion. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| emotional | 75/100 | medium | Soft calligraphic forms strongly support expressive identity and warmth. | Lettering can support a communication style; copy and product claims supply the actual persuasion. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| minimalist | 50/100 | high | Measured detail supplies some restraint, but the wonkiness remains noticeable. | This judges the face, not page density, content quantity or weight alone. High assessor confidence reflects a clear, consistent cue or absence across both copies and named contrasts. |
| maximalist | 50/100 | medium | Soft shape variation adds richness without abundant ornament. | This judges the face, not page density, content quantity or weight alone. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| authoritative | 50/100 | medium | Serif composure provides moderate standing rather than ceremonial distance. | This is a social-tone recommendation, not proof of status, accessibility or reader response. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| approachable | 50/100 | medium | Rounded eccentric curves make a plausible friendly editorial voice. | This is a social-tone recommendation, not proof of status, accessibility or reader response. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| historical | 75/100 | high | Old-style, early-twentieth-century display vocabulary strongly contributes history. | This describes recognizable vocabulary, not release date; retro-future cues may coexist. High assessor confidence reflects a clear, consistent cue or absence across both copies and named contrasts. |
| futuristic | 0/100 | high | No speculative engineered language appears. | This describes recognizable vocabulary, not release date; retro-future cues may coexist. High assessor confidence reflects a clear, consistent cue or absence across both copies and named contrasts. |
| serious | 50/100 | medium | Underlying upright forms give moderate composure. | This judges affirmative composure or visible play, not merely absence of the other direction. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| playful | 50/100 | medium | Wonky curves create genuine gentle play, below exaggerated cartoon faces. | This judges affirmative composure or visible play, not merely absence of the other direction. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | supported | 48px normal 400: Rounded serif joins, irregular curves and soft contrast make display words human and slightly eccentric. The recorded brand copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| banner | supported | 64px normal 400: Rounded serif joins, irregular curves and soft contrast make display words human and slightly eccentric. The recorded banner copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| heading | restricted | 32px normal 400: Rounded serif joins, irregular curves and soft contrast make display words human and slightly eccentric. Reading is restricted to short passages at this default display instance; compact controls need a quieter companion. |
| reading | restricted | 16px normal 400: Rounded serif joins, irregular curves and soft contrast make display words human and slightly eccentric. Reading is restricted to short passages at this default display instance; compact controls need a quieter companion. |
| interface | unsuitable | 14px normal 400: Rounded serif joins, irregular curves and soft contrast make display words human and slightly eccentric. Reading is restricted to short passages at this default display instance; compact controls need a quieter companion. |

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
asset SHA-256 7f9d191d999336d3b9790afa72e1358e50a13b06d4f289341e92a311967a80f9. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/fraunces-pass-1.png) and
[changed neutral copy](evidence/fraunces-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Soft asymmetric serif details and rounded terminals produce warm modulation.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 25/100 | medium | Soft asymmetric serif details and rounded terminals produce warm modulation. Quirky organic turns support a modest storybook voice. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| sci-fi | 0/100 | high | Soft asymmetric serif details and rounded terminals produce warm modulation. No fabricated instrument construction. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| horror | 0/100 | high | Soft asymmetric serif details and rounded terminals produce warm modulation. Soft distortion lacks menace. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| romantic | 50/100 | medium | Soft asymmetric serif details and rounded terminals produce warm modulation. Warm curving modulation offers moderate lyrical potential. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| rural | 25/100 | medium | Soft asymmetric serif details and rounded terminals produce warm modulation. A weak crafted accent without country provenance. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| urban | 25/100 | medium | Soft asymmetric serif details and rounded terminals produce warm modulation. A weak independent-shop/editorial route rather than city-sign anchor. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
