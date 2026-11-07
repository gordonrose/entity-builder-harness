<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.review.nine-axis-migration-2026-11-06
version: 1
status: active
created_on: "2026-11-06"
updated_on: "2026-11-06"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: report
purpose: Record the explicit nine-axis migration, retained judgments and separately reviewed genre and setting additions.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.font-personality-assessment
  path: .agentic/03.product/design/workflows/assess-font-personality.md
-->

# Nine-axis collection and preview migration — 2026-11-06

The live collection adds Fantasy / Sci-fi, Horror / Romantic and Rural / Urban
to the existing six questions. Its 240 families now have 4,320 independent
endpoint judgments and the same 1,200 role decisions. The preview has nineteen
reference directions, three treatments each: 57 closed provider selections.
No mixed/leaning recipe generator or assessment-based ranker is implemented.

## Versions and preserved history

Art-direction sources/generated metadata use v3/revision 3. Calibration sources
use v3/briefRevision 3. Personality uses v2/briefRevision 3 and unchanged rubric 1:
the five anchored fit values have not changed meaning. Old envelopes reject
rather than implicitly claiming eighteen-endpoint completeness.

- [Prior v1 collection](history/pre-nine-axis-2026-11-06.json) preserves all
  240 earlier records, including the old brief basis and original twelve matches.
- [Prior report texts](history/pre-nine-axis-reports-2026-11-06.json) preserve
  every report before the new dated section; no earlier disagreement is erased.
- [Prior brief and calibration](history/pre-nine-axis-brief-2026-11-06.json)
  preserve six original axis definitions, thirteen references and 39 recipes.
- The 480 canonical baseline/changed-copy PNGs, their hashes, exact inspected
  instances, sources, old twelve match objects and five role objects are retained.
  New paragraphs in each canonical family report explain the added judgments.

The original six axis objects remain exactly equal. Era still asks about temporal
and form vocabulary; the new World axis asks about narrative association.
No old Historical/Futuristic score is copied into Fantasy/Sci-fi. The new basis
is cc97e92c7d1f189b0c0bfbfdd888906c704304fc5c8e73ca04b88c5f2ded7016,
bound to validated brief 3 plus the unchanged context/specimen in that order.
This follows actual applicability review, not merely replacement of old hashes.

## Actual review method and limits

Codex reinspected both stored copy passes for every actual normal 400 face,
except native normal 700 UnifrakturCook: 480 hash-verified captures, arranged in
forty twelve-family boards. The original full-size five-role images remain the
evidence; the boards are comparison aids, not new independently loaded specimens.
No assets, variation defaults, specimen words, sizes or context changed. Existing
primary-source facts remain attributed in each report; genre interpretations
are the assessor's recommendations, not new author claims.

The [definition/reference review](genre-and-setting-reference-review-2026-11-06.md)
provides the named strong contrasts and counterexamples. Six new reasons per
font were individually authored after inspection, not assigned by a classifier,
name, serif/sans tag, geometry rule or previous score. Quiet companions may
legitimately have zero useful fit on all six new endpoints; unknown remains null.
Fit /100 and confidence are design judgments, not audience percentages or
scientific accuracy. No confidence quota or owner-expert confirmation is used.

Important distinctions retained in the decisions:

- Uncial Antiqua and MedievalSharp support lore through different constructions;
  not every historical serif becomes a fantasy anchor.
- Orbitron and Bruno Ace make fabricated systems visible; an ordinary geometric
  UI sans or monospace face does not become an extreme sci-fi font.
- Nosifer, Creepster and Eater carry different threatening damage; comic play,
  heavy weight and Gothic history alone do not establish extreme horror.
- Pinyon Script and Great Vibes carry flowing intimate display; casual notes
  and ordinary warm product text remain weaker romantic contributions.
- Rye's strong country-poster contribution is specifically American-West in this
  assumed Latin-marketing context, not universal countryside appearance.
  Sancreek remains a boundary with equally plausible urban poster uses.
- Bungee and Londrina Solid carry named city-sign/street vocabularies;
  handmade city signs contradict handmade-equals-rural classification.

## Eighteen new coordinated treatments

| Direction | Original reference | Alternate | Contrast |
| --- | --- | --- | --- |
| Fantasy | Uncial Antiqua / Alegreya | MedievalSharp / Literata | Almendra Display + SC / EB Garamond |
| Sci-fi | Orbitron / IBM Plex Sans | Bruno Ace / DM Sans | Zen Dots / Work Sans |
| Horror | Nosifer / Source Sans 3 | Creepster / IBM Plex Sans | Eater / Work Sans |
| Romantic | Pinyon Script / Lora | Parisienne / Spectral | Great Vibes / Crimson Pro |
| Rural | Rye / Lora | Sancreek + Rye / Literata | Fredericka the Great + Rye / EB Garamond |
| Urban | Bungee / Source Sans 3 | Londrina Solid / Work Sans | Sedgwick Ave Display / DM Sans |

The table abbreviates display/reading roles. The complete editable owner is
[calibration.json](../../../../packages/design-system/01.tokens/05.brand-profiles/art-direction/calibration.json):
every recipe also names its own heading/interface companion, actual native
weights, leading, zero tracking, rationale and cross-axis watch-out.
Decorative display never expands the closed reading/interface family sets.
Connected romantic scripts retain zero tracking and native normal 400 rather
than invented italics. Qualified Rural alternatives retain Rye as their country
banner anchor instead of pretending Sancreek or sketching proves countryside.

### Actual paired-composition review

All eighteen new treatments were captured in Chromium 156.0.8078.4 at
1440×1200, device scale 1, after the requested five native role faces were ready.
Computed family/weight/style matched each selected recipe. All observed WOFF2
responses were same-origin HTTP 200 and matched registered asset SHA-256 values.
Every treatment was also captured at 320px with 200% root text and RTL: no
document-level horizontal overflow and no page errors. These are inspection
captures, not accepted visual regression baselines or multilingual certification.

Codex inspected all eighteen display captures and the lower full-page specimens:
uncial, cut-stone and fine manuscript fantasy; three distinct fabricated-system
alphabets; dripping, crooked and bitten horror; three connected romantic scripts;
the qualified country-poster/craft route; and built, informal and brush/street
urban lettering. Ordinary paragraph/list/quote/code/caption/helper and h1–h6
companions remain separate and unclipped in those captures. The fine Almendra
and connected romantic faces remain short/large display choices, not product
reading defaults. This review is agent judgment, not required owner expertise.

| Direction | Original capture | Alternate capture | Contrast capture |
| --- | --- | --- | --- |
| Fantasy | [Uncial](evidence/nine-axis-fantasy.png) | [Cut stone](evidence/nine-axis-fantasy--alternate.png) | [Enchanted book](evidence/nine-axis-fantasy--contrast.png) |
| Sci-fi | [Instruments](evidence/nine-axis-sci-fi.png) | [Machine identity](evidence/nine-axis-sci-fi--alternate.png) | [Tubular systems](evidence/nine-axis-sci-fi--contrast.png) |
| Horror | [Drips](evidence/nine-axis-horror.png) | [Creature](evidence/nine-axis-horror--alternate.png) | [Bitten forms](evidence/nine-axis-horror--contrast.png) |
| Romantic | [Roundhand](evidence/nine-axis-romantic.png) | [Personal lyric](evidence/nine-axis-romantic--alternate.png) | [Invitation](evidence/nine-axis-romantic--contrast.png) |
| Rural | [Country poster](evidence/nine-axis-rural.png) | [Ornate sign](evidence/nine-axis-rural--alternate.png) | [Craft and country](evidence/nine-axis-rural--contrast.png) |
| Urban | [Built signs](evidence/nine-axis-urban.png) | [Street signs](evidence/nine-axis-urban--alternate.png) | [Brush and street](evidence/nine-axis-urban--contrast.png) |

The [capture manifest](nine-axis-pairing-captures-2026-11-06.json) retains actual
computed metrics, PNG hashes and observed response hashes. Full-page/narrow
captures and comparison aids remain in the task cache; the original canonical
font-assessment PNGs were not overwritten. The initial comparison-board helper
failed after saving all eighteen captures and the manifest; reviewing the saved
captures directly and using a fresh page per comparison board resolved that
presentation-helper problem without reclassifying a failed capture as successful.

## Verification and review status

Implementation, source transcription and paired-composition visual review are
complete. The resumed focused unit run passes all 44 cases; package-boundary
checks pass all five and preview TypeScript checks pass. Earlier package/type
compilation and Vite production build passed. The production build retains its
large lazy assessment-chunk warning: approximately 2.7MB / 220kB gzip; the warning
was not suppressed. Splitting individual assessment data is future performance
work, not an implemented improvement in this migration.

The first unit run passed 43/44: the new bridge-rejection fixture supplied an
extra key and therefore hit the existing safe key error before its intended
branch. The fixture was corrected to isolate that branch, not the validator
weakened; the complete resumed run passes. The WSL-interrupted browser attempt
finished only eight cases and is not a full-suite receipt.

The subsequent two-worker attempt completed 96 cases in unchanged reference/
pairing files before reaching the individual font checks. WSL memory pressure
(3.7GB RAM and nearly full swap alongside other local work) made per-font cases
slow and caused timeouts. Only this chat's identified processes were stopped.
The individual-table test now polls one complete DOM snapshot, preserving each
endpoint's fit, confidence, reason and native meter checks and adding exact
caveat/min/max/label checks. All 240 font cases are rerun after that test change;
only the 96 confirmed passes in unchanged files are excluded from the one-worker
continuation. Failed or interrupted cases are not counted as successful.
The continuation recorded passes for all 282 remaining cases, including all 240
eighteen-endpoint font inspections. Its process then exited 143 before printing
the runner summary, leaving an identified test-server process. This is not a
successful uninterrupted suite receipt. After verifying and stopping only that
chat-owned test server, the terminal delivery-failure/reload case was rerun:
1/1 passed with exit 0 and normal shutdown. The initial retry correctly refused
the occupied port; both retry logs remain in the task cache.

Current Playwright test discovery was reconciled against the two pass logs:
378 expected unique cases, 378 confirmed individual passes, zero missing and
zero unexpected. This is coverage across resumed runs, not one full-suite exit.
Task-local evidence is `browser-coverage.json`, `browser-resumed.log`,
`browser-single-worker.log` and `browser-terminal-confirmation-retry.log` under
`.cache/nine-axis-migration-2026-11-06/`. No unchanged full legacy 625-profile
matrix or full-repository CI run is claimed.

Generated freshness passes with zero outputs updated. Full artifact metadata
passes 1,722 artifacts; the scoped documentation check passes 2,726 relative
links across 254 files. One pre-existing trailing space in the Megrim report
was removed without changing its judgments; the raw historical report remains
preserved. The README/source review aligns current counts, legacy comparison
limits, source ownership and manual preview instructions rather than treating
valid links as proof of understandable explanations.

Prior 39 recipes and all 240 earlier match/role objects have preservation tests.
Font assets, exact pins, notices, grid and legacy 625-profile selection tables
remain unchanged. No commit, staging, push, new font installation or required
owner-expert vote occurred. Mechanical proof and agent visual review do not
establish audience accuracy or user acceptance.
