# Reusable layout primitives

An article, card and form can need the same spacing and responsive arrangement
without sharing content or behaviour. Import Box, Flex, Grid, GridItem, Container
and Section from `@kanbien/design-system`; import its public stylesheet once.
These components do not choose a product design or implement form semantics.

## Files and owners

[Box.tsx](Box.tsx) implements Box (a native div), Flex (Box with flex layout),
Container (Box with a content maximum and automatic inline margins) and Section
(a native section with default block padding step6). All accept BoxProps:
ordinary div attributes except raw style/alignment, plus the shared LayoutProps.
Section does not automatically create a heading or accessible region name.

[layout-primitives.ts](../../contracts/src/design/layout-primitives.ts) implements LayoutProps,
LayoutLength, LayoutColumns and the policy. It re-exports spacing steps and
the breakpoint/Responsive types from the focused modules described below. It owns
layoutPropNames, the default policy,
validateLayoutPrimitives, layoutPrimitivesVariables, layoutPropVariables and
layoutPrimitivesFieldGuide. The root barrel re-exports these; it does not
implement a second layout engine.

[LayoutPrimitivesScope](../../04.providers/LayoutPrimitivesScope.tsx) applies
product/imported settings or an explicit local policy. Nested scopes inherit;
an explicit complete policy isolates them. DesignProvider propagates that
policy into its design boundary. Without a spacing scope, individual spacing
props have the documented default fallbacks.

[layoutPrimitiveStyles](../../02.resolvers/layoutPrimitiveStyles.ts) generates
the responsive CSS from the public prop and breakpoint maps.
[buildLayoutPrimitives](../../02.resolvers/buildLayoutPrimitives.ts) is a
build-time-only CLI: `npm run design:layout:generate` writes its one fixed
stylesheet; `npm run design:layout:primitives:check` checks freshness and contract tests.
Do not edit generated CSS. Neither builder enters the browser rendering closure.

The existing [Grid](../Grid/Grid.tsx) and [GridItem](../Grid/GridItem.tsx) now
accept the shared props. No new parallel grid renderer was introduced.

## One layout, two widths

Illustrative consumer code, inside the product's existing DesignProvider (which
supplies the selected design's reading/wide container maxima):

```tsx
import {LayoutPrimitivesScope, Container, Section, Grid, GridItem, Box}
  from '@kanbien/design-system';

<LayoutPrimitivesScope>
  <Container maxInlineSize="wide">
    <Section paddingInline={{initial:3, md:5}}>
      <Grid gap={4}>
        <GridItem span={{initial:24, md:12}}>
          <Box padding={4}>First region</Box>
        </GridItem>
        <GridItem span={{initial:24, md:12}}>
          <Box padding={4}>Second region</Box>
        </GridItem>
      </Grid>
    </Section>
  </Container>
</LayoutPrimitivesScope>;
```

The grid retains24 tracks. Below md each region spans24; from md it spans12.
Its column gap retains the existing available-width/48 safety cap, including
explicit gap props, so24 internal tracks cannot overflow a narrow container.
md is64rem of viewport width, unlike named Grid compositions which respond to
their containing region. Grid allows explicit responsive columns when exact
24-track placement is not required; do not combine columns with composition.
For container-sensitive automatic wrapping use existing named compositions.
Container owns no page gutter: use PageContainer where that is required.

Default spaceUnit0.25rem and scaling1 give step4=1rem, step5=1.5rem,
step6=2rem. With spaceUnit0.375 and scaling1.1, step4=1.65rem. Scaling affects
these spacing values only, not fonts, browser zoom or interaction target sizes.
The scale is0,1,2,3,4,6,8,12,16,24 multiples of the scaled spacing unit.

## Props and limits

### Spacing roles instead of repeated step choices

A product can ask for a content gap without deciding its distance at every call.
[spacing.ts](../../contracts/src/design/spacing.ts) defines five roles: surfaceInset (default step5),
contentGap (4), sectionGap (7), captionGap (2) and controlGap (3).
spacingRoleDefinitions supplies their labels/defaults; spacingRoles supplies the
closed names. SpaceValue is a step or role; SpacingRoles is the optional partial
map from role to a step or responsive step object. validateSpacingRoles returns
a detached frozen map and rejects unknown names, invalid steps and missing
initial values with the existing layout.primitives error. Roles cannot alias
other roles, so this is not a second arbitrary token graph.

Illustrative caller, inside an existing selected DesignProvider:

```tsx
<LayoutPrimitivesScope policy={{
  schema: 'kanbien.layout-primitives/v1', spaceUnit: .25, scaling: 1,
  roles: {surfaceInset: {initial: 3, md: 6}, contentGap: 2}
}}>
  <Box padding="surfaceInset">
    <Flex direction="column" gap="contentGap">
      <Box>First item</Box>
      <Box>Second item</Box>
    </Flex>
  </Box>
</LayoutPrimitivesScope>
```

The resolver produces step3=.75rem, step6=2rem and step2=.5rem.
The Box has .75rem padding below md (64rem viewport width), then2rem;
the Flex keeps .5rem between items. A caller's padding={4} remains1rem,
independent of the role assignment. At a16px root these are12/32/8/16px.
Typography and DOM order do not change.

layoutPrimitivesVariables now emits role breakpoint slots as well as scale
variables. spacingRoleVariables implements those slots; spacingRoleVariable
returns the stable CSS variable name. spacingValueCSS('contentGap') returns
var(--ds-spacing-content-gap,var(--ds-space-4,1rem)).
The existing stylesheet generator applies role aliases at each breakpoint.
[layout-breakpoints.ts](../../contracts/src/design/layout-breakpoints.ts) owns the extracted map and
Responsive/LayoutBreakpoint types; layout-primitives.ts and the public barrel
re-export them without changing their values. Explicit nested policies reset
all role slots rather than inheriting an ancestor's later breakpoint overrides.

Spacing & Surfaces → Spacing & scaling edits these roles with optional responsive
overrides. Changes are local until Save; session/ZIP carry assignments, not
rendered pixels. The live role specimen deliberately follows the roles even if
the saved Content card recipe still has numeric overrides. Content card can
explicitly opt into role-based padding/gap. Old policies remain valid; other
compositions must consume role props before role edits affect them.

- Spacing: padding/margin and their Inline/Block/Start/End forms; gap, rowGap,
  columnGap; steps0..9 or one of the five semantic role names.
- Sizes: inlineSize/minInlineSize/maxInlineSize and corresponding block sizes.
  auto, full, fit-content, reading/wide maxima, bounded nonnegative px/rem/%/dvh.
- Placement: display, position (static/relative/sticky), logical inset steps.
- Flex: direction row/column, wrap/nowrap, align, justify, grow/shrink0/1, basis.
- Grid: columns1..24; item span1..24. Named compositions retain their old API.

Responsive values are scalars or objects with required initial plus any named
overrides: xs40rem, sm48rem, md64rem, lg80rem, xl96rem, xxl128rem. Missing later
values retain the most recent value. Each component resets inherited internal
prop variables so a parent's padding/display cannot leak into a child Box.

The validators reject unknown policy/prop-map keys, nonfinite values, unsafe CSS
expressions, unsupported breakpoints, raw styles and out-of-range numbers with
fixed LayoutInputError('layout.primitives'). Length bounds are4096px/256rem/
100%/100dvh. Responsive `{md:4}` fails: it has no initial value.

Logical properties adapt to dir. Components preserve DOM order and do not
expose row-reverse/order as an escape. Apps still own meaningful reading order,
labels and overflow decisions; a valid fixed height does not prove usability.

## Authoring, saving and evidence

The catalogue's Layout Foundations → Box, Flex, Grid, Section, Container mode
uses these public components. Only explicit saved spacing/scaling enters its
per-design tab-session settings and optional design-settings/v1.layoutPrimitives
ZIP field. Kind/columns/overlays/direction/theme simulations remain inspection
state. Older presets without the optional field retain shared defaults.
Browser Save does not publish a production product configuration.

[Contract tests](../../tests/layout-primitives.test.tsx),
[public type assertions](../../tests/layout-primitives-types.test.tsx) and
[the execution plan](../../../../.agentic/03.product/design/plans/implementation/catalogue-foundations-and-controls.md)
record proof and outstanding work. WCAG2.2 AA, RTL and responsive acceptance
apply to every supported composition; automated tests alone do not certify it.
Spacing & Surfaces edits the shared scale/roles; expanded Controls remain a later phase.
