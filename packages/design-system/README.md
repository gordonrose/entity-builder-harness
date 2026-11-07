<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.package.readme
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-07"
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
| [registry.ts](registry.ts) | DesignRegistry/DesignOption contracts and defineDesignRegistry: validate closed shapes, unique IDs and an explicit registered default; detach and freeze. |
| [04.providers/DesignProvider.tsx](04.providers/DesignProvider.tsx) | DesignRegistryProvider supplies context; useDesignRegistry reads it; DesignProvider uses a supplied/inherited registry and emits product+design scope attributes. DesignProviderProps excludes raw styles. Missing registries and unknown IDs reject. |
| [01.tokens/typography-roles.ts](01.tokens/typography-roles.ts) | Single shared vocabulary: typographyRoles/headingVariants/textVariants and their types. Fifteen roles; no Brand role. |
| 01.tokens/schema + 02.resolvers | Generic syntax, bounds, alias resolution and safe CSS serialization. They contain no catalogue data. |
| [compiler/index.ts](compiler/index.ts) | Build-time public ./compiler barrel for generic validators, resolvers, types and field guides. Never import this entry into a browser app. |
| 03.foundations + 05.primitives + 06.patterns + 07.components | Base sizing, Grid/GridItem, List/ListItem, responsive compositions, PageContainer and native typography. |
| [styles.css](styles.css) | Public structure/role CSS only. No font downloads, selected product values or page background. |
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
as demonstrated by the brochure. There is no theme, primary-colour or viewport
simulator contract yet. Do not bypass public exports with numbered deep imports.
