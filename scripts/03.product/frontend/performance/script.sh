#!/usr/bin/env bash
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.frontend.performance.entry
#   version: 1
#   status: active
#   created_on: "2026-11-28"
#   updated_on: "2026-11-29"
#   layer: 03.product
#   domain: frontend.performance
#   disciplines: [frontend, architecture]
#   kind: script
#   purpose: Expose the local frontend performance command through the existing Node loader.
#   portability: {class: source-only, targets: []}
#   effects: [read-only, writes-files, network]
#   used_by:
#   - id: product.plan.frontend-performance
#     path: .agentic/03.product/standards/frontend-performance-measurements.md
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
exec node --import tsx scripts/03.product/frontend/performance/report.mjs "$@"
