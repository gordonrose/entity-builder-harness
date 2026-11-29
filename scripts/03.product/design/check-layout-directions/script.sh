#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.layout-directions
#   version: 1
#   status: active
#   created_on: "2026-11-09"
#   updated_on: "2026-11-09"
#   layer: 03.product
#   domain: direction-layout
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Check direction layout contracts, selected compilation and fresh catalogue data.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
./node_modules/.bin/tsc -p packages/design-catalogue/tsconfig.layout-check.json
./node_modules/.bin/tsx --tsconfig tsconfig.design.json --test packages/design-system/tests/page-layout.test.tsx packages/design-catalogue/tests/page-layout.test.ts
./node_modules/.bin/tsx packages/design-catalogue/02.resolvers/buildLayoutProfiles.ts --check
node --test packages/design-system/tests/package-boundaries.test.mjs
