#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.complete-colourway-browser
#   version: 1
#   status: active
#   created_on: "2026-11-10"
#   updated_on: "2026-11-10"
#   layer: 03.product
#   domain: complete-colourway
#   disciplines: [frontend, architecture, agentic]
#   kind: script
#   purpose: Prove literal colourway painting, role application, retained content and accessible responsive themes.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
npm run design:colourway:browser
