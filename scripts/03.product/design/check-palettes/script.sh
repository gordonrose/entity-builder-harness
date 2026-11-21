#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.palettes
#   version: 1
#   status: active
#   created_on: "2026-11-11"
#   updated_on: "2026-11-14"
#   layer: 03.product
#   domain: catalogue-palettes
#   disciplines: [frontend, architecture, agentic]
#   kind: script
#   purpose: Check catalogue palette profiles, scoring, generation and index freshness.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
./node_modules/.bin/tsc -p packages/colour-catalogue/tsconfig.palettes-check.json
./node_modules/.bin/tsx --tsconfig tsconfig.design.json --test packages/colour-catalogue/tests/palettes.test.ts packages/colour-catalogue/tests/composer.test.ts
./node_modules/.bin/tsx packages/colour-catalogue/02.resolvers/buildPaletteIndex.ts --check
