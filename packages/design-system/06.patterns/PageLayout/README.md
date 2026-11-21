<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.page-layout.readme
version: 1
status: active
created_on: "2026-11-09"
updated_on: "2026-11-21"
layer: 03.product
domain: direction-layout
disciplines: [frontend, architecture]
kind: readme
purpose: Explain selected page policies, shared components and runtime consumption.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.package.readme
  path: packages/design-system/README.md
-->
# Page layout treatments

A campaign opening can occupy most of a screen while an article uses quieter
spacing. Both should keep the same content and shared24-track grid. This pattern
applies a product-selected, literal page policy; it does not select a personality,
load fonts, derive colours, implement shell interactions or save settings.

## Files and public exports

[PageLayout.tsx](PageLayout.tsx) implements three exports available from
`@kanbien/design-system`:

- `PageLayoutScope` validates a runtime definition, matches its product/design
  identity to the surrounding DesignProvider, supplies context and sets only
  checked layout variables. Its direction and variant appear as data attributes. Optional composition="story"
  opts into the shared reading-page arrangement described below; unsupported
  composition values reject. Omitting it retains the earlier section behaviour.
- `PageSection` requires that context. Its optional variant is section(default)
  hero, intro or closing; width is wide(default) or reading. It delegates horizontal placement
  to PageContainer and wraps content in an inline-size query container. Hero
  uses a content-growing minimum, never a clipping height. Its textAlign option
  accepts start(default for heroes), end, left, right or center. Side-aligned
  hero text sits at the bottom inside the selected section padding; only center
  text sits vertically in the middle. Container placement does not determine
  text alignment. Non-hero sections inherit text alignment unless it is supplied.
- `PageCard` requires the same context and applies the selected card padding.
  Native attributes and children pass through these components; caller style is
  forbidden. Missing context, identity mismatch and invalid options reject with
  the fixed LayoutInputError code layout.page.

[PageLayout.css](PageLayout.css) implements that structure, responsive banner
size cap, full-width card fields and visible keyboard focus. Import the package
styles.css once. Colours come from ColourScope; fonts come from DesignProvider.
The responsive banner cap is structural and does not replace the selected face.

[StoryComposition.css](StoryComposition.css) is loaded in the ds-composition
layer after role typography, so its opt-in caps and spacing can take effect
without rewriting font tokens. With composition="story", every section uses the
same wide PageContainer; width="reading" limits the inner content, aligned to its
start edge. Center/right text alignment moves that inner measure consistently.
Intro and closing variants provide separate section rhythms; hero still grows
and obeys the side-bottom/center-middle rule. Heading-2/3 roles are subordinate to
the opening, paragraphs and subtitles have controlled measures, and labels/text
use local gaps rather than reusing a section-sized gap. These are initial shared
composition constants, not new personality scores or a configurable type scale.
StoryComposition.css also supplies ds-page-tag for compact labels and
ds-page-actions for wrapping native navigation links. Colour classes supply
foreground/background roles; these structural classes add no palette values.
They do not turn links into fake form actions.
Selected font families/weights, colour roles, profile widths and spacing still
provide the inputs. User text-spacing overrides are not suppressed.

## Pure policy contract

[page-layout.ts](../../page-layout.ts) implements the following exports, also
available without React through `@kanbien/design-system/page-layout`:

- `PageDimension` and `pageDimensionKeys` name gutter, columnGap, rowGap,
  readingMax, wideMax, sectionSpace and cardPadding.
- `PageHero` is the viewport-minimum region-policy type. `PageLayoutPolicy`
  combines the dimensions with schema kanbien.page-layout/v1, placement(start or
  center) and hero. `pagePolicyKeys` includes all nine selectable fields.
- `validatePageLayout(raw)` checks a complete closed object, detaches/freezes it
  and rejects unknown keys or unsafe CSS. Spacing accepts0.5..8rem, readingMax
  32..48rem and wideMax48..120rem. readingMax cannot exceed wideMax; sectionSpace
  cannot be smaller than cardPadding. Hero must use small viewport and0rem
  padding; existing region bounds still apply.
- `pageLayoutVariables(policy)` returns the closed shared-container/grid/page
  variables; it constructs the hero minimum via regionSizingVariables. It does
  not accept arbitrary CSS expressions or write a DOM node itself.
- `RuntimePageLayoutDefinition` describes schema kanbien.runtime-page-layout/v1,
  productId, designId, direction, variant and policy. `defineRuntimePageLayout`
  validates these identifiers and the policy, returning a detached frozen value.
- `pageLayoutFieldGuide` summarizes these fields. `LayoutInputError` is a
  re-export of the existing fixed-code runtime error, not a new logging facility.

These are safety bounds, not direction-specific recommendations. Catalogue
allowed values are a narrower, separate authoring constraint.

## Selected product example

Illustrative app code, after a product compiler has emitted `layoutDefinitions`:

```tsx
import {DesignProvider, PageLayoutScope, PageSection} from "@kanbien/design-system";
// registry and layoutDefinitions are imported from this product's generated artifacts.
<DesignProvider registry={registry} design="example-default">
  <PageLayoutScope definition={layoutDefinitions.find(d => d.designId === "example-default")!} composition="story">
    <PageSection variant="hero"><h1>A clear beginning</h1></PageSection>
    <PageSection variant="intro" width="reading"><p>Keep the same story.</p></PageSection>
  </PageLayoutScope>
</DesignProvider>
```

The caller supplies content and the selected definition. The scope checks identity;
sections read its policy and CSS lays them out. A35svh target with16rem floor and
64rem cap yields350px at1000px viewport/16px root, and256px at240px viewport.
Long content can exceed the target/cap. No viewport measurement JavaScript runs.

[Catalogue layouts](../../../design-catalogue/layouts/README.md) own the authored
choices. Product-source-v7 compiles only the selected policy and provenance;
production apps do not import the authoring catalogue. Existing source versions
retain their meanings. The showcase resolves choices interactively as an
explicit authoring consumer, not the production loading path.

See the [layout standard](../../../../.agentic/03.product/design/standards/layout-foundations.v1.md)
and [focused tests](../../tests/page-layout.test.tsx). Proposed artistic intent,
automated reflow/contrast checks and human accessibility review are different
claims; this pattern does not certify any of them automatically.
