<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.tokens.schema.readme
version: 2
status: active
created_on: "2026-11-02"
updated_on: "2026-11-29"
layer: 03.product
domain: packages.design-catalogue
disciplines: [frontend, architecture]
kind: readme
purpose: Explain layout token and registry serialization, validation and generation.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.catalogue-package.readme
  path: packages/design-catalogue/README.md
-->

# Layout and typography configuration sources

A shared gutter role must resolve to a valid value in each design. These files
define and validate that relationship before browser CSS is generated.

## Source shape

Token files are flat maps. Each entry has exactly `$type` and `$value`:

```json
{
  "space.large": { "$type": "dimension", "$value": "24px" }
}
```

Foundation keys begin with `space.` or `size.`; they contain raw lengths or
aliases to other foundation entries. Semantic layout defaults select foundation
values, for example:

```json
{
  "layout.page.gutter": { "$type": "dimension", "$value": "{space.large}" }
}
```

A design override uses the same semantic role name with another literal or alias.
Design one has an empty override map and explicitly inherits defaults. Design
two overrides all five roles. Empty overrides are valid; empty or missing
required semantic values are not.

The five required roles are `layout.page.gutter`, `layout.grid.column-gap`,
`layout.grid.row-gap`, `layout.container.reading-max` and
`layout.container.wide-max`. The three private builder roles map container
padding and reading/wide maxima to those semantics. Consumers import the public
CSS; they do not read these source objects during render.

## Registry shape

`../04.designs/registry.json` declares schema `kanbien.design-registry/v2`,
an explicit registered `defaultDesign` and a nonempty `designs` array.
Each design supplies an ID, display label and the required subsets below.
An optional brand v1 subset is explained later:

```json
{
  "id": "design-one",
  "label": "Design one",
  "subsets": {
    "layout": { "version": 1, "source": "design-one/layout.tokens.json" },
    "typography": { "version": 3, "source": "design-one/typography.tokens.json" }
  }
}
```

IDs are bounded lowercase hyphenated identifiers. Source must be exactly the
validated ID followed by `/<subset>.tokens.json`, beneath the designs directory;
the optional brand source is exactly `<id>/brand.json`.
Unknown keys/subsets/versions, duplicate IDs, invalid labels and an unregistered
default are rejected. There is no inferred array-order default or remote loader.
Registry v1 was the unpublished layout-only format. The v2 envelope explicitly
selects each subset version: layout 1 and now typography 4. Both local entries
migrate together; typography 1/2, missing subsets and unknown versions fail rather
than silently inheriting newly required role fields.

## Validation ownership

| File | Responsibility |
| --- | --- |
| [tokens.schema.ts](tokens.schema.ts) | Unknown-object/key checks, dimension token syntax, aliases, bounded literal lengths and safe error representation. |
| [design-registry.schema.ts](design-registry.schema.ts) | Registry v2 fields, unique identity, required layout 1/typography 4 versions, default and confined source names. |
| [font-families.schema.ts](font-families.schema.ts) | Versioned font profiles, safe typed stack entries, bounds, duplicate rejection and quoted named-family serialization. |
| [layout.schema.ts](layout.schema.ts) | Required roles, spacing bounds, positive content maxima, same-unit and reading <= wide relationships. |
| [typography.schema.ts](typography.schema.ts) | Complete text-role fields, font/value types and safe stacks, typography bounds and structured field explanations. |

Layout supports only px/rem lengths: no negatives, nonfinite values, CSS functions,
percentages or executable CSS text. Gaps/gutters are at most 128px or 8rem.
Container maxima are positive, at most 4096px or 256rem, and use matching units.
These are initial deliberate constraints, not universal CSS limits.

A value of `"24px"` is valid. `24`, `""`, `"24em"`,
`"calc(24px)"` and `"24px; color:red"` are rejected. Aliases must occupy the
whole value and refer to named entries. Semantic values cannot depend on private
builder entries; foundation values cannot depend on later layers.

## Resolver and generator

Typography sources use the same flat $type/$value shape but live in separate
01.foundation/typography.tokens.json, 02.semantic/typography.tokens.json and per-design
typography.tokens.json files. Foundation keys start with font.; semantic and
override keys must appear in typographyFields. All 16 roles have font-family,
font-size, font-weight, font-style, letter-spacing, font-kerning, line-height
and space-after. Shared body/heading/code family defaults, eyebrow case and
list/quote/code spacing complete the subset. No empty builder family is needed.

Example foundation and semantic entries (excerpts from different files):

```json
{
  "font.family.sans": { "$type": "fontFamily", "$value": "system-sans" },
  "typography.family.body": { "$type": "fontFamily", "$value": "{font.family.sans}" }
}
```

The resolver obtains system-ui, sans-serif from the validated profile data for
that ID. Types are dimension (rem), fontWeight, number (leading), fontFamily,
letterSpacing (em), textTransform, fontStyle and fontKerning. Font size is
0.75..6rem, space-after 0..3rem, numeric weight 1..1000, and leading 1..2.5
(paragraph/quote >=1.4). Absolute normal/bold weights normalize to 400/700.
List indent is 0.5..3rem, item gap 0..1rem, quote/code padding 0..2rem and
tracking -0.05..0.2em. Case is none/uppercase; style normal/italic/oblique;
kerning auto/normal/none. Relative weights, CSS-wide reset values, oblique
angles and variable-font axis settings are not supported token values.

Complete semantic defaults are required even when a design overrides a role;
empty override maps inherit them. Aliases preserve type and are bounded to
64 nodes. Foundation aliases stay in font.; semantic aliases may use font. or
typography. but cannot reach layout/container construction.
[resolveTypography.ts](../../02.resolvers/resolveTypography.ts) checks those graphs,
validates the resolved role-specific bounds and emits all required variables
with provenance independently for each design.

[resolveDesign.ts](../../02.resolvers/resolveDesign.ts) combines shared defaults
and one design's overrides, resolves aliases with cycle/depth checks, then
validates the complete layout. Every design is resolved independently.

[buildTokens.ts](../../02.resolvers/buildTokens.ts) reads the registry and sources
before writing any output. It distinguishes source-read failure, JSON parse
failure, invalid contents, stale output and output-write failure. It emits:

- Complete per-design variable sets in `tokens.css`.
- `design-ids.ts` with typed selections and default.
- `token-names.ts` with emitted variable names.
- `typography-roles.ts` with role and native-API variant catalogues.
- `font-profiles.ts` with validated IDs, typed stack entries and safe CSS values.
- `font-faces.css`, `font-assets.ts` and `font-licenses.txt` with verified bundled
  face declarations, inspection metadata and original notices.
- `brand-profiles.ts` with reviewed profile summaries and approved selection tuples.

Tests inspect resolved values and shared/override/builder provenance through
`generatedTokenDocumentation()` in `02.resolvers/buildTokens.ts`. This returns
reference data in memory; it is not written to `generated/token-docs.json` or
loaded by application pages. `generatedArtifacts()` returns only the fourteen
persisted files, which remain covered by the byte-for-byte freshness check.

The reference schema is kanbien.resolved-design/v7, including typographyVersion 4,
fontProfiles, fontAssets, catalogue, presets, brandProfiles, compact brandVariants and factored brandRules. Variables include both subsets in each design scope. Existing layout
source formats, design IDs and layout resolver results remain unchanged.

`--check` compares bytes without writing. `--write` validates all sources,
then replaces changed outputs through temporary files. A write failure can leave
some outputs updated: correct the filesystem condition and regenerate; do not
interpret failure as an atomic update of the whole group.

Errors expose a closed code and logical location rather than rejected values
or native exception text. Token and generator tests include sensitive canaries.
This is the chat-approved bounded error implementation, not the deferred newer
Core diagnostic-record/adoption integration.

## Font profiles and role configuration

The new direct schema file exports genericFamilies/GenericFamily, the typed
FontFamilyEntry, FontProfile and FontFamilies shapes, isFontProfileId,
validateFontFamilies and fontFamiliesFieldGuide. These are internal build tools.
Public applications use generated fontProfiles/FontProfileId from the package
root, not schema deep imports. isFontProfileId checks syntax only; the resolver
also checks membership in the supplied validated catalogue.

font-families.json supplies schema kanbien.font-families/v1 and 1..128 profiles.
Each profile has exactly id and stack. IDs are lowercase hyphenated identifiers
up to 48 characters. Stacks contain 1..16 entries; the last must be generic.
Each entry has exactly one family or generic key. Named families are 1..96
characters: Unicode letters/marks/digits, spaces and the punctuation ._'()-;
leading/trailing spaces, controls, CSS expressions/declarations and URLs fail.
Named and generic entries are distinct; duplicate serialized entries are rejected
case-insensitively. The field guide explains these fields alongside the code.

For example, append this illustrative profile to the existing profiles array
rather than replacing the catalogue that the system profiles already use:

```json
{
  "id": "editorial",
  "stack": [
    { "family": "Georgia" },
    { "family": "Times New Roman" },
    { "generic": "serif" }
  ]
}
```

The schema returns a checked profile with cssFamily equal to
`"Georgia", "Times New Roman", serif`. A named family called serif would be
quoted (`"serif"`), whereas the generic keyword remains unquoted. This is why
the data distinguishes the two entry kinds. Supported generic keywords include
serif, sans-serif, system-ui, cursive, fantasy, math, monospace and the existing
ui-serif/ui-sans-serif/ui-monospace/ui-rounded keywords.

Then an illustrative design override can select that profile and role settings:

```json
{
  "typography.title.font-family": { "$type": "fontFamily", "$value": "editorial" },
  "typography.title.font-weight": { "$type": "fontWeight", "$value": 650 },
  "typography.title.font-style": { "$type": "fontStyle", "$value": "italic" },
  "typography.title.letter-spacing": { "$type": "letterSpacing", "$value": "-0.025em" },
  "typography.title.font-kerning": { "$type": "fontKerning", "$value": "normal" }
}
```

buildTokens reads profile JSON through the existing safe source reader and
validates it before output writes. resolveTypography requires that source as
families alongside foundation/semantic/overrides, resolves typed aliases and
looks up the selected stack. It emits title-family/style/weight/tracking/kerning
variables; the shared role recipe applies them to the same native Heading.
Run npm run design:tokens and rebuild the package. No React prop changes are
needed. Source-read/parse codes remain separate; profile validation uses closed
fonts.* codes and fixed logical locations rather than rejected values.

An empty stack, missing generic fallback, unknown generic or unregistered ID
fails before generation. A valid Georgia request still does not prove that
Georgia or a particular weight is installed. Profiles do not load font files.

## Brand typography sources

A font profile is a fallback stack. A brand profile is a complete curated voice:
four axes with five positions, intent, coordinated banner/heading/body sets, scale and constrained
metrics. Neutral is explicit rather than an absent design.

| Build-only owner | Responsibility |
| --- | --- |
| [brand-profiles.schema.ts](brand-profiles.schema.ts) | Code-owned five-position brandAxes; brandPositionLabel and brandIsEmotional; BrandProfile/BrandPairing/BrandSelection; registry, legacy/full coverage, capability, default and selection validation; field guide. |
| [brand-recipes.schema.ts](brand-recipes.schema.ts) | BrandRecipes, validateBrandRecipes and field guide. Reject incomplete/duplicate tables, unsafe text, unknown fonts, incompatible reading styles and invalid metrics. |
| [font-catalogue.schema.ts](font-catalogue.schema.ts) | CatalogueFont/BundledFontSource, validateFontCatalogue, validateTypographyCapabilities and field guide. Own permitted font requests and pinned assets, not personality meaning. |
| [typography-presets.schema.ts](typography-presets.schema.ts) | TypographyPreset, validateTypographyPresets and field guide. Exactly four scales: seven non-increasing heading sizes plus explicit bannerSize, all 1..6rem. |
| [expandBrandProfiles.ts](../../02.resolvers/expandBrandProfiles.ts) | expandBrandConfiguration returns validated profiles plus recipes; expandBrandProfiles returns just profiles. Build all 625 combinations with descriptions and three recommendations; retain original extreme IDs and legacy selections. |
| [compileBrandTypography.ts](../../02.resolvers/compileBrandTypography.ts) | compileBrandTypography returns CSS, factored rules and approved tuples. renderBrandModule emits closed public types plus compact, reusable browser explanation records; no source reader enters the browser. |
| [resolveBrandTypography.ts](../../02.resolvers/resolveBrandTypography.ts) | Direct role resolution and constrained override checking; brandVariantId names a checked tuple. |

The source registry has schema kanbien.brand-profile-sources/v2, exactly sixteen
safe legacy IDs in profiles, and recipes exactly spectrum-recipes.json.
Each retained ID reads profiles/<id>.json; those v1 files preserve earlier
selections, not the current recommended default. Unsafe or missing paths fail.
This explicit registry version rejects implicit migration from binary v1.

spectrum-recipes.json has schema kanbien.brand-recipes/v4:

- axisIntent supplies five bounded intent fragments for each of the four axes.
- fontIntent supplies a creative explanation for each catalogue font.
- headingRecipes explicitly covers all 25 character/relationship cells. Each
  supplies three quiet and three display choices. Rich/maximalist expression
  uses the display trio; other positions use the quiet trio. emotionalHeadingRecipes
  supplies another complete 25-cell table for the emotional extreme, including
  handwritten/script alternatives. A cell may explicitly override headingTracking;
  script-inclusive voices use zero so connected forms are not spaced apart.
- bodyRecipes covers all 25 motivation/relationship cells, with three reading
  choices each. pairingOrderPreference explicitly ranks all six reading-trio
  permutations. Pick the first order with different heading and body families;
  all three authored fonts on each side remain in use. Missing or duplicate
  orders fail, rather than choosing an unregistered replacement.
  Leaning-emotional and emotional require supplied italic body faces.
- marketingRecipes explicitly covers all 25 character/relationship cells, each
  with three quietBanner and displayBanner choices. Identity choices reject.
  Expression selects quiet/display; trio positions coordinate with heading/body.
  marketingWeights declares an actual supported normal weight per bundled family.
  Expanded profile envelope v4 includes banner and bannerWeight, not identity fields.
  Legacy pairs map marketing roles to their original heading family/profile weight.
- expressionMetrics supplies five scale/heading-weight choices.
- relationshipMetrics supplies five tracking/reading-leading choices.

To change a voice, edit the responsible source table cell or metric, not React.
To add a font, first follow the bundled-source procedure below, provide its
fontIntent and choose it explicitly in a compatible table cell. Table holes,
duplicates and unknown references fail rather than selecting an implicit default.
The factory then validates every expanded profile, including supported weights,
normal/italic body styles, at least three distinct bundled recommendations and
a matching recommended default. Each recommendation includes a rationale.
Legacy additions remain separately labelled and keep their former preset choices.

New combinations have stable IDs voice-CMER, with each digit 0..4 in character,
motivation, expression, relationship order. All-neutral is voice-2222.
The sixteen 0/4 corners keep their original names, not positional aliases.
Descriptions combine authored intent fragments and explain conflicting signals
rather than pretend that any single font scientifically encodes a personality.
Compound pairing IDs allow two 48-character font IDs plus their separator;
individual font/profile IDs keep their original bound.

For durable adoption, the design registry still accepts optional brand subset
version 1 referencing design-one/brand.json. The selection object remains:

```json
{
  "profile": "voice-2222",
  "pairing": "inter-with-source-sans-3",
  "preset": "balanced"
}
```

Neither registered design adopts a brand implicitly. Omission preserves the
design's own typography. A referenced missing source fails. Direct resolution
checks actual aliases and permits only approved heading weights, zero tracking,
and paragraph/quote/subtitle leading within 0.05 of its default and 1.55..1.75.
Everything else must equal the selected recipe.

For example Warm Heritage's legacy signature/quiet choice still permits title
weight 500 but not 900 or a resolved font.weight.bold alias. Its new body leading
is 1.75: 1.7 is a permitted override; 1.55 is not. Its recommended pairing now
uses Cormorant Garamond/Nunito; old selections are compatibility options.

The builder checks all sources before writes. Factored brandRules contain one
complete typography reset and explicit profile/heading/body/banner/preset rule maps.
brandVariants binds approved tuples to those rule identities without repeating
128 values per tuple. The docs envelope is kanbien.resolved-design/v7. This is
a documentation representation change, not a design registry/API shape change.
Package tests compare every permitted factored tuple with direct resolution;
browser tests exercise all 625 default voices and their three recommendations.
Generated browser summaries share text/pair/metric records and expose readable
descriptions and rationale, not raw recipe JSON or runtime token resolution.


## Bundled font catalogue v2

This heading anchor is retained for existing links. Current source envelope v3 is
owned by the [marketing extension](../../../../.agentic/03.product/design/standards/marketing-typography.v1.md).

To give Warm Heritage a real Lora/Source Sans 3 pairing, the repository needs more
than two family names. These are the connected responsibilities:

1. package.json pins each reviewed Fontsource package; package-lock.json records
   acquisition integrity. npm install supplies the files, not token generation.
2. font-families.json owns the matching named family (Variable suffix only for variable packages) and generic fallback.
3. font-catalogue.json selects bundled delivery and its exact source descriptor.
4. A brand profile permits the pair, and the generator proves all permitted
   heading weights plus body/italic/support requests fit their supplied faces.
5. Generated CSS declares the faces. The consuming bundler serves font files;
   the preview observes actual loading, not just a computed CSS family string.

The catalogue source has schema kanbien.font-catalogue/v3. Local entries forbid
source; bundled entries require it. Availability remains unknown at build time.
A source contains exactly format, package, version, subset, metadataSha256,
licenseSha256, copyright, copyrightReference and faces. Copyright is a bounded
reviewed notice line; its reference is package:LICENSE or an immutable
google/fonts OFL commit URL (provenance only, never fetched during generation).
Format variable requires @fontsource-variable/<font-id>; static requires
@fontsource/<font-id>. Versions are exact numeric semver; subset is latin.
Variable faces have style, file, sha256 and cssSha256, with
<font-id>-latin-wght-<style>.woff2 filenames. Static faces additionally require
weight and use <font-id>-latin-<weight>-<style>.woff2. Every declared weight/style
combination requires a supplied face. Digests are lowercase SHA-256. Arbitrary
URLs, traversal, unpinned versions, missing/duplicate faces and v1/v2 input fail.

[buildFontAssets.ts](../../02.resolvers/buildFontAssets.ts) implements
buildFontAssets(catalogue, families, dependencyRoot?). It accepts validated inputs,
checks the owning package's exact dependency pins and installed package identity,
then checks metadata, licence and CSS hashes. It verifies metadata/face ranges,
extracts only the Latin declaration from pinned wght.css/wght-italic.css for
variable sources or <weight>[-italic].css for static sources, and
checks the selected WOFF2 header, length and bytes. It emits css, licenses and
fontAssets; the builder also emits compact bundledFontFamilies (ID/label/family)
for browser loading without copying provenance into the app. buildTokens incorporates these into its existing ten-artifact group.
The helper is build-only, not exported to browser applications.

[readSource.ts](../../02.resolvers/readSource.ts) implements the existing safe JSON
reader once, preserving separate read/parse failures and fixed locations.
Its parseSource helper parses an already-read buffer's text so asset validation
can hash and interpret the same metadata bytes without rereading the file.
buildTokens re-exports readSource for existing tooling callers. Its optional
dependencyRoot parameter supports isolated failure fixtures; default acquisition
and resolution remain anchored to this package. No automatic network recovery.

For the exact [Lora source entry](../01.foundation/font-catalogue.json), normal and
italic Latin assets supply weights 400..700; permitted catalogue requests remain
explicit, rather than enabling every variable-axis value automatically.
Warm Heritage's lora-with-source-sans-3 pair produces Lora Variable heading/400
and Source Sans 3 Variable body/400 plus italic quotes. A Lora title/900 fails
catalogue.capability even in an unprofiled design. Generic/local font requests
retain their existing flexibility; bundled requests cannot bypass supplied faces.

Controlled additions/updates: install the reviewed exact package version, review
its metadata and complete original notices, record source/CSS/asset digests, add
the fallback entry, then approve only compatible profile pairs. Run design:tokens,
design:check, design:preview:build and design:browser. Do not refresh hashes simply
to silence a failure; a changed dependency requires source and capability review.
The check selector fingerprints all 80 font dependencies. Before governed final
verification, build both public package and preview output: production browser
tests consume the actual preview dist directory too.

The [v2 standard](../../../../.agentic/03.product/design/standards/font-catalogue.v2.md)
and [tracker](../../../../.agentic/03.product/design/plans/implementation/bundled-font-pairings-v1.md)
own this extension. Licence preservation is tested; this is not legal advice,
global language coverage, all-browser certification or a deployed-site guarantee.

Source Sans 3's distributor notice names Google Inc.; upstream OFL retains Adobe's
copyright and Reserved Font Name. The reviewed entry records the immutable upstream
reference and appends that line without removing or changing the package notice.
Other entries bind their copyright line to the package LICENSE. Both preservation
paths are checked, but authenticity still requires source review.

