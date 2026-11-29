<!-- agentic-artifact:
schema: agentic-artifact/v3
id: harness.standards.artifact-path-migrations
version: 3
status: active
created_on: "2026-06-20"
updated_on: "2026-11-29"
layer: 01.harness
domain: migration
disciplines:
- agentic
- architecture
kind: standard
purpose: Define safety rules for moving, renaming, retiring, or removing repository
  artifact paths.
portability:
  class: required
  targets:
  - llm-workbench
  - entity-builder
  - design-system-builder
used_by:
- id: harness.workflows.migrate-artifact-paths
  path: .agentic/01.harness/workflows/migrate-artifact-paths.md
- id: harness.script.plan-artifact-path-migration
  path: scripts/01.harness/plan-artifact-path-migration.sh
- id: harness.script.check-artifact-path-migration
  path: scripts/01.harness/check-artifact-path-migration.sh
-->

# Artifact Path Migrations

## Purpose

Use this standard when a task moves, renames, retires, or removes committed
files or directories.

Path migrations are compatibility work. A path can be a process contract even
when the file contents are simple, because workflows, classifiers, scripts,
templates, bootstrap exports, and session metadata may name that path.

## Requirements

- Plan before editing. Produce a reference inventory for the old path and, when
  relevant, the proposed new path.
- Store any harness-built migration plan in a standalone durable plan artifact.
  The session README records chat activity and links to it; the artifact may live
  beneath that session. Commit only through separately authorised Git workflow.
- Separate active references from historical references.
- Keep old paths working when current sessions, public templates, bootstrap
  exports, or compatibility contracts still require them.
- Retire old paths only after active references point at the canonical path or a
  documented compatibility surface exists.
- Treat governed RAG/rulebook retirement records as audit evidence, not active
  old-path compatibility references.
- Include the matching `scripts/` owner path in the plan when renaming a harness
  layer or owner namespace.
- Do not rewrite historical session logs only to modernize old paths.
- Do not remove files with recorded work, compatibility value, or bootstrap
  value unless the governing workflow and ADR cover the removal.
- Record ADR impact when the migration changes a durable namespace, public
  bootstrap surface, compatibility promise, or layer layout.

## Plan Artifact Placement

Follow [document placement](document-artifact-placement.md#chat-plan-placement).
Chat-created migration plans live beneath the recorded session's `plans/<goal>/`
folder; plans maintained independently of a chat retain their owner's location.
Location does not change the affected domain or grant mutation authority.

The migration-plan artifact may name the old path as evidence. That reference is
not an old-path compatibility promise when the checker is run with the plan path
explicitly supplied.

## Reference Buckets

Classify old-path references into these buckets:

| Bucket | Meaning |
|---|---|
| `routing` | Always-loaded routers, routing policy, and classifiers |
| `workflow` | `.agentic/` workflows, standards, checklists, skills, and process docs |
| `migration-plan` | The durable migration plan artifact for the active path migration |
| `script` | Runtime scripts, governed runner allowlists, tests, and smoke fixtures |
| `bootstrap` | Public templates, bootstrap planners, export manifests, and readiness docs |
| `architecture` | ADRs and architecture docs |
| `retirement-record` | Governed audit records that intentionally name removed, renamed, superseded, or retained-retired paths |
| `session-history` | Dated session activity and other audit history; not active plans or current plan-index links |
| `other` | Any remaining reference |

Active references are every bucket except `session-history` and
`retirement-record`. Old-path references inside the active `migration-plan`
artifact may stay as migration evidence when the checker is told which plan file
owns them. Historical references may stay if they are clearly audit history and
do not look like current runnable instructions.

The current planner and checker classify all `commitLogs/` references as history.
Until that classification is updated, supplement their output with explicit
inspection of active session plans and current plan-index links, including
relative links and metadata paths. Record that inspection and any remaining
limitation; passing the helper alone is not proof those references were checked.
The `--plan` option exempts migration evidence; it does not enable inspection of
active session plans.

Outside that known limitation, the planner and checker share the same historical
classification. In a mixed
document, only the exact historical reference lines are excluded; the planner
still reports their file and line under `session-history`. Supported evidence is:

- Education guides' frozen inventory labels and `course-file` markers backed by
  recorded source hashes. Link destinations and runnable examples remain active.
- Dated RAG derivation records' source-claim evidence and recorded check results.
  A required check is historical only when that same command has a passed result
  and the record explicitly has no pending checks.
- Accepted, dated RAG source-material reviews' reviewer evidence, backed by the
  reviewed source hash. Other fields remain active.
- A completed implementation plan's path-only `text` block introduced by exactly
  `Historical task paths (completed work; not current instructions):`. This
  annotation records completed work, not permission to hide current instructions.
- The exact frozen `docs/04.deploy/plans/verification-diagnostics-timeout-inventory.tsv`
  snapshot, SHA-256 `e765c0a2c2aa07874a15d25b19cdb041fd11995cd4ca2f79c556157cb1d5f7cf`,
  first recorded in commit `12282929391d620e39ba8cfad7d1b3e3a8681e0b`. Its governed
  companion `verification-diagnostics-timeout-audit.md` identifies the audited
  source `725f17e64974496e449f1c3afe8a8faaad0790a5` and describes this inventory as
  commands and source lines at that commit, not current instructions. Both the
  exact path and original bytes must match; changed contents and other TSV files
  remain active. Preserve this snapshot rather than modernizing its path values.

These forms require valid artifact metadata and their documented provenance,
or the exact frozen snapshot identity above.
Unknown or malformed records remain active. Failed reads or unavailable parsing
fail the observation; they must not become an empty reference inventory. Preserve
original historical path and hash values rather than rewriting the evidence to
make a migration pass.

## Compatibility Choices

Choose one of these outcomes for the old path:

- `alias`: keep the old path as a symlink or thin pointer to the canonical path.
- `wrapper`: keep an executable compatibility file that delegates to the new
  canonical implementation.
- `pointer`: keep a human-readable document that names the new canonical path.
- `retired`: remove the old path after active references and compatibility
  obligations are gone.

Prefer `alias` or `wrapper` when tools read the path directly. Prefer
`pointer` when humans may follow older docs but no executable compatibility is
needed.

## Stop Conditions

Stop before editing when:

- the old path has active references and no compatibility choice is selected
- the new path collides with an existing path
- the migration would change branch, session, commit-log, or bootstrap behavior
  without a workflow or ADR owner
- the plan cannot tell active references from historical references
- the task needs to delete, overwrite, or rewrite work without explicit approval
