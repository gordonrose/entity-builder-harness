#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.browser
#   version: 1
#   status: active
#   created_on: "2026-11-02"
#   updated_on: "2026-11-15"
#   layer: 03.product
#   domain: packages.design-system
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Verify preview composition, typography choices and session save/reset behaviour.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
./node_modules/.bin/tsx --tsconfig tsconfig.design.json --test apps/design-system-preview/unit/typography-session.test.ts apps/design-system-preview/unit/action-session.test.ts apps/design-system-preview/unit/field-session.test.ts apps/design-system-preview/unit/product-template.test.tsx
npm run design:browser

