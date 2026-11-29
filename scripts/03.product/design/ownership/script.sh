#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.command.ownership
#   version: 2
#   status: active
#   created_on: "2026-11-07"
#   updated_on: "2026-11-27"
#   layer: 03.product
#   domain: product-design-composition
#   disciplines: [frontend, architecture]
#   kind: script
#   purpose: Run read-only design ownership enforcement and its negative fixtures through the selector's Bash interface.
#   portability: {class: source-only, targets: []}
#   effects: [read-only]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
node --import tsx scripts/03.product/design/ownership/check.mjs
