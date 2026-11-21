<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.colour-api.readme
version: 1
status: active
created_on: "2026-11-08"
updated_on: "2026-11-20"
layer: 03.product
domain: design-colour
disciplines: [frontend, architecture]
kind: readme
purpose: Explain the browser-safe colour API and its generation and validation boundaries.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.package.readme
  path: packages/design-system/README.md
-->
# Direction-led colour resolution

## Component contrast resolution

A dark thumb on a dark track can disappear even when both colours are valid
palette roles. [contrast.ts](contrast.ts) implements `resolveContrastTone`,
forwarded by [index.ts](index.ts), to check the relationship after theme and
brightness resolution. It reuses [tones.ts](tones.ts), not another shade engine.

Illustrative consumer code (not a new app file):

```ts
import {resolveContrastTone} from '@kanbien/design-system/colour';
const result = resolveContrastTone('#000000', 0, ['#111A16'], 3);
// Projection of the result:
// requested.hex: '#000000'; effective.hex: '#696969'; effective.steps: 13
// ratio: 3.233045026337303; adjusted: true; reason: 'lightened'
```

The caller supplies a source six-digit HEX, requested integer steps−25..25,
one to16 opaque adjacent HEX colours, and `ContrastMinimum`:3,4.5 or7. The
component chooses its applicable threshold; it is not an editable design value.
`ContrastTone` reports frozen `requested`/`effective` tones, the lowest unrounded
`ratio` across those backgrounds, `minimum`, `adjusted`, `meetsContrast` and
`reason`. A passing request is unchanged. Otherwise search by step-distance from
the request, breaking equal distances by stronger worst-case contrast, then
lower step. Hue follows the source with the existing gamut reduction.

The report also supplies `darker` and `lighter`: the next distinct passing
`ColourTone` in each direction from `effective`, or `null` at that safe limit.
Repeated HEX values caused by quantisation/clamping are skipped, but the search
stops at the first failing distinct tone rather than jumping across it. If no
tone meets the relationship, both directions are null. This lets authoring
buttons move the colour the user actually sees, instead of repeatedly changing
an invalid request that resolves back to the same paint. The main picker swatch
shows effective paint; requested paint remains labelled separately.

For the example above, `darker` is null and `lighter.steps` is14. An explicit
Lighten action passes that14 to the existing role/steps setter; it is now a new
user request, not a theme switch silently rewriting the old0. Disabled directions
make no setter call. Original still resets the requested step to0 and may be
contrast-corrected again. Runtime resolution otherwise remains unchanged.

If no tone passes all backgrounds, return the strongest available result with
`meetsContrast:false` and `reason:'no-passing-tone'`; the consuming component
must reject approval or use its explicitly governed fallback, never treat that
result as accessible. Malformed HEX, steps, backgrounds or minimum throw the
existing safe `ColourInputError` (`colour.invalid`). The helper applies no CSS,
mutates no source and saves nothing. Alpha, image and gradient backgrounds are
not accepted as an opaque-colour proof.

The first runtime consumer is
[scrollbar resolution](../05.primitives/ScrollArea/README.md), which keeps its
track fixed and checks both thumb states. The picker uses the same report and
saves only requested role/steps. Other component families must explicitly adopt
their relationships; no global palette repair or blanket AA claim is implied.
See [tests](../tests/colour-contrast.test.ts) and the
[owning rule](../../../.agentic/03.product/design/standards/colour-foundations.v1.md#component-contrast-relationships).

## Applied-role lightness steps

To make a divider darker than a surface without inventing another unrelated
colour, callers need a colour plus a repeatable adjustment. The shared tools in
[tones.ts](tones.ts), forwarded by [index.ts](index.ts), provide that calculation.
They do not change a role assignment, apply CSS or guarantee contrast by themselves.

Illustrative caller code (not a new application file):

```ts
import {adjustColourTone, colourToneScale, colourToneStep} from '@kanbien/design-system/colour';
const original = adjustColourTone('#808080', 0); // exact canonical #808080
const darker = adjustColourTone('#808080', -1); // #747474
const overview = colourToneScale('#808080', -1);
```

`colourToneStep` is the project's0.04 OKLCH lightness increment, not a perceptual
or accessibility standard. `adjustColourTone(source,steps)` accepts opaque
six-digit HEX and integer steps−25..25. It converts the source to OKLCH, changes
only requested lightness, clamps that lightness to0..1 and uses the existing
sRGB mapper, reducing chroma when necessary while retaining requested hue.
Zero bypasses conversion and preserves the canonical source HEX. Its frozen
`ColourTone` result contains `steps`, `hex`, `clamped` and `gamutReduced`.
Invalid HEX/noninteger/nonfinite/out-of-range steps throw fixed `ColourInputError`
(`colour.invalid`); for example steps1.5 rejects. Repeated extreme adjustments,
or quantised steps very close to black, can produce the same HEX, not an unlimited
supply of distinct shades. Small unclamped steps remain navigable if HEX repeats.

`colourToneScale(source,currentSteps=0)` returns a frozen compact overview sorted
light-to-dark. It includes black/white and steps nearest nine interior lightness targets,
also retaining Original and the requested current tone, and deduplicates HEX.
Intermediate steps remain available through `adjustColourTone`; overview
swatches are not evenly spaced increments or existing named-colour entries.

[composer-runtime.ts](composer-runtime.ts) reuses these tools after resolving
an existing role recipe/theme. `ComposerTreatment` retains old `ComposerVariant`
strings and additionally admits a closed `ComposerToneTreatment` object:

```ts
// Illustrative fragment of ComposerTreatments for one theme:
const treatments = {
  'accent.background': {kind: 'tone', base: 'default', steps: 2},
} as const;
```

`base` is `default` or an existing recipe ID such as `pale`; it is not a HEX.
`composerToneBase(treatment)` obtains that underlying recipe/default.
`resolveComposerPreview` resolves it again from current anchors/theme, then
applies the offset. Only the selected role and its existing paired foreground
change; shared reading ink is not silently substituted. Existing string recipes
and omitted treatments retain their old outputs.

`composerRoleTones(primary,secondary,accent,theme,role,treatments?,neutral?)` returns frozen
`ComposerRoleTones`: unadjusted `original`, selected `steps`, overview `tones`
with `available`, and one-step `darkerAvailable`/`lighterAvailable` flags. It
checks each proposed tone against all26 existing foreground/background pairs
and the theme's surface bounds. An unavailable tone remains an inspection
candidate, never a permission to apply it. Changing a source may invalidate a
previous offset; callers must validate before replacing the source and explain
rejection rather than quietly remove adjustments. Positive always means lighter,
including in Dark. There is no automatic mode-dependent reversal.

The tone editor now accepts all28 existing `ColourRole` IDs, including status
backgrounds/foregrounds and shared reading text. `ComposerRole` still identifies
the original eight named-recipe roles; other roles accept tone objects with
`base:'default'` only, not a borrowed named recipe. Background changes adapt their
paired ink only when the background actually changes. Explicit foreground tone
edits run after backgrounds, independent of serialized key order. A zero-step
default treatment is a no-op, including for authored coloured status ink.

### Optional Neutral source

To give page/raised surfaces and reading text a shared restrained tint, supply
the optional sixth argument to `resolveComposerPreview`. For example:

```ts
import {resolveComposerPreview} from '@kanbien/design-system/colour';
const colours = resolveComposerPreview(
  '#EB7E00', '#D4EAFF', '#002E51', 'light', {}, '#B8A692',
);
// colours.roles contains the same28 roles, with Neutral-derived reading values.
```

Neutral is a source, not a new semantic role or an exact page-background HEX.
The resolver uses its hue with bounded low chroma and theme-specific lightness:

| Derived roles | Default | Dark |
| --- | --- | --- |
| page / raised surfaces | L0.985 /0.997; C ceilings0.006 /0.004 | L0.16 /0.24; C ceilings0.008 /0.015 |
| primary / secondary reading text | L0.19 /0.40; C ceiling0.012 | L0.96 /0.82; C ceiling0.008 |
| control border / focus ring | L0.43 /0.28; C ceiling0.01 | L0.75 /0.90; C ceilings0.01 /0.008 |

Actual chroma never exceeds the source's. Existing sRGB gamut mapping and
post-HEX contrast/theme validation still apply. Desert retains its warm reading
surfaces and uses the Default reading-text/control levels. Secondary still feeds
section surfaces; Primary/Secondary/Accent and statuses retain their independent
roles. Explicit existing role recipes/offsets override these derived defaults;
page/raised recipes use Neutral when supplied. Omission preserves old palette
outputs exactly. Invalid Neutral HEX rejects; undefined omission is not an alias
for accepting null or an explicitly malformed saved field.

`composerRoleVariants` and `composerRoleTones` accept Neutral after `treatments`;
callers must pass it consistently for both candidate inspection and application.
Preview session and ZIP authoring settings carry optional `neutral` alongside
the existing anchors, with old records still valid without it. The runtime
colourway remains a complete validated literal role map, not an extra CSS escape.
The composer groups each registered role exactly once into Primary, Secondary,
Accent, Neutral, Backgrounds, Surfaces, Statuses and Text; source families include
their own editor. These are authoring presentation groups, not new role IDs.

The first caller is the preview's Applied Colours section. It previews tone
steps, keeps them separate per theme and saves them only with the existing
explicit tab-session Save. Session records and ZIP authoring settings retain
the base/offset relationship; runtime colourways still contain validated literal
resolved colours. Old string-only presets remain readable; older code rejects
the new object rather than misinterpreting it. Existing product defaults and
generators are unchanged. Spacing & Surfaces now reuses governed role/step
adjustment and the component contrast resolver above. General inherited-surface
references remain **not yet implemented**; see the
[active tone-scale milestone](../../../.agentic/03.product/design/plans/implementation/colour-foundations-v1.md#applied-role-tone-scales--2026-11-19).

Proof owners: [tone tests](../tests/colour-tones.test.ts), preview session tests,
named ZIP tests and the composer's browser flow. These establish deterministic
calculation/admission/interaction, not complete WCAG conformance or aesthetic
approval. Other exports' existing documentation below is outside this addition.

## Standalone harmony candidates

To explore companions for a supplied colour without selecting a design direction,
use the pure harmony API. It does not read the named-colour catalogue, apply CSS,
change product palettes or score emotional fit. The existing direction-led
resolver below remains a separate, unchanged path.

```ts
import {generateHarmony, generateAllHarmonies} from '@kanbien/design-system/colour';

const result = generateHarmony('#FF0000', 'complementary');
if (result.status === 'ok') {
  console.log(result.colours.map(colour => colour.hex));
  // ['#FF0000', '#009AAC']
}
const allTen = generateAllHarmonies('#004D40');
const softer = generateHarmony('#FF0000', 'triadic', {balance: 'perceptual'});
const darkNeutrals = generateHarmony('#004D40', 'neutralAccent', {
  neutralMode: 'dark', neutralChroma: .008, neutralChromaThreshold: .015,
});
```

These calls work in Node or a browser. They accept the existing opaque six-digit
HEX format, not CSS names, shorthand or alpha. Source strings retain their exact
case; generated HEX uses the existing uppercase formatter. Outputs and nested
coordinates are frozen. Input options are not mutated. No randomness, network,
React or runtime colour library is involved; conversion is repository-owned.

### Ownership and public API

[index.ts](index.ts) forwards these implementations:

| File under02.resolvers/colour | Responsibility |
| --- | --- |
| [harmony.types.ts](../02.resolvers/colour/harmony.types.ts) | HarmonyType, HarmonyWheel and BalanceMode unions; HarmonyOptions input; HarmonyOklch coordinates, HarmonyOperation labels, HarmonyColour member metadata and discriminated HarmonyResult output; safe HarmonyInputError; future HarmonyWheelMapping interface. |
| [harmony.config.ts](../02.resolvers/colour/harmony.config.ts) | Public frozen harmonyTypes and harmonyDefaults; internal closed option validation and resolved settings. |
| [harmonyGeometry.ts](../02.resolvers/colour/harmonyGeometry.ts) | Internal offsets, wraparound, duplicate-position guard and wheel adapter. No balancing or RGB conversion. |
| [balanceHarmony.ts](../02.resolvers/colour/balanceHarmony.ts) | Internal optional common-chroma ceiling; never changes L or hue. |
| [mapHarmonyColour.ts](../02.resolvers/colour/mapHarmonyColour.ts) | Internal exact-source handling, existing gamut mapper and final HEX measurement; neutral ceiling correction. |
| [generateTonalHarmony.ts](../02.resolvers/colour/generateTonalHarmony.ts) | Internal monochromatic, tint/shade/tone and neutral-accent construction; bounded unique candidate selection. |
| [generateHarmony.ts](../02.resolvers/colour/generateHarmony.ts) | Public generateHarmony(sourceHex,type,options?) and generateAllHarmonies(sourceHex); orchestrates the preceding stages and returns explicit outcomes. |

The exported meaningfulColourChroma constant in
[colourMetrics.ts](../02.resolvers/colour/colourMetrics.ts) is the existing .015
direction-selection neutrality cutoff, now shared rather than copied. The
direction selector's behaviour is unchanged. It is not a universal psychophysical
threshold or the catalogue's richer membership classifier.

### Geometry, balancing and mapping

For the seven wheel harmonies, requested L and C equal the source; requested hue
is `((h + offset) % 360 + 360) % 360`. Every returned hueOffset is also normalized
to0..360 (exclusive360). For example, -30 is returned as330.

| HarmonyType | Offsets in degrees | Default parameter |
| --- | --- | --- |
| complementary | 0,180 | — |
| analogous | -a,0,a | angle30 |
| triadic | 0,120,240 | — |
| splitComplementary | 0,180-a,180+a | angle30 |
| squareTetradic | 0,90,180,270 | — |
| rectangularTetradic | 0,a,180,180+a | angle60 |
| doubleSplitComplementary | -a,a,180-a,180+a | angle15 |

Angles must be strictly between0 and180, or0 and90 for double split. Positions
less than1e-6 degrees apart reject as degenerate. Rectangle angle90 is a valid
square. Double split is this project's parameterized four-hue arrangement, not
a universally standardized definition. It has no zero-offset member: the source
is retained in sourceHex, not appended as an unrequested fifth colour. All other
wheel types include the exact source at their zero-offset position.

The default wheel is OKLCH. `wheel:'ryb'` returns unsupportedWheel and no colours.
The catalogue's authored HSL family weights are not a validated invertible RYB
mapping; they are deliberately not repurposed. HarmonyWheelMapping isolates a
future versioned toWheel/fromWheel pair, but no custom injection or RYB transform
is implemented yet.

The default balance is none. Perceptual mode calculates
`Ccap = min(Csource, Cmax(L,h1), ..., Cmax(L,hn))` with maximumSrgbChroma and caps
each generated member at Ccap. The exact source member is exempt. This is a
deterministic restraint heuristic, not measured visual balance or equal apparent
colourfulness. It changes neither requested geometry nor hue/lightness.

Mapping then uses the existing toSrgbHex:24 fixed-L/h chroma bisections when
out of gamut, with1e-7 linear-channel tolerance, followed by8-bit rounding. Its
final channel clamp only removes numerical boundary residue; it is not the
primary mapping operation. Quantisation can move actual L/C/h slightly, so each
member exposes requestedOklch, balancedOklch, actualOklch measured from the HEX,
gamutAdjusted, balanceAdjusted and quantisationAdjusted. Coordinates retain the
existing conversion's full floating-point precision; no intermediate rounding
changes the geometry. The gamut flag describes chroma reduction, not ordinary
8-bit rounding. The quantisation flag specifically marks extra neutral-ceiling
correction after rounding.

The approach uses the existing OKLab matrices and constant-L/h chroma reduction
discussed in [CSS Color4](https://www.w3.org/TR/css-color-4/#chroma-reduction),
reviewed2026-11-11; it does not claim to implement the CSS browser gamut algorithm.
That source also describes [powerless hue](https://www.w3.org/TR/css-color-4/#powerless).
Our meaningful-hue threshold and balancing policy are project choices, not W3C
defaults. Mathematical relationships do not ensure attractive palettes or contrast.

### Tonal strategies and configuration

These return wheel:null and hueOffset:null. They accept balance:none, but reject
perceptual balancing and wheel/angle settings rather than silently ignoring them.
Generated colours below the meaningful-hue threshold are neutral; the exact
source is always retained. The public sourceHueUsable flag makes this explicit.

- monochromatic defaults to5 members, descending actual lightness. Default L
  range [.08,.96] expands to include an extreme source; explicit ranges must
  contain it. A triangular chroma envelope peaks at source L, reaching the lower
  chroma bound at either L endpoint. chromaRange defaults to[0,sourceC], bounded
  within0.. .4. The exact source is exempt from generated chroma bounds. With at
  least3 slots, retain representable light/dark endpoints and source first.
- tonalScale defaults to9 members: exact source first, then round-robin tint,
  shade and tone selections. At interpolation fraction t, tint uses
  `Lsource+(Lhigh-Lsource)*t`; shade uses the low endpoint; tone uses
  `Lsource+(toneLightness-Lsource)*t`, with toneLightness defaulting to source L.
  All reduce C toward the configured lower bound, clamped to chromaRange. Final
  tints must actually be lighter, shades darker and tones lower-chroma than the
  source after HEX quantisation. Black cannot shade or lose more chroma; white
  cannot tint. unavailableOperations reports these, and remaining operations
  fill the requested count. No fabricated hue or duplicate padding is added.
- neutralAccent defaults to4 neutrals plus the exact source accent last. Light
  foundations use L[.82,.98]; neutralMode:dark uses[.08,.24]. lightnessRange can
  override these independently of source L. neutralChroma defaults to0; a positive
  value borrows meaningful source hue. It must not exceed neutralChromaThreshold
  (default.02, maximum.05). Final measured chroma must meet the ceiling too;
  an extra24-step reduction handles quantisation overshoot. The source accent
  is exempt from the neutral ceiling and can itself be achromatic.

Steps are integers2..32, or4..32 for tonalScale. Sampling uses512 fixed intervals,
not catalogue lookup. Stable farthest-point selection spreads quantised candidates
by lightness (monochromatic/neutrals) or Euclidean L/C distance (tonal operations).
Duplicate HEX values are removed case-insensitively; monochromatic measured
lightness is strictly ordered. Narrow ranges may not yield the requested number
of distinct8-bit colours. In that case return insufficientDistinctColours with
no palette, not a smaller successful result. The bounded pool is deterministic,
not an exhaustive search through every sRGB value.

### Outcomes, failures and examples

HarmonyResult.status is ok, undefinedHue, unsupportedWheel or
insufficientDistinctColours. Non-ok results contain an empty colours array and
a fixed explanation. Success includes requestedCount, distinctHexCount and
unavailableOperations. Wheel geometry can quantise multiple positions to one
HEX; distinctHexCount exposes that without falsifying requested offsets. Tonal
success guarantees distinct members. Every member labels role and operation.

Hue-based harmonies return undefinedHue when hue is null or C<.015 by default.
meaningfulHueChroma accepts1e-7.. .1; even a lower cutoff never invents a hue for
an exact grey. generateAllHarmonies always returns ten results for a valid source,
including these explicit failures. Invalid HEX throws existing ColourInputError
(colour.invalid); invalid type/options throw HarmonyInputError
(colour.harmony.invalid, reason:type/options/angle/steps/range), without echoing
rejected input. Unknown, irrelevant, null, non-finite and malformed fields reject.

Executed default complementary examples (source followed by mapped companion):

| Source | Companion |
| --- | --- |
| #FF0000 | #009AAC |
| #FFC0CB | #9BE4DC |
| #004D40 | #5E3042 |

For example, red's requested complement retains L≈.627955 and C≈.257683 at
h≈209.2339. Gamut mapping reduces chroma to produce #009AAC; actualOklch records
what that HEX represents. The source remains exactly #FF0000. Call
generateAllHarmonies for each example to obtain all ten full results.

[Harmony tests](../tests/colour-harmony.test.ts) exercise the emitted public API,
all geometries, wrapping, balancing, requested/actual coordinates, extreme and
neutral inputs, unique tonal counts through32, custom controls and safe failures.
Existing conversion reference tests and colour-engine cases run alongside them
in `npm run design:colour:check`; build shared/catalogue packages first. A focused
TypeScript configuration is [tsconfig.harmony-check.json](../tsconfig.harmony-check.json).
The registered colour check also proves browser-safe closure and existing colour
asset freshness. No separate ESLint/Biome command exists for this package.
There is no new harmony preview or ranking system in this slice.

## Standalone colour measurements

For example, a catalogue needs numeric properties for a supplied HEX before it
can score a colour. convertColourMetrics(hex), exported through
@kanbien/design-system/colour and implemented in
[colourMetrics.ts](../02.resolvers/colour/colourMetrics.ts), returns frozen
ColourMetrics: normalized sRGB channels, OKLCH, HWB, HSL, maximum/relative chroma
and WCAG luminance. Six-digit HEX casing normalizes; shorthand/CSS names/malformed
values reject with colour.invalid, following the existing contract.

It reuses [convertColour.ts](../02.resolvers/colour/convertColour.ts): sRGB
linearization, the existing OKLab matrices, and inverse linear channels. HWB uses
100*minimum gamma-encoded channel for whiteness and100*(1-maximum) for blackness;
HSL saturation/lightness use0–1, HWB white/black use0–100. HSL/HWB hue and OKLCH
hue are different angles and are not interchangeable. Exact greys suppress
matrix residuals: hue is null, chroma and relative chroma zero. The existing
toOklch API keeps its old numeric-hue semantics for legacy palette callers.

maximumSrgbChroma(l,h) finds the fixed-OKLCH-lightness/hue intersection with the
sRGB cube using32 bisections and the unquantised inverse matrix. The upper bound
is .5, beyond the sRGB chroma range, with1e-7 channel tolerance for matrix error.
Relative chroma is C/Cmax bounded0–1; undefined hue or L endpoints give zero.
colourMetricPrecision publishes those numerical constants. This is a gamut
measurement, not a colour-harmony or perceptual-category algorithm.
relativeLuminance(hex) exposes the same WCAG calculation used by contrastRatio.

For #ff0000, rounded here only for explanation: OKLCH is
{l:.627955,c:.257683,h:29.2339}, HWB is{h:0,w:0,b:0}, luminance .2126 and relative
chroma1. #ffffff has OKLCH{l:1,c:0,h:null} and HWB{h:null,w:100,b:0}.
The actual conversion API retains full precision and does not mutate inputs.
[Tests](../tests/colour-metrics.test.ts) compare24 pinned Color.js0.5.2 reference
samples, every8-bit grey, gamut boundaries and invalid inputs. Catalogue-owned
[classification](../../design-catalogue/README.md#scored-colour-metadata) consumes
these measurements; shared code imports no catalogue configuration.

## Complete authored colourways

A coordinated hero, paper, ink, action and accent should not change independently
when another generated stop passes contrast. This separate path retains a chosen
set exactly. Existing resolveColours/runtime-colour contracts below are unchanged.
It does not infer good taste, classify personality or accept arbitrary seed edits.

[colourways.ts](colourways.ts) implements these exports, forwarded by index.ts
through @kanbien/design-system/colour:

- ColourwayRoles is the complete28-role HEX map. Colourway has exactly schema
  kanbien.colourway/v1, id, direction and themes. colourwayThemes lists exactly
  light/dark/desert; every theme supplies all28 roles, without aliases or CSS.
- validateColourway(raw) checks/detaches/freezes the set. It checks26 existing
  contrast pairs for each theme and shared Dark/Desert surface bounds. Unknown
  keys, missing roles, unsafe values or failed contrast reject with colour.invalid,
  without replacement. HEX case normalizes, but colour values do not change.
- resolveColourway(theme, colourway) returns the selected roles, pairs, CSS
  variables, theme, and four named surfacePalette entries marked authored-colourway.
  resolved.primary is that theme's primary-action background. No requested
  primary, generated ramps or hue-matching result is invented.
- colourwayEngineVersion is authored-colourway-v1. RuntimeColourwayDefinition
  describes schema kanbien.runtime-colourway/v1, productId, designId, matching
  recipe, recipeVersion1, that engine, selection:{theme} and the selected colourway.
  defineRuntimeColourway(raw) checks this closed envelope and freezes it.
- colourwayFieldGuide summarizes field rules. These are implemented here, not
  new variants of validateColourPolicy or the older runtime factory.

Illustrative production caller, after a product has compiled selectedDefinition:

```tsx
import {ColourScope} from "@kanbien/design-system/colour/react";
<ColourScope definition={selectedDefinition} theme="dark">
  <h1 className="ds-colour-banner">Your content</h1>
</ColourScope>
```

ColourScope accepts either runtime definition, selects its validator/resolver and
applies only closed semantic variables. A theme override selects an authored
variant; any primary override on a fixed set rejects. Caller style is forbidden.
No catalogue descriptions/references are imported into this shared runtime.

For current Slate/copper Default, text.primary#1E2E38, banner#183C50, primary
action#285A78 and accent#A4542F are retained exactly. Setting ink equal to paper
fails rather than receiving automatic black/white. These values are an authored
proposal, not a universal definition of Neutral or a conformance certificate.

The [catalogue guide](../../design-catalogue/README.md#complete-colourway-trial)
explains source ownership, generation and product-v8 selection. The owning
[colour standard](../../../.agentic/03.product/design/standards/colour-foundations.v1.md)
and [tests](../tests/colourway.test.tsx) cover version limits and actual predicates.

A blue request can become botanical green for Historical and plasma violet for
Futuristic. A v4 policy supplies three accepted hue families and twelve approved
compositions. The shared selector chooses the closest accepted primary hue family,
then the nearest original request hue among that family's compositions, and resolves
surfaces and readable semantic pairs. This entry does not research references,
classify audience feelings or import the creative catalogue.

## Direction-led v4 flow

Call `resolveColours(request, selectedPolicy)` using a policy supplied by product
compilation or the public catalogue resolver. The result keeps `requested` (also
available as compatibility `selection`) separate from `resolved`. `mapping`
identifies direction/family, accepted accent, hue distance, grey fallback and notes.
`mapping.anchorFamily` identifies the first hue choice; `mapping.composition`
identifies its variant. A non-preset custom HEX follows the same two hue decisions,
not an exact-preset lookup. Grey uses the unchanged base-family fallback.
Legacy policies return `mapping:null` and unchanged requested/resolved inputs.

Executed projection for `{primary:"#2563EB",secondary:null,theme:"light"}`:

| Direction / same-hue | Resolved primary | Family | Page |
| --- | --- | --- | --- |
| Historical | #71A286 | historical-botanical-blue | #E9E0C8 |
| Futuristic | #7D53DB | futuristic-plasma-blue | #100D20 |

This is current authored data, not a universal meaning of these colours. Changing
direction always reuses the original request. A chroma below.015 selects the
registered default family; ordinary ties use lexical family ID then HEX ordering.
Source array order does not decide a hue tie. Primary anchors are complete HEX
colours: approved lightness/chroma replace the request too. Explicit secondary
maps to an allowed neighbour within the selected family, never an out-of-direction
override. Same-hue uses the accepted primary for companion hues; nearby uses an
accepted neighbour; contrasting/muted/high-impact treatments use accepted accents.
Muting changes chroma, not the accepted hue vocabulary.

Families provide explicit page/section/raised/banner colours, a neutral anchor,
eleven descending lightness values and chroma limits. Reading surfaces must admit
a common black/white foreground at4.5:1; the resolver also validates text/link,
control/focus, action, accent and status roles. A dark canvas alone does not
declare theme support; the separate theme contract below does. V3 inverse uses the resolved primary, not the
original request. Foreground/background validation still applies to every treatment.

The twelve source-owned compositions vary approved tone, companions, banner and
ramp curves while keeping primary hue within5degrees of their parent anchor.
The catalogue additionally enforces each parent's neutral/page/section/raised
inheritance; it no longer swaps sibling reading surfaces to create variation.
This is a catalogue source correction, not a change to the shared policy shape.
`DirectionComposition` describes `{family,request,palette}`;
`CompositionColourPolicy` is the closed v4 policy. `DirectionColourPolicy` is the
v3/v4 union, so existing v3 callers keep their original three-family semantics.
These types and validators are implemented in the schema file below, not this entry.

New public definitions, forwarded by [index.ts](index.ts):

| Owner | Public names |
| --- | --- |
| [direction-colour.schema.ts](../01.tokens/schema/direction-colour.schema.ts) | `DirectionPalette`, `DirectionColourPolicy`, `validateDirectionPalette`, `validateDirectionColourPolicy`, `directionColourFieldGuide`, `hueDistance`: bounded runtime candidates, closed validation, field explanations and circular distance. |
| [selectDirectionPalette.ts](../02.resolvers/colour/selectDirectionPalette.ts) | `selectDirectionPalette`, `DirectionPaletteSelection`: validated requested/resolved family selection. The internal ramp generator is not a public package export. |
| [colour.schema.ts](../01.tokens/schema/colour.schema.ts) | `isDirectionPolicy`: narrows an already validated policy; `ColourPolicy` also includes v3/v4. |

### Reading the complete palette

`resolveColours` also returns `surfacePalette`: named `page`, `section`, `raised`
and `banner` entries, each with `hex` and `source`. The source distinguishes
`authored` family colours, `inverse-primary`, `inverse-derivative`, `tonal-ramp`
and retained `white-fallback`. An authored surface need not equal a ramp stop;
it is still an explicit palette colour. `families` contains the nine tonal ramps,
not the whole palette by itself. The resolver rejects a background role outside
the union of these ramps and named surfaces before returning variables.

For Neutral / same-hue / requested `#2563EB`, current catalogue data yields
page `#EEF2F6`, section `#DCE5EE`, raised `#FFFFFF`, banner `#395D7B`, all authored.
This replaces accidental sage surfaces from another family. The preview shows
these four copyable swatches; a product uses the same values after its selected
outputs are recompiled. Source-value corrections do not require a new conversion
engine: existing v4 and theme-v6 algorithms and legacy role outputs remain.

For product runtime, `defineRuntimeColour` accepts schema v3 with recipe version4
and engine `oklch-srgb-v4`, carrying only the chosen direction's three families and
twelve compositions. Retained v3 policies require runtime v2/recipe3, not runtime v3.
The recipe ID must match direction--strategy; contradictory metadata rejects.
It recursively detaches/freezes candidates without freezing caller-owned input. `ColourScope` resolves a primary
request through those candidates and exposes requested/resolved primary and family
data attributes, without allowing arbitrary token styles. Product registry binding
remains the consumer's responsibility. References/rationale never enter that
runtime definition. Unsupported shapes or mismatched versions use fixed safe errors.

## Near-white is a pairing, not a theme

For a coloured hero with near-white reading areas, products can select a compiled
`direction--near-white` recipe. The catalogue supplies page `#FAFAFA`, section
`#F4F4F4` and raised `#FFFFFF`, preserving the direction's accepted primary,
secondary, accent, hero and request routing. Compact actions/statuses still use
their semantic colours. The existing six pairings and selected product defaults
are not changed automatically.

[colour-strategies.ts](../01.tokens/schema/colour-strategies.ts) implements the
pure strategy registries: `colourStrategies`/`ColourStrategy` retain six legacy
choices; `directionColourStrategies`/`DirectionColourStrategy` additionally admit
`near-white` for composition policy-v4 only. The corresponding schema modules
forward these names, and this public entry forwards them to callers. No conversion
engine or runtime format changes for the additive strategy.

[direction-colour.schema.ts](../01.tokens/schema/direction-colour.schema.ts)
implements `nearWhiteSurfaceLimits` and `validateNearWhiteSurfaces`. The latter
accepts exactly `{page,section,raised}`, normalizes six-digit HEX and rejects if
any post-HEX OKLCH lightness is below.96 or chroma above.01. It returns those three
validated colours, not a whole policy. Hero is deliberately outside these project
bounds; all26 semantic contrast checks still apply. For example, the three source
defaults above pass; replacing page with `#808080` rejects with fixed ColourInputError.
Full near-white policy validation checks every base/composition candidate too.

Unwrapped Near-white remains light-only with runtime-v3/recipe4 identity. A product
may instead explicitly compile its theme wrapper (runtime-v4). Default still has
white reading surfaces; Dark uses the direction's near-black treatments. Wrapper
validation admits precisely light strategy `near-white` to dark strategy
`contrasting-accent`, not arbitrary mismatches. The resolver normalises internal
routing only after that check; returned mapping and runtime recipe identity still
say Near-white. No dark raw Near-white policy bypasses its white bounds.

For example, Futuristic / requested `#2563EB` / Near-white has page `#FAFAFA` and
hero `#7D53DB` in Default; Dark uses page `#0D0B11` and hero `#17141C`. No white
reading canvas remains in Dark. Other pairings retain their existing strategy
and near-black rules. Theme capability is configured, not another general theme.

## Selectable themes

### Desert and explicit capability versions

The newer policy-v6 wrapper contains exactly `light`, `dark` and `desert` v4
variants. The policy-v5 explanation below remains the two-theme compatibility
contract. `isThemedPolicy` recognises both. Desert requires runtime-v5 with
`colourDesertEngineVersion` (`oklch-srgb-v7`); policy-v5/runtime-v4 keeps engine-v6.
The new engine preserves Default/Dark role/ramp values, adding Desert application.
Product-source-v4 explicitly opts into three themes; source-v3 remains two-theme.

`desertSurfaceLimits` and `validateDesertSurfaces`, implemented in the linked
theme schema and re-exported here, validate exactly page/section/raised opaque
HEX fields. After HEX quantisation, lightness is .90..1, chroma .01.. .06 and hue
60..100. The function returns normalised HEX or fixed `ColourInputError`.
These are authored warm-light bounds, not psychological measurements. Both
policy validation and final resolution enforce them. Hero/compact accents keep
the accepted direction's colours; Desert prevents inverse primary-page fills.
Near-white uses its explicit contrasting-accent counterpart without weakening
raw white bounds. Primary/secondary/accent anchors and request routing stay fixed.

Illustrative consumer: `resolveColours({primary:"#2563EB",secondary:null,
theme:"desert"}, selectedThreeThemePolicy)` or `<ColourScope
definition={selectedThreeThemeDefinition} theme="desert">...</ColourScope>`.
Neutral/blue returns page#F7F0E4, section#EDE0CB and raised#FFFBF4. Those named
surface entries are also visible in the catalogue, not hidden off-palette paint.
Old two-theme wrappers reject Desert; adding a menu option cannot grant support.

[colour-themes.schema.ts](../01.tokens/schema/colour-themes.schema.ts) implements
`ColourTheme` (`light`, `dark` or `desert`), `ThemedColourPolicy` and
`validateThemedColourPolicy`. The closed policy-v5 wrapper holds exactly two v4
variants under `themes.light` and `themes.dark`. `isThemedPolicy`, implemented
in [colour.schema.ts](../01.tokens/schema/colour.schema.ts), narrows that wrapper;
these names are forwarded by this pure entry. They do not author dark palettes.

For example, a product can supply Historical's compiled wrapper to
`resolveColours({primary:"#2563EB",secondary:null,theme:"dark"}, policy)`.
Routing first chooses the family/composition from the preserved default variant,
then uses that variant's corresponding dark palette. Accepted hues/IDs and
requests stay associated; approved primary tones, surfaces and chroma scaling
can change. Reading roles adapt; dark secondary actions use the raised surface,
subtle accents use dark ramp stops and status backgrounds use the darkest stop.
All26 existing pair checks still apply. Returned selection,
requested/resolved and mapping include the actual theme, not a hidden light value.

`validateThemedColourSelection` in colour.schema.ts validates the closed
primary/secondary/known-theme request shape and is forwarded by this entry.
The original `validateColourSelection` deliberately remains light-only. The
resolver and runtime validator select the appropriate validator from the policy;
accepting a theme-shaped request alone does not establish policy support.

The UI calls `light` Default because it means the existing authored appearance,
not necessarily a white canvas. `colourThemeEngineVersion` is `oklch-srgb-v6` for
wrappers; `colourEngineVersion` remains `oklch-srgb-v4` for unwrapped policies.
Those existing default role maps and ramps remain unchanged. Legacy policies
reject dark/desert selection; unknown themes reject everywhere.

`defineRuntimeColour` accepts runtime-v4 for a theme wrapper, recipe version4 and
engine-v6. The unpublished engine-v5 theme definitions must be explicitly
regenerated and are rejected if stale. The base recipe has not been silently upgraded. It still detaches and
deeply freezes both variants, verifies recipe/direction/strategy and accepts only
a supported default theme. Product-v3 compilation explicitly opts into this
capability. Runtime v1/v2/v3 retain their old schema/engine/light-only contracts.

Dark is near-black, not a primary-colour inverse page. `darkSurfaceLimits` and
`validateDarkSurfaces`, implemented in colour-themes.schema.ts and forwarded here,
enforce post-HEX OKLCH lightness/chroma ceilings: page .18/.015, section .22/.02,
raised .26/.025 and banner .23/.02. These are project bounds for large surfaces,
not universal perception thresholds. The validator accepts exactly those four
HEX fields and returns normalized surfaces or fixed ColourInputError. Theme
validation and final role resolution both apply it, so inverse-page and saturated
high-contrast-hero rules cannot bypass darkness. Strong colours remain available
for compact actions/accents. Default/inverse application outside Dark is unchanged.

`ColourScope` also accepts optional `theme`, defaulting to the supplied definition's
selection. For a themed definition, `<ColourScope definition={selectedDefinition}
theme="dark">...</ColourScope>` resolves the dark roles without remounting its
children. An unsupported override rejects with fixed `ColourInputError` rather
than falling back. `data-ds-colour-theme` exposes the applied selection. No
catalogue fetch, arbitrary CSS, persistence or OS preference is introduced.

## Retained seed-led examples

Illustrative code, usable in a browser or build tool:

```ts
import {resolveColours} from "@kanbien/design-system/colour";
const result = resolveColours(
  {primary: "#2563EB", secondary: null, theme: "light"},
  {primaryChroma: .16, secondaryChroma: .11, neutralChroma: .008,
   secondaryHueOffset: 30, referenceHue: 265, surfaceTone: 0,
   treatment: "quiet"},
);
```

`resolveColours` validates both objects, generates nine eleven-stop families,
resolves28 semantic roles and validates26 applied pairs. The result contains
`selection`, `policy`, `families`, `surfacePalette`, `roles`, `variables`, `pairs`, `adjustments`
and `engineVersion`. `selection.primary` stays `#2563EB`; action colours can be
contrast-safe derivatives. `secondary:null` requests a generated companion.
No CSS is installed automatically. The catalogue applies the closed HEX variable
map to its specimen; products emit qualified CSS. `.ds-colour` opts consumers into
[semantic styling](../03.foundations/colour.css). DesignProvider still rejects styles.

## Six relationships and accent hierarchy

The example above is a retained legacy policy: its original eight ramps and24
role values are unchanged. The initial engine v2 added an accent ramp and four
roles, and supports the closed `HarmonyColourPolicy` shape. Products must
recompile selected runtime definitions when advancing the engine; unknown/stale
engine versions reject rather than silently changing their interpretation.

For example, a new inverse policy passed as the second argument to `resolveColours`:

```ts
const inverse = {
  primaryChroma: .16, secondaryChroma: .10, neutralChroma: .008,
  secondaryHueOffset: 20, referenceHue: 265, surfaceTone: 1,
  treatment: "contrast", schema: "kanbien.colour-policy/v2",
  strategy: "inverse-contrast", application: "inverse",
  accentChroma: .08, accentHueOffset: 150, accentUsage: "subtle",
  highlightChroma: .1, shadowChroma: .3,
} as const;
```

With primary `#2563EB` this gives `surface.page: #2563EB` and
`text.primary: #FFFFFF`; with primary `#FFFFFF`, the page remains white and
primary text becomes `#000000`. Other foregrounds and related surfaces adapt
and all26 declared pairs must pass. Inverse is an application policy, not dark
theme support or a CSS filter. The unchanged selection theme remains `light`.

`colourStrategies` lists same-hue, nearby-hue, contrasting-accent, muted-accent,
high-contrast-accent and inverse-contrast. `ColourStrategy` is its union type.
`LegacyColourPolicy` describes the seven original fields;
`HarmonyColourPolicy` adds the eight explicit v2 fields shown above;
`ColourPolicy` also accepts direction-led v3. `isHarmonyPolicy` narrows an already validated
policy, not an arbitrary untrusted value. The validator rejects inconsistent
strategy/application, non-zero same-hue offsets, distant nearby hues and
unbounded chroma. Shared legacy v2 definitions remain readable after current-engine
compilation; unpublished catalogue v2/v3 selections have explicitly advanced to v4.

The highlight/shadow values scale chroma toward the ends of each non-status ramp;
they are design choices, not measured harmony scores. Supplied secondary keeps
its hue, overrides the generated relationship and restrains accent chroma based
on its own chroma and hue proximity. It is not silently replaced to fit a preset.
Near-grey companions use the documented reference-hue fallback.

The accent family supplies `accent.background`/`accent.foreground` and
`accent.subtle`/`accent.on-subtle` pairs. `.ds-colour-accent` and
`.ds-colour-accent-subtle` apply them to compact badges or inline highlights.
The engine validates these pairs; it cannot prevent a consumer from overusing
colour across large areas. Fixed status hue policies are unchanged. High-contrast
accent means stronger authored visual emphasis, not a special accessibility mode.

## Files and public names

[index.ts](index.ts) forwards all exports; implementation belongs to these files:

| Owner | Exports and responsibility |
| --- | --- |
| [colour-roles.ts](../01.tokens/colour-roles.ts) | `colourRoles`, `ColourRole`, `HexColour`, `colourVariable`: closed names/types and CSS variable mapping. A type is not validation. |
| [colour.schema.ts](../01.tokens/schema/colour.schema.ts) | `ColourPolicy`, `ColourSelection`, `ColourInputError`, `hexColour`, `validateColourSelection`, `validateColourPolicy`, `colourRecord`: exact shape, bounds and six-digit opaque HEX validation; fixed safe errors omit rejected values. |
| [convertColour.ts](../02.resolvers/colour/convertColour.ts) | `toOklch`, `toSrgbHex`, `contrastRatio`: conversion, deterministic chroma reduction into sRGB, quantisation and relative-luminance contrast. |
| [generateFamilies.ts](../02.resolvers/colour/generateFamilies.ts) | `colourStops`, `colourFamilyNames`, `ColourFamily`:50..950 and nine family names, including accent. Stops do not promise suitability for every job. |
| [resolveColourRoles.ts](../02.resolvers/colour/resolveColourRoles.ts) | `resolveColours`, `colourEngineVersion`, `ResolvedColours`: complete generation result and version. |
| [validateColourPairs.ts](../02.resolvers/colour/validateColourPairs.ts) | `validateColourPairs`: labels, role references, minimum/full measured ratios or rejection. |

The build-time `./compiler` also forwards this API. The separate `./colour` entry
has no Node, React or catalogue imports. The catalogue selects a policy; product
compilation reuses the engine, emitting only selected values and provenance.

## Selected runtime colour and React

[runtime.ts](runtime.ts) implements `defineRuntimeColour` and the
`RuntimeColourDefinition` type, forwarded by the pure entry. A definition binds
schema/product/design/recipe/engine identity to default seeds and one bounded
policy. The validator detaches/freezes selection and policy, and rejects unknown
fields or unsupported versions. A consuming app must also match its supplied
product/design registry and reject duplicate definitions.

The separate `@kanbien/design-system/colour/react` entry exports `ColourScope`
and `ColourScopeProps`, implemented in
[ColourScope.tsx](../04.providers/ColourScope.tsx). It takes a selected definition
and optional primary HEX, resolves all28 variables and applies them to its own
`.ds-colour` wrapper. Its children remain mounted when primary changes. Raw
`style` and invalid primary overrides reject; DesignProvider's no-style contract
is unchanged. No React dependency enters the pure entry through this export.

Illustrative consumer inside a product's existing DesignProvider:

```tsx
import {ColourScope} from "@kanbien/design-system/colour/react";
// selectedDefinition is supplied by product compilation, not authored in the app.
<ColourScope definition={selectedDefinition} primary="#FF0000">
  <Article />
</ColourScope>
```

Kanbien supplies eight selected recipe-v4/runtime-v5 theme definitions, each with its
direction's three hue families and twelve compositions. Its brochure remembers a local request per design and resets to the
compiled request; it displays the resolved primary/family separately. Original
requests and definitions are not mutated or persisted. An explicit secondary
request is mapped within the same accepted family.

`#fff`, named/alpha colours, extra fields, non-finite policy values and unresolvable
pairs reject. Dark requires a supported theme wrapper; unwrapped policies still
reject it. Legacy near-grey seeds use a recorded reference hue;
v3/v4 use their registered default family. Both retain the request and adjustment note. This is our versioned
policy, not CSS browser gamut mapping or colour psychology.

From the root, `npm run design:colour:check` checks numerical references,
catalogue freshness and boundaries after public packages are built. See the
[standard](../../../.agentic/03.product/design/standards/colour-foundations.v1.md)
and [tracker](../../../.agentic/03.product/design/plans/implementation/colour-foundations-v1.md).
Ratios do not prove reading comfort, perception, assistive technology behaviour
or complete page conformance. Future products may reuse this engine without
shipping the creative catalogue.
