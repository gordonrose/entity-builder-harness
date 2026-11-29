#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.catalogue
#   version: 1
#   status: active
#   created_on: "2026-11-07"
#   updated_on: "2026-11-21"
#   layer: 03.product
#   domain: product-design-composition
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Verify catalogue generation, public compilation and catalogue boundaries.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
npm run design:tokens:check
npm run design:catalogue:build
npm test --workspace @kanbien/design-catalogue
npm run test:boundaries --workspace @kanbien/design-catalogue
