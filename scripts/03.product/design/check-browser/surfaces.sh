#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.surfaces-browser
#   version: 1
#   status: active
#   created_on: "2026-11-18"
#   updated_on: "2026-11-18"
#   layer: 03.product
#   domain: surfaces
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Prove the connected surfaces editor, saved-only capture, lighting migration, themes and responsive native semantics.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
cd "$(dirname "${BASH_SOURCE[0]}")/../../../.."
npm run design:surfaces:browser -- "$@"
