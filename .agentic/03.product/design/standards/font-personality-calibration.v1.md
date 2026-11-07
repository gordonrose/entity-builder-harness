<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.font-personality-calibration-v1
version: 4
status: active
created_on: "2026-11-05"
updated_on: "2026-11-07"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, frontend, architecture]
kind: standard
purpose: Support practical font recommendations without requiring empirical model calibration or owner expertise.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# Practical font recommendation method

## Purpose

Make the judgment behind “suggest a futuristic font” consistent and reusable:
use typographic knowledge, the actual font, primary descriptions and explicit
comparisons. The agent supplies that design judgment. The product owner is not
required to act as a typography expert or approve the validity of every rating.

The [rubric](font-personality-assessment.v1.md) owns eighteen independent endpoint
judgments, five score anchors and four role decisions. The
[art-direction contract](brand-art-direction.v1.md)
owns what each axis means; the [workflow](../workflows/assess-font-personality.md)
owns the steps. This historical calibration-method path is retained for existing
links. Empirical model/perception calibration is not the active recommendation
method and is not a prerequisite for ordinary assessment.

## What supports a recommendation

Use these complementary inputs, not a numerical evidence-count formula:

- Typographic knowledge: recognized constructions, historical vocabularies,
  genre conventions, type roles and established design uses.
- Actual specimens: proportions, terminals, contrast, spacing, rhythm, ornament,
  silhouette, numerals and behavior at the intended size.
- Primary descriptions: documented author intentions, origins and uses, with
  URL/review date. Attribute claims rather than presenting marketing copy as
  independent audience evidence.
- Comparisons: recognizable strong, weak and boundary candidates, held to the
  same copy/context. Explain why the chosen face contributes more or less.
- Counterevidence: mixed cues, alternate readings and unsuitable roles.

None needs to independently prove every spectrum adjective. A source that does
not say “approachable” does not prevent an informed approachable assessment.
Equally, a futuristic source description does not automatically establish
rationality or forbid historical references.

## Keep the nine questions distinct

| Axis | Reason from visible contribution and intended use | Avoid the shortcut |
| --- | --- | --- |
| Conventional / disruptive | Compare familiar category grammar with departures in construction, proportion or rhythm. Name the assumed category examples. | Historical equals conventional; unusual equals universally disruptive. |
| Rational / emotional | Consider controlled, systematic presentation versus gesture/expression supporting identity and feeling. Explain the contribution to the intended copy. | Angular equals rational; handwriting proves emotional persuasion. |
| Minimalist / maximalist | Consider restrained form vocabulary versus conspicuous ornament, variation or graphic spectacle. | Weight, character count or page density alone decides the answer. |
| Authoritative / approachable | Consider composed/formal distance versus informal, welcoming peer-level character. | Formal proves authority; legible proves approachable; approachable means accessibility compliant. |
| Historical / futuristic | Recognize period-derived vocabulary versus speculative/science-fiction construction; explain retro-futurist overlap where present. | Old release date proves historical; new release date proves futuristic. |
| Serious / playful | Look for affirmative purposeful/solemn composure versus comic distortion, bounce or graphic humor. | Non-cartoon means strongly serious; friendly means extremely playful. |
| Fantasy / sci-fi | Distinct lore-bearing manuscript/inscription forms versus fabricated-machine alphabets; explain science-fantasy and retrofuture overlaps. | Copy era scores or treat all old/geometric letters as genre anchors. |
| Horror / romantic | Threatening damage/unstable contours versus flowing intimate gesture; explain Gothic romance when relevant. | Heavy equals horror; every script or emotional face equals romance. |
| Rural / urban | Name country/material or metropolitan sign/street/editorial references and cultural limits. | Handmade means rural, geometric means urban, or a family name supplies provenance. |

Category baselines may be explicitly assumed typographic comparisons for this
design task; a market-frequency survey is not required. Do not describe an
assumed baseline as a measured market fact. Render the actual font rather than
assigning scores from its name, popularity or serif/sans category alone.

## Fit and confidence

Use the rubric's independent 0/25/50/75/100 judgments as an authored suitability
index, displayed as /100. Never present it as the percentage of people who would
agree or a probability. Both ends can be weak; a retro-futurist face can contribute
to both with an explanation. Missing remains unknown, never an automatic zero.

Confidence is the assessor's low/medium/high judgment about the recommendation,
not a calibrated accuracy estimate. Justify it with cue clarity, comparative
consistency, context and material counterevidence. Strong recognizable cues may
support high assessor confidence without a participant study. Mixed cues or
limited inspected contexts can justify medium/low confidence. Do not promote
all existing records, count sources as independent votes, or aim at a quota.

Keep the existing record/evidence freshness checks. No model similarity score,
geometry threshold, exact source-response hash or owner vote is needed to make
a recommendation. Geometry is optional descriptive tooling; measurements do
not automatically become spectrum scores.

## Useful recommendation checks

A clear brief should yield defensible candidates and exclude poor-role choices.
Compare the proposed shortlist, not just isolated claims:

- Does a futuristic banner choice visibly carry speculative-world character,
  rather than being an ordinary sans selected merely because it is modern?
- Does an extreme playful banner visibly carry the requested graphic play,
  while its reading/interface companion remains usable?
- Can the agent explain relevant differences and conflicting axes without
  giving every candidate the same bland rationale?
- Does the assessment remain coherent under alternative neutral copy and the
  actual intended sizes? If not, narrow the recommendation.
- Are every requested weight/style, glyph and role actually supported?

These are repeatable design-review questions, not a claim of independent
perception validation. Owner feedback is optional product direction, not expert
confirmation or a required success gate.

## Reports, sources and future work

Write one concise report using the existing template, with actual sources,
specimens, all eighteen reasons/caveats and four role decisions. Preserve revisions.
Do not require a research-admission packet or eighteen repeated statistical
evaluation sections for a normal font assessment.

The [research audit](../../../../docs/03.product/design/font-personality/calibration-evidence-audit.md)
and [failed prototype result](../../../../docs/03.product/design/font-personality/font-matcher-first-run.v1.json)
remain historical findings, not active scoring machinery or endorsement of
their baseline. Frozen data is retained under retired-research beside the result.
The anonymous-comparison page is removed from the preview. Its frozen protocol
and session helpers remain for legacy data, not as required assessment inputs
or independent evidence merely because someone used the old tool.

If a future task explicitly seeks measured audience accuracy or scientific
probabilities, it needs a separate approved protocol, applicable licensed data
and independent evaluation. Do not claim those results from the current authored
collection. Conversely, their absence is not a blocker for informed design
recommendations.

This method applies to existing and future families. A later runtime ranker must
be implemented separately using the stored assessments and explicit role/conflict/
unknown handling. It is not implemented by this cleanup, and a font assessment
does not automatically establish a colour, spacing or motion mapping.
