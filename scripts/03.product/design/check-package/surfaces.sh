#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.surfaces
#   version: 1
#   status: active
#   created_on: "2026-11-18"
#   updated_on: "2026-11-18"
#   layer: 03.product
#   domain: surfaces
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Verify shared surface, lighting, portable settings and session contracts without unrelated catalogue matrices.
#   portability: {class: source-only, targets: []}
#   effects: [read-only]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
cd "$(dirname "${BASH_SOURCE[0]}")/../../../.."
npm run design:surfaces:check
