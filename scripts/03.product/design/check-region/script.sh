#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.region
#   version: 1
#   status: active
#   created_on: "2026-11-09"
#   updated_on: "2026-11-09"
#   layer: 03.product
#   domain: region-sizing
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Check region sizing contracts, catalogue freshness and product selection without font matrices.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
./node_modules/.bin/tsc -p packages/design-catalogue/tsconfig.region-check.json
./node_modules/.bin/tsx --tsconfig tsconfig.design.json --test packages/design-system/tests/region-sizing.test.tsx packages/design-catalogue/tests/region-templates.test.ts packages/design-catalogue/tests/product-designs.test.ts
./node_modules/.bin/tsx packages/design-catalogue/02.resolvers/buildRegionTemplates.ts --check
./node_modules/.bin/tsx packages/design-catalogue/02.resolvers/productDesigns.ts products/kanbien-platform/design --check
node --test packages/design-system/tests/package-boundaries.test.mjs
