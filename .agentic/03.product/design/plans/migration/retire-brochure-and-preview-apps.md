<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.migration.retire-brochure-preview
version: 1
status: active
created_on: "2026-11-22"
updated_on: "2026-11-27"
layer: 03.product
domain: design-application-retirement
disciplines: [frontend, architecture, agentic]
kind: migration-plan
purpose: Remove the old brochure and preview applications and their active wiring while retaining shared design capabilities.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.plan.catalogue-foundations-controls
  path: .agentic/03.product/design/plans/implementation/catalogue-foundations-and-controls.md
-->
# Retire brochure and preview applications

## Refresh reconciliation (2026-11-27)

The retained bundle browser command still referenced the removed brochure and
retired Design presets UI. Its three test/configuration/wrapper files are now
removed with that app-only command and check. Their exact source remains in
checkpoint `978214dd772850096309c5f669ad213ba46e7809`; shared portable archive,
capture, validation and package contract tests are retained. The ordinary browser
configuration no longer carries an exclusion for the deleted test. The bundle
README describes only current public library exports, not removed React/storage
entries or session-only Save behaviour. This does not restore the brochure,
introduce a replacement import/export UI, or claim replacement browser coverage.
Current persistent authoring/consumer browser proof uses its own disposable
fixture and is separate from portable ZIP contract proof. Registered integration
verification of the combined refresh remains pending.

## Current disposition: catalogue UI restored (2026-11-22)

The user explicitly requested restoring the catalogue editing UI after discovering
that it was hosted by the removed preview app. This supersedes the preview-only
retirement below; the brochure remains retired. Restore the exact pre-removal
preview source (including uncommitted edits), catalogue browser bootstrap and
manifest, workspace/launch/build wiring, and preview-only checks. Do not restore
the brochure. The saved preview currently imports its existing revision helper;
restore that helper as required compatibility, not as durable persistence or the
future app architecture. Keep other shared packages and PostgreSQL unchanged. The original recovery archive remains intact.

Consumer/predicate review: this is recovery of existing UI behaviour, not new
validation or error vocabulary. The existing frontend root guard, saved-session
validation, public package imports and browser errors retain their source
semantics. Package-manager workspace links, TypeScript, the production build and
existing product-composition browser tests will distinguish a real restored
catalogue from the previously served recovery bundle. Reuse ownership/selector
checks; no new execution machinery. Budget: five minutes for focused proof after
restoration; no full integration or promotion claim.

The original removal record below is retained as history, not current launch
instructions.

Recovery outcome: the catalogue source server is available at
http://127.0.0.1:5190/ using `npm run design:dev -- --port 5190 --strictPort`.
The catalogue package and product production builds pass. Six saved-session/helper
tests, ownership guard with15 fixtures,203 check definitions/134 impact rules,
diagnostic structural coverage and two catalogue product-composition browser
tests pass. The browser tests use the existing isolated library setup and an
explicit90s cold-start allowance, without changing assertions. Initial failures
are retained in session history; the five-minute proof budget was exceeded.
Only the restored revision reader needed an explicit number-type narrowing.
The remaining restored app/bootstrap source matches the recovery archive.
Brochure retirement remains in effect; no durable authoring feature, database
change, integration promotion or new app is implemented by this restoration.

The user explicitly requested removal of the brochure and preview apps to start
the authoring application cleanly. This supersedes frontend reuse/consolidation
in the earlier panel plan. It does not authorize building a replacement app,
discarding shared design definitions, or changing the deployment worktree.

## Scope and compatibility

Disposition: retired, without executable aliases or placeholder applications.

- Remove `apps/design-system-preview` and `apps/design-system-brochure`, including
  their UI, tests, browser manifests and local configuration.
- Remove app-only product browser bootstraps under
  `products/design-system-catalogue/frontend` and
  `products/kanbien-platform/frontend`, and the brochure TypeScript project.
- Remove browser-only commands, check definitions/wrappers, dependency links and
  product registrations. Keep shared component, colour, catalogue, portable
  bundle, product compilation and server/persistence checks.
- Keep `packages/design-system`, `packages/design-catalogue`,
  `packages/colour-catalogue`, product design sources and generated selected
  assets, Core, Platform and PostgreSQL work. Catalogue product fixture assets
  stay available without their removed frontend product package.
- Remove the agent's premature catalogue revision helper/export/test additions;
  they are not the future app-owned authoring feature.
- Amend current instructions so they do not prescribe reuse or launch of the
  removed apps. Retain session history, source snapshots and historical evidence
  as historical records; do not rewrite their contents or stored hashes.

## Recovery and reference inventory

Before removal, the current app files, uncommitted preview edits and dependent
configuration were archived at
`/tmp/design-app-retirement.Qv9czf/source-before-removal.tar.gz`.
The application directories are moved to that same recovery folder before any
cleanup. Committed source also remains recoverable from Git at `a32b3c69`.
Restore only specifically requested files after checking current changes; never
extract an archive over the workspace blindly.

The existing path-migration planner inventories each app path, with this document
as the retirement destination. Full reports are retained beside the archive as
`preview-reference-inventory.txt` and `brochure-reference-inventory.txt`.
Active reference buckets: package/workspace manifests and lock, commands and
selector configuration, ownership/CI guards, package/product tests, current
guides and design workflow/standard instructions. Historical buckets: session
logs, completed implementation evidence and retired-colour source snapshots.

## Diagnostic and consumer review

No new feature validation, error vocabulary, provider operation or database
behaviour is introduced. Remove checks that require deleted callers; retain
shared validator behaviour and its tests. Review affected ownership and delivery
guards for missing files and rejected browser preparation; preserve their
remaining failure conditions and child exit-status propagation. Refresh only
reviewed changed-source entries and remove retired sources/proof identities from
the diagnostic review ledger. Existing historical runtime definitions stay fixed.

## Verification and completion

Budget: ten minutes of focused verification after edits, excluding safe recovery
capture and reference discovery. Reuse existing owners: workspace graph and
selector validation, catalogue/product boundary tests, design ownership fixtures,
delivery-guard fixtures, diagnostic structural adoption, metadata and whitespace.
Inspect active executable references and dependency declarations for deleted
apps; distinguish retained historical prose/snapshot matches from live callers.
No replacement browser proof is claimed after removing the browser applications.
No dependency upgrades, new scripts, commits, push or provider operations.

## Recorded outcome

The two application directories and their product browser bootstraps are removed
from this worktree and recoverable in the folder above. App-only commands,
workspace links/lock records, browser checks and registrations are removed.
The catalogue product now exposes its retained registry/settings fixtures only.
The premature revision-helper experiment is removed. Shared design-system,
catalogue and colour data, selected product designs, Core/Platform and PostgreSQL
implementations remain. No replacement application was built or committed.

Self-review covered surviving commands, imports, declarations and proof owners.
No executable references to either deleted app remain in the live source scan.
The migration planner recorded 311 preview and 88 brochure references before
removal; reports are retained in the recovery directory. External dependency
versions did not change.

Focused evidence: shared ownership guard and 13 negative fixtures, 10 product
compiler/registration tests, five catalogue boundary tests, server-product
boundary check, catalogue build, product typecheck, retained fixture build,
delivery-preparation and wrapper-status tests pass. The existing diagnostic
structural gate passes with no findings. Direct validation of all 192 remaining
check definitions and 126 impact rules reports no findings. Scoped metadata
passed for 26 files; whitespace passed. Seven pre-existing broken links in the
edited guides were identified and corrected. README guidance kept API behaviour
descriptions while marking removed app examples as history.

The broader selector impact-planning probe was interrupted after exceeding the
bounded planning allowance; it produced no complete report and ran no requested
tests. No full integration/promotion result is claimed. The raw retirement path
scanner reports old strings in historical plans and immutable retired-colour
source snapshots. Those are retained audit evidence, not executable app wiring;
the scanner is not reported as passed. It does not classify those archives as
historical. No alias or wrapper was added to suppress that result.

The cleanup/verification took longer than a two-folder removal warranted. The
five/ten-minute check allowances must not be interpreted as achieved delivery
timing. No further broad verification or replacement-app implementation is part
of this removal request.
