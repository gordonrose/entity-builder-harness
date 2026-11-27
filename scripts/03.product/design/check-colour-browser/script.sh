#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.colour-browser
#   version: 1
#   status: active
#   created_on: "2026-11-08"
#   updated_on: "2026-11-22"
#   layer: 03.product
#   domain: design-colour
#   disciplines: [frontend, architecture, agentic]
#   kind: script
#   purpose: Exercise the colour workbench without the font/profile browser matrix.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
./node_modules/.bin/tsx --tsconfig tsconfig.design.json --test apps/design-system-authoring/frontend/unit/colour-session.test.ts
npm run design:colour:browser
