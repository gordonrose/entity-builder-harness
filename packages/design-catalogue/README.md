<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.catalogue-package.readme
version: 5
status: active
created_on: "2026-11-02"
updated_on: "2026-11-18"
layer: 03.product
domain: packages.design-catalogue
disciplines: [frontend, architecture]
kind: readme
purpose: Explain the shared layout API, design configurations, generation and public consumption.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.readme
  path: .agentic/03.product/design/README.md
-->

# Design authoring catalogue

For named, reproducible three-colour suggestions by category, feeling, era and
occasion, see the [catalogue palette generator](../colour-catalogue/colour/palettes/README.md).
It is separate from existing product colour recipes. Run `npm run design:palettes:preview`
from the repository root to build its index and open the comparison page.

## Named-colour reference collection

Independent colour data and palette tools now live in [colour-catalogue](../colour-catalogue/README.md). Existing classifier/palette function exports remain compatibility delegates. Import JSON assets from `@kanbien/colour-catalogue` subpaths; their old exports are retired.

## Selection-control starting templates

To try a different radio, checkbox or closed select appearance without adjusting
every slider, import `fieldTemplates` from `@kanbien/design-catalogue/fields`.
[fields/index.ts](fields/index.ts) implements this browser-safe export and the
`FieldTemplate` and `SelectionFieldKind` types. The readonly registry has25
named entries for each of radio, checkbox and select:75 total. Each entry has an
ID, label, structural family and validated `FieldAppearance`; there are no alternative components,
source-file reads or remote assets. The private recipe builder supplies complete
geometry/size/symbol/motion defaults and validates them with the existing shared
field contract. Each compiled appearance is frozen.

These replace the earlier colour/size-heavy presets with structural families:
layered cut-out/inset/raised indicators, actual SVG stroke marks, stamp/paper/
bracket constructions, selectable rows/cards/tiles/segments, and distinct select
triggers plus plain/divided/soft/rich/grid open menus. fieldTemplates remains the
owner of recipes; the shared renderer implements the construction vocabulary.
Old saved resolved values still work; template IDs were never stored in ZIPs.

Original constructions draw on [Uiverse's visual experiments](https://uiverse.io/),
[Radix radio-card anatomy](https://www.radix-ui.com/themes/docs/components/radio-cards)
and [checkbox cards](https://www.radix-ui.com/themes/docs/components/checkbox-cards).
Open-menu mechanics follow [MDN's native customizable select guide](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select).
Sources reviewed2026-11-18; no third-party component snippets were copied.

For example, an authoring application can choose the radio entry whose ID is
`target` and put its appearance in `policy.elements.radio`. That recipe enables
radioRing, uses a1.5rem control, a dot0.3 times its width and a separate ring0.8
times its width. Checked paint uses the current raised surface and primary text
roles. Shared FieldsScope renders it; the catalogue does not own radio semantics.
Replace that kind's previous appearance rather than merging it, to clear old
per-kind rings, colours and motion. Unassigned colour roles still inherit shared
design settings. Other kinds and entered form values are not replaced.

The preview's [Fields page](http://localhost:5189/fields) offers Starting template
when editing one of those three kinds. Selection is a live draft, then all existing
part/colour/size controls remain available. Further edits show Custom / current
settings. Choosing a template while editing shared defaults switches to its
specific kind. Save to design persists the resulting values, not a template ID;
ZIPs and downstream consumers therefore need no catalogue dependency. Reset
restores the saved values, not a hardcoded template. Nothing changes merely by
opening the menu, and product source defaults are not rewritten.

Templates keep native radio/checkbox/select behaviour, focus, reduced-motion and
forced-colour handling. Select interactions stay browser-owned; enhanced popup
styling requires native customizable-select support and otherwise falls back.
Searchable combobox behaviour is not added by choosing a menu template. Colour pairs
are semantic roles from the current design, not fixed HEX colours; arbitrary
custom palettes still require contrast review. Templates are starting proposals,
not a claim of visual approval or accessibility certification. The shared
[field guide](../design-system/07.components/Fields/README.md) explains controls
and bounds. [Template tests](tests/field-templates.test.ts) cover count, distinct
resolved values, validation, determinism and replacement. The existing catalogue
test command includes them; preview fields.spec.ts covers live/save/export use.

## Complete colourway trial

Slate/copper is the first complete Neutral colourway, with authored Default, Dark
and Desert sets. It does not replace direction-led recipes, cover every primary
seed or change other directions. Its [source](01.tokens/06.colour/colourways/neutral-slate-copper.json)
owns intent, compact accent usage, source-review cues/limits and all28 role values
per theme. GOV.UK/Adobe inform role ownership and purposeful usage; these HEX
values are our proposals, not copied branding or scientific fit scores.

[buildColourways.ts](02.resolvers/buildColourways.ts) implements colourwaySource
(read/validate the single registered source) and buildColourways(mode), default
check. All themes use the [shared contract](../design-system/colour/README.md#complete-authored-colourways).
It strips references and emits [colourways.ts](01.tokens/generated/colourways.ts);
labels/intent/usage stay for authoring UI. npm run design:colourway:tokens writes;
:check only checks freshness. Invalid/stale data uses safe colour.reference/
output.stale errors. Never hand-edit generated data. No old palette/font
regeneration is part of this command.

The public @kanbien/design-catalogue/colour entry forwards colourways. The showcase
constructs a shared runtime definition without authoring metadata. Production
products instead explicitly select source-v8. This example is a source projection:

```json
{"colour":{"recipe":"neutral--slate-copper","version":1,"theme":"light"}}
```

V8 retains v7's layoutTreatment, regions/shells and explicit three-theme declarations;
typography/colour/layout directions must agree. Its colour object has no primary
or secondary fields. Compilation emits only the selected runtime set in colours.ts,
exact role CSS and manifest-v5 provenance—not labels, source URLs or other sets.
Earlier outputs remain unchanged; existing brochure products have not opted in.
See the [compiler guide](02.resolvers/README.md) for write/failure behaviour.

The showcase defaults to this set for Neutral. Fixed sets hide seed controls and
explain why; choosing a generated pairing restores those inputs. A compact copper
label and primary/secondary in-page links demonstrate actual role proportions.
These links navigate the story, rather than pretending to save or submit data.

The [trial tracker](../../.agentic/03.product/design/plans/implementation/colour-foundations-v1.md)
records evidence. npm run design:colourway:check covers validation, selected
compilation and old-output preservation; design:colourway:browser covers painting,
theme/state retention and full-page responsive scans. Neither proves artistic fit.

[Direction-led layouts](layouts/README.md) provide19 registered directions with
Editorial/Campaign variants, per-direction allowed values and selected product-v7
compilation. The browser-safe layouts entry supports the combined showcase;
production apps consume only their own compiled definitions.

## Shell templates

The current catalogue product registers Dashboard and Editorial recipe version4.
Dashboard adds a third panel and an explicit panelOrder; each panel independently
selects side, width and squeeze/overlay. Ordered bands and overlap-neighbour rules
are checked by the shared contract. Workspace is retired from current lab choices,
not deleted from version history. Nine earlier v1-v3 records remain unchanged;
two v4 records bring the generated total to eleven. No brochure selection changes.

[shell-templates.json](01.tokens/07.layout/shell-templates.json) owns Workspace,
Editorial and Dashboard layout presets. Their labels, descriptions and allowed
override fields are catalogue metadata, not shared rendering code. Policies use
the [shared shell contract](../design-system/06.patterns/ApplicationShell/README.md).

[validateShellTemplates/selectShellTemplate](01.tokens/schema/shell-templates.schema.ts)
validate the source and a product's template/version/overrides selection. Allowed
top-level overrides are bars, sides, mainMinimum and sideMinimum, plus panelOrder
for v4; replacing bars
or sides requires its complete closed map. Shared validation checks values and
the aggregate reflow budget. Unknown versions/fields reject before output writes.
[buildShellTemplates](02.resolvers/buildShellTemplates.ts) validates all presets
then deterministically creates generated/shell-templates.ts. `npm run
design:shell:tokens` writes; `npm run design:shell:tokens:check` only checks freshness.
The browser-safe public `@kanbien/design-catalogue/shells` entry forwards these
generated templates and ShellTemplate type, with no Node/source JSON imports.

Product-design-v6 adds a shells map to v5. For example, selecting
`workspace:{template:"dashboard",version:1,overrides:{mainMinimum:"24rem"}}`
emits only Dashboard's checked literal policy under role workspace, plus selection
provenance in the manifest. Existing source versions and product outputs remain
unchanged. The catalogue product registers the two current authoring presets; the
Kanbien brochure is intentionally not migrated to shells in this slice.

## Region templates

[`07.layout/region-templates.json`](01.tokens/07.layout/region-templates.json)
authors seven proposed sizing recipes; [semantic values](01.tokens/02.semantic/region-sizing.tokens.json)
supply literal lengths. [Validation/selection](01.tokens/schema/region-templates.schema.ts)
delegates policy checking to shared contracts and permits only each template's
declared numeric/dimension overrides. Mode, viewport basis, aliases and unknown
parameters cannot be product overrides.

`npm run design:region:tokens` runs [buildRegionTemplates](02.resolvers/buildRegionTemplates.ts)
to validate every source before generating region-templates.ts. The `:check`
variant is read-only. `@kanbien/design-catalogue/regions` exposes `regionTemplates`
and type `RegionTemplate`, through [its browser entry](regions/index.ts), without
Node/source reads. The catalogue product registers these authoring presets;
production products compile only selected policies. No font regeneration occurs.
The [shared guide](../design-system/05.primitives/LayoutRegion/README.md) explains
sizing, refs, runtime fields, limits and production consumption.

This package owns font families/assets/licences/assessments, spectra and suggested
recipes. It is not a production app dependency. Shared rendering and generic
contracts live in [design-system](../design-system/README.md); products own their
selected designs. The examples below use the catalogue-only fixture provider,
which defaults to this catalogue product’s registered fixture design.
[Product compilation](02.resolvers/README.md) emits selected runtime artifacts
without the full authoring payload. Historical reports retain original paths.

## Catalogue fixture examples

Use this package when a page needs the same 24-track layout under different
spacing/width configurations. The page supplies content and a named design;
shared React components render the structure and generated CSS supplies values.
Typography adds native text/list APIs and its own per-design subset. There are
no backend product workflows in this package. The colour authoring entry below
adds colour families. All19 directions supply authored dark treatments through
the separate theme capability, now including warm-light Desert treatments.

## Colour recipes

`@kanbien/design-catalogue/colour` exports `colourCatalogue`: twelve primary
presets and nineteen directions with three accepted hue families, twelve approved
compositions and seven proposed version4 pairings each,
plus their three retained version1 treatments. The six are same-hue, nearby-hue,
contrasting-accent, muted-accent, high-contrast-accent and inverse-contrast.
The seventh, **Near-white**, keeps the same direction's hero/accepted colours but
uses page#FAFAFA, section#F4F4F4 and raised#FFFFFF. Each pairing source explicitly
supplies those three surfaces; the compiler validates near-white bounds and applies
them to every candidate/grey fallback without changing the parent source palettes.
Its ID is `direction--near-white`, version4. Its Default/raw policy is light-only;
its explicit Dark wrapper uses that direction's near-black treatment. Products can
explicitly select it through their existing source-v2 colour configuration; current
product selections are unchanged. Shared validation enforces the light reading
surfaces; this is not preview-only CSS or another universal colour-to-mood formula.
`resolveColourSelection(directionId, recipeId, selection)` finds an eligible
recipe and calls the shared [engine](../design-system/colour/README.md).
Historical + historical--same-hue + `{primary:"#2563EB",secondary:null,theme:"light"}`
returns requested blue, resolved#71A286, historical-botanical-blue, families, roles,
variables and pairs, plus recipe ID/version/direction. Futuristic maps the same
request to#7D53DB and its dark plasma-blue composition. Optional secondary maps inside the
selected family; the caller never feeds a resolved primary back as the request.
Cross-direction/unknown recipes reject. `ColourRecipe`, `ColourDirection` and
`ResolvedColourSelection` are types, not personality certification.

`availableColourThemes(directionId, recipeId)` returns `light,dark,desert` for all seven
current pairings across all19 directions and only `light` for retained legacy
treatments. UI labels light Default. Calling
`resolveColourSelection` with dark or desert compiles that direction's
[authored theme set](01.tokens/06.colour/themes.json) into the shared policy-v6
wrapper, then uses the shared resolver. Unknown themes and legacy Dark/Desert reject.
Default requests still use the original policy and produce unchanged roles.
The source's per-family dark surfaces, neutral, primary lightness ceiling and
highlight/shadow chroma scales become numeric palettes at compilation; no source
descriptions enter a production product. These are authored proposals, not a
font/personality reassessment or audience-perception guarantee.

Dark treatment sources are constrained to near-black, softly tinted large
surfaces by the shared validator. In Dark mode, inverse and high-contrast
relationships cannot replace page/hero backgrounds with saturated colour fields.
The theme-set/v2 source additionally has `desert`, exactly three treatments per
direction: registered `family`, `neutral` equal to page, and `surfaces` containing
page/section/raised HEX. Those are explicit warm sand/parchment swatches, validated
after rounding; the hero and accepted colour anchors are inherited unchanged.
`validateColourThemeSets` in [the schema](01.tokens/schema/colour-themes.schema.ts)
checks both v1 and v2. `compileColourThemePolicy(base,set,true)` explicitly emits
the three-theme policy-v6; omitting the third argument retains policy-v5 for
two-theme product-source-v3 compatibility. Incomplete Desert sources reject.
`DesertFamilyTreatment` describes these build-time inputs, not runtime metadata.
The shared [Desert contract](../design-system/colour/README.md#desert-and-explicit-capability-versions)
owns bounds, inverse precedence and runtime/engine identities.
The separate surface correction now requires compositions to retain the neutral
and page/section/raised colours of their declared parent family. For example,
Neutral's slate-blue variant uses slate paper, not the sibling sage canvas.
[Catalogue validation](01.tokens/schema/colour-catalogue.schema.ts) rejects each
cross-family substitution before generation, even if its contrast passes.
Recompile product outputs to consume this explicit catalogue value correction;
the shared engine/policy versions and retained legacy recipe values are unchanged.

Author seeds and recipes in [01.tokens/06.colour](01.tokens/06.colour/registry.json).
`02.resolvers/buildColours.ts` validates complete19-direction Dark sources and
1596 Dark and1596 Desert preset cases before output writes. Its result reports
`darkCombinations` and `desertCombinations`;
missing treatments reject. It also validates2280 Default auto-secondary combinations,
including1596 distinct v4 role maps. Its internal
[coverage assessor](02.resolvers/colourCoverage.ts) rejects duplicates and preset
pairs below the project separation floor before any output write,
before emitting `01.tokens/generated/colour-recipes.ts`. Run
`npm run design:colour:tokens` to write; `npm run design:colour:tokens:check` checks
without writing. This separate generator does not rebuild font data. The preview
uses the public colour entry; products compile selected results only. The closed
schema requires all seven pairings per direction and retains known legacy IDs;
recipe versions must match policy shape. Direction-specific rationale and bounded
hue/chroma/surface choices are authored heuristics, not personality certification.
The v4 engine preserves the original24 v1 role values, but new directions no longer
preserve arbitrary requested hue. [directions/](01.tokens/06.colour/directions/)
owns57 accepted hue families,228 compositions and source-specific rationale.
First choose closest accepted family hue; then choose the composition whose
request hue is nearest inside that family. This preserves restricted hue vocabularies
while giving every default primary its own approved tone/companion/banner treatment;
custom inputs follow the same rule. The catalogue envelope is version3.
[references.json](01.tokens/06.colour/references.json) records URLs, review dates,
visual cues and limitations. Pairing source policies name direction/strategy;
the compiler injects validated numeric/HEX candidates, keeping one authoring owner.
References are contextual inspiration; authored HEX colours are not claimed to be
extracted from artwork or measured emotional responses. Unpublished version2
and version3 catalogue selections reject after their explicit v4 migration. Shared legacy v2
policy compatibility remains separate from catalogue admission.

## Use the public API

The preview app is the first consumer, not the only permitted consumer.
Import the public stylesheet once at the consuming app's entry point:

```tsx
import "@kanbien/design-catalogue/styles.css";
import {
  DesignProvider, PageContainer, Grid, GridItem,
} from "@kanbien/design-catalogue";

export function Example() {
  return (
    <DesignProvider design="design-one">
      <PageContainer width="wide">
        <Grid composition="main-sidebar">
          <GridItem>Main content</GridItem>
          <GridItem>Supporting content</GridItem>
        </Grid>
      </PageContainer>
    </DesignProvider>
  );
}
```

At at least 64rem of available grid width, the regions span 16 and 8 tracks.
Between 40rem and 64rem they span 12 each; below 40rem they stack in their original
order. Changing only the provider to `design-two` selects 40px gutters instead
of 24px, 8px configured gaps instead of 16px and different container maxima.
The same component instances and composition remain in use.

Importing the package requires its compiled `dist/` output; the stylesheet
entry point publishes source CSS and generated variables through an explicit
export. Consumers do not deep-import files or use TypeScript aliases to bypass
that boundary. React is a peer dependency and must be supplied by the application.

## Commands

Catalogue generation: npm run design:tokens; freshness: npm run design:tokens:check.
Build authoring runtime: npm run design:catalogue:build. Shared-only checks use
npm run design:check. The product composition/ownership guide supersedes earlier
single-package descriptions below.


Run from the repository root:

```bash
npm run design:tokens
npm run design:check
npm run design:preview:build
npm run design:dev
```

The first command maintains fifteen generated artifacts from validated sources,
updating only changed outputs.
`design:tokens:check` is the read-only stale-output check. `design:check` builds,
type-checks and tests shared rendering only. The catalogue's own focused
generation/build/boundary proof is `bash scripts/03.product/design/check-catalogue/script.sh`.

`design:dev` starts the catalogue product on port 5185. It does not rebuild
dependencies or regenerate tokens. Build shared rendering and the catalogue
before first use, as shown in the product guide.
To rebuild JS/declarations as package source changes, use a second terminal:

```bash
npm run watch --workspace @kanbien/design-catalogue
```

After token-source changes, regenerate explicitly. The preview receives generated
CSS changes through the public stylesheet. See the
[preview guide](../../apps/design-system-preview/README.md) for browser commands.

## Files and responsibilities

The numbered folders provide a stable reading order, not an execution sequence
or a dependency rule. Public imports still use `@kanbien/design-catalogue` and
`@kanbien/design-catalogue/styles.css`; consumers do not import numbered internals.

```text
packages/design-catalogue/
├── 01.tokens/
│   ├── 01.foundation/
│   │   ├── font-families.json
│   │   ├── font-catalogue.json
│   │   ├── typography-presets.json
│   │   └── typography.tokens.json
│   ├── 02.semantic/
│   ├── 03.builder/
│   ├── 04.designs/
│   ├── 05.brand-profiles/
│   ├── schema/
│   └── generated/
├── 02.resolvers/
├── 04.providers/
├── 06.patterns/
└── tests/
```

| File or folder | Responsibility |
| --- | --- |
| `package.json` | Public exports, React peer, build/check commands; no private source exports. |
| `tsconfig.json` | Strict compilation and declaration output for the browser runtime. |
| `tsconfig.check.json` | No-emit checks including tools and compile-pass/fail examples. |
| `index.ts` | Forward the public names described below; does not implement their behaviour. |
| `styles.css` | Ordered token, base, layout and typography cascade layers. |
| `validation.ts` | Closed `LayoutInputError` codes for invalid runtime props. |
| `01.tokens/` | Foundation values, semantic defaults, private builder mapping, named designs, schemas and generated outputs. |
| `02.resolvers/` | Source validation, independent per-design resolution and explicit generation/checking. |
| Shared `../design-system/03.foundations/base.css` | Scoped sizing defaults; no page-wide reset or background. |
| `04.providers/` | Catalogue fixture adapter; delegates scope rendering to the shared provider and inherits the catalogue product registry. |
| Shared `../design-system/05.primitives/` | Grid/grid regions and native list/depth implementations. |
| `06.patterns/` | Authoring-specific typography data; shared layout/CSS lives in design-system. |
| Shared `../design-system/07.components/` | Page container and native typography APIs; see the typography guide below. |
| `tests/` | Configuration/error cases, server-rendered component behaviour, type fixtures and package boundaries. |

The token source/schema walkthrough is in [01.tokens/schema/README.md](01.tokens/schema/README.md).
Generated files are derived outputs; do not maintain a second set of hand-edited values.

## Public names

| Export | Implementation and meaning |
| --- | --- |
| `DesignProvider`, `DesignProviderProps` | [Provider](04.providers/DesignProvider.tsx): accepts a supported `design`, defaults to the registered default and sets `data-ds-design`. Accepts normal div attributes except arbitrary inline styles. Rejects unsupported unchecked IDs. Also accepts a proposed calibration ID, mutually exclusive with legacy typography. No network loading or runtime token resolution. |
| `PageContainer`, `PageContainerProps` | [Container](../design-system/07.components/PageContainer/PageContainer.tsx): owns gutters and content maximum; accepts `width` and `placement`. Renders an outer shell and inner content region. |
| `containerWidths`, `ContainerWidth` | [Options/types](../design-system/07.components/PageContainer/PageContainer.types.ts): `reading`, `wide`, `full`. Maxima measure content width, excluding outer gutters. |
| `containerPlacements`, `ContainerPlacement` | Same types file: `center` (default) and logical `start`. This changes container placement, not text alignment. |
| `Grid`, `GridProps` | [Grid](../design-system/05.primitives/Grid/Grid.tsx): establishes its own available-width query boundary and 24-track inner grid. Optional `composition` requires exactly its declared number of direct regions. |
| `GridItem`, `GridItemProps`, `GridSpan` | [Item](../design-system/05.primitives/Grid/GridItem.tsx) and [types](../design-system/05.primitives/Grid/Grid.types.ts): span is an integer 1..24, default 24. In a named composition the responsive recipe owns spans; in an explicit-span grid the requested spans remain fixed. |
| `compositions`, `Composition`, `isComposition` | [Catalogue](../design-system/06.patterns/layout/compositions.ts): single, two, three, four, six, eight, twelve and main-sidebar. The predicate checks an unknown selection without coercion. CSS implements the shared responsive table in the layout standard. |
| `designIds`, `DesignId`, `designOptions`, `defaultDesign`, `isDesignId` | [Generated catalogue](01.tokens/generated/design-ids.ts): IDs, bounded labels, explicit default and an unknown-value predicate. Derived from the registry, not a manually maintained switch statement. |
| `tokenNames`, `TokenName` | [Generated names](01.tokens/generated/token-names.ts): the emitted semantic/builder CSS-variable names. They do not expose a runtime token JSON loader. |
| `LayoutInputError` | [Closed error](validation.ts): safe code only; `design.unsupported`, `layout.width`, `layout.placement`, `layout.composition`, `layout.span`, `layout.child-count`. The UI owner decides how to present a failed render. |
| Heading, Text, Code, Quote and their props; HeadingLevel | [Native typography guide](../design-system/07.components/Typography/README.md): headings, paragraph-like roles, escaped code and quotations with explicit semantics. |
| List, ListItem and their props | [List guide](../design-system/07.components/Typography/README.md#lists-and-constrained-regions): native ul/ol/li, validated starts and structural marker cycles. |
| typographyRoles, headingVariants, textVariants and their types | [Generated catalogues](01.tokens/generated/typography-roles.ts): visual-role options, consumed by the native APIs. |
| fontProfiles, FontProfileId | [Generated font catalogue](01.tokens/generated/font-profiles.ts): validated IDs, typed ordered stacks and serialized cssFamily values. The entry point forwards these constants for inspection; they neither load fonts nor add arbitrary font props to shared components. |
| fontAssets, BundledFontId | [Generated asset manifest](01.tokens/generated/font-assets.ts): 240 bundled font IDs, family names, versions, permitted requests, face ranges, sizes and SHA-256 values. Describes assets; it does not start font requests or certify browser availability. |
| bundledFontFamilies, BundledFontFamily | Same generated asset file: compact ID/label/family summaries for browser loading indicators. Derived from verified assets; no browser dependency on their detailed provenance. |
| brandAxes, brandPositionLabels | [Generated brand metadata](01.tokens/generated/brand-profiles.ts): four ordered five-position axes and readable labels. Positions are discrete, not font interpolation. |
| brandProfiles, BrandProfileId | [Generated brand summaries](01.tokens/generated/brand-profiles.ts): 625 curated profiles, spectra, approved pairings, defaults and limits. These are brand recipes, distinct from the existing font-stack profiles. |
| brandTypographyOptions, BrandTypographySelection | Same generated file: all approved profile/pairing/preset tuples and their CSS scope IDs. The union preserves permitted combinations rather than independently permitting any preset with any profile. |
| selectFontCandidates and its query/result/candidate types; personalityEndpoints and endpoint/role types | [Candidate API walkthrough](#assessment-based-candidates-and-broader-pairings): query existing assessments with explicit native-role eligibility, authored fit and visible secondary judgments. Does not create recipes or mixed-profile scores. |

LayoutInputError also retains closed typography.level/variant/code/list/start
codes for invalid public typography input. The legacy class name is preserved.
Registry v2 now requires layout v1 plus typography v4. Both local entries
migrate together; design IDs, layout values and native component APIs are unchanged.
The resolved documentation schema is kanbien.resolved-design/v7 and includes
typographyVersion, font metadata, brand profiles, compiled variants and provenance.

Unknown runtime options throw before their component renders. Types reject
unsupported selections at compile time where possible; tests deliberately cross
the unchecked boundary to prove runtime checks too.

## Font configuration

For a serif heading with a medium weight, edit the role configuration rather
than the React call. [The font guide](01.tokens/schema/README.md#font-profiles-and-role-configuration)
shows the profile -> foundation -> semantic role -> design override -> generated
CSS path. Every role has family, size, weight, style, tracking, kerning, leading
and following space. Typography v4 accepts configured ordered named/generic
stacks, numeric weights 1..1000, normal/bold aliases, normal/italic/oblique style,
-0.05..0.2em tracking and auto/normal/none kerning. No remote font loading,
variable-font axis controls, relative weights or CSS-wide reset values are added.

Profile data lives in 01.tokens/01.foundation/font-families.json. The three
system profiles retain their family order and generic fallbacks; named families
are now serialized with quotes. Extra standalone profiles cover serif,
sans-serif, system-ui, cursive, fantasy, math and monospace. A valid request
does not establish which physical font or weight is installed on the device.

## Brand typography without component forks

A traditional, warm and approachable voice can keep the same grid:

```tsx
import "@kanbien/design-catalogue/styles.css";
import { DesignProvider, Heading, Text } from "@kanbien/design-catalogue";

export function Example() {
  return (
    <DesignProvider
      design="design-one"
      typography={{ profile: "warm-heritage", pairing: "cormorant-garamond-with-nunito", preset: "quiet" }}
    >
      <Heading level={1} variant="title">A familiar voice</Heading>
      <Text>The same paragraph component, with a different voice.</Text>
    </DesignProvider>
  );
}
```

The title requests "Cormorant Garamond Variable", serif at 400 and 2.5rem;
paragraphs request "Nunito Variable", sans-serif at 1rem with 1.75 leading.
The emotional quote uses a supplied italic body face. In a narrow grid the
existing heading caps still apply. Nothing about this changes layout tokens.

Four spectra each have five choices: an extreme, a leaning position, neutral,
the opposite leaning position and opposite extreme. All 625 combinations have
an intent description and three recommended coordinated banner/heading/body sets with
reasons. These are curated creative proposals, not a personality classifier.
The shared source tables deliberately reuse successful combinations rather
than claim 625 unrelated art directions.

For an explicit all-neutral voice:

```tsx
<DesignProvider
  typography={{ profile: "voice-2222", pairing: "inter-with-source-sans-3", preset: "balanced" }}
>
  <Heading level={1} variant="title">A measured voice</Heading>
  <Text>Clarity without a deliberately extreme visual signal.</Text>
</DesignProvider>
```

The existing sixteen extreme IDs remain valid. Their former selections,
including signature/alternative and the first web-font additions, remain as
labelled legacy alternatives. Recommended defaults deliberately change to
stronger voices; this is not a promise to preserve old profile styling.
Registered designs remain unprofiled and unchanged. Omit typography to restore
the design's own complete typography. Nested providers reset independently.

The [provider](04.providers/DesignProvider.tsx) legacy typography prop contains
exactly profile, pairing and preset. Generated types reject unapproved combinations; unchecked invalid
objects throw the fixed brand.selection error before rendering. The provider
only forwards validated generated scope identifiers. It never resolves raw
JSON, chooses a font from a personality score or supplies arbitrary inline styles.

The [configuration guide](01.tokens/schema/README.md#brand-typography-sources)
maps the registry, retained extreme records and authored recipe tables into
generated profiles. Build-time CSS factoring shares a complete 128-variable
typography reset, profile metrics, heading/body families, independent banner family-and-weight scopes and scales. Each of the
4,706 permitted selections is compared with direct resolution in package tests.
Browser metadata shares explanation fragments; assembling an explanation is not
runtime token resolution. CSS is bounded to 350 KB and the generated profile
module to 450 KB, rather than duplicating thousands of complete token maps.


## Brand and banner roles

This heading remains for existing links. Brand identity/signature typography is
retired: logos and wordmarks are supplied by products, not generated here.
Banner remains the short, expressive marketing/hero heading role. It does not
change ordinary heading semantics or body copy. Each recommended legacy profile
set supplies banner/heading/body fonts and the permitted banner weight; existing
selection IDs remain valid.

Illustrative consumer, using a real approved selection:

```tsx
<DesignProvider typography={{profile:"technical-vanguard",pairing:"orbitron-with-source-sans-3",preset:"dramatic"}}>
  <Heading level={1} variant="banner">Make your mark.</Heading>
  <Heading level={2}>Readable content heading</Heading>
  <Text>Longer explanations retain the reading font.</Text>
</DesignProvider>
```

For that set, banner uses Rubik Glitch/400, ordinary headings Orbitron/700 and
reading text Source Sans 3/400. Banner renders h1 because the caller chose level 1,
not because of its size. Dramatic banner size is 6rem; narrow grids cap it at 3rem.
All eight fields reset at nested boundaries. Retained legacy pairs use their
heading family/profile weight for Banner. All fifteen remaining semantic roles
keep their pre-retirement values. Text variant brand, identity tokens/fields and
candidate role brand now reject rather than alias to Banner. The
[retirement review](../../docs/03.product/design/font-personality/brand-role-retirement-2026-11-06.md)
links the archived source and preservation checks.

The [marketing standard](../../.agentic/03.product/design/standards/marketing-typography.v1.md)
owns these migrations and its
[tracker](../../.agentic/03.product/design/plans/implementation/marketing-typography-v1.md)
records proof and pending human visual acceptance.

## Bundled fonts and notices

The catalogue contains 240 exact-version, self-hosted families: 67 variable and 173 static. System and generic fallback stacks do not count toward the 240.
The initial six remain: Lora, Playfair Display, Inter, Source Sans 3,
Space Grotesk and JetBrains Mono. The stronger range adds:

- Cinzel, Bodoni Moda, EB Garamond and Cormorant Garamond for inscriptional,
  formal, literary and calligraphic voices.
- Literata and Newsreader for measured editorial reading.
- Unbounded, Syne, Bricolage Grotesque, Anybody and Orbitron for conspicuous
  geometric, experimental, playful, poster-like and futuristic headings.
- Caveat and Dancing Script for handwritten and flowing-script heading alternatives.
- Recursive, Nunito, Atkinson Hyperlegible Next and Archivo for technical,
  rounded, distinctive-reading and industrial alternatives.

These assignments are authored judgments to review with actual content.
A display face is not automatically suitable for paragraphs, and a font name
does not establish accessibility. The 294 supplied Latin normal/italic faces
cover the selected uses; unsupported characters can still use generic fallbacks.

Marketing additions include editorial serif, woodtype, blackletter, ornate
calligraphy, signage, Art Deco, handwritten, stencil, pixel and experimental
lettering. The [authored catalogue](01.tokens/01.foundation/font-catalogue.json)
lists every family, discovery tag and exact source; the
[recipe data](01.tokens/05.brand-profiles/spectrum-recipes.json) explains intended
character and explicitly approves uses. Genre-led choices such as Nosifer are
specific creative alternatives, not universal definitions of a spectrum extreme.

Static families only supply declared weights/styles: Bungee is 400 normal;
UnifrakturCook is 700 normal. Marketing weights are independent of normal
heading weights. Banner disables synthetic faces; original binaries remain
unchanged. The source guide explains their confined package/file conventions.

The public stylesheet declares font-display: swap. Vite resolves pinned package
asset URLs and emits same-origin WOFF2 files; no runtime Google stylesheet/CDN
request is made. Only used faces load. Token generation/checking validates
installed versions, capabilities and hashes without downloading or repairing
dependencies. Dependency installation remains the explicit acquisition step.

The public asset @kanbien/design-catalogue/font-licenses.txt preserves the fonts'
original notices, plus the reviewed upstream Source Sans attribution. The
preview imports it with Vite's ?url asset suffix and links the emitted file.
Other consumers must preserve and deliver notices too; the export alone does
not put them in an application deployment. See
[OFL use guidance](https://openfontlicense.org/how-to-use-ofl-fonts/) and the
[bundled source guide](01.tokens/schema/README.md#bundled-font-catalogue-v2).

The preview reports loading, ready, failed or unsupported inspection for active
Latin requests, with fallbacks and obsolete-selection isolation. Those checks
do not certify every glyph, language or assistive technology.



## Shared brand brief — proposed art direction

A playful brand may need cartoon-like banner lettering without putting form
labels or long paragraphs in that face. The public `artDirection` metadata
describes that shared intent and its role limits. It does not choose fonts,
change provider props or implement colour, shape, layout or motion recipes.

| Source / output | Responsibility |
| --- | --- |
| [art-direction/axes.json](01.tokens/05.brand-profiles/art-direction/axes.json) | Explicit assumed context, invariants, shared copy, forty-five definitions across nine axes and three usage policies. |
| [art-direction/references.json](01.tokens/05.brand-profiles/art-direction/references.json) | Nineteen proposed anchors with observable display/reading/interface requirements and explicit sample states. |
| [art-direction.schema.ts](01.tokens/schema/art-direction.schema.ts) | Build-only artDirectionAxes vocabulary and validateArtDirection validation; structured field guide for v4 and its compatibility bridge. |
| [brand-axes.ts](01.tokens/schema/brand-axes.ts) | Separate unchanged four-axis vocabulary for the legacy 625-profile typography engine. It does not gain the five newer review axes. |
| [generated/art-direction.ts](01.tokens/generated/art-direction.ts) | Readonly generated review metadata; never edit directly. |

The root entry point forwards `artDirection`, `ArtDirection`,
`ArtDirectionAxis` and `ArtDirectionReference` from the generated module.
The value exposes nine axes, rolePolicies and nineteen references; the types
restrict their exact fields and IDs. They are not new DesignProvider props.
The unpublished review sources and generated schema explicitly migrate to v4,
revision4 for identity-role retirement; old source shapes fail rather than silently changing meaning.

Illustrative consumer outside the package:

```ts
import { artDirection } from "@kanbien/design-catalogue";
const historical = artDirection.references.find(ref => ref.id === "historical")!;
console.log(historical.status); // proposed
console.log(historical.sample.kind); // uncalibrated
console.log(artDirection.rolePolicies.map(policy => policy.id));
// ["display", "reading", "interface"]
```

Generation reads the two sources after expanding the existing typography
profiles. The validator requires all nine axes, forty-five positions, three policies
and nineteen unique neutral/single-extreme references. Every reference contains
mustShow, mayUse and mustNot instructions for display, reading and interface.
These are review constraints, not an implemented font classifier.

For a richer example, the Conventional anchor retains a legacy-four-axis
comparison with voice-0222. Validation explicitly maps Conventional to the old
traditional coordinate and Approachable to accessible; it checks the remaining
old coordinates too. This does not resolve era/tone/world/atmosphere/setting. Those ten non-legacy
extreme anchors must be uncalibrated and cannot quietly borrow a
neutral font sample. The internal legacy fixture still uses four axes and 625
profiles. Nine five-position axes describe 1,953,125 possible briefs, not an
authored catalogue of mixed recipes. The public page has nineteen directions.

Missing/malformed files fail with source.read-failed/source.parse-failed.
Invalid content uses fixed art-direction.shape/coverage/reference or shared
shape/key errors without echoing rejected values. Validation happens before
output writes. Brief-only generation changes art-direction.ts; calibration outputs
are separate, described below. The ten earlier font/layout outputs stay unchanged.

The internal art-direction regression fixture consumes this metadata and shows
nine explicitly labelled old comparisons and ten uncalibrated comparison states.
The [public review page](../../apps/design-system-preview/README.md#art-direction-review)
instead uses the separately authored calibrations below for all nineteen
directions. Neither mode saves approval or certifies a viewer's perception.

The [standard and companion guide](../../.agentic/03.product/design/standards/brand-art-direction.v1.md)
owns interpretation; the
[tracker](../../.agentic/03.product/design/plans/implementation/brand-art-direction-v1.md)
records the active revision, proof and open calibration.

## Proposed typography calibrations

To test whether playful really looks playful, choose an explicitly authored
treatment rather than asking the old four-axis engine to infer a new axis.
Nineteen proposed directions cover the brief's neutral and eighteen extremes.
They do not approve fonts, replace the 625 legacy profiles or resolve mixed briefs.

| File | Job |
| --- | --- |
| [calibration.json](01.tokens/05.brand-profiles/art-direction/calibration.json) | Nineteen five-option face/weight/style/tracking/leading records, scale, rationale and cross-axis watch-out. |
| [calibration.schema.ts](01.tokens/schema/calibration.schema.ts) | validateCalibrations and calibrationFieldGuide check exact coverage, brief revision, actual bundled capabilities and conservative reading/interface boundaries. |
| [compileCalibrations.ts](02.resolvers/compileCalibrations.ts) | compileCalibrations reuses resolveTypography and capability checks to produce complete scopes and review metadata. |
| [typography-calibration-ids.ts](01.tokens/generated/typography-calibration-ids.ts) | Tiny runtime ID list and guard; ordinary providers do not import the descriptive catalogue. |
| [typography-calibrations.ts](01.tokens/generated/typography-calibrations.ts) | Generated actual primary families, face requests, sizes and rationale for the preview or other review consumers. |
| [typography-calibrations.css](01.tokens/generated/typography-calibrations.css) | Complete scoped variables for all native roles; imported by the public stylesheet after ordinary tokens. |

The root entry point forwards typographyCalibrations and TypographyCalibration,
plus typographyCalibrationIds, TypographyCalibrationId and the
isTypographyCalibrationId guard. Data/types come from generated modules; the
guard tests the small fixed ID list. The provider owns the scope attribute.
Calibration generation added three artifacts to the preceding eleven, for
fourteen at that slice; the font-assessment extension below adds a fifteenth.
the original calibration slice preserved the old eleven values. The subsequent
forty-family extension deliberately updates asset/catalogue/notice outputs;
registered designs and legacy profile mappings remain unchanged.

Illustrative application code, outside the package:

```tsx
import { DesignProvider, Heading, Text } from "@kanbien/design-catalogue";
import "@kanbien/design-catalogue/styles.css";

export function ProposedCampaign() {
  return <DesignProvider calibration="playful">
    <Heading level={2} variant="banner">Make room for what matters.</Heading>
    <Text>A readable companion carries the longer explanation.</Text>
    <Text variant="helper">Required. Use a name your team recognises.</Text>
  </DesignProvider>;
}
```

The caller chooses playful explicitly. Generation maps its Lilita One banner
to an actual 400 normal face, while Nunito reading and Atkinson
Hyperlegible Next interface text remain quieter. The public components consume
scoped CSS; they do not parse calibration.json or infer brand personality.
Family fallback order and asset delivery remain owned by the existing catalogue.
The preview observes requested faces through FontFaceSet; importing CSS alone
does not prove they loaded or that the result is readable.

For an untrusted proposed ID, call isTypographyCalibrationId(value) before
rendering. Unknown runtime IDs and simultaneous calibration/typography props
throw the fixed typography.calibration error. The TypeScript prop union also
rejects mixed selections. Controlled attributes overwrite forged native
data-ds-calibration values. Removing the prop or nesting an ordinary design
restores its own complete typography; nested calibrations remain independent.

Each recipe has banner/heading/reading/interface roles. The compiler uses
existing preset sizes, preserves code as JetBrains Mono, and resolves all fifteen
semantic roles before emitting CSS. Original/alternate/contrast choices retain
their legacy curated capability boundary. Newly named choices require reviewed
exact-instance eligibility for every role; restricted banner use additionally
declares short-large-display conditions. Reading and interface remain normal,
400..600 and bounded in spacing/leading. Neither route certifies universal legibility.
Unsupported styles/weights, decorative functional faces, unsafe prose, missing
anchors and wrong brief revisions fail before output writes with fixed
calibration.shape/reference/capability or existing source/token errors.

The [preview guide](../../apps/design-system-preview/README.md#art-direction-review)
explains proposed-versus-legacy mode, actual font readiness and review questions.
[Unit tests](tests/calibration.test.tsx) cover the contract, complete deterministic
scopes, public guards and failure-before-write. Actual fonts, loading fallback,
scope isolation and narrow/enlarged behaviour have
[browser consumers](../../apps/design-system-preview/tests/calibration.spec.ts).
These checks do not certify visual fit, accessibility or multilingual support.

## Layout details and limits

Column gap is the configured maximum capped at available width divided by 48.
This leaves room for 24 tracks and 23 gaps on narrow screens. Row gap retains
its configured value. The preview reports the effective measured gap.

Nested grids independently divide their own available width into 24 tracks.
Long text can wrap within regions; consumers own intentional local scrolling
for content such as code. Shared layouts do not clip the whole page to mask overflow.

The grid is transparent. The white canvas, region outlines, overlay and controls
are all preview-owned. There are no application routes, backend clients, persisted
tenant preferences or design-specific renderer forks.

## Governance and proof

The [design workflow](../../.agentic/03.product/design/workflows/implement-design-system.md)
and [layout/configuration standards](../../.agentic/03.product/design/README.md)
own future changes. The [tracker](../../.agentic/03.product/design/plans/implementation/layout-foundations-v1.md)
records current proof and visual acceptance status.
The [typography tracker](../../.agentic/03.product/design/plans/implementation/typography-foundations-v1.md)
records the subsequent subset/API/specimen work and its independent visual review.
The [font foundations tracker](../../.agentic/03.product/design/plans/implementation/font-foundations-v2.md)
tracks the later v2 data migration and its independent proof/review status.

Automated checks establish supported configuration, API/boundary behaviour and
selected Chromium geometry. They do not establish human visual acceptance,
all-browser compatibility or production deployment.

This chat has an explicit exception for the newer diagnostic-adoption machinery
missing from its baseline. Closed validation errors and their caller tests are
implemented; integration with the newer Core record APIs and adoption ledger is
a documented follow-up, not a claimed diagnostic compliance result.


## Pairing breadth and curated font descriptions

For five interpretations of Playful without changing its spectrum coordinates,
use the existing generated anchor's pairings array. The original ID still selects
its preceding recipe; four explicit alternatives expose different coordinated sets.

Illustrative application selection, outside this package:

```tsx
import { typographyCalibrations, DesignProvider, Text } from "@kanbien/design-catalogue";

export function CartoonIdentity() {
  const playful = typographyCalibrations.find(item => item.id === "playful")!;
  const choice = playful.pairings[1];
  return <DesignProvider calibration={choice.id}>
    <Text variant="brand">Common Ground</Text>
    <Text>Quiet reading remains separate from expressive identity.</Text>
  </DesignProvider>;
}
```

This selects playful--alternate: Kablammo identity, Bagel Fat One banner, DM Sans
heading/reading and Work Sans interface. The source contains real normal weights;
the generator resolves all fifteen native roles before CSS exists. The provider
sets the closed generated ID, not runtime font declarations. The preview changes
that ID using its separate Font pairing dropdown and resets to the original when
another anchor is chosen. All nineteen anchors currently have five choices,
95 complete scopes in total. No mixed-axis profiles are invented. Calibration v4
permits 2..7 complete alternatives rather than imposing exactly two; old v3
envelopes reject instead of silently changing their contract.

| Owner | What it does |
| --- | --- |
| [font-curation.json](01.tokens/01.foundation/font-curation.json) | Forty added families' descriptions, observable feature tags, proposed roles, limits, companion IDs and reviewed primary-source links. Does not classify all previous families. |
| [font-curation.schema.ts](01.tokens/schema/font-curation.schema.ts) | validateFontCuration checks bounded content, duplicate/unknown IDs, supported roles, companions and confined provenance links. Links are metadata, never generation-time fetches. |
| [calibration.json](01.tokens/05.brand-profiles/art-direction/calibration.json) | Explicit v4 / brief 4 envelope preserves all preceding 57 selections and adds 38, each with preset, rationale and per-role native face requests. |
| [compileCalibrations.ts](02.resolvers/compileCalibrations.ts) | Compiles all 95 recipes through the normal resolver and capability checks; groups choices beneath each generated anchor. |
| [index.ts](index.ts) | Forwards fontCurations and FontCuration from the existing generated font-assets module, plus the existing calibration metadata/ID exports. No extra generated file is introduced. |

fontCurations is readonly descriptive review data for the forty additions;
FontCuration is one generated entry's type. Current consumers include the preview's
About these fonts disclosure. Future inspectors can reuse this metadata but must
not treat tags or companion suggestions as an automatic personality score or
licensing/accessibility certification.

240 bundled plus three device entries fit the catalogue's bounded 256-entry contract.
Stacks also retain seven generic fallbacks, making 250; their explicit bound is
256. Variable faces are preferred for new multi-weight companions; custom axes
and animation are not supported here. Static Kablammo/Sixtyfour use their default
instances. All notices and exact installed versions/asset hashes remain owned by
the existing catalogue and asset builder.

[Focused curation tests](tests/font-curation.test.tsx) and
[calibration tests](tests/calibration.test.tsx) exercise source/provider constraints.
The [browser expansion cases](../../apps/design-system-preview/tests/font-expansion.spec.ts)
check the generated selections and actual delivery of the forty earlier additions.
Execution results and still-open human acceptance belong to the
[tracker](../../.agentic/03.product/design/plans/implementation/brand-art-direction-v1.md).



## Font-fit collection

To inspect a font's suitability without changing the current design, import
fontPersonality from this package. It is generated review data, not an automatic
font selector. The public FontPersonality and FontPersonalityEntry types are
deeply readonly views of the [public data contract](font-personality.types.ts);
[index.ts](index.ts) forwards the types/value rather than implementing scoring.

Illustrative consuming code outside the package:

```ts
import { fontPersonality } from "@kanbien/design-catalogue";
const kablammo = fontPersonality.fonts.find(font => font.id === "kablammo")!;
const playful = kablammo.assessment!.matches.playful.score; // 100, a proposed fit
const interfaceUse = kablammo.assessment!.roles.interface.status; // unsuitable
const inter = fontPersonality.fonts.find(font => font.id === "inter")!;
const restrained = inter.assessment!.matches.minimalist.score; // 100, authored fit
```

These values are tested against the authored collection. All 240 bundled families
have two same-assistant visual passes, eighteen explained endpoint entries and five
role decisions: 4,320 numeric judgments and 1,200 role decisions. The reviewed
instance is normal 400 except UnifrakturCook's actual native normal 700.
Future unassessed records may still use null; null is never zero fit.
Following [targeted reassessment](../../docs/03.product/design/font-personality/targeted-reassessment-2026-11-06.md),
Megrim has Historical 25/100 (medium) and Futuristic 75/100 (high assessor confidence).
Earlier null and 50/50 decisions remain in its report history. Agent review is not human approval,
and the fit index is suitability, not a measured percentage or statistical
confidence value. The [practical recommendation method](../../.agentic/03.product/design/standards/font-personality-calibration.v1.md)
uses typographic knowledge, actual specimens, primary descriptions and explicit
comparisons. Current confidence labels are assessor judgments; model benchmarks
and owner expertise are not prerequisites for ordinary design recommendations.

The [collection guide](01.tokens/schema/font-personality.v1.guide.md) walks through
the editable source, validator, generator, evidence reader, generated module,
exports, examples and failures. It also links the 240 dated reports and 480 current captures.
Runtime consumers must use the generated public value, not import raw JSON or
validators. Unknown/stale/rejected data is not eligibility; restricted roles
must honour their conditions. No general profile matcher,
approval persistence is implemented by individual-font assessment. The separate
[nine-axis migration](../../docs/03.product/design/font-personality/nine-axis-migration-2026-11-06.md)
adds six directions and eighteen explicit paired treatments, not automatic ranking.

## Practical recommendations and optional measurements

The [assessment workflow](../../.agentic/03.product/design/workflows/assess-font-personality.md)
governs existing and new fonts. The agent assesses all eighteen extremes against
the real face and named comparisons, explains its judgment, then records
banner/heading/reading/interface restrictions separately. Source descriptions
support the judgment without needing to explicitly name every spectrum.

[fontPersonality](01.tokens/generated/font-personality.ts) is the existing public
collection. Its validator and report/capture checks remain. The
[collection review](../../docs/03.product/design/font-personality/collection-review-2026-11-06.md)
added 111 assessments and retained the earlier nine decisions. The
[240-family expansion](../../docs/03.product/design/font-personality/collection-expansion-240-2026-11-06.md)
adds another 120 individually reviewed families without changing the original
120 assessment records or the 39 recipes at that stage. The subsequent
nine-axis migration retains all 240 prior twelve-match/role decisions, explicitly
adds six judgments per font, and grows coordinated choices to 57. Inspect all of them in the preview's
Font assessments view; admission alone does not approve a coordinated pairing.
The single-endpoint query below now consumes those assessments and actual role/
capability restrictions. Mixed-profile matching and automatic pairing remain
unimplemented; the query does not quietly rewrite the preceding recipes.

## Assessment-based candidates and broader pairings

For an urban banner, search the assessed catalogue rather than only the families
already used in recipes. The current 95 recipes use 132 of 240 families after
identity-role retirement; the remaining 108 are not rejected fonts or missing assessments. Pairing coverage
and individual fit are different questions. The preview's Font candidates view
shows both, and links candidates to actual isolated or already-authored specimens.

| Public name / file | Responsibility |
| --- | --- |
| `selectFontCandidates` in [fontCandidates.ts](06.patterns/typography/fontCandidates.ts) | Pure query over a validated collection and registered assets. Validates the request, filters role/native-instance eligibility, applies minimum fit and returns a stable shortlist. No font loading, file/network access, approval or recipe synthesis. |
| `FontCandidateQuery` | One endpoint, one role, optional anchored minimumFit (default 75) and includeRestrictedDisplay (default false). No mixed-axis tuple or arbitrary weights/styles. |
| `FontCandidateResult` | Either ok:true with normalized query, considered/eligible counts and candidates, or ok:false with the fixed candidates.query error. An empty successful shortlist does not relax constraints. |
| `FontCandidate` | Font ID, exact instance, target match, supported/restricted roleStatus, roleReason and all seventeen otherMatches. References readonly assessment data; callers must not mutate it. |
| `personalityEndpoints`, `PersonalityEndpoint`, `PersonalityRole` in [font-personality.types.ts](font-personality.types.ts) | Shared eighteen-endpoint vocabulary and four-role types. The entry point forwards them; it does not maintain another live score table. |
| [font-eligibility.ts](font-eligibility.ts) | Internal supportsAssessedRole helper shared by the query and build validator. Checks review state, evaluated role, exact version/weight/style/asset SHA and explicit restricted-display context. Not a new public export. |

Illustrative caller outside the package:

```ts
import {fontPersonality, fontAssets, selectFontCandidates} from "@kanbien/design-catalogue";
const result = selectFontCandidates(fontPersonality, fontAssets, {
  endpoint: "urban", role: "banner", minimumFit: 100,
});
if (result.ok) {
  const candidate = result.candidates.find(font => font.id === "bungee-inline")!;
  console.log(candidate.id, candidate.match.score, candidate.roleStatus);
  // bungee-inline 100 supported
}
```

The caller supplies generated inputs whose source/evidence freshness is checked
before generation. The function is not a raw-JSON validator. It excludes missing,
draft, rejected, stale, unknown and incompatible native instances; null fit never
becomes zero. It orders target authored fit descending, then font ID ascending.
Assessor confidence is returned separately, not multiplied into fit. All other
scores/reasons/caveats remain visible: strong urban fit does not assert neutral
historical or maximalist appearance. No scientific percentage is inferred.

For a restricted Alex Brush Banner instance, explicitly request
includeRestrictedDisplay:true. The result still says restricted and includes its
observed short/large-use conditions. This option is invalid for heading, reading
or interface roles; it cannot rescue unsuitable text. By contrast,
selectFontCandidates(fontPersonality,fontAssets,{endpoint:"unknown",role:"banner"})
returns `{ok:false,error:{code:"candidates.query"}}` without echoing that input.

The preview is one consumer; future agents/apps can use the same pure query and
must inspect companions before authoring a pairing. New recipe names require
exact assessed instances; existing original/alternate/contrast choices retain
their historical curated approvals, not retrospectively claimed new evidence.
The [tests](tests/font-candidates.test.ts) cover all endpoint/role requests,
safe failures, stale/native/restricted exclusions, independent scores and exact
preservation of all 57 previous recipes. The
[browser cases](../../apps/design-system-preview/tests/font-candidates.spec.ts)
check controls and actual new paired rendering/captures, not audience accuracy.

### Optional outline measurements

[measureFontGeometry.ts](02.resolvers/measureFontGeometry.ts) remains a private,
optional development utility. It exposes measureGeometry, measureOutline and
bezierSignedArea plus their helper types/sample/rounding function, not a public
package API. Given an already parsed font supporting its MeasurableFont interface,
measureGeometry returns normalized advances, glyph bounds and outline statistics.
It records missing glyphs rather than inventing values. Geometry failures use
the bounded font-geometry.metric code. These measurements do not score spectra.

The normal generator no longer reads measured-evidence source data, imports
fontkit, checks remote response hashes or emits a fontEvidence module. The
unpublished fontEvidence/types export and the two design:font-evidence:check /
design:font-sources:check commands are removed. Pure geometry tests remain in the
package test list, alongside checks that keep measurements outside generation.

[Archived research](../../docs/03.product/design/font-personality/README.md)
preserves the negative FontCLIP result, frozen inputs and primary facts. Its
model, numerical baseline and automatic support-status rules are not active
recommendation logic. Existing font assets, authored fit, role restrictions,
pairings and generated artifacts were unchanged by that cleanup. The later
nine-axis migration deliberately changes five of the fifteen outputs; assets
and the legacy engine remain unchanged.
