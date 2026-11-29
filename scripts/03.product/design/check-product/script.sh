#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.product
#   version: 1
#   status: active
#   created_on: "2026-11-07"
#   updated_on: "2026-11-07"
#   layer: 03.product
#   domain: product-design-composition
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Verify selected product compilation and frontend/runtime contracts.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
npm run typecheck:product --workspace @kanbien/design-catalogue
npm run design:product:tokens:check
npm run design:contracts:test
