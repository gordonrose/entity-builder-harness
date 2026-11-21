#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.layout-primitives-browser
#   version: 1
#   status: active
#   created_on: "2026-11-18"
#   updated_on: "2026-11-18"
#   layer: 03.product
#   domain: layout-primitives
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Prove the connected layout lab geometry, saved-only ZIP capture, semantic paint and accessibility states.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
cd "$(dirname "${BASH_SOURCE[0]}")/../../../.."
npm run design:layout:browser -- "$@"
