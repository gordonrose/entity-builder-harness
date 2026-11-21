#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.layout-primitives
#   version: 1
#   status: active
#   created_on: "2026-11-18"
#   updated_on: "2026-11-21"
#   layer: 03.product
#   domain: layout-primitives
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Check layout primitive contracts, generated style freshness and session isolation without catalogue matrices.
#   portability: {class: source-only, targets: []}
#   effects: [read-only]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
cd "$(dirname "${BASH_SOURCE[0]}")/../../../.."
npm run design:layout:primitives:check
