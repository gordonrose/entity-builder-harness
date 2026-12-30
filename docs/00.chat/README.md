<!-- agentic-artifact:
  schema: agentic-artifact/v3
  id: chat.docs.readme
  version: 1
  status: active
  created_on: "2026-06-23"
  updated_on: "2026-12-30"
  layer: 00.chat
  domain: documentation
  disciplines:
  - agentic
  kind: readme
  purpose: Index chat workbench documentation that supports the portable chat harness
    and public bootstrap.
  portability:
    class: required
    targets:
    - llm-workbench
  used_by:
  - id: harness.readme
    path: .agentic/01.harness/README.md
-->
# Chat Workbench Docs

This folder contains documentation owned by the chat layer.

These files explain the portable chat workbench shape, not the source product
repo as a whole. Keep docs here when they are about chat lifecycle scripts.
Publishing `llm-workbench` is handled in its own repo.

## Files

- `script-layout.md` explains the numbered `scripts/` layer command-surface
  convention, including the current `scripts/00.chat/` and
  `scripts/01.harness/` split.
- `adrs/` records source-repo maintainer decision history for chat lifecycle
  and portable workbench governance.

## Maintainer History

Maintainer decision history remains in the source repo and is not exported.
Public workbench exports should be understandable from current public docs such
as `docs/install.md`, `docs/workflows.md`, `docs/concepts.md`, and
`docs/adapting-to-your-repo.md`.
