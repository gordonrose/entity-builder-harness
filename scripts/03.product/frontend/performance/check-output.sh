#!/usr/bin/env bash
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.frontend.performance.output-check
#   version: 1
#   status: active
#   created_on: "2026-11-29"
#   updated_on: "2026-11-29"
#   layer: 03.product
#   domain: frontend.performance
#   disciplines: [frontend, architecture]
#   kind: script
#   purpose: Check prepared frontend output through the existing read-only report command.
#   portability: {class: source-only, targets: []}
#   effects: [read-only]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
exec node --import tsx scripts/03.product/frontend/performance/report.mjs output "$@"
