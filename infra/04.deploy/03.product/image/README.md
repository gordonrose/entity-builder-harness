<!-- agentic-artifact:
schema: agentic-artifact/v3
id: infra.04-deploy.03-product.image.readme
version: 5
status: active
created_on: "2026-07-10"
updated_on: "2026-11-26"
layer: 04.deploy
domain: infra.ci-cd
disciplines:
- architecture
- sre
kind: guide
purpose: Index the product container image packaging boundaries.
portability:
  class: internal
  targets: []
used_by:
- id: infra.04-deploy.03-product.readme
  path: infra/04.deploy/03.product/README.md
-->
# Image

This directory owns provider-neutral container packaging boundaries. A
target-specific entrypoint may compose a provider adapter; that selection does
not make `platform/server` provider-specific.

Each subdirectory holds one image: its Dockerfile, default-deny
`Dockerfile.dockerignore`, contract and guide. There is currently no image for
the full product server (`kanbien-platform-server.main.ts`); its compiled code
is tested by `npm run platform:server:image-runtime-check`.
