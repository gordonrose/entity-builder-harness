# Catalogue-backed palettes

Choose Orange, Playful and Mod to find three **named catalogue colours**, rather
than three unnamed computed HEX values. Keep the dominant pinned and change Mod
to Psychedelic to explore different companions. This module is an authoring
tool: it does not replace product colour recipes, apply production tokens, or
claim that a numerical score measures human feelings.

## Run it

The interactive generator and pair-first page were retired in favour of the
colour composer. The engines, data and CLI remain for reuse and reproducible
research; they no longer have a browser generator UI. See the
[retirement record](../../../../docs/03.product/design/retired-colour-tools/README.md)
for source snapshots and limitations. Open `/colour` in the design preview for
the replacement composer; `design:palettes:preview` now opens reference cards.

Descriptions of browser controls and historical browser results below document
the retired experiment, not controls available in the current app. Engine/API
behaviour remains implemented; no generator UI is loaded by current routes.

Individual commands:

```sh
npm run design:palettes:build
npm run design:palettes:check
npm run design:palettes:report
npm run design:palettes:generate -- '{"primaryCategory":"orange","feeling":"playful","eraSetting":"mod","seed":42}'
npm test --workspace @kanbien/colour-preview -- tests/palettes.spec.ts
```

The check command type-checks the engine, runs fixture and real-catalogue tests,
and compares a fresh index with the existing output without rewriting it. The
report prints real results, a fixed seed comparison and measured timings, not
fixtures. The browser command needs the repo's installed Chromium prerequisites.

## Owners and files

| File | Responsibility |
| --- | --- |
| [config.ts](config.ts) | Imports and validates the two versioned JSON files, exposes immutable `paletteRegistry`, `paletteRules`, `feelingIds`, `seasonalIds`, `directionById`, `paletteConfigFingerprint` and `fingerprint`. `validatePaletteConfiguration` checks counts, references, targets and rule ranges. `PaletteInputError` carries a fixed safe message/code and a closed reason. `FeelingId`, `SeasonalId`, `Direction`, `Term` and `SeasonalRule` describe these inputs. |
| [scoring.ts](scoring.ts) | `paletteColour` adapts the existing converter/classifiers once; `validatePaletteColour` checks required numeric inputs. `scoreColourFeeling`, `scorePaletteFeeling`, `scoreSeasonal`, `getEraTargets` and `scoreEra` work without catalogue data or React. `paletteFeatures`, `labOf` and `distanceSquared` expose the underlying calculations. `PaletteColour`, `Lab`, `Triple` and `EraTargets` describe features, coordinates, ordered triples and requested/realised references. Internal trusted helpers avoid repeat validation in the search loop. |
| [catalogue.ts](catalogue.ts) | `createPaletteIndex` groups unique HEXes, retains aliases, caches features/ten feeling scores and builds category buckets. `validatePaletteIndex` rejects incompatible versions and malformed/count-inconsistent assets. `stableColourId` preserves supplied IDs, otherwise uses `named:` plus the encoded exact name. `PaletteIndex`, `IndexedColour` and `PaletteAlias` describe the saved asset. |
| [generate.ts](generate.ts) | `createPaletteGenerator` validates/copies the index once, supplies `lookup`, `nearest` and `generatePalette`. `nearestColours` is bounded exact OKLab retrieval. `paletteRoles`, `PaletteRole`, `PaletteRequest`, `PaletteResult`, `PaletteSuccess` and `PaletteSwatch` describe requests and returned named roles. |
| [index.ts](index.ts) | Public `@kanbien/colour-catalogue/palettes` entry; forwards the APIs above, not the index data or Node file readers. |

The [profile registry](../../01.tokens/06.colour/palettes/palette-profile-registry.json)
owns 10 feelings, 8 independent occasions, 84 directions, 24 browse groups,
86 memberships, 24 starter flags, aliases, cues and provenance URLs. Starters
are discovery hints, never an eligibility restriction. The
[scoring rules](../../01.tokens/06.colour/palettes/palette-scoring-rules.json)
own numerical targets, seasonal variants, reference-hue policies and budgets.
Both explicitly remain **unvalidated**. Google Fonts contributes vocabulary,
not colour scores; cultural references are authored interpretations, not claims
about every community or historically sampled pigments.

[buildPaletteIndex.ts](../../02.resolvers/buildPaletteIndex.ts) reads the existing
enriched catalogue and validates every source record. It produces a separate
`01.tokens/generated/palette-index.json`, leaving source records, metadata and
order unchanged. It records that original order plus SHA-256 source and
implementation fingerprints; the browser-compatible config identity additionally
detects mismatched rules. Each unique HEX is converted/classified once per build.
The generated index retains the upstream repository/revision and complete MIT
licence notice from the source catalogue, including when downloaded separately.
Aliases choose the ASCII-smallest stable ID, never source order. Conflicting
alias categories/scores or names assigned to different HEXes reject the build.
After validation and serialization it atomically renames a same-directory
temporary file; unchanged output is not rewritten. An interrupted write cannot
replace a valid output with a partially written JSON file.

[paletteCli.ts](../../02.resolvers/paletteCli.ts) loads this index, not CSV or remote
data. The [preview worker](../../../../apps/colour-preview/src/pages/palette.worker.ts)
uses the same engine behind the [page](../../../../apps/colour-preview/src/pages/PaletteGeneratorPage.tsx).
It fetches the index once and performs search outside React rendering. Existing
colour/theme and named-colour browsing pages retain their own behaviour.

## One request through the engine

Illustrative caller code (not an additional repository file):

```ts
import {createPaletteGenerator, validatePaletteIndex} from '@kanbien/colour-catalogue/palettes';
const engine = createPaletteGenerator(validatePaletteIndex(downloadedJson));
const orange = engine.nearest('#E96925', 'orange');
if (!orange) throw new Error('No orange catalogue entry');
const result = engine.generatePalette({
  primaryCategory: 'orange', feeling: 'playful', eraSetting: 'mod',
  pinnedDominantId: orange.id, seed: 42,
});
```

In the current real dataset, `nearest` returns `named:Glazed%20Carrot`,
**Glazed Carrot**, exact HEX `#e9692c`. Request seed42 chooses Mod companions
Stonewashed Pink `#f4eee4` and Black Pearl `#1e272c`; changing only the era to
`psychedelicGigPosters` chooses Magenta Pink `#cc338b` and New Car `#214fc6`.
These are current-version examples, not hard-coded selections. Names/HEX casing
come from the catalogue. Primary category is an eligibility constraint even
when an era prefers a different dominant, such as Red + Ming porcelain.

Optional `secondaryCategory` and `tertiaryCategory` restrict the supporting
(`secondary`) and accent roles respectively. For example, Blue / Orange / White
searches only blue dominants, orange supporting colours and white accents. Omit
either field for Auto (unrestricted); the API rejects literal `"auto"`, null,
undefined-valued properties and unknown categories. Repeated categories are
allowed, but three distinct HEXes are still required. Filtering happens before
nearest retrieval and scoring; poor era/feeling fit never overrides a category.
The sidebar resets result history when categories change, retains a pinned
dominant for companion changes, and removes the pin when primary changes.
The separately labelled Mod/Psychedelic comparison uses its fixed Auto example.

Without a pin, up to eight distinct dominant HEXes are sampled without replacement
with weights `.05 + individual feeling fit` using versioned Mulberry32. Records,
aliases and ties are ASCII-sorted before any random choice. Seeds are uint32
integers, including zero. A pin must exist and belong to the chosen category.

For each dominant, complete companion target pairs come from the selected era,
occasion motifs and the existing harmony engine. Near-neutral reference companions
keep their original hue. Relative era rotation uses the chosen/reference dominant
hue difference; Ming porcelain, Babylonian brick and Greek red-figure retain
fixed reference hues. Undefined/weak dominant hue leaves targets unrotated.
Requested OKLCH and gamut-mapped realised targets are returned separately.

Harmony alternatives with an era must place **both** companion targets within
the configurable `.12` OKLab radius of their corresponding era reference.
This retrieval compatibility rule prevents an unrelated wheel alternative from
erasing the setting. Seasonal targets remain reachable independently, and their
potential conflict is exposed by separate achieved scores. No Mod/psychedelic
request or catalogue name receives a special-case branch.

For each target, exact linear nearest search retains 12 distinct catalogue HEXes
in OKLab. Complete pairs yield bounded ordered triples; repeated HEXes reject.
There are at most 8 dominants × 12 target pairs × 12² combinations initially.
If none survives exclusions/constraints, one retry uses 24 neighbours per role
(maximum 55,296 combinations). It never broadens any selected role category, relaxes
constraints or repeats an excluded triple. `no-match` means no viable candidate
in that bounded search; `exhausted` means viable candidates were all excluded.
Neither claims that every combination in the entire catalogue was searched.

`exclude` contains previous result `key` values (three uppercase HEXes separated
by `|`). Generate another increments the seed and supplies this visit's keys.
Use the same inputs, seed, exclusions, source and versions to reproduce a result.
Neither the UI nor the engine persists selections externally.

## What scores mean

Per-colour and relationship terms use the supplied plateau/linear-falloff rules.
The feeling score is 35% area-weighted individual fit plus 65% relationship fit;
display areas are 60/30/10. Intensity is `clamp(C/.25)`, not gamut-relative chroma.
Relative chroma is the existing metric, set to zero below `.02` chroma. This
palette-specific threshold is passed explicitly to harmony generation; existing
`.015` direction/harmony defaults are not globally changed.

Hue spread sums the three circular pair distances, each weighted by the weaker
intensity, and always divides by three. Weak/undefined hue contributes zero.
Seasonal category motifs use distinct swatches, the weakest group match per
assignment, and the best assignment across permutations. An “or” group takes
its highest category membership. Diwali and Holi use role/relationship terms;
Diwali specifically considers the accent, not an unordered warm swatch.

Era roles use `exp(-0.5 * squaredOKLabDistance / .12²)`, averaged equally across
all three roles. The final aggregate weights are feeling `.45`, era `.35`,
occasion `.20`, renormalised over supplied inputs. Returned catalogue swatches,
not ideal target colours, receive these scores. A high aggregate can coexist
with a weak occasion fit; the preview shows each component separately.

Candidates within `.12` of the best aggregate are sampled with
`exp((score-best)/.05)`. Sort order is aggregate descending, target squared
distance ascending, then ordered HEX key. Target proximity thus supplies a
documented tie-break even without era/occasion; it is not a hidden fourth score.

Explicit `constraints` name a `foreground`, `background` and `minimumRatio`
(1–21), using roles `dominant`, `secondary`, `accent`. Contrast is evaluated on
that exact returned pair. No constraints are implicit, and the decorative
60/30/10 preview does not promise accessible application text/background roles.

## Pair-first experiment

For a light neutral/charcoal base with an orange accent, three independent
descriptor matches are not enough: the base must work before adding orange.
[pair-recipes.v1.json](../../01.tokens/06.colour/palettes/pair-recipes.v1.json)
owns six experimental pair structures with light/dark OKLCH ranges, minimum
lightness gaps and hue-distance bounds. The orientation may be reversed; primary
always remains the user's primary category/pin. This is not a token migration or
a universal colour-harmony definition. Original feeling/era rules are unchanged.

[pair-first.ts](pair-first.ts) implements these public exports through `/palettes`:

- `pairRecipes`, `pairRecipeFingerprint`, `validatePairRecipes`: frozen versioned
  rules, deterministic identity and configuration checks.
- `assessPair(a,b,recipeId)`: returns eligibility and bounded structural strength.
  It requires the recipe's individual ranges, lightness gap and at least .18
  OKLab distance. Neither a third colour nor descriptor fit can rescue failure.
- `assessAccent(a,b,c)`: requires three distinct HEXes and .13 OKLab distance
  from each base colour, plus vivid-against-restrained, contrasting-hue or
  lightness-counterpoint behaviour. Vivid means base chromas<=.10, accent C>=.14 and .06 above BOTH base
  chromas; hue contrast requires C>=.10 and at least55degrees from every meaningful
  base hue; lightness counterpoint requires .20 lightness separation from both.
- `createPairFirstGenerator(index).generate(request)`: prepares private catalogue
  data and returns up to four separated base-pair alternatives. `PairFirstRequest`
  extends the original request with optional `includeAccent` (default true) and
  `recipe` (omit for all six). `PairFirstResult` reports status, palettes, eligible
  pair count and partial coverage. `PairFirstPalette` carries actual named
  swatches, inputs, recipe, scores and index/engine/rule identities.

Illustrative request, supplied by an API consumer:

```ts
const pairs = createPairFirstGenerator(index);
const result = pairs.generate({
  primaryCategory: 'blue', secondaryCategory: 'white',
  tertiaryCategory: 'orange', feeling: 'playful', seed: 42,
  includeAccent: true,
});
```

Category filtering occurs before retrieval. The catalogue is stratified into
lightness .1 / chroma .04 / hue30degree cells (low-chroma cells ignore hue).
Each cell retains its best individual feeling fit, ties by HEX. A stable seeded
shuffle retains at most96 primaries and256 companions per slot. Thus dense
catalogue clusters cannot flood the shortlist with neighbouring shades. This
bounded sampling can miss valid combinations; `no-match` is not an exhaustive
claim. A pin bypasses primary sampling, not category or recipe requirements.

Pairs pass recipe gates before ranking. Pair feeling uses the existing terms
with two real colours at2:1 area; pair era fit averages the first two existing
era targets. Pair rank is30% structural strength and70% descriptor fit
(Feeling/Era weights45:35 when both supplied). Up to12 perceptually separated
pairs per recipe reach accent selection. The final rank is75% pair rank and25%
accent stage. That stage is25% accent strength and75% descriptor fit: its feeling
term is60% the accent's own feeling fit and40% whole-palette feeling fit; era fit
uses the third reference target; occasion fit uses the actual triple. Available
descriptor weights remain45:35:20. Without an accent the rank is pair rank alone.
Returned `scores.era` remains pair-only, with `scores.accentEra` separate.
These are authored heuristics,
not calibrated aesthetic probabilities. Final sorting is rank, ordered HEX key,
then recipe ID; seed affects the candidate pool, not hidden random tie-breaking.

Alternatives must differ by at least .10 OKLab in at least one corresponding
base slot; changing only the accent does not count as a new alternative.
In the retired preview, pair strength, descriptor scores and provenance were collapsed.
The base is shown at2:1, with a separate small accent strip. All swatch labels
remain outside the colours; visual separation does not establish readable text
contrast. Caller-supplied contrast constraints are checked on the actual roles.

Two-colour output omits the accent entirely. Tertiary category is then inactive.
Occasion scoring currently requires three colours: the UI disables/clears it
when the accent is off; API requests combining pair-only output with an occasion
or accent contrast constraint reject explicitly. Compare with current generator
also requires the accent on and sends identical base settings/seed to both
engines. Pinning a result keeps its exact primary. Switching category/settings
clears history; Generate another excludes prior pair keys as well as triples.
Pair-first exclusions accept two- or three-HEX keys; the original API retains
its three-HEX contract. `exhausted` and partial results never relax requirements.

[Reference fixtures](../../tests/fixtures/pair-first-references.json) retain the
user's12 examples: eight development examples and four reserved regression
examples, plus the explicit seven-digit-white correction. These are preference
references, not objective labels or a blind test. Tests include collapsed
lightness, repeated accents, sparse pools, actual category restrictions, pinning,
deterministic replay, exclusions and pair diversity. Perceived quality remains
open for visual review; no accessibility certification or automatic product
adoption is implied.

## Existing generator proof and limits

[Engine tests](../../tests/palettes.test.ts) separate small synthetic fixtures from
real-catalogue generation and check reproducibility, alias handling, all IDs,
score ranges, fixed/relative/neutral hues, seasonal assignment, exclusions,
contrast and the pinned comparison. [Browser tests](../../../../apps/colour-preview/tests/palettes.spec.ts)
now exercise retained reference cards and substitution. Retired worker/sidebar
checks are preserved in the archive, not active regression coverage.
The executable owner is [check-palettes](../../../../scripts/03.product/design/check-palettes/script.sh),
under the [design workflow](../../../../.agentic/03.product/design/workflows/implement-design-system.md).

The initial real run contains 32,004 records and unique HEXes. The JSON index is
approximately 27.4 MB uncompressed; that startup transfer/parsing cost is separate
from warm request timings. The report command regenerates measurements on the
current machine. Future indexed nearest-neighbour dependencies are unnecessary
until measurement warrants them. Calibration, historical accuracy and perceived
colour-feeling fit remain unvalidated; fixture success and an accessibility scan
do not establish those claims or full accessibility conformance.

Observed in the constrained WSL environment: live development-page startup took
11–13 seconds, while some isolated cold browser runs hit their timing limits.
The existing named-colour return-to-colour-lab check also intermittently missed
its five-second visibility assertion. Failures and passing reruns are retained
in `.cache/catalogue-palettes-2026-11-11/`; this is not a claim that the whole
development-browser gate is consistently green. The final palette-specific
browser cases pass, with zero scanner violations/incomplete items in that state.
