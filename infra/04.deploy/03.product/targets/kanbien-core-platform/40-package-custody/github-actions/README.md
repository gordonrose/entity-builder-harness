<!-- agentic-artifact:
schema: agentic-artifact/v3
id: infra.04-deploy.03-product.targets.kanbien-core-platform.pipelines.github-actions.readme
version: 3
status: active
created_on: "2026-10-20"
updated_on: "2026-10-25"
layer: 04.deploy
domain: deployment.bootstrap-runtime
disciplines:
- architecture
- security
- sre
kind: pipeline-guide
purpose: Explain the declaration-only future GitHub Actions delivery route for the planned core-platform target.
portability:
  class: internal
  targets: []
used_by:
- id: infra.04-deploy.03-product.targets.kanbien-core-platform.pipelines.github-actions.index
  path: infra/04.deploy/03.product/targets/kanbien-core-platform/40-package-custody/github-actions/pipeline-index.yml
-->
# GitHub Actions Delivery Catalogue

The catalogue records how the target's executable package-custody workflow
fits the controlled delivery model. The executable definition is the fixed
workflow in `.github/workflows/`; this record does not duplicate its steps or
create deployment authority.

The workflows are started by hand, need the protected `kanbien-core-platform`
GitHub Environment and accept only `main`. None of them may create, select,
update, verify, restart or roll back a workload; deployment is separate.

The core server, entity-smoke and log collector workflows test and scan an
image, upload it and show its digest in the run summary. The scheduling
workflow still follows the older process: it also attests its images and
writes a receipt. The entity-smoke entry in `pipeline-index.yml` still
describes that older process.
