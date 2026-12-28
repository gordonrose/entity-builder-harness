<!-- agentic-artifact:
schema: agentic-artifact/v3
id: deploy.scripts.readme
version: 19
status: active
created_on: "2026-06-26"
updated_on: "2026-11-26"
layer: 04.deploy
domain: infra.ci-cd
disciplines:
- agentic
- sre
kind: capability-readme
purpose: Index deploy-layer executable checks and helpers.
portability:
  class: reusable
  targets:
  - llm-workbench
  - entity-builder
  - design-system-builder
used_by:
- id: deploy.script.validate-container-boundaries
  path: scripts/04.deploy/validate-container-boundaries/script.sh
-->
# Deploy Scripts

Use this folder when checking a candidate, building its package, deploying it,
or checking an already deployed runtime. Those are different jobs: a local
source check does not prove a built image or a live service works. The owning
workflow chooses which commands are needed; this index does not run them all.

## Start with active core-platform work

The current target is `kanbien-core-platform`. Use its existing lifecycle
homes.

| Your task | Current home | What belongs there |
| --- | --- | --- |
| Check the target declaration and alignment | [00-target-alignment](lifecycle/00-target-alignment/) | Declared requirements and explicitly authorised provider observations; not an automatic deployment. |
| Compile and qualify source locally | [20-build](lifecycle/20-build/) | Runnable-program contracts, composition tests and shared qualification; no cloud work. |
| Assemble, qualify and publish a package | [40-package](lifecycle/40-package/) | Image/payload construction and immutable package custody; publication keeps its own authority. |
| Review and apply an approved target change | [50-deploy core target](lifecycle/50-deploy/targets/kanbien-core-platform/) | Foundation, bootstrap and persistence change preparation/execution. Entity orchestration currently remains in its existing runtime owner, not a second deploy engine. |
| Verify, accept or recover a runtime | [60-run core target](lifecycle/60-run/targets/kanbien-core-platform/) | Bootstrap, persistence and Entity Smoke runtime operations; local source tests remain distinct from live proof. |

For example, an Entity Smoke source change begins at
[its local composition owner](lifecycle/20-build/entity-smoke-composition/).
Its [runtime owner](lifecycle/60-run/targets/kanbien-core-platform/entity-smoke/)
consumes qualified evidence for a separately authorised operation; it does not
need to repeat the whole local suite merely because it is about to use it.

Use the current paths linked here. The
[lifecycle placement standard](../../.agentic/04.deploy/standards/lifecycle-stage-ownership.md)
and current simplification plan (removed; see Git history)
own new work and migration.

The shared import inspector and its fixture now belong to
`scripts/repo/module-structure/`; workspace input selection and its fixture
belong to `scripts/repo/check-selection/`. These helper moves do not change the
deployment-source count.

### Existing active command notes

- `lifecycle/20-build/core-server-persistence-composition/`: compile-once local
  fixtures use independent copied payloads; fast isolation tests cover ordering,
  repetition and failure cleanup without repeating unrelated TLS proofs.

- `lifecycle/00-target-alignment/core-platform-target-declaration/`:
  report-only static coverage check for the planned `kanbien-core-platform`
  target. It proves repository-declaration completeness only and rejects a
  missing, replaced, unowned, or falsely live-ready E0 fact; it does not read
  AWS, GitHub, Docker, credentials, or secrets.

- `lifecycle/20-build/core-server-dependency-boundary/`: local-only report of
  the declared Kanbien core-server compile graph, derived from TypeScript
  imports, workspace manifests, lockfile records, and temporary build output;
  it rejects product, persistence, worker, relay, PostgreSQL, staging-server,
  and AWS-adapter dependencies before packaging.

- `lifecycle/20-build/platform-server-runtime/`: compiles and tests the full
  product server (`kanbien-platform-server.main.ts`) with its worker, relay and
  database programs. Run it with `npm run platform:server:image-runtime-check`
  and let it finish: it moves `node_modules/@kanbien` aside while it runs.

- `lifecycle/20-build/runnable-program-contract/`: report-only validation of a
  provider-neutral runnable-program, image-command, dependency-boundary, and
  safe-evidence declaration before package construction.

- `lifecycle/40-package/build-core-server-image/`: reuses the declared
  core-server program proof, inspects the compiled payload, then builds a
  local-only dedicated candidate image when Docker is available.

- `lifecycle/40-package/smoke-test-core-server-image/`: proves a forbidden
  payload injection fails closed and, with Docker available, checks the local
  core-server image's liveness, readiness, and safe release-verification
  response.

## Shared controls and helpers

These are used by core-platform work.

- `inventory-deploy-control/`: read-only census of deploy scripts and
  infrastructure files, their callers, declared effects, and catalogue gaps.

- `validate-container-boundaries/`: read-only Dockerfile and container image
  placement validation so deployable images stay under governed `infra/**`
  image directories.

- [operational-realization-gate/](operational-realization-gate/) checks the
  declared operation graph and supplied evidence against its contract. It does
  not acquire fresh provider evidence or authorise cloud changes.

- [shared/](shared/) owns common provider/diagnostic/PostgreSQL/package helpers.
  The [source audit](../helpers/audit.md) identifies real consumers and mixed
  proof dependencies; capability-specific helpers stay with their own owners.
