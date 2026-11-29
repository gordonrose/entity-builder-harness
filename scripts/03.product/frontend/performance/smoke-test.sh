#!/usr/bin/env bash
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.frontend.performance.smoke
#   version: 1
#   status: active
#   created_on: "2026-11-29"
#   updated_on: "2026-11-29"
#   layer: 03.product
#   domain: frontend.performance
#   disciplines: [frontend, architecture]
#   kind: script
#   purpose: Run existing performance HTTP and command fixtures through one fixed local entry.
#   portability: {class: source-only, targets: []}
#   effects: [read-only, writes-files, loopback-network]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
set -euo pipefail
if [ "$#" -ne 0 ]; then echo "FRONTEND_PERFORMANCE_TEST_ARGUMENT_INVALID" >&2; exit 2; fi
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
cd "$ROOT"
exec node --import tsx --test --test-concurrency=1 \
 scripts/03.product/frontend/performance/command.test.mjs platform/observability/tests/node/frontend-performance-http.test.mjs \
 apps/design-system-authoring/frontend/unit/frontend-performance.test.tsx apps/design-system-authoring/frontend/unit/specimen-context.test.tsx \
 platform/frontend/browser/observability/tests/transport.test.ts products/kanbien-platform/frontend/frontend-performance-plugin.test.ts
