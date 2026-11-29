#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.package
#   version: 1
#   status: active
#   created_on: "2026-11-02"
#   updated_on: "2026-11-07"
#   layer: 03.product
#   domain: packages.design-system
#   disciplines: [frontend, agentic]
#   kind: script
#   purpose: Verify shared rendering contracts, package types and runtime dependency boundaries.
#   portability: {class: source-only, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
npm run design:check

