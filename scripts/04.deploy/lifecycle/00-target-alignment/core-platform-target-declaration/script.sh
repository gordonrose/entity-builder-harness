#!/usr/bin/env bash
set -euo pipefail

# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.command.core-platform-target-declaration
#   version: 3
#   status: active
#   created_on: "2026-10-20"
#   updated_on: "2026-10-25"
#   layer: 04.deploy
#   domain: deployment.target-alignment
#   disciplines:
#   - architecture
#   - security
#   - sre
#   kind: script
#   purpose: Validate the planned core-platform target declaration without reading or mutating external state.
#   portability:
#     class: internal
#     targets: []
#   effects:
#   - read-only
#   argument_validation: {flag: --validate-arguments, effects: [read-only]}
#   used_by:
#   - id: deploy.command.core-platform-target-declaration.readme
#     path: scripts/04.deploy/lifecycle/00-target-alignment/core-platform-target-declaration/README.md

ROOT="$(git rev-parse --show-toplevel)"
exec python3 "$ROOT/scripts/04.deploy/lifecycle/00-target-alignment/core-platform-target-declaration/script.py" "$@"
