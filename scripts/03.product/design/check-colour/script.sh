#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.colour
#   version: 1
#   status: active
#   created_on: "2026-11-08"
#   updated_on: "2026-11-19"
#   layer: 03.product
#   domain: design-colour
#   disciplines: [frontend, architecture, agentic]
#   kind: script
#   purpose: Check colour contracts, authored catalogue freshness and selected product compilation without the font matrix.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
./node_modules/.bin/tsc -p packages/design-catalogue/tsconfig.colour-check.json
./node_modules/.bin/tsc -p packages/design-system/tsconfig.harmony-check.json
./node_modules/.bin/tsx --tsconfig tsconfig.design.json --test packages/design-system/tests/colour.test.ts packages/design-system/tests/colour-tones.test.ts packages/design-system/tests/colour-metrics.test.ts packages/design-system/tests/colour-harmony.test.ts packages/design-system/tests/direction-colour.test.ts packages/design-catalogue/tests/colour-catalogue.test.ts packages/design-catalogue/tests/colour-themes.test.ts
node --test packages/design-system/tests/package-boundaries.test.mjs
./node_modules/.bin/tsx packages/design-catalogue/02.resolvers/buildColours.ts --check
