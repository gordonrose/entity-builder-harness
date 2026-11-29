<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.typography.readme
version: 3
status: active
created_on: "2026-11-02"
updated_on: "2026-11-27"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: readme
purpose: Explain native typography APIs, configuration ownership and list semantics for consumers.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.package.readme
  path: packages/design-system/README.md
-->

# Typography consumers

Application retirement (2026-11-22): brochure/preview consumer examples and their
browser results below are historical. Those apps have been removed; the shared
APIs, catalogue data and package-level tests remain.

A page can look like a different design without changing its heading hierarchy,
paragraph content or list structure. These components keep that distinction:
the caller supplies meaning and content, the selected configuration supplies
visual values, and native HTML supplies text/list semantics.

## Files and public names

[Typography.tsx](Typography.tsx) implements Heading, Text, Code and Quote.
[Typography.types.ts](Typography.types.ts) defines their props and HeadingLevel;
the package entry point forwards those names, it does not implement them.
[List.tsx](../../05.primitives/List/List.tsx) separately implements List/ListItem,
their props and private nesting context.
[typography.css](../../06.patterns/typography/typography.css) is the shared recipe.

| Public name | Supplied input and resulting native element |
| --- | --- |
| Heading / HeadingProps / HeadingLevel | Required level 1..6; optional visual variant banner, title or heading-1..6. Renders the requested h1..h6. Default visual role matches the level. |
| Text / TextProps | Optional paragraph (default), subtitle, eyebrow, caption or helper variant; renders p. Native id/aria attributes belong to the caller. |
| Code / CodeProps | String children, inline by default. Block mode requires a nonblank label and renders a named focusable pre region containing code. |
| Quote / QuoteProps | React content and optional native cite metadata; renders blockquote without inventing attribution content. |
| List / ListProps | Unordered by default; ordered kind optionally accepts a positive safe-integer start. Direct children are ListItem elements or arrays of them. |
| ListItem / ListItemProps | Renders li; children can include text and nested List components. |
| typographyRoles / TypographyRole | Shared vocabulary of 15 visual roles, also available from the package root. |
| headingVariants / HeadingVariant | Generated banner, title and six heading-role options. |
| textVariants / TextVariant | Generated six paragraph-like options. |

The last three catalogues are implemented in the
[shared role file](../../01.tokens/typography-roles.ts), reused by the compiler. Do not maintain another handwritten list of accepted variants.
There is no unrestricted as prop, raw style override or HTML-string renderer.

## Illustrative consumer

This is example application code, not a new file in this package:

```tsx
import "@kanbien/design-system/styles.css";
import {
  DesignProvider, PageContainer, Heading, Text, Code, Quote, List, ListItem,
} from "@kanbien/design-system";

export function Article({registry}: {registry: import("@kanbien/design-system").DesignRegistry}) {
  return (
    <DesignProvider registry={registry}>
      <PageContainer width="reading">
        <Heading level={1} variant="title">A shared language</Heading>
        <Text variant="subtitle">One structure, several designs.</Text>
        <Text>A paragraph with <Code>{"<Grid />"}</Code> as text.</Text>
        <Code block label="Example configuration">{"const tracks = 24;"}</Code>
        <Quote>Structure gives words room.</Quote>
        <List kind="ordered" start={3}>
          <ListItem>First continuation item</ListItem>
          <ListItem>Next item<List><ListItem>A nested bullet</ListItem></List></ListItem>
        </List>
        <Text variant="helper" id="article-help">Additional context.</Text>
      </PageContainer>
    </DesignProvider>
  );
}
```

Heading renders h1 because level is 1, not because its visual variant is title.
Changing the level to 2 keeps title sizing but renders h2. The application must
choose its actual document outline. Subtitle/eyebrow are not hidden headings.
A figure caption can contain Text inside the app's own native figcaption;
a field can reference helper text with aria-describedby. Neither relationship
is inferred automatically.

The code string becomes escaped text, never an interpreted Grid element.
Block code can scroll horizontally within its own region; its label identifies
the keyboard focus stop. It does not auto-focus, highlight syntax or clip the page.
Quote's cite is metadata, not a visible link/attribution.

## Follow one value through the system

The typography semantic source maps typography.title.font-size to
{font.size.title}; design one resolves to 3rem. The generator emits
--ds-typography-title-font-size: 3rem inside its design scope. Heading selects
the title class; the CSS recipe maps it to the internal size property and
applies it to the native heading.

Selecting design-two preserves that DOM element and authored content while
resolving title size to 3.5rem and heading/body families to a system serif stack.
The eyebrow also changes from uppercase to authored case; CSS-transformed
visible text can differ even though DOM text is unchanged. No component checks
which design ID is active or reads JSON in the browser. See the
[token guide](../../../design-catalogue/01.tokens/schema/README.md) for source fields and bounds.

Typography v2 now gives every role its own family, style, weight, tracking and
kerning settings, as well as size/leading/spacing. Shared family defaults still
supply the existing designs. The schema guide's
[font-profile example](../../../design-catalogue/01.tokens/schema/README.md#font-profiles-and-role-configuration)
shows how to change those values without adding arbitrary visual props.
Profiles and fallbacks are configuration, not font downloads. Lists use the
paragraph role's family/style/weight/tracking/kerning. The native APIs above,
including heading hierarchy and quote meaning, remain unchanged.

## Marketing roles

Use `<Heading level={2} variant="banner">A short campaign</Heading>` for a display
headline. Banner renders the explicit h2; its visual size does not supply the
document outline. Brand identity/signature typography is retired. Applications
supply their own logo/wordmark assets rather than a Text variant brand.

Banner uses all eight generated fields and an actually supplied weight. Static
display families need not support the ordinary heading weight. The recipe
disables synthesized faces and permits wrapping without clipping ornamental
glyphs. Narrow grids cap Banner at 3rem. Application authors own language support
and appropriate short-form use. See the
[Banner example](../../README.md#brand-and-banner-roles).

## Lists and constrained regions

Native lists retain counters and list-item relationships. Consecutive same-kind
depth repeats unordered disc/circle/square/hollow-square every four levels and
ordered decimal/lower-alpha/lower-roman every three. For example level five of
an unordered list returns to disc; ordered level four returns to decimal.
A different kind restarts its own cycle. An adjacent root restarts, while a
nested DesignProvider does not change structural depth.

Direct strings, fragments and proxy item components are rejected as List children;
construct ListItem elements directly so the list owns a predictable li boundary.
ListItem content can contain normal application elements and nested lists.

Each list has a containing wrapper. At no more than 16rem available width it uses
inside markers and reduces indentation. This preserves containment for deep
lists and narrow grid regions; it does not promise that twelve tiny columns
are a sensible reading layout. Logical spacing also supports RTL.

Marker implementation follows [CSS Counter Styles](https://www.w3.org/TR/css-counter-styles-3/);
native structure follows the [HTML grouping-content specification](https://html.spec.whatwg.org/multipage/grouping-content.html).
Keyboard access to scrolling content is checked against the intent of
[W3C keyboard guidance](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html).
Sources reviewed 2026-11-02. Chromium DOM/keyboard proof is not a complete
assistive-technology or all-browser accessibility certification.

## Failures, proof and future work

Types reject unsupported levels/variants, unordered starts, unnamed block code,
HTML-string content escape hatches and raw style overrides. Unchecked callers
get safe LayoutInputError codes: typography.level, typography.variant,
typography.code, typography.list or typography.start. Raw content is not included
in those errors; the application owns error presentation.

[Unit/render tests](../../../design-catalogue/tests/typography.test.tsx),
[type fixtures](../../../design-catalogue/tests/typography-types.test.tsx) and the
real browser consumer tests (retired app example)
exercise those contracts. The first consumer is a specimen, not an exclusive
application API. Colours are inherited, system fonts require no downloads, and
theme modes, Markdown, rich text and production preference persistence remain
outside this slice.

The [typography tracker](../../../../.agentic/03.product/design/plans/implementation/typography-foundations-v1.md)
records actual check results, initial values and pending visual acceptance.
The earlier layout review does not approve new typography captures.
