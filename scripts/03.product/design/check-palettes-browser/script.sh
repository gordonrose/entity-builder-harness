#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.palettes-browser
#   version: 1
#   status: active
#   created_on: "2026-11-11"
#   updated_on: "2026-11-14"
#   layer: 03.product
#   domain: palettes
#   disciplines: [frontend, architecture, agentic]
#   kind: script
#   purpose: Check preview session palette saving, navigation and reset.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
npm run design:palettes:browser
