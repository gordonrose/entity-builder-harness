#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.named-colours-browser
#   version: 1
#   status: active
#   created_on: "2026-11-10"
#   updated_on: "2026-11-10"
#   layer: 03.product
#   domain: named-colours
#   disciplines: [frontend, architecture, agentic]
#   kind: script
#   purpose: Prove named-colour browsing, loading recovery and responsive accessibility.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
npm run design:named-colours:browser
