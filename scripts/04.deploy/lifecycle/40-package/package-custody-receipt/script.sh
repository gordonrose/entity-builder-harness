#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.command.package-custody-receipt
#   version: 1
#   status: draft
#   layer: 04.deploy
#   domain: deployment.package-candidates
#   disciplines: [architecture, security, sre]
#   kind: script
#   purpose: Validate a safe package-custody receipt without contacting a provider.
#   portability: { class: internal, targets: [] }
#   effects: [read-only]
#   used_by:
#   - id: github.workflow.publish-kanbien-core-platform-scheduling
#     path: .github/workflows/publish-kanbien-core-platform-scheduling.yml
#   created_on: "2026-10-20"
#   updated_on: "2026-10-20"
ROOT="$(git rev-parse --show-toplevel)"
exec python3 "$ROOT/scripts/04.deploy/lifecycle/40-package/package-custody-receipt/validate.py" "$@"
