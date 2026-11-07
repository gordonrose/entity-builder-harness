<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.font-personality.jetbrains-mono
version: 2
status: active
created_on: "2026-11-06"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record source-informed actual-specimen assessment and role limits for jetbrains-mono.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# jetbrains-mono — normal 400 assessment

## Collection review — 2026-11-06

Agent review: retain authored draft, Codex, 2026-11-06. State: reviewed. Human approval: none recorded.
This dated report records informed design judgment, not measured perception.
The editable owner is [font-personality.json](../../../../packages/design-system/01.tokens/01.foundation/font-personality.json).
See the [batch review](collection-review-2026-11-06.md) for scope and comparisons.

### Identity and context

Registered jetbrains-mono; package @fontsource-variable/jetbrains-mono 5.3.0; Latin, normal 400;
WOFF2 SHA-256 18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e. Rubric 1, brief 2; basis 32b5ade094e0dc5213327073dffb3fdf33df14466d7b585c2dee027bfd3bfe82.
Only the bundled default variation instance is assessed; other weights, italics,
scripts, optical settings and production tasks need their own checks. No synthetic face was requested.
English-reading SaaS users; provisional review context, not user research. General SaaS marketing and product text.
Routine SaaS headlines and labels use familiar proportional sans construction; compare Inter and DM Sans, not every industry or culture. This is an assumed design comparison, not a market survey.

### Primary source and observed construction

[Author description](https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/DESCRIPTION.en_us.html), reviewed 2026-11-06.
Primary-source summary: JetBrains describes a coding-oriented monospace with developer-focused glyph distinctions.


Visible observations, separate from source facts:

- Equal advances, tall lowercase and distinct numeral forms give a sustained code-like cadence.
- Role limitation: Reading is restricted to code or short technical passages; monospace expands prose and is not a universal UI default.
- Comparison: same-copy Inter and DM Sans establish the quiet category baseline; Cinzel, Orbitron, Kablammo and Limelight provide historical, engineered, playful and Deco contrasts.
- Second pass: alternative neutral copy preserves the principal construction; different word shapes and line breaks do not reverse the strong recommendations.

### Actual specimen evidence

Chromium 156.0.8078.4, viewport 1600×1200, device scale 1.
Both passes use brand 48px, banner 64px, heading 32px, reading 16px and interface 14px,
normal 400. All five computed font requests reported ready; page errors: none.
Pass 1 specimen 1216×664.1875px;
pass 2 specimen 1216×640.1875px.

- [Baseline capture](evidence/jetbrains-mono-pass-1.png), SHA-256 b3ee9e7f82653fc2a2a68fc37cf4f155cb253b2057c6738caa2acfcc5975039e.
- [Changed-copy capture](evidence/jetbrains-mono-pass-2.png), SHA-256 010fc7d2549dfd3fd882cd9f11b115a4bb53893c683bcf20f0101038505958b5.

Baseline copy is the unchanged font-personality-v1 specimen in the collection.
Changed brand: “Quiet Signals”; banner: “Build a brighter tomorrow.”;
heading: “Small details, clear decisions”; reading: “A calm morning brings new possibilities. Choose a project, review the details, and share the next step. Read the letters closely: minimum, rhythm, equality, and familiar words. Text needs to carry meaning without making a simple task harder.”;
interface: “Account / INV-204 / 9,876.54 / I l 1 O 0”. These are real captures, not approved visual baselines.

### Twelve independent endpoint judgments

Fit is the rubric's authored 0/25/50/75/100 index, not a probability or percentage of people.
Reasons below describe this face's contribution, not copy, colour or the whole page.

| Endpoint | Fit /100 | Assessor confidence | Reason | Caveat |
| --- | --- | --- | --- | --- |
| conventional | 50/100 | medium | Code-style lettering is familiar in technical parts of SaaS, not as the general headline norm. | Category comparison is the stated Inter/DM Sans SaaS assumption, not market-frequency research. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| disruptive | 50/100 | medium | Using the code cadence across marketing creates a marked role departure. | Category comparison is the stated Inter/DM Sans SaaS assumption, not market-frequency research. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| rational | 75/100 | medium | Consistent character cells and explicit identifiers support analytical organization; not a proof of rational persuasion. | Lettering can support a communication style; copy and product claims supply the actual persuasion. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| emotional | 25/100 | medium | The impersonal code cadence offers only a weak feeling-led accent. | Lettering can support a communication style; copy and product claims supply the actual persuasion. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| minimalist | 75/100 | high | Plain terminals and repeated cells keep the vocabulary restrained. | This judges the face, not page density, content quantity or weight alone. High assessor confidence reflects a clear, consistent cue or absence across both copies and named contrasts. |
| maximalist | 25/100 | medium | Spacing becomes conspicuous but does not create ornamental richness. | This judges the face, not page density, content quantity or weight alone. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| authoritative | 50/100 | medium | Precise upright identifiers support technical competence, not ceremonial authority. | This is a social-tone recommendation, not proof of status, accessibility or reader response. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| approachable | 25/100 | medium | The code-editor manner adds little informal invitation. | This is a social-tone recommendation, not proof of status, accessibility or reader response. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| historical | 25/100 | medium | Typewriter lineage is faint compared with Courier Prime's slab forms. | This describes recognizable vocabulary, not release date; retro-future cues may coexist. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| futuristic | 50/100 | medium | Engineered coding associations support a moderate tech-future voice rather than speculative display. | This describes recognizable vocabulary, not release date; retro-future cues may coexist. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| serious | 75/100 | medium | Purposeful technical precision gives a stronger serious contribution than ordinary friendly sans. | This judges affirmative composure or visible play, not merely absence of the other direction. Medium assessor confidence reflects contextual or mixed cues; the judgment is useful but not a uniquely defining signal. |
| playful | 0/100 | high | No visible comic or buoyant construction is present. | This judges affirmative composure or visible play, not merely absence of the other direction. High assessor confidence reflects a clear, consistent cue or absence across both copies and named contrasts. |

### Five separate role decisions

| Role | Decision | Observed use and conditions |
| --- | --- | --- |
| brand | supported | 48px normal 400: Equal advances, tall lowercase and distinct numeral forms give a sustained code-like cadence. The recorded brand copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| banner | supported | 64px normal 400: Equal advances, tall lowercase and distinct numeral forms give a sustained code-like cadence. The recorded banner copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |
| heading | restricted | 32px normal 400: Equal advances, tall lowercase and distinct numeral forms give a sustained code-like cadence. Reading is restricted to code or short technical passages; monospace expands prose and is not a universal UI default. |
| reading | restricted | 16px normal 400: Equal advances, tall lowercase and distinct numeral forms give a sustained code-like cadence. Reading is restricted to code or short technical passages; monospace expands prose and is not a universal UI default. |
| interface | supported | 14px normal 400: Equal advances, tall lowercase and distinct numeral forms give a sustained code-like cadence. The recorded interface copy is usable at this inspected size; this does not approve other sizes, emphasis or scripts. |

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
asset SHA-256 18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e. New basis SHA-256 cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016.
The audience, category, specimen copy, five role sizes and actual face are unchanged.
Both [baseline](evidence/jetbrains-mono-pass-1.png) and
[changed neutral copy](evidence/jetbrains-mono-pass-2.png) were reinspected.
Capture identities and original report text are preserved in the
[pre-migration collection](history/pre-nine-axis-2026-11-06.json) and
[report archive](history/pre-nine-axis-reports-2026-11-06.json).

Visible construction: Fixed-pitch letters have explicit terminals and code-oriented distinctions.
The source facts and author links recorded above remain the source context;
these new genre/setting interpretations are the assessor's recommendations.
Compare the [six endpoint reference review](genre-and-setting-reference-review-2026-11-06.md)
and [migration review](nine-axis-migration-2026-11-06.md).

| New endpoint | Fit /100 | Assessor confidence | Independent reason | Caveat |
| --- | --- | --- | --- | --- |
| fantasy | 0/100 | high | Fixed-pitch letters have explicit terminals and code-oriented distinctions. No manuscript world-building. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| sci-fi | 25/100 | medium | Fixed-pitch letters have explicit terminals and code-oriented distinctions. Instrument/code association is modest; monospacing is insufficient alone. | World is a narrative recommendation, not a copied Historical/Futuristic fit or a claim about the author's intended genre. Fantasy is not the CSS generic family. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |
| horror | 0/100 | high | Fixed-pitch letters have explicit terminals and code-oriented distinctions. No ominous distortion. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| romantic | 0/100 | high | Fixed-pitch letters have explicit terminals and code-oriented distinctions. Functional spacing supplies no lyrical intimacy. | Atmosphere is a particular narrative feeling, not a synonym for emotional, serious or playful. Copy, colour and composition can reinforce or contradict the face. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| rural | 0/100 | high | Fixed-pitch letters have explicit terminals and code-oriented distinctions. Typewritten/code texture is not countryside evidence. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. High assessor confidence describes a clear consistent construction or absence across both copies, not measured audience agreement. |
| urban | 25/100 | medium | Fixed-pitch letters have explicit terminals and code-oriented distinctions. Technical workplace tone offers only a weak city association. | Setting is a contextual environmental association, not geographic provenance or a universal cultural rule. Country-poster judgments use the stated American-West/Latin-marketing reference; handmade city signs are counterevidence to simple craft classification. The association is contextual or mixed; this confidence is the assessor's judgment, not statistical accuracy. |

No opposite score is a 100-minus calculation; no Historical/Futuristic score
was copied into Fantasy/Sci-fi. Low or zero completed fit is not unassessed.
The five retained role restrictions still override a strong display association.
The eighteen live judgments remain authored design fit, not probabilities,
scientific personality measurements or independent audience agreement.
