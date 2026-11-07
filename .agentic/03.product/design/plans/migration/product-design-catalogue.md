<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.product-design-catalogue
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-07"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture, agentic]
kind: migration-plan
purpose: Track catalogue extraction, product-owned configuration and brochure consumption with bounded proof.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.product-design-composition
  path: .agentic/03.product/design/workflows/implement-product-designs.md
-->
# Product-owned design migration

User authorizes the connected architecture/harness implementation, not commits,
pushes, deployments, new font ratings or backend features. Active worktree remains
the session's recorded October31 design-system worktree. Current design package,
app and governance additions are untracked chat work; preserve unrelated edits.

## Ownership and compatibility inventory

- Move authoring data, assets, assessment types/eligibility, recipe-specific
  resolvers/schemas/tests and generated catalogue to packages/design-catalogue.
  Keep240 font records,4320 scores,95 recipes,625 profiles and existing evidence.
- Keep shared components/CSS, role vocabulary, generic schemas/resolvers and
  validation in packages/design-system. A catalogue-only legacy provider adapter
  retains preview fixture selection. Generic runtime has no catalogue imports.
  Catalogue helper wrappers delegate to public shared compiler exports.
- Catalogue exports move to @kanbien/design-catalogue; update actual preview
  imports. Shared public components remain @kanbien/design-system. Historical
  identifiers/paths in content-bound reports remain unchanged.
- design-one/design-two are unapproved catalogue fixtures. Selected customer
  configurations/outputs live under products/kanbien-platform/design. Product
  bootstraps inject registries into public browser modules, avoiding cycles.
- Register the preview under products/design-system-catalogue and the new
  apps/design-system-brochure under Kanbien. Existing server mounts stay intact.
- Migrate current guides/rules/commands/checks by responsibility. Reports/logs
  are history. Catalogue APIs explicitly leave the unpublished shared runtime;
  no aliases in production entry points. No directory overwrites/deletions.

## Pre-edit predicate inventory

Registry: closed shape, bounded/unique product/design IDs, explicit default,
known selection and complete scoped variables. Compiler: source read/parse,
recipe references, aliases/bounds, native faces, confined paths, deterministic
check/write and failure-before-write. Browser registration: browser kind, public
entry, app/product association, no backend coercion or target secrets. UI:
switch/content retention, collapse/focus, disabled unsupported controls, no
catalogue payload in brochure, isolated chrome. Existing chat-only diagnostic
exception covers local safe design/frontend errors; Core/server stays untouched.

## Milestones

- [x] M1 — ownership/workflow/ADR, move/hash inventory and scoped-check policy.
- [x] M2 — catalogue extraction, generic runtime/compiler and catalogue consumer.
- [x] M3 — browser registrations, product bootstraps and selected Kanbien compilation.
- [x] M4 — brochure typography, isolated collapsible sidebar and real design switching.
- [x] M5 — negative boundary fixtures, scoped selection, builds/browser proof and guides.

## Completion — 2026-11-07

Implementation complete. Catalogue browser proof passes 11 focused cases;
brochure production proof passes three. The shared package build/runtime/boundary
checks pass, including the corrected compile-fail fixtures. Catalogue generation
is fresh, its public build and five boundary cases pass, and product compilation
is fresh with six contract cases passing. A dedicated compiler-only typecheck
now catches public-tool errors without the legacy profile matrix. It exposed a
heterogeneous tuple inference error; an explicit pairing union and typed proposed
calibration replace the unchecked cast. No emitted product values changed.

Ownership enforcement and five negative policy fixtures pass. Existing platform
contracts and server-product boundaries pass; the server manifest is unchanged.
Four delivery tracing/CI-preparation fixtures pass. The single installation-bound
fixture admits 512 resolutions and rejects 513. All 38 original source JSON files
(excluding the changed package manifest) retain their pre-move hashes. The brochure
delivers four selected families/seven WOFF2 files and notices, without catalogue
assessments or recipe data. The eight current consumer guides have 142 resolving
relative links; source/reader review and whitespace checks pass.

The interrupted catalogue run did not pass: WSL had full swap and cold-load/time
outs. Its retained log is not reused as proof. With memory clear, the unchanged
11-case focused browser run passed; no timeout/assertion was weakened. Both local
review servers are restored: catalogue http://localhost:5185/typography and brochure
http://localhost:5186/. Live browser probes confirm HTTP200, correct product scopes
and no page errors. Receipts/screenshots remain in the task cache named below.

Human review of these two new product compositions remains with the user. Colour,
direction selection, viewport simulation, themes, backend and deployment remain
unsupported. No exhaustive unchanged font/profile suite, provider action, commit
or publication is claimed or performed. Existing conservative package-impact
discovery can still list broader server/deployment obligations; this is focused
local frontend proof, not a repository-wide or deployment acceptance verdict.

## Proof and recovery

Use hashes for relocation equality, not another240-font assessment or625-profile
browser run. Exercise changed contracts with positive/negative cases and both
real browser consumers. Normal scoped preparation precedes final proof. Keep
one heavy build/test at a time under memory pressure. Preserve failed receipts
and resume unfinished work. Earlier interrupted proof is not a passing receipt.
The first document patch created the standard/workflow but could not create the
missing migration directory; inspect partial state, create that intended parent
and complete only missing files. No executable changes preceded this inventory.

Move helper defaults to dry-run; apply refuses collisions and changed hashes.
Receipts: .cache/design-products-2026-11-07/. ADR0034 owns the durable decision.
This frontend workflow is the explicit owner, not a bypass of the server-only
runtime workflow's stop conditions. No Git operations or deployment.
