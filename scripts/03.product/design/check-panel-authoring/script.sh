#!/usr/bin/env bash
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: product.design.check.panel-authoring
#   version: 1
#   status: active
#   created_on: "2026-11-22"
#   updated_on: "2026-11-22"
#   layer: 03.product
#   domain: design-authoring
#   disciplines: [frontend, architecture]
#   kind: script
#   purpose: Expose the existing panel proof commands through the repository selector's Bash interface.
#   portability: {class: source-only, targets: []}
#   effects: [read-only, writes-files]
#   used_by:
#   - id: repo.check-selection.catalog
#     path: scripts/repo/check-selection/checks.yml
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../../../.."
if [[ $# -ne 1 ]]; then
  printf '%s\n' 'Choose exactly one panel proof unit: services, node, postgresql or browser.' >&2
  exit 64
fi
case "$1" in
  services) exec npm run design:panel:test ;;
  node) exec npm run design:panel:node ;;
  postgresql) exec npm run design:panel:postgresql ;;
  browser) exec npm run design:panel:browser ;;
  *) printf '%s\n' 'Unknown panel proof unit.' >&2; exit 64 ;;
esac
