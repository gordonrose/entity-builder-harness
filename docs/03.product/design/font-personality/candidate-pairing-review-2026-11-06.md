<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.candidate-pairing-breadth-2026-11-06
version: 1
status: active
created_on: "2026-11-06"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record assessment-based candidate selection and the review of broader coordinated typography choices.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# Candidate selection and pairing breadth — 2026-11-06

The catalogue was broader than the preview: 240 assessed families, 57 recipes,
75 used families and 165 unused. The authorized slice connects the current
ratings to a single-endpoint candidate query and adds 38 explicitly authored
combinations. There are now 95 recipes using 160 families; 80 remain unpaired,
not rejected. No existing assessment, source, face, licence or legacy profile
is changed and no new font dependency is needed to obtain this expansion.
The user permits additional fonts where a genuine gap is identified; this is
permission, not a quota or a reason to skip the unused assessed collection.

## Selection and compatibility

The [public query](../../../../packages/design-system/06.patterns/typography/fontCandidates.ts)
filters the validated generated collection by reviewed exact native instance,
evaluated role and requested authored endpoint fit. It sorts fit descending
and font ID ascending. Confidence is shown separately. All seventeen secondary
scores/reasons/caveats remain available; strong opposite associations are not
silently subtracted or labelled neutral. Null fit is never zero. Invalid requests
have a fixed safe error; empty results do not relax the constraints.

Supported roles are the default. Explicit short-large display mode may expose
restricted brand/banner candidates with their conditions. It cannot admit
restricted functional text. New authored recipes have the same exact-instance
boundary; restricted display additionally declares usage:short-large-display.
Individual suitability does not establish pairing compatibility or legibility
at every responsive size, language or weight/style.

Calibration v4 permits 2..7 alternatives per reference; current data adds two
beside each original/alternate/contrast trio. The
[previous v3 source](history/pre-candidate-pairings-2026-11-06.json) is preserved.
All 57 prior IDs, source recipes and resolved metrics are checked by preservation
tests. Their old curated capability approvals are compatibility, not newly
claimed assessment evidence. The legacy 625-profile engine remains unchanged.

The candidate view offers role/endpoint/minimum-fit controls, optional conditioned
display, cross-axis explanations, isolated-font links and existing paired-use
links. It does not synthesize pairings or mixed profiles. The results list uses
system text rather than downloading 240 specimen fonts at once.

## Authored differences to inspect

Each new source record supplies individual rationale and watch-outs. Examples:

- Rational has Plex Mono/Serif technical rhythm versus Newsreader editorial
  explanation, rather than two ordinary UI sans substitutions.
- Historical contrasts Limelight/Old Standard TT's Deco/editorial route with
  Gravitas One/Vast Shadow/Arvo's dimensional poster route.
- Playful adds curling storybook confection and a visibly pixel-game route.
- Romantic adds connected brush invitation and a non-script lyrical serif route.
- Functional companions now include Onest, Figtree, Newsreader, Source Serif 4,
  Cardo, Exo 2, Sora, Noto Serif, Arvo, Domine and other assessed native instances,
  rather than repeating the old eight interface families across most choices.
- Rural remains a real collection limit: Rye is the only current 75/100 rural
  anchor; Bevan/Amatic SC are explicitly 50/100 supporting contributions, not
  promoted extremes. Both new options retain Rye and qualify the American-West
  country-poster context. Different companions do not manufacture new evidence.

## Actual paired review and verification

All 38 new combinations were captured in Chromium 156.0.8078.4 at 1440×1200
after the five requested native role faces were ready. Actual computed primary
family/weight/style matched each recipe. Observed same-origin WOFF2 bodies match
the registered face SHA-256 values; 101 distinct delivered face hashes appear
across these compositions. Every choice also passed 320px / RTL / 200% root-text
containment and had no page errors. The
[capture manifest](candidate-pairing-captures-2026-11-06.json) binds each canonical
PNG, computed metrics, responses, full-page/narrow capture paths and hashes.

Codex inspected all 38 display and lower functional compositions through thirteen
display and thirteen functional comparison boards made from those unchanged
actual images. The contrasts include handwritten versus rounded welcome;
fractured-machine versus wet-paint disruption; Deco versus dimensional poster;
pixel game versus curling storybook; technical mono/serif versus editorial
reading; brush versus lyrical serif romance; fabricated instrument alphabets;
and stencilled versus composed literary seriousness. Paragraphs, lists, quote,
code, caption/helper and heading hierarchy remain separate from decorative
display. Fine connected/script/manuscript details retain short-large conditions;
their supported presentation does not approve small text or all responsive sizes.

The two Rural additions deliberately retain Rye, with different slab/hand-lettered
identity and Arvo/Domine reading companions. They expand compositions, not the
number of independently strong rural anchors. Other directions legitimately
share secondary cues; no coverage quota changes stored fit or confidence.

Focused results: 34/34 unique unit cases pass, with the six query cases also
rerun after a test-only tuple inference correction. Package and preview types,
package compilation, preview production build and all five boundary cases pass.
Generated freshness reports zero output updates after the generator's intended
three calibration outputs changed. The corrected focused browser run passes
77/77, plus a separate retained-alternative/reset case passes 1/1: 78 unique
browser cases in two clean runs. No unchanged 240-family browser loop, full
625-profile matrix or full-repository CI result is claimed.

The earlier browser attempt failed on implicit filter-label matching and a test
assuming Bungee Inline was paired in the banner rather than brand role. Explicit
label associations and the correct role-specific test fixed those causes; the
attempt and its interruption remain recorded. The new tests retain actual-role,
asset-hash and containment assertions. The initial proposed recipe draft also
identified thirteen restricted display roles: explicit conditioned display was
added to the approved contract and preview rather than rewriting their ratings.
Restricted functional text remains excluded.

The production build retains its large lazy assessment-data chunk warning,
approximately 2.7MB / 218kB gzip. No suppression or new dependency installation.
Existing assessment/capture/report identities remain unchanged. These inspection
images are review evidence, not accepted baselines, audience measurements or
owner-expert sign-off. No staging, commit, push or deployment occurred.

## New paired capture index

Each link is the actual desktop capture. Full/narrow counterparts and delivery
proof are bound in the manifest above; these are not accepted visual baselines.

| Direction | Additional route A | Additional route B |
| --- | --- | --- |
| neutral | [Humanist text baseline](evidence/candidate-neutral--text-baseline.png) | [Quiet editorial baseline](evidence/candidate-neutral--editorial-baseline.png) |
| conventional | [Familiar humanist product](evidence/candidate-conventional--humanist-product.png) | [Established editorial grammar](evidence/candidate-conventional--established-editorial.png) |
| disruptive | [Fractured machine poster](evidence/candidate-disruptive--fractured-machine.png) | [Counterculture poster](evidence/candidate-disruptive--counterculture-poster.png) |
| rational | [Technical editorial system](evidence/candidate-rational--technical-editorial.png) | [Evidence-led editorial reading](evidence/candidate-rational--evidence-led-reading.png) |
| emotional | [Ornamental warmth](evidence/candidate-emotional--ornamental-warmth.png) | [Personal flourish](evidence/candidate-emotional--personal-flourish.png) |
| minimalist | [Compressed reduction](evidence/candidate-minimalist--compressed-reduction.png) | [Inscriptional restraint](evidence/candidate-minimalist--inscriptional-restraint.png) |
| maximalist | [Illuminated poster](evidence/candidate-maximalist--illuminated-poster.png) | [Outlined sculpture](evidence/candidate-maximalist--outlined-sculpture.png) |
| authoritative | [Editorial stature](evidence/candidate-authoritative--editorial-stature.png) | [Inscribed literary voice](evidence/candidate-authoritative--inscribed-literary.png) |
| approachable | [Handwritten welcome](evidence/candidate-approachable--handwritten-welcome.png) | [Rounded conversation](evidence/candidate-approachable--rounded-conversation.png) |
| historical | [Deco editorial](evidence/candidate-historical--deco-editorial.png) | [Dimensional poster](evidence/candidate-historical--dimensional-poster.png) |
| futuristic | [Extended systems](evidence/candidate-futuristic--extended-systems.png) | [Corrupted terminal](evidence/candidate-futuristic--corrupted-terminal.png) |
| serious | [Stencilled purpose](evidence/candidate-serious--stencilled-purpose.png) | [Composed literature](evidence/candidate-serious--composed-literature.png) |
| playful | [Storybook confection](evidence/candidate-playful--storybook-confection.png) | [Pixel game](evidence/candidate-playful--pixel-game.png) |
| fantasy | [Dark manuscript](evidence/candidate-fantasy--dark-manuscript.png) | [Enchanted illustration](evidence/candidate-fantasy--enchanted-illustration.png) |
| sci-fi | [Orbital architecture](evidence/candidate-sci-fi--orbital-architecture.png) | [Flight control](evidence/candidate-sci-fi--flight-control.png) |
| horror | [Shredded poster](evidence/candidate-horror--shredded-poster.png) | [Witching paint](evidence/candidate-horror--witching-paint.png) |
| romantic | [Brushed invitation](evidence/candidate-romantic--brushed-invitation.png) | [Lyrical serif](evidence/candidate-romantic--lyrical-serif.png) |
| rural | [Country slab and book text](evidence/candidate-rural--country-slab.png) | [Workshop letter](evidence/candidate-rural--workshop-letter.png) |
| urban | [Layered city sign](evidence/candidate-urban--layered-city-sign.png) | [Drawn street print](evidence/candidate-urban--drawn-street-print.png) |
