<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.genre-and-setting-spectra-v1
version: 2
status: active
created_on: "2026-11-06"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: standard
purpose: Define three distinct genre and setting questions with observable cues, overlaps and contextual limits.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
- id: product.design.plan.brand-art-direction-v1
  path: .agentic/03.product/design/plans/implementation/brand-art-direction-v1.md
-->

# Genre and setting spectra

## Scope and implemented boundary

This standard defines Fantasy / Sci-fi, Horror / Romantic and Rural / Urban
in the nine-axis contract, now v4/brief 4 after
[identity-role retirement](marketing-typography.v1.md#current-boundary-identity-role-retirement-2026-11-06).
The
[nine-axis migration](../../../../docs/03.product/design/font-personality/nine-axis-migration-2026-11-06.md)
adds six separately authored judgments to each of240 families and eighteen new
coordinated treatments. The earlier v1 collection and twelve judgments per font
remain preserved in history; rubric 1 anchors are unchanged. The
[tracker](../plans/implementation/brand-art-direction-v1.md) records actual proof.

The [reference review](../../../../docs/03.product/design/font-personality/genre-and-setting-reference-review-2026-11-06.md)
records actual specimens, source facts, contrasts and limitations. Fonts illustrate
these definitions; they do not determine them. This is authored design direction,
not a universal taxonomy or measured audience response. Owner feedback can
change the intended brand direction; owner expertise is not an assessment gate.

These three axes add narrative and environmental associations to the existing
brand questions. All can later inform typography, imagery, colour, shape, layout
and motion. This document installs none of those future token values.

## Questions and identifiers

| Axis ID | Display label | Independent question |
| --- | --- | --- |
| world | Fantasy ↔ Sci-fi | Does the identity suggest mythic/magical storytelling or an imagined technological world? |
| atmosphere | Horror ↔ Romantic | Does the identity invite unsettling menace or lyrical intimacy and affection? |
| setting | Rural ↔ Urban | Does the identity evoke countryside vernacular/material craft or metropolitan signage and street/editorial culture? |

These identifiers are explicit new public v3 vocabulary. The endpoint ID fantasy
is scoped to art direction; it is not an instruction to select the CSS generic
font-family fantasy. Neither a font name nor its serif/sans category supplies a rating.

The ends are brief preferences, not exhaustive opposites. Gothic romance,
science-fantasy, rural technology and hand-painted city signs are possible.
Per-font endpoint fits remain independent; no complementary 100-minus calculation
or automatic cross-axis score copying is proposed. Both strong ends need a
specific explanation of the visible cues and context, not a versatility claim.

Neutral means neither end dominates this question. It does not force blandness,
erase the other axes, represent an unassessed font or prescribe 50/100 fit.

## World: Fantasy ↔ Sci-fi

### Fantasy endpoint — myth, magic and invented lore

The first impression should be an imagined story-world: a manuscript, enchanted
inscription, saga, spell or invented emblem. Typography can carry distinctive
uncial forms, cut-stone strokes, unusual manuscript capitals, woven/organic
construction or deliberate storybook ornament. One coherent construction should
be recognizable in the short banner, not hidden in a small caption.

References: Uncial Antiqua supplies a manuscript direction; MedievalSharp
supplies a cut-inscription direction. These are proposed fantasy readings of
visible historical constructions, not claims that their authors designed a magic
font. Neither is a complete definition of fantasy, which can also be contemporary,
playful, technological or culturally different from European medieval fiction.

Insufficient shortcuts: any serif, anything old, paper texture alone, naming a
product Castle, or copying an existing Historical score. Cinzel's monumental
classicism is a historical counterexample, not automatically an extreme fantasy face.

### Sci-fi endpoint — imagined technological systems

The first impression should suggest fabricated technology: a spacecraft marking,
machine identity, instrument system or speculative engineered alphabet. Typography
can use constructed square bowls, clipped joins, extended technical proportions,
tubular/logotype geometry or distinctive modular glyphs. The construction needs
to exceed an ordinary contemporary application sans.

References: Orbitron gives squared space-signage construction; Bruno Ace gives
wide machine-logo curves. Source context and visible features support different
routes, not automatic agreement on all other spectra. Retrofuturist technology
can also have a strong Historical contribution; futuristic is not a synonym for
Sci-fi and the two dimensions must remain separately reasoned.

Insufficient shortcuts: a new release, clean geometry, a monospace face, a font
named Space, a blue colour or a current enterprise interface. Inter is a quiet
comparison, not a weak spaceship font merely awaiting stronger copy.

### Five positions

| Position | Intended direction |
| --- | --- |
| fantasy | Make a mythic/magical story-world immediately visible in display construction. |
| leans-fantasy | Use one manuscript, inscriptional or organic-lore accent within a quieter identity. |
| neutral | Avoid making either mythic lore or technological world-building the identity's main signal. |
| leans-sci-fi | Use one distinctive engineered-world accent without turning all text into instruments. |
| sci-fi | Make speculative technology and an invented engineered system immediately visible. |

Era remains a temporal/form-vocabulary question. World is a narrative question.
The migration needs an explicit applicability review of the existing era wording
and judgments, because the current Futuristic description already mentions future
worlds. Shared observations are allowed; inherited numeric scores are not.

## Atmosphere: Horror ↔ Romantic

### Horror endpoint — unease, threat and unsettling distortion

The first impression should suggest dread or an intentionally unsettling genre
voice. Typography can carry recognizable drips, bitten edges, splintered strokes,
dangerously unstable contours or ominous distressed forms. A quiet psychological
horror treatment can instead use unnerving rhythm and spacing, but that broader
composition is not proved by a plain isolated font.

References: Nosifer is an overt dripping display anchor; Creepster supplies
cartoon-horror distortion. These do not establish that all horror is cartoonish,
maximalist or playful. The visible threat is the relevant contribution; plain
dark colour and the absence of friendliness are insufficient.

Insufficient shortcuts: blackletter alone, black/red colour, high weight,
seriousness, or any irregular cartoon. Kablammo illustrates graphic play without
the same threatening construction. A font called Metal is not horror evidence.

### Romantic endpoint — intimacy, tenderness and lyrical gesture

The first impression should invite affection, personal connection or sensual
lyricism. Typography can carry a flowing pen gesture, graceful linked rhythm,
delicate expressive contrast, embracing curves or invitation-like flourishes.
The effect can be celebratory/formal or conversational; refinement and high
status are not themselves romance.

References: Pinyon Script supplies a ceremonial roundhand direction; Parisienne
supplies a looser personal direction. Pinyon's author explicitly describes romance;
Parisienne's source describes casual advertising script. The latter's romantic
interpretation is the agent's recommendation, not an attributed author verdict.

Insufficient shortcuts: every connected script, anything emotional, pink colour,
gender stereotypes, or a generic elegant serif. Caveat's casual notes demonstrate
personal warmth without automatically becoming an extreme romantic reference.

### Five positions

| Proposed position | Intended direction |
| --- | --- |
| horror | Make menace, unease or genre-specific unsettling distortion unmistakable. |
| leans-horror | Introduce one controlled ominous or unsettling display cue without dominating every role. |
| neutral | Avoid making either dread or romantic intimacy the identity's dominant atmosphere. |
| leans-romantic | Introduce a lyrical or intimate display gesture without turning the identity into an invitation. |
| romantic | Make affectionate, intimate or sensually lyrical gesture immediately visible. |

Motivation asks whether persuasion leads with utility or feeling; atmosphere
asks which particular narrative feeling the visual voice suggests. Both horror
and romance can be emotional. A Gothic-romantic construction can support both
ends with explained cues; neither Gothic nor a script label settles the matter.

## Setting: Rural ↔ Urban

### Rural endpoint — countryside vernacular and material craft

The intended association is country signage, local making, agrarian or regional
vernacular and tactile material character. Typography can contribute visibly
hand-cut/sign-painted detail, country-poster construction or a named local craft
tradition. The cultural reference must be stated, rather than presenting one
region's lettering as the appearance of every countryside.

Rye is the lead reference for a specifically American-West/country-poster route:
its divided ornamental serifs and wood-type stance carry that association in this
assumed Latin-marketing context. It does not stand for universal Rural 100/100.
Sancreek is a boundary candidate, not an equally approved rural anchor: ornate
wood-poster lettering can also belong to urban theatre and advertising. The
current reference set is stronger for Western country display than for other
rural traditions. That limitation is explicit, not concealed with a forced match.

Insufficient shortcuts: old lettering, slabs, roughness, handwriting, green/brown
colour, presumed simplicity or any suggestion that rural means backward. Courier
Prime's typewriter construction does not establish countryside provenance.

### Urban endpoint — metropolitan signs and street/editorial culture

The intended association is a built city: commercial signage, dense streets,
public lettering, industrial structures or a specific metropolitan editorial
tradition. Typography can contribute compact heavy sign shapes, stacked-sign
logic, architectural modules or a recognizable hand-painted street vocabulary.
Urban can be handmade and warm; it need not mean neutral corporate minimalism.

References: Bungee supplies compact city-sign capitals; Londrina Solid supplies
rounded informal street lettering. The authors identify urban signage and
Sao Paulo street communication respectively. Only our actual horizontal regular
faces are inspected; Bungee's other orientations/layers and Londrina's Outline
variant do not inherit approval.

Insufficient shortcuts: sans-serif, modernism, polish, density alone or a family
named Urbanist. Neither generic geometry nor a font name proves a city reference.

### Five positions

| Proposed position | Intended direction |
| --- | --- |
| rural | Make a named country/craft vernacular the dominant display association. |
| leans-rural | Introduce a limited regionally grounded material/country-lettering accent. |
| neutral | Avoid making countryside or city provenance the dominant identity signal. |
| leans-urban | Introduce a limited city-sign, street or metropolitan-editorial accent. |
| urban | Make a named metropolitan sign/street/editorial vocabulary immediately visible. |

Setting is environmental association, not actual customer location, sophistication,
income or technological capability. Hand-painted city lettering is positive
counterevidence to any simplistic handmade-equals-rural classifier.

## One identity, different usage roles

The current [role policy](brand-art-direction.v1.md#usage-constraints-one-personality-different-expression)
remains the boundary. Extreme signals may be concentrated in short banner
copy. A strong direction fit never overrides an unsuitable reading/interface
decision. Fine connected scripts, dripping forms and intricate country lettering
need their existing short/large restrictions; unsupported faces are not synthesized.

Ordinary headings, long marketing prose, product paragraphs, labels, numbers,
errors and navigation retain hierarchy, recognizability and task meaning. Horror
must not make an error message illegible; romance must not make a field label
ambiguous. Candidate display references are not reviewed coordinated pairings.

## Later subset interpretation, not installed values

| Direction | Possible later material/image/shape cue | Boundary |
| --- | --- | --- |
| Fantasy | Invented emblems, lore-like illustration, organic or inscriptional motifs. | Historical costume is only one route; do not force all fantasy into medieval Europe. |
| Sci-fi | Manufactured modules, instrumentation and speculative systems. | Preserve the shared 24-track structure; do not replace usability with fictional controls. |
| Horror | Visual tension, disturbed edges or ominous negative space. | Preserve information, focus and reduced-motion needs; no forced gore or startling motion. |
| Romantic | Flowing relationships, lyrical imagery and softer visual cadence. | No gender coding, low-contrast reading defaults or compulsory ornament. |
| Rural | Named local materials, craft processes and country vernacular. | No geographic universality or claims that handmade means rural. |
| Urban | Named city-sign systems, architecture or street/editorial references. | No assumption that all city design is hard, futuristic or corporate. |

These are vocabulary examples. No palettes, corner values, animation durations
or automatic cross-subset mappings have been created or validated here.

## Version and implementation boundary

The implemented revision has nine axes, 45 position definitions, eighteen
endpoint fits per family and nineteen single-extreme reference directions including
neutral. The migration adds 1,440 judgments to the 240-family collection, reaching 4,320.
It does not imply an authored catalogue of all 1,953,125 five-position combinations.
Three choices per reference are supplied by eighteen additional explicitly
authored coordinated treatments, not automatic duplication of old pairings.

The tracker owns the implementation checklist. Its migration inventory covers:

- Explicit art-direction v3/revision 3 sources, closed types/validators, nineteen
  references and a deliberate sample-state rule for the three added axes.
- A versioned assessment contract and brief binding for eighteen endpoints;
  preserved v1 snapshots/evidence and documented applicability review of retained
  judgments. Changing only basisSha256 is not a freshness review.
- Draft/unknown coverage during authoring, distinct from zero fit, with no false
  claim that old twelve-endpoint reviewed records already cover eighteen.
- Generated metadata/CSS/provider/preview consumers and focused migration tests;
  the existing 39 selections and separate legacy four-axis engine stay compatible.

The migration report records the new schemas, public IDs, provider scopes and
controls, along with actual review and test evidence. The practical assessment
workflow remains responsible for existing and future face inspections.
