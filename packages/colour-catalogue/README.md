# Colour catalogue

Catalogue UI restored (2026-11-22): `apps/design-system-authoring/frontend` again hosts the
catalogue pages through `products/design-system-catalogue/frontend`. Start with
`npm run design:dev`. The brochure remains removed; shared APIs/data are unchanged.

Given a HEX value such as `#EB7E00`, this package can classify its colour qualities
and supply candidates for palette experiments. It owns the named-colour dataset,
classification rules and palette-generation logic independently of font/layout
authoring. It does not render pages or select a product's design system.

## Files and public entry points

- `01.tokens/06.colour/named/`: pinned source CSV, attribution and original MIT licence.
- `01.tokens/06.colour/palettes/`: authored palette profiles, scoring rules and pair recipes.
- `01.tokens/generated/`: the complete enriched catalogue, compact browser index and palette index. Update these only through their generators.
- `colour/`: pure classifiers; `@kanbien/colour-catalogue` exports their validators, configuration and types from `colour/index.ts`.
- `colour/palettes/`: generation, ranking and pair-first experiments. The public `@kanbien/colour-catalogue/palettes` API is explained in its [guide](colour/palettes/README.md).
- `02.resolvers/`: Node-only source readers, category assessment/reporting, generators and CLI. Browser entries do not import these.
- `tests/`: existing classification, source-integrity and palette tests with labelled/reference fixtures.
- `package.json` and `tsconfig*.json`: workspace exports, build and focused type-check configuration.

For example, a caller imports `classifyColour` from `@kanbien/colour-catalogue`
and passes `'#EB7E00'`. The classifier uses shared design-system colour metrics,
then returns independent membership scores; this colour has warm=1 and vivid=1.
Those are authored heuristic strengths, not probabilities or proof of beauty.
Malformed colour inputs reject through the existing colour input error contract.

The three JSON exports (`/named-colours.json`, `/named-colours-index.json`,
`/palette-index.json`) expose data separately so browser callers can load it on
demand rather than importing the full dataset with the functions.

## Commands and consumers

From the repository root, `npm run colour:catalogue:build` emits the public JS
and types. Data/CLI `design:named-colours:*` and retained `design:palettes:*`
commands target this package. The catalogue browser UI is restored; start it with `npm run design:dev`. `npm test --workspace @kanbien/colour-catalogue` runs its unit tests.

`design-catalogue` retains its direction/theme recipes and product compiler; its
old colour classification/palette exports delegate here for compatibility.
Shared conversion, harmony maths and applied design-system roles remain in
`design-system`. The colour catalogue must not depend on design-catalogue,
products or apps. The [ownership check](../../scripts/03.product/design/ownership/check.mjs)
enforces this direction. No font data or palette algorithms changed in the split.

Composer candidate suggestions remain implemented in [colour/composer.ts](colour/composer.ts).
Its applied-role API is a compatibility re-export of the pure shared design-system
colour runtime, so production-style article consumers do not need this catalogue.

## Named-colour reference collection

To look up a colour such as Red, use the named-colour reference collection. It
contains every name and unchanged HEX value from the pinned MIT-licensed
[Color Names](https://github.com/meodai/color-names) snapshot:32,004 records. This
is reference data for authoring, not an approved design palette, a spectra score
or an automatic input to product designs. Nothing was copied from Colorguide.

The source folder [named/](01.tokens/06.colour/named/) contains three direct files:
[colornames.csv](01.tokens/06.colour/named/colornames.csv) is the upstream snapshot,
[LICENSE](01.tokens/06.colour/named/LICENSE) is its original MIT licence, and
[source.json](01.tokens/06.colour/named/source.json) pins the upstream revision,
retrieval date, expected record count and SHA-256 hashes of both files. Preserve
the licence when redistributing the data. Updates are explicit reviewed snapshot
changes; generation and browser use never contact GitHub.

[buildNamedColours.ts](02.resolvers/buildNamedColours.ts) implements
parseNamedColourCsv(text), namedColourSource() and buildNamedColours(mode). The
parser handles quoted commas/doubled quotes and rejects broken quotations. Source
validation checks the two hashes, closed provenance, CSV header/row shape and
expected count. Every record passes HEX/name/category and uniqueness validation
before any generated output is written. Names are unique; HEX aliases are allowed
and receive identical calculated metadata. The upstream “good name” marker is not
an admission filter: all rows are kept. Source order and original spelling/HEX
remain intact; the generator recalculates category, categoryScores and
categoryMargin, and adds classification measurements. Counts come from those
resulting records. Previous category assignments are not training labels.

Run npm run design:named-colours:tokens to explicitly write the complete
[named-colours.json](01.tokens/generated/named-colours.json) and compact
[named-colours-index.json](01.tokens/generated/named-colours-index.json). Both
are validated before either is written. The same command
with :check only checks freshness; it never rewrites. Invalid source reports a
fixed colour.reference failure, stale output reports output.stale, and neither
logs rejected data. Ordinary checks are offline. Invalid inputs fail before
writes; do not edit the generated JSON by hand.

Public asset @kanbien/colour-catalogue/named-colours.json exposes the full JSON
with source/revision/data hash, complete licence text, classification version and
method description, eleven category totals and the colours array. Importing this
asset with Vite's ?url returns an asset URL rather than embedding32,004 objects in
the page's JavaScript. Other consumers can read the JSON directly. For example,
this record is an actual projection from the generated colours array:

```json
{"name":"Red","hex":"#ff0000","category":"red"}
```

The existing @kanbien/colour-catalogue entry forwards runtime/type
exports from [named-colours.ts](colour/named-colours.ts):

- namedColourCategories: ordered eleven-category IDs used by generation and menus.
- namedColourClassification: the versioned rule description included in the JSON.
- classifyNamedColour(hex): HEX -> OKLCH -> one category, without reading its name.
- validateNamedColours(raw): validates the closed asset and all records/counts,
  returns detached/frozen data, or throws the shared safe colour.invalid error.
- NamedColourCategory, NamedColour and NamedColourCatalogue: the category union,
  individual record and complete asset TypeScript shapes, respectively. The
  optional per-record classification/scores support older complete assets. Mixed
  enriched/unenriched rows reject. New perceptual-categories-v1 complete assets
  require measurements, all eleven scores, the matching winner and margin.
- validateNamedColourIndex and NamedColourIndex: validate/type the small card
  projection, with the same provenance, method and recalculated totals. Its v2
  rows contain name/HEX/category plus lightness (stored OKLCH L) and the four
  stored tone memberships. All five numbers must be finite and within0–1;
  missing/extra tone keys reject. Returned tone maps are detached and frozen.
  It is exported as @kanbien/colour-catalogue/named-colours-index.json. Old v1
  indexes must be regenerated; the complete-download schema remains unchanged.

For #ff0000, Red has the strongest membership; #ffffff selects White. A CSS
expression such as url(example) fails HEX validation before reaching a swatch.
The scored method below replaces the old ordered hard buckets. The reader still
accepts their exact versioned descriptor for migration, not for new generation.

The lazy NamedColoursPage (catalogue UI example)
fetches the compact local index only when /colour/named-colours is visited,
validates it before applying swatches, and initially renders96 cards. Scrolling
near the end appends another96; Load more colours provides a keyboard fallback
and works without IntersectionObserver. This is lazy rendering, not network
pagination: the small index is fetched once and earlier cards stay on the page.
Search is accent/case-insensitive for names and case-insensitive for HEX. Query,
category and tone combine. Pastel, Neon, Jewel tone and Earth tone each require
their existing membership score to be at least0.5; overlapping tones are allowed.
These are authored heuristic strengths, not confidence probabilities or new
classifications. For example, Cyan's neon score0.568062 passes the Neon filter;
its pastel score0 does not pass Pastel.

Sort colours offers Catalogue order (default), Darkest first and Lightest first.
The latter two use ascending/descending stored OKLCH lightness, not saturation
or physical display brightness. Equal lightness retains source order. Changing
any filter or sort resets to96 cards and the top of the page; hiding settings
preserves the selection. Errors show a retry control and preserve filters. The download
link provides the complete attributed JSON, not just the currently visible cards.
Neutral chrome keeps names and codes outside arbitrary coloured swatches.
Click a card's underlined HEX value (or focus it and press Enter/Space) to copy
that exact value. Clipboard writes happen only on activation; the page never
reads the clipboard. A polite status confirms success. If permission or the
browser API is unavailable, it explains how to select/copy the visible HEX
manually; no automatic copy or deprecated fallback is attempted.

The [named-colour tests](tests/named-colours.test.ts) prove exact row retention,
hashes/freshness, all eleven buckets, canonical examples, parsing and rejection.
The browser tests (catalogue UI example)
cover combined tone/search/category filters, lightness sorting, cumulative
scroll batches, keyboard loading without an observer, complete download, retry and
narrow text growth. Commands are design:named-colours:check and
design:named-colours:browser. Scope/evidence and human accessibility limits live
in the [colour tracker](../../.agentic/03.product/design/plans/implementation/colour-foundations-v1.md).
Neither check establishes emotional fit or approval for production use.

### Eleven scored categories

[category-config.ts](colour/category-config.ts) owns perceptual-categories-v1:
the existing IDs/labels/order, smooth OKLCH hue anchors, lightness-dependent
neutrality thresholds, pink/brown/olive gates and six-decimal score precision.
[classify-category.ts](colour/classify-category.ts) has no catalogue or frontend
dependency. Public classifyColourCategory(hex) returns category, categoryScores
and categoryMargin. selectColourCategory(scores) validates all eleven finite
memberships and selects the highest rounded value. Exact ties use the existing
ID order: red, blue, green, pink, purple, orange, yellow, brown, grey, black, white.
No normalisation forces the scores to sum to one. The margin is the rounded
difference between the two highest scores, not a confidence probability.

Black/White/Grey combine lightness with a chroma-neutrality envelope interpolated
by lightness; very dark tints can approach Black. Chromatic strength uses absolute
chroma, relative chroma and lightness. Cyclic smoothstep blends hue anchors
cross-checked against digital red/orange/yellow/green/cyan/blue. Dedicated Pink
gates include bright magenta but leave darker violet in Purple. Brown combines
orange-to-yellow hue, restrained chroma, lower lightness or a sandy beige band.
Olive favours Green. These are authored taxonomy decisions, not universal naming
boundaries: cyan/teal share Blue/Green membership; maroon/burgundy favour Red;
taupe shares Grey/Brown; pale cream/off-white competes with White/Yellow.

[colour-category-reference.json](tests/fixtures/colour-category-reference.json)
contains56 independently authored ordinary/boundary examples, not copied catalogue
labels. All56 match their allowed categories. Cornsilk informed a high-lightness
neutrality refinement, so the labelled validation partition is now regression
evidence, not a blind accuracy estimate. Tests also cover all256 greys, small RGB
perturbations, independent scores, exact ties, invalid input and deterministic
reruns. The catalogue test covers full-record retention, matrix totals, aliases
and regenerated counts. Changing thresholds requires a version review and rerun.

Before generating changed categories, use the read-only assessment tool against
a saved previous complete asset:

```sh
node --import tsx packages/colour-catalogue/02.resolvers/assessNamedColourCategories.ts /path/to/previous-named-colours.json
```

It writes only .cache/colour-category-review/<input-sha-prefix>/migration.json,
migration.md and samples.html: before/after totals, old-to-new matrix,40 smallest
margins,56 reference swatches and24 ambiguous swatches. It never writes catalogue
data. Present this report before applying/committing a migration. Hash-addressed
input makes the comparison reproducible; existing assignments are comparison
data only. The first migration changed8,411/32,004 records. There are2,488 margins
below.05 and3,668 winning scores below.25: weak/ambiguous memberships are retained,
not hidden. The coarse taxonomy is least decisive around warm pale neutrals and
Orange/Yellow, Grey/Brown, White/Yellow and Blue/Green boundaries.

| Category | Before | After |
| --- | ---: | ---: |
| Red | 3037 | 3198 |
| Blue | 4119 | 4576 |
| Green | 4066 | 4102 |
| Pink | 1412 | 1969 |
| Purple | 1693 | 1743 |
| Orange | 2534 | 1578 |
| Yellow | 4335 | 2021 |
| Brown | 2589 | 5890 |
| Grey | 7602 | 5382 |
| Black | 277 | 147 |
| White | 340 | 1398 |

## Scored colour metadata

To find pale, earthy or vivid candidates without interpreting their names, read
each record's classification. This is calculated from its HEX, independently of
the separate eleven-category scorer above. All32,004 records carry OKLCH,
HWB, sRGB, HSL, relative/max chroma, WCAG luminance and full membership maps for
twelve hue families, four tones, four temperature labels and six styles. A score
of0 means no membership under our rules,1 strongest membership. It is not a
probability, a Colorguide tag, a spectra rating or an audience-perception result.

The [shared metrics module](../design-system/02.resolvers/colour/colourMetrics.ts)
does colour conversion. [classification-config.ts](colour/classification-config.ts)
owns version1.0.0, family IDs, anchor positions, curves, descriptions and precision.
[classify-colour.ts](colour/classify-colour.ts) implements the pure scoring engine;
it knows nothing about catalogue records, files or React. The existing generator
calculates both score sets, validates the complete output and writes only through
design:named-colours:tokens. Its enrichNamedColours helper upgrades existing
assets, caching each HEX's result. All source data, unrelated metadata and ordering
are preserved. Repeating generation yields identical bytes.

The public ./colour barrel additionally forwards:

- classifyColour(hex): use the default configured classifier on any six-digit HEX.
- createColourClassifier(config): validate/detach explicit configuration once,
  returning a reusable pure classifier. The supplied version identifies those
  rules; bump it when publishing changed rules. No input or default is mutated.
- validateColourClassification(raw): check and freeze precomputed measurements
  and all required scores, including finite bounds and undefined-hue semantics.
  This checks shape, not recalculation; deterministic generation/freshness proves
  agreement with the algorithms. Complete-asset readers use this through
  validateNamedColours; the card browser only validates its small index.
- ColourClassification and ColourClassificationConfig: TypeScript output and
  configuration contracts. colourClassificationConfig is the frozen default.
- hueFamilyIds, toneIds, temperatureIds and styleIds: ordered closed score keys.

Hue families follow red, red-orange, orange, yellow-orange, yellow, yellow-green,
green, blue-green, blue, blue-violet, violet and red-violet. Their HSL anchors are
0,15,30,45,60,90,120,180,240,260,280,320 degrees. These explicitly authored anchors
map to twelve traditional RYB positions; HSL yellow60 maps to wheel120 and HSL
blue240 to wheel240. This is a documented digital approximation, not a unique
physical pigment wheel. Cubic smoothstep blends neighbouring families, including
the wraparound. Chroma .003–.03 suppresses hue membership near grey. Achromatic
colours have zero memberships. The twelve scores sum to that chromatic strength,
apart from six-decimal rounding; independent tone/style scores need not sum to1.

Each tone/style rule multiplies smooth trapezoidal gates. Four numbers a,b,c,d
mean zero below a, smooth rise a–b, full membership b–c, smooth fall c–d, then zero.
Equal end pairs retain full membership at the domain endpoint. All endpoints and
optional hue weights/lightness bands are in configuration, checked for order and
bounds. Jewel combines moderate/deep lightness, absolute/relative chroma and
family preference. Neon combines high absolute/relative chroma with brighter
lightness; sRGB cannot represent fluorescence. Earth combines restrained absolute
chroma with soil/vegetation hues and hue-specific lightness: olive can be near its
gamut boundary and still earthy. Pastel combines high lightness, perceptible soft
chroma and HWB whiteness; this admits pale gamut-edge pink but excludes pure cyan.

Temperature keeps chromatic neutrality separate from warm/cool hue. Neutral fades
between C .003–.02; nearNeutral rises .003–.015, peaks through .035 and fades by
.065. Warm/cool strength rises C .01–.06. Warm weights peak at red/orange, fall
through yellow-green to cool cyan/blue, and rise again through red-violet. The
weights are authored conventions; the configuration description lists their limits.

Styles describe measurable properties: muted means low relative chroma; vivid
requires both absolute and relative chroma; soft combines higher lightness and
low absolute chroma; deep combines lower lightness and perceptible chroma; light
and dark depend only on lightness. They can overlap tones, but are not aliases:
white is soft/light without being pastel, sapphire is vivid/deep without being
neon, and black is dark without being deep. No luxury/trust/professional labels.

Measurements retain full precision in shared conversion. Stored values use six
decimal places, hue four, with null for undefined hue. One complete record per
line limits whitespace growth. This does not add a UI, API, database or harmony
generator, or change production palettes. Future catalogue
tools can consume the stored scores without running conversions in React.

Regenerate: npm run design:named-colours:tokens. Check without writing:
npm run design:named-colours:check. The generator reports record count, byte size
and elapsed milliseconds. Conversion references come from
[CSS Color 4](https://www.w3.org/TR/css-color-4/) and
[OKLab](https://bottosson.github.io/posts/oklab/); the independent test fixture uses
[Color.js](https://colorjs.io/docs/spaces)0.5.2 with its source SHA recorded.
There is no additional installed dependency. Membership curves are project
heuristics, tested for stated examples/continuity rather than scientific accuracy.

### Representative calculated results

These are actual version1.0.0 memberships (rounded to three decimals here).
All four tone scores are independent. The JSON retains every score, not just
the strongest tone, alongside measurements and temperature/style maps.

| Catalogue name | HEX | Jewel | Neon | Earth | Pastel |
| --- | --- | ---: | ---: | ---: | ---: |
| Black | #000000 | 0.000 | 0.000 | 0.000 | 0.000 |
| White | #ffffff | 0.000 | 0.000 | 0.000 | 0.000 |
| Grey | #808080 | 0.000 | 0.000 | 0.000 | 0.000 |
| Red | #ff0000 | 0.994 | 0.672 | 0.000 | 0.000 |
| Pink | #ffc0cb | 0.000 | 0.000 | 0.000 | 1.000 |
| Magic Mint | #aaf0d1 | 0.000 | 0.000 | 0.000 | 1.000 |
| Emerald Green | #046307 | 1.000 | 0.000 | 0.343 | 0.000 |
| Ruby Red | #9b111e | 1.000 | 0.000 | 0.033 | 0.000 |
| Sapphire | #0f52ba | 0.966 | 0.000 | 0.001 | 0.000 |
| Ochre | #cc7722 | 0.139 | 0.264 | 0.598 | 0.000 |
| Cyan | #00ffff | 0.000 | 0.568 | 0.000 | 0.000 |
| Limoncello | #bfff00 | 0.000 | 1.000 | 0.000 | 0.000 |
| Magenta | #ff00ff | 0.569 | 0.983 | 0.000 | 0.000 |

The enriched, recategorised asset is 29,285,918 bytes (4,962,933 gzip), compared
with 2,967,472 bytes before enrichment. The generated v2 card index is 4,597,893
bytes (846,484 gzip), including tone/lightness, and avoids parsing full measurements
on page load. The preceding enrichment's final generation/freshness run took
11,983ms; its first write took 52,874ms under local
memory pressure. Timings are machine/load dependent, not performance guarantees,
and are not included in deterministic JSON.
