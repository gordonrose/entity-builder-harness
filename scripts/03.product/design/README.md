<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.checks.readme
version: 2
status: active
created_on: "2026-11-02"
updated_on: "2026-11-27"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: readme
purpose: Explain the registered package, preview and browser verification commands.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.readme
  path: .agentic/03.product/design/README.md
-->

# Design verification commands

These wrappers are registered in the [check catalogue](../../repo/check-selection/checks.yml).
They verify shared rendering, catalogue data, product compilation and ownership.
The catalogue preview and its checks are restored. Start the catalogue with
`npm run design:dev`; build it with `npm run design:preview:build`. The brochure
and its commands remain removed.

| Command owner | Checks |
| --- | --- |
| check-package/script.sh | Shared package build, types and rendering contracts. |
| check-package/surfaces.sh | Shared surfaces, panel capability, lighting and bundle contracts. |
| check-package/layout-primitives.sh | Shared layout contracts and generated style freshness. |
| check-package/bundles.sh | Shared portable bundle contracts. |
| check-catalogue/script.sh | Catalogue generation freshness, build and package boundaries. |
| check-product/script.sh | Selected product generation and reusable registration/compiler contracts. |
| check-shell/script.sh | Shared shell policies and catalogue recipes. |
| check-region/script.sh | Shared region sizing and selected compilation. |
| check-layout-directions/script.sh | Layout recipes and shared page composition. |
| check-colour/script.sh and check-colourway/script.sh | Colour definitions, resolution and generation freshness. |
| check-named-colours/script.sh and check-palettes/script.sh | Retained colour data and palette engines. |
| ownership/check.mjs | Shared/catalogue/product dependency boundaries and negative fixtures. |

Compile shared rendering and the catalogue before freezing their compiled inputs.
Use the existing check selector for the affected paths and proof stage. These
checks do not publish or deploy and do not establish browser behaviour for a
restored catalogue unless the relevant browser tests also pass.

