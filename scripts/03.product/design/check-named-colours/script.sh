#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.named-colours
#   version: 1
#   status: active
#   created_on: "2026-11-10"
#   updated_on: "2026-11-21"
#   layer: 03.product
#   domain: named-colours
#   disciplines: [frontend, architecture, agentic]
#   kind: script
#   purpose: Validate pinned licensed named-colour data, classification and deterministic freshness.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
./node_modules/.bin/tsc -p packages/colour-catalogue/tsconfig.named-colours-check.json
./node_modules/.bin/tsx --tsconfig tsconfig.design.json --test packages/design-system/tests/colour-metrics.test.ts packages/colour-catalogue/tests/colour-classification.test.ts packages/colour-catalogue/tests/colour-category.test.ts packages/colour-catalogue/tests/named-colours.test.ts
./node_modules/.bin/tsx packages/colour-catalogue/02.resolvers/buildNamedColours.ts --check
