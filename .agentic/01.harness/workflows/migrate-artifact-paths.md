<!-- agentic-artifact:
schema: agentic-artifact/v3
id: harness.workflows.migrate-artifact-paths
version: 2
status: active
created_on: "2026-06-20"
updated_on: "2026-11-29"
layer: 01.harness
domain: migration
disciplines:
- agentic
kind: workflow
purpose: Govern reusable planning and validation for moving, renaming, retiring, or
  removing repository artifact paths.
portability:
  class: required
  targets:
  - llm-workbench
  - entity-builder
  - design-system-builder
used_by:
- id: harness.workflows.change-harness
  path: .agentic/01.harness/workflows/change-harness.md
- id: harness.standards.artifact-path-migrations
  path: .agentic/01.harness/standards/artifact-path-migrations.md
-->

# Migrate Artifact Paths

## Use When

Use this workflow for tasks that move, rename, retire, or remove committed
files or directories.

For harness layer or owner namespace renames, include both the `.agentic/`
namespace and the matching `scripts/` namespace in the migration plan.

Migration plans are durable artifacts. Session logs should reference those plan
artifacts and record chat activity against them; they should not be the only
place where a harness-built plan lives. A separate plan artifact may live beneath
the recorded session's plan folder.

## Required Gates

Follow [existing-change handling](../../00.chat/workflows/chat-start.md#existing-changes)
before editing. Preserve unrelated work and resolve concrete conflicts or unclear
ownership; dirty status alone does not require confirmation.

## Step 1: Read The Standard

Consult:

```txt
.agentic/01.harness/standards/artifact-path-migrations.md
```

## Step 2: Create Or Update The Plan Artifact

Create or update a durable `kind: migration-plan` artifact before changing active
references. Follow [document placement](../standards/document-artifact-placement.md#chat-plan-placement)
for its location. Preserve domain ownership in metadata. Commit preparation and
commits require their own Git authority; creating a plan does not grant it.

## Step 3: Plan References

Run the planner for each old path and proposed new path:

```bash
bash scripts/01.harness/plan-artifact-path-migration.sh <old-path> <new-path>
```

Record the planner output, compatibility choice, affected reference buckets,
validation checks, and rollback or recovery approach in the migration plan
artifact.

Also inspect active session plans and current plan-index links explicitly, as
required by the standard: the helper currently treats all `commitLogs/` content
as history and does not establish coverage of these active references.

For a layer namespace rename, run one plan for the process path and one for the
script owner path.

Example:

```bash
bash scripts/01.harness/plan-artifact-path-migration.sh .agentic/<old-layer> .agentic/<new-layer>
bash scripts/01.harness/plan-artifact-path-migration.sh scripts/<old-layer> scripts/<new-layer>
```

## Step 4: Choose Compatibility

Choose the old-path disposition:

- `alias`
- `wrapper`
- `pointer`
- `retired`

Stop if active old-path references exist and none of these choices is safe.

## Step 5: Edit Canonical Surfaces

Update active routers, workflows, standards, scripts, tests, bootstrap exports,
and templates to name the canonical path.

Do not rewrite historical session logs only to modernize old paths.

## Step 6: Validate

Run the checker:

```bash
bash scripts/01.harness/check-artifact-path-migration.sh <old-path> <new-path>
```

If the migration plan artifact names the old path as migration evidence, pass it
explicitly so the checker still fails on other active old-path references:

```bash
bash scripts/01.harness/check-artifact-path-migration.sh \
  --plan <migration-plan-path> \
  <old-path> <new-path>
```

Use `--allow-active-old-path` only when an alias, wrapper, or pointer is part of
the approved compatibility plan:

```bash
bash scripts/01.harness/check-artifact-path-migration.sh --allow-active-old-path <old-path> <new-path>
```

Validate active session-plan references separately, including relative links and
metadata paths; `--plan` does not remove the helper's coverage limitation.

Then run any affected workflow, classifier, bootstrap, smoke, and metadata
checks named by the migration plan.

The migration helper smoke test is:

```bash
bash scripts/01.harness/run-governed-script.sh --approved-action scripts/01.harness/smoke-test-artifact-path-migration.sh
```

## Step 7: Record Outcome

Record in the session log:

- migration-plan artifact path and status;
- old path
- new path
- compatibility choice
- active reference buckets updated
- checks run
- ADR disposition

Create or update an ADR when the migration changes a durable namespace, public
bootstrap surface, compatibility promise, or layer layout.
