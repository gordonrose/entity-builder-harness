<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.package.readme
version: 3
status: active
created_on: "2026-11-07"
updated_on: "2026-11-27"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture]
kind: readme
purpose: Explain the shared rendering API, injected product registry and generic compiler boundary.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.standard.product-owned-designs-v1
  path: .agentic/03.product/design/standards/product-owned-designs.v1.md
-->

# Shared design-system rendering

Catalogue UI restored (2026-11-22): `apps/design-system-authoring/frontend` again hosts the
catalogue pages through `products/design-system-catalogue/frontend`. Start with
`npm run design:dev`. The brochure remains removed; shared APIs/data are unchanged.

For machine-readable controls and fixed boundaries grouped as Layout, Surfaces &
Spaces and Form Controls, see the [capability guide](capabilities/README.md).
Its first entry describes the existing side panel; named-variant application and
the shared authoring engine are not implemented yet. Rendering stays unchanged.

For reusable card/menu containers, decorative borders/radius and native dividers,
see the [surface API](05.primitives/Surface/README.md). It reuses the existing
spacing and lighting contracts and can consume optional saved surface settings.

[Modal Dialog](07.components/Dialog/README.md) combines a saved surface recipe
with native modality, shared focus/scroll ownership, responsive sizing and
application-owned task content. It reuses the side panel's native lifecycle.

[Reusable layout primitives](05.primitives/Box/README.md) expose Box, Flex,
Container, Section and explicit responsive props on the existing Grid/GridItem.
Their guide explains the spacing policy, named breakpoints, closed values and
optional portable settings. This does not replace existing region/shell sizing.

The scale has one owner, [spacing.ts](contracts/src/design/spacing.ts): unit, multipliers and semantic
role defaults. Runtime scopes, standalone fallback references and generated
layout CSS use that same calculation. Components choose a role or an explicit
step; they do not carry another copy of the scale. Previously saved numeric
recipes retain their meaning, including the compact legacy omitted menu recipe.

[Buttons and links](07.components/Actions/README.md) provide native actions,
icon buttons and navigation with shared size/state styling. A bounded action
policy configures corners, borders and density independently of the existing
semantic colours and readable typography. The guide covers APIs, compilation,
scope precedence and the current limits on saving geometry.

## Named portable settings

[Form fields](07.components/Fields/README.md) provide labelled native TextInput,
TextArea, Checkbox, RadioGroup and Select components with helper/error text and
a shared FieldsScope policy separate from buttons.
Their saved geometry and state-specific semantic colour roles are optional in
portable settings; older ZIPs retain defaults. Application data never travels
with field appearance. The guide covers public props, validation and precedence.

Named settings can be exported/imported in both example apps through the isolated
[design bundle tools](bundles/README.md). The ordinary runtime's
`DesignSettingsScope` applies validated appearance above product defaults;
local policy changes remain overrides. Full ZIP/colour admission is separate
from core appearance validation. No catalogue, ZIP library or storage service
is added to the ordinary rendering entry.

A composing product can use the same scope with `origin="product"` for its
validated template. The default origin is `preset`, preserving existing callers.
This identifies the settings layer, separately from the preset ID and source
provenance; importing a ZIP with the same ID still creates an imported layer.
The bundle workspace inherits an enclosing product template while no ZIP is
active and returns to it when the imported selection is disabled. `ColourScope`
also accepts `settings="local"` when a caller has explicitly selected a validated
local/saved definition that must take precedence over the inherited template.

## Shared shadows

Use `<ShadowScope>` inside a colour scope, then put
`className={shadowClass('raised')}` on a card or other generic surface. Actions
instead select `shadows:{rest:'contact',hover:'raised',pressed:'inset'}` in their
existing action policy, so elevation composes with state outlines and effects.

[shadows.ts](contracts/src/design/shadows.ts) implements `shadowPresets` / `ShadowPreset` (none, contact,
raised, floating, overlay, inset), `shadowClass`, `ShadowPolicy`,
`defaultShadowPolicy`, `validateShadows`, `shadowVariables` and `compileShadows`.
The complete `kanbien.shadows/v1` policy selects direction (−1–1 horizontal
offset per vertical unit), softness (0.5–2× blur), strength (0–2× opacity) and a
semantic `colour` role. Optional `colourMode` selects `surface-blend` (object +
receiving surface) or `role` (the selected design colour). `objectMix` (0–1) is
the object's contribution; `darkness` (0–1) mixes the result towards black in
OKLab. Darkness does not change opacity. New defaults are direction 0.5,
softness/strength 1, surface-blend, objectMix 0.5 and darkness 0.65. Old policies
without these fields retain role mode and 0.62 darkness (38% role / 62% black).
Explicit undefined optional values reject rather than silently defaulting.
Unknown fields, invalid roles and nonfinite/out-of-range values reject with
fixed `LayoutInputError('shadows.policy')`; rejected values are not echoed.

`shadowVariables(policy)` returns a frozen map of lighting and profile-geometry
variables; `compileShadows`
serializes their declaration body without writing files or accepting selectors.
[ShadowScope.tsx](04.providers/ShadowScope.tsx) applies that map synchronously and
isolates nested scopes. It accepts ordinary div attributes but rejects inline
style injection. Omission uses defaults or the imported lighting baseline.
Use settings="local" to apply an explicitly supplied policy without the initial
imported-baseline substitution; preview Save/draft consumers use this boundary.
The utility classes in
[shadows.css](03.foundations/shadows.css) consume those variables. Import the
existing public stylesheet once; no additional CSS import is needed.

The stylesheet is generated by [shadowStyles.ts](02.resolvers/shadowStyles.ts).
Its internal shadowExpression helper produces the three-layer formula for both
surface classes and button-state elevations; buttons still own their inset and
hard-edge effects. Edit the shared builder, then run `npm run
design:shadows:generate`. The existing `design:surfaces:check` verifies freshness.
Do not hand-edit generated expressions or duplicate them in component CSS.

For example, `{...defaultShadowPolicy,objectMix:0.75,darkness:0.8}` blends
75% object colour with 25% receiving surface, then retains 20% of that colour
and mixes 80% black into it. Strength still controls each layer's opacity.
Direction −1 / softness 2 starts the contact profile with −1px horizontal /
1px vertical / 4px blur. Geometry is owned in the pure contract; CSS computes
the final six `--ds-shadow-{preset}` values **on each caster**, so child paint
and state changes participate rather than being frozen on an ancestor.
Unused action elevation slots are zero-sized transparent layers; their computed
box-shadow may therefore be a transparent list rather than the keyword none.

Generic surfaces bind `--ds-shadow-object-surface` to the same semantic colour
as their background. Containers using `.ds-colour`, `.ds-colour-section`,
`.ds-colour-raised`, `.ds-colour-banner`, `.ds-colour-accent` or
`.ds-colour-accent-subtle` supply `--ds-shadow-receiver` for descendants.
For a custom container, bind that variable to its actual painted surface.
If an object is itself a receiving-surface container and also casts a shadow,
explicitly bind its receiver to the outside surface, not its own paint; CSS
does not inspect ancestors or sample pixels. Missing object paint uses the
receiver; missing receiver uses Canvas. Actions bind their effective current
surface automatically, including semantic state overrides. Transparent quiet
actions use the receiver instead. For example, illustrative consumer CSS:

```css
.card { --ds-shadow-object-surface: var(--ds-colour-surface-raised);
        background: var(--ds-shadow-object-surface); }
```

Put that card with `shadowClass('raised')` inside a semantic surface container
and ShadowScope. No DOM sampling or catalogue lookup is involved. This blend
is an art-direction model, not physical light transport. Profiles communicate
visual depth; they do not change stacking order,
focus, overlay behavior or component semantics. The geometry is original work
informed by [Josh W. Comeau's shadow article](https://www.joshwcomeau.com/css/designing-shadows/).

The Spacing & Surfaces lab (catalogue UI example)
compares these classes on the shared content card. Lighting previews locally,
then Save stores it per product/design in sessionStorage using the existing key.
Controls and Showcase consume the saved lighting; this is preview authoring,
not a product-source save or an approved mapping to spectra. /shadows redirects
to the consolidated editor.
[Focused tests](tests/shadows.test.tsx) cover validation, deterministic output,
nested scopes and action composition. Visual/assistive-technology acceptance
remains separate from automated evidence.

[Page layout treatments](06.patterns/PageLayout/README.md) apply selected page
spacing, content widths and content-growing hero proportions. Their pure policy
entry and React scope keep catalogue recommendations outside production runtime.

[ApplicationShell](06.patterns/ApplicationShell/README.md) composes optional bars,
navigation and two panels around main content using product-selected policies.
Its guide covers public slots, same-parent fractions, responsive stacking and
explicit non-modal limitations.

Reusable height policies are provided by [LayoutRegion](05.primitives/LayoutRegion/README.md).
Its separate region-sizing contract leaves the existing layout schema unchanged.
Products supply selected literal policies through runtime-design-registry-v2;
the component owns closed CSS-variable application, not app-local formulas.

This package renders a product's chosen design. It does not choose fonts, own
customer designs, inspect assessments or import products/apps. The catalogue is
in [design-catalogue](../design-catalogue/README.md); selected Kanbien inputs
are in [the product](../../products/kanbien-platform/design/README.md).

## How a page gets its design

The product imports this package's structural CSS and its own generated font
and token CSS once. Its browser bootstrap passes the generated registry to the
app. The app selects one registered ID and uses the same components throughout.
Changing selection changes values, not component identities or page content.

Illustrative app code (the registry and CSS come from its product bootstrap):

```tsx
import {DesignProvider, PageContainer, Heading, Text,
  type DesignRegistry} from "@kanbien/design-system";

export function Article({registry}: {registry: DesignRegistry}) {
  return <DesignProvider registry={registry}>
    <PageContainer width="reading">
      <Heading level={1} variant="title">A shared language</Heading>
      <Text>Product values. Shared structure.</Text>
    </PageContainer>
  </DesignProvider>;
}
```

## Files and public exports

| Owner | Responsibility |
| --- | --- |
| [index.ts](index.ts) | Public runtime barrel, not another implementation. |
| [registry.ts](contracts/src/design/registry.ts) | DesignRegistry/DesignOption contracts and defineDesignRegistry: validate closed shapes, unique IDs and an explicit registered default; detach and freeze. |
| [04.providers/DesignProvider.tsx](04.providers/DesignProvider.tsx) | DesignRegistryProvider supplies context; useDesignRegistry reads it; DesignProvider uses a supplied/inherited registry and emits product+design scope attributes. DesignProviderProps excludes raw styles. Missing registries and unknown IDs reject. |
| [01.tokens/typography-roles.ts](01.tokens/typography-roles.ts) | Single shared vocabulary: typographyRoles/headingVariants/textVariants and their types. Fifteen roles; no Brand role. |
| 01.tokens/schema + 02.resolvers | Generic syntax, bounds, alias resolution and safe CSS serialization. They contain no catalogue data. |
| [compiler/index.ts](compiler/index.ts) | Build-time public ./compiler barrel for generic validators, resolvers, types and field guides. Never import this entry into a browser app. |
| 03.foundations + 05.primitives + 06.patterns + 07.components | Base sizing, Grid/GridItem, List/ListItem, responsive compositions, PageContainer and native typography. |
| [styles.css](styles.css) | Public structure/role CSS and opt-in semantic colour application. No font downloads, selected product values or global page background. |
| tests | Registry/provider contract and runtime/style boundary proof. |

PageContainer exposes reading/wide/full widths, center/logical-start placement
and their props/types/options. Grid/GridItem expose a fixed24-track structure,
GridSpan1..24 and named responsive Composition values via compositions and
isComposition. Layout primitives do not read product IDs or choose fonts.
Heading/Text/Code/Quote and their props, HeadingLevel, List/ListItem and list
props use native HTML. See the [typography API](07.components/Typography/README.md).
LayoutInputError exposes closed safe codes, never rejected input values.

The ./compiler export forwards resolveDesign, resolveTypography, token/family/
layout/typography validation helpers, supported fields/roles and their types.
See [product compilation](../design-catalogue/02.resolvers/README.md) for the
connected authoring consumer; importing the runtime never imports the compiler.

## Development and boundaries

From the repository root, npm run design:check compiles/type-checks this package
and runs its small runtime/boundary suite. npm run design:ownership checks the
cross-package direction. Build this package before building dependent consumers.
The preview is not production configuration: use product-owned compiled designs
as demonstrated by the brochure. The separate browser-safe
[colour API](colour/README.md) generates families and roles from seeds and a
supplied policy. Its explicit theme wrapper additionally supports authored dark
and Desert variants; legacy definitions remain default-only. Viewport simulation
remains unsupported.
Do not bypass public exports with numbered deep imports.
