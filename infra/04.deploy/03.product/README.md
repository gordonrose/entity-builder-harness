<!-- agentic-artifact:
schema: agentic-artifact/v3
id: infra.04-deploy.03-product.readme
version: 5
status: active
created_on: "2026-07-10"
updated_on: "2026-10-20"
layer: 04.deploy
domain: infra.ci-cd
disciplines:
- architecture
- sre
kind: guide
purpose: Define the product deploy implementation track for the platform runtime shell.
portability:
  class: internal
  targets: []
used_by:
- id: infra.04-deploy.readme
  path: infra/04.deploy/README.md
-->
# 03.product

This deploy track contains product-layer deployment implementation artifacts.

`image/core-server/` is a deliberately narrow local package boundary
for the declared `kanbien-core-server` bootstrap program. Its Dockerfile,
image contract, and package-stage scripts compile and qualify only that
program's reviewed dependency closure. It has no registry, target, credential,
or deployment authority.

`entrypoints/kanbien-platform-persistence.ts` is the first target-specific
persistence composition root. It selects the DynamoDB persistence adapter and
defines the harmless platform-smoke work-item row without making the smoke app
or generic Platform modules provider-specific. The compiled image verifier
exercises this composition with a recording client and proves one intended
three-write transaction locally. It does not contact AWS.

The same composition root also assembles the selected DynamoDB outbox and
processing stores for a target relay and worker. The target-specific
`kanbien-platform-relay.main.ts` entrypoint performs one bounded relay pass;
the worker entrypoint opts into durable processing only when its target
configuration supplies the selected persistence values and a lease shorter
than SQS visibility. The local smoke test proves acceptance -> relay -> queue
envelope -> durable completion -> duplicate skip. No target currently
deploys the full product server, relay, or worker.

This track does not create cloud resources. AWS planning and execution remain
governed by `.agentic/aws/` workflows.
