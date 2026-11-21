<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.checks.readme
version: 1
status: active
created_on: "2026-11-02"
updated_on: "2026-11-09"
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
They separate shared rendering, catalogue authoring, product compilation and app
consumption. No wrapper publishes, deploys or installs tools.

| Command owner | Runs |
| --- | --- |
| check-shell/script.sh | Closed shell policies, recipes/freshness, selected product-v6 compilation and shared package boundaries. |
| check-shell-browser/script.sh | Layout-lab shell fractions, panels, RTL, content retention, keyboard use and narrow-screen accessibility. |
| check-region/script.sh | Region schemas/runtime, selected compilation, generation freshness and package boundaries; no font assessment matrix. |
| check-region-browser/script.sh | Real iframe viewport, growth/scrolling, safe messages and accessibility in the region lab. |
| check-package/script.sh | Shared package build/typecheck and its small runtime/boundary suite. |
| check-catalogue/script.sh | Catalogue generation freshness, public build and catalogue boundaries. No full assessment matrix. |
| check-preview/script.sh | Catalogue product typecheck/build through its public app module. |
| check-browser/script.sh | Product-composition and compact font-navigation browser cases. |
| check-product/script.sh | Selected product generation freshness and six registry/compiler/frontend contract tests. |
| check-brochure/script.sh | Product brochure build and three production browser cases. |
| ownership/check.mjs | Read-only AST/package/chrome boundaries plus negative policy fixtures. |

Run from any directory with Bash (ownership uses Node). Compile shared rendering,
then the catalogue, before freezing verification inputs. App-only edits do not
regenerate or reassess fonts. Source inputs exclude changing browser test-results;
consumed compiled packages and product bundles remain bound. Fontsource packages
and tools are declared in runtime.node_packages, binding their complete installed
bytes/manifests and actual resolution. The bounded traversal admits up to 512
resolutions so the 240-family catalogue and its toolchain are fully represented.

npm run design:browser is the focused catalogue default. The historical exhaustive
suite is explicitly design:browser:full; it is not a chrome-edit prerequisite.
Browser OS prerequisites are in the [preview guide](../../../apps/design-system-preview/README.md).
Proof is local software behaviour, not deployment, universal browser support,
objective font-personality validation or new human visual approval.

