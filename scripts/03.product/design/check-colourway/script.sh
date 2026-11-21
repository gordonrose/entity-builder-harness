#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.complete-colourway
#   version: 1
#   status: active
#   created_on: "2026-11-10"
#   updated_on: "2026-11-10"
#   layer: 03.product
#   domain: complete-colourway
#   disciplines: [frontend, architecture, agentic]
#   kind: script
#   purpose: Validate complete literal colourways, selected product compilation and legacy boundaries.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
./node_modules/.bin/tsc -p packages/design-catalogue/tsconfig.colourway-check.json
./node_modules/.bin/tsx --tsconfig tsconfig.design.json --test packages/design-system/tests/colourway.test.tsx packages/design-catalogue/tests/colourway.test.ts
./node_modules/.bin/tsx packages/design-catalogue/02.resolvers/buildColourways.ts --check
node --test packages/design-system/tests/package-boundaries.test.mjs
