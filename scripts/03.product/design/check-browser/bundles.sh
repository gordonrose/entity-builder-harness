#!/usr/bin/env bash
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.bundles-browser
#   version: 1
#   status: active
#   created_on: "2026-11-21"
#   updated_on: "2026-11-21"
#   layer: 03.product
#   domain: packages.design-system
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Verify existing portable design bundle browser workflows.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../../../.."
exec npm run design:bundles:browser -- --output .cache/design-bundles-browser
