#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.showcase-browser
#   version: 1
#   status: active
#   created_on: "2026-11-09"
#   updated_on: "2026-11-09"
#   layer: 03.product
#   domain: direction-layout
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Prove combined direction showcase, retention and accessible responsive rendering.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
npm run design:showcase:browser
