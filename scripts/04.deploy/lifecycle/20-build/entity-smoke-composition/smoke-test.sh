#!/usr/bin/env bash
set -euo pipefail
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: deploy.test.entity-smoke.composition.wrapper
#   version: 4
#   status: draft
#   created_on: "2026-11-07"
#   updated_on: "2026-12-29"
#   layer: 04.deploy
#   domain: deployment.entity-smoke
#   disciplines: [architecture, security, sre]
#   kind: script
#   purpose: Compile fresh isolated feature output and exercise its public app and controlled target boundaries.
#   portability: {class: internal, targets: []}
#   effects: [writes-files]
#   used_by:
#   - id: infra.04-deploy.03-product.entrypoints.runnable-program-index
#     path: infra/04.deploy/03.product/entrypoints/runnable-program-index.yml
cd "$(git rev-parse --show-toplevel)"
if [ "$#" -ne 0 ]; then echo "Usage: smoke-test.sh" >&2; exit 2; fi
tests=scripts/04.deploy/lifecycle/20-build/entity-smoke-composition
image=scripts/04.deploy/lifecycle/40-package/build-entity-smoke-image
build="$(mktemp -d "${TMPDIR:-/tmp}/kanbien-entity-smoke-build.XXXXXXXX")"
trap 'rm -rf -- "$build"' EXIT
node scripts/04.deploy/lifecycle/20-build/runnable-program-contract/compile.mjs --program kanbien-entity-smoke --outDir "$build" --incremental false
node "$tests/dependency-boundary.mjs" "$build"
node "$image/prepare-runtime.mjs" --compiled-root "$build" --dry-run
node "$image/prepare-runtime.mjs" --compiled-root "$build"
node "$image/prepare-dependencies.mjs" "$PWD" "$build/.dependencies/node_modules"
export NODE_PATH="$build/.dependencies/node_modules"
for name in runtime access-control preflight database-proof; do node "$tests/$name-test.mjs" "$build"; done
node "$image/dependency-test.mjs"
python3 -B "$tests/template-test.py"
node scripts/04.deploy/lifecycle/40-package/smoke-test-entity-smoke-image/qualification-control-test.mjs
