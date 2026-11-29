<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.workflow.implementation
version: 11
status: active
created_on: "2026-11-02"
updated_on: "2026-11-29"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, architecture, frontend]
kind: workflow
purpose: Govern shared design-system implementation, selectable configurations and browser specimens.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.readme
  path: .agentic/03.product/design/README.md
-->

# Implement the design system

Current application status (2026-11-22): the catalogue UI in `apps/design-system-authoring/frontend` and its `products/design-system-catalogue/frontend` bootstrap have been restored at the user’s request. The brochure remains retired. Preview-only routes and checks apply again; brochure transfer/deployment claims remain historical. See the [recovery record](../plans/migration/retire-brochure-and-preview-apps.md).

For catalogue extraction, product-owned designs or browser product composition,
use [implement-product-designs](implement-product-designs.md) alongside this
workflow. Its standard supersedes the earlier global package registry and owns
the narrow verification scope for inspection chrome.

Use for shared layout/component code, token configuration, design registration,
generation and their preview consumers. Use
[change-harness](../../../01.harness/workflows/change-harness.md) when changing
this workflow or its standards. The user's task defines write and execution
authority; this workflow does not grant Git or deployment approval.

## Required context and boundaries

For frontend components and preview work, apply the shared
[frontend performance standard](../../standards/frontend-performance.v1.md).

For every component addition or change, apply
[mandatory value ownership](../standards/capability-authoring.v1.md#mandatory-ownership-of-component-values).
Record each affected value's contract/token owner and inheritance before coding;
review actual resolution and consumption before completion. Extend the existing
design ownership guard for new detectable forms; do not invent a parallel guard
or treat existing violations as exemptions. Deferred execution is not a pass.

For configurable building blocks and named-variant boundaries follow
[capability authoring v1](../standards/capability-authoring.v1.md). Its panel
pilot groups contracts by catalogue family and reuses runtime validation;
it does not imply editor integration or a completed authoring service.

For the catalogue foundations/surfaces/controls sequence follow the
[active phased plan](../plans/implementation/catalogue-foundations-and-controls.md).
Implement shared contracts before authoring-page controls. Apply its explicit
draft/save boundaries; do not resume the paused fifty-template editor ahead of
Layout Foundations and Spacing & Surfaces. The layout-props section of the
existing layout standard owns the new reusable primitives.
For shared surface appearance and the consolidated editor follow
[surfaces v1](../standards/surfaces.v1.md). Reuse the existing spacing and shadow
contracts. Its approved colour-editor section and the linked catalogue colour
selection rule apply to new element/property editors, including later controls.

For direction-led page layouts and their combined showcase use the direction
section of [layout foundations](../standards/layout-foundations.v1.md) and its
[tracker](../plans/implementation/direction-layout-showcase-v1.md). Keep allowed
creative choices separate from invariant structure and application behaviour.

For application-shell compositions read [shell layout](../standards/application-shell.v1.md)
and its [tracker](../plans/implementation/application-shell-v1.md). Keep shell
geometry separate from navigation/modal interactions and preserve legacy schemas.

For region/template sizing read [region sizing](../standards/region-sizing.v1.md)
and its [tracker](../plans/implementation/region-sizing-v1.md). Keep layout v1
unchanged and prove viewport rules with a real independent viewport.

For colour work read [colour foundations](../standards/colour-foundations.v1.md)
and its [tracker](../plans/implementation/colour-foundations-v1.md). Use the
separate colour checks rather than unchanged font/profile matrices.
For component-specific role/offset combinations, apply the colour standard's
component contrast relationships after theme resolution. Reuse its resolver and
declare the component's actual adjacent surfaces; picker validity alone is not
contrast acceptance. Prove rendered states and preserved saved requests.
For direction-led colour v3, research/reference the palette families before
generation; prove Historical/Futuristic first, then complete19 directions. Use
accepted-anchor mapping and requested/resolved provenance, not more global hue
offset tuning. Follow the colour standard's explicit version/migration boundary.
For v4 composition coverage, retain that first family decision; author twelve
approved variants per direction and run the compiler's duplicate/separation gate
before output writes. Use its existing colour proof, not the unchanged font matrix.

For every design slice, apply the [accessibility standard](../standards/accessibility.v1.md).
Record applicable criteria, affected states, automated evidence and outstanding
human review in the owning plan. Use the existing scoped checks; scanner success
alone is not conformance. The initial [baseline tracker](../plans/implementation/accessibility-baseline-v1.md)
records the brochure implementation and its remaining review requirements.

Read the current chat's recorded worktree/session, the applicable implementation
tracker, the [layout standard](../standards/layout-foundations.v1.md), the
[configuration standard](../standards/design-configuration.v1.md), the existing
[design-system rules](../../../../docs/03.product/rules/design-system/layers/design-system.yml),
[design-label rules](../../../../docs/03.product/rules/design-system/concerns/design-label-theming.yml)
and [component rule pack](../../../../docs/03.product/rule-packs/design-system/add-design-system-component.yml).
Use [change completion](../../../shared/standards/require-change-completion.md)
for consumer impact, proof limits and handoff.

For typography work also read the
[typography standard](../standards/typography-foundations.v2.md). Its code-owned
subset contract, native APIs and marker-cycle semantics specialize this workflow.
For brand typography selection also read the
[profile standard](../standards/brand-profiles.v2.md),
[font catalogue standard](../standards/font-catalogue.v2.md) and its
[tracker](../plans/implementation/brand-typography-profiles-v1.md).
For bundled font assets use the
[bundled-font tracker](../plans/implementation/bundled-font-pairings-v1.md).
For the five-position extension use the
[five-position tracker](../plans/implementation/brand-spectra-five-step-v2.md).
For static-font, Banner and identity-role-retirement work read the
[marketing extension](../standards/marketing-typography.v1.md) and
[its tracker](../plans/implementation/marketing-typography-v1.md). Their explicit
unpublished schema migrations extend the preceding version-specific contracts.

For rating fonts, new assessment-based suggestions or disputed personality fit,
use the [font-assessment workflow](assess-font-personality.md) and its standard.
It owns repeatable eighteen-endpoint fit scores and separate role decisions.
Catalogue admission still follows the asset contract. Existing recipes are not
retrospectively approved or rewritten by that procedure.

The first runtime slice requires the diagnostic-coverage workflow named in the
user's AGENTS.md instructions: `.agentic/shared/workflows/verify-diagnostic-coverage.md`.
Its runtime contracts, review ledger and executable gate must be available in
the active worktree, or a specific resolution must be approved through the
[missing-governance procedure](../../../01.harness/standards/missing-governance-stop-condition.md).
This design workflow does not waive or replace that requirement.

## Ordered procedure

For subset-independent brand definitions and reference directions, read the
[art-direction standard](../standards/brand-art-direction.v1.md) and its
[tracker](../plans/implementation/brand-art-direction-v1.md). This additive
review contract does not replace existing typography recipes or approve their fit.

1. Record the exact task scope and active milestone in the existing tracker.
   Preserve unrelated edits and name affected public APIs, configurations,
   generated outputs, preview consumers and checks.
2. Establish the diagnostic predicate/consumer inventory before executable
   edits. Resolve required ownership or diagnostic prerequisites before runtime
   work; document-only work can proceed with no runtime predicate change.
3. Decide whether the request changes a shared contract, a design value, a
   composition or only inspection chrome. Update its narrow owner and use the
   existing rule pack's applicable checks. Apply the layout standard's
   presentation-ownership section: name node owners and coordination interfaces
   before changing geometry; run the existing design ownership guard and its
   negative fixtures for affected shared code.
4. Implement the smallest connected change: source data and validation,
   deterministic generation, public React/CSS API, then its actual consumer.
   Browser code consumes generated artifacts; design identity is selected at
   the boundary rather than inside individual components.
   For authoring UI changes and shared-component adoption, apply
   [governed authoring UI components](../standards/capability-authoring.v1.md#governed-components-in-the-authoring-ui).
5. During the authorized initial bootstrap, choose supported tool versions from
   current official documentation and installed runtime evidence. Record exact
   versions; add workspace dependencies using the package manager. Do not
   substitute tools after a failure without checking this workflow's recovery
   boundary. No package installation is a deployment.
6. Add focused tests alongside the changed responsibility. The preview uses
   public package exports, and browser tests inspect actual rendered geometry,
   responsive behaviour and configuration switching.
7. Consolidate source/consumer review. Apply the diagnostic workflow and
   proportionate repository verification with frozen inputs after the normal
   chat preparation sequence. Register actual commands, inputs and dependencies
   with the existing check selector as those commands are introduced.
8. Present the browser specimen and exact start/stop instructions. Record which
   results are automated, which remain unproved, and which require human visual
   acceptance. Update the tracker and session log.

## Command interface to implement

These root commands are implemented; their arguments are documented in the
package/preview READMEs. Token updates remain an explicit developer action.

| Command | Intended responsibility |
| --- | --- |
| `npm run design:tokens` | Explicitly regenerate owned CSS/types/docs. |
| `npm run design:tokens:check` | Fail when committed generated artifacts differ; no output rewrite. |
| `npm run design:check` | Package build/types, configuration tests and package boundaries. |

## Supported correction and recovery

Before recording verification inputs, compile the public package with
`npm run build --workspace @kanbien/design-system`, followed by
`npm run design:catalogue:build` when catalogue consumers are affected. Consumer proof binds the
workspace dependency including its emitted JS/declarations; building a stale
dependency during a check changes those inputs and correctly makes that attempt
uncertain. Rebuild first, repeat preparation and rerun the affected checks.
Do not exclude consumed compiled artifacts or accept an uncertain receipt.
For bundled-font browser proof also run `npm run design:preview:build` before
preparation. The browser suite consumes the actual production bundle through
an isolated Vite preview process; its declared dist inputs must be frozen too.
The focused design:browser command consumes prepared packages without rebuilding
unchanged catalogue inputs. Build dependencies before preparation. The explicit
design:browser:full command retains the exhaustive historical browser suite.

The delivery CI owner prepares that package after npm ci, and installs the
matching Chromium/runtime prerequisites with the locked Playwright CLI before
selected browser proof. These are local build/test prerequisites, not publication
or provider operations. The delivery census protects that preparation order.

A failed validation/test retains its evidence. Correct the owning source,
refresh generated outputs only through the owning generator, and rerun the
affected proof; do not hand-edit generated values or weaken assertions.
The generator must distinguish read-only checking from explicit output updates.

For an occupied development port, keep the existing process and let the preview
choose another available local port, reporting the actual address. Browser
tests use their own declared server/port. Install a required browser binary only
as part of authorized browser tooling setup; record which browser ran.
<!-- deterministic-check: allow reason="OS dependency recovery and administrative permission require environment-specific human judgment; this is not a universal automatic install condition" -->
When the installed browser reports missing Linux libraries, the authorized
bootstrap can use Playwright's official `install-deps chromium` command through
the tool approval mechanism before retrying launch. Record installation and
actual browser proof separately; do not turn a launch failure into skipped tests.
<!-- deterministic-check: allow reason="Choosing a confined distro-library workaround requires explicit environment and permission review, not an automatic fallback" -->
If administrative installation cannot run, the bootstrap may unpack the missing
distribution packages in a task-specific temporary directory and supply its
library path only to the browser-test process. Keep that path out of versioned
runtime configuration and record its use/limits in the session evidence.

Dependency installation and test failures require diagnosis before retry.
Network/sandbox retries follow the tool approval mechanism. Unavailable runtime
contracts, undocumented substitutions, inaccessible sources, uncertain
destructive recovery or required missing gates use the existing missing-governance
procedure rather than an improvised bypass.

## Permanent local authoring storage

Use this procedure for a catalogue whose saved designs must survive stopping
the preview. This is loopback-only development composition, not production auth,
provider deployment, or permission to modify another application's database.

1. Inventory existing stores read-only before choosing a database. Preserve any
   browser working copy/export and validate recovery settings through the public
   settings validator. Identify recovered sections versus approved defaults;
   a browser revision number is provenance, not recovered server history.
2. Require explicit approval for a new database/role or imported settings. Reuse
   the installed PostgreSQL service with a separate, non-superuser-owned database.
   Never repurpose an unrelated database, drop a store, or silently fall back to
   a disposable database. An administrator may create the local OS user's LOGIN
   role without a password and a dedicated database; use the local Unix socket
   and existing peer authentication. Do not change authentication policy or
   create/print credentials as a workaround for missing administrator access.
   Stop at that access boundary and give the operator the exact bounded commands.
3. Store a connection-only JSON file outside the worktree, normally
   `~/.config/kanbien/design-authoring/database.json`. The existing local launcher
   validates the closed configuration and loopback/socket selection before any
   database operation. Keep password material out of JSON, arguments and logs;
   TCP mode references a separately protected password file. No automatic
   provisioning, credential rotation or source-template rewriting is permitted.
4. Before starting against an existing nonempty authoring store, take a private
   `pg_dump --format=custom` backup and verify it with `pg_restore --list`, using
   the approved connection and a new explicit destination outside temporary
   directories/the worktree. Never overwrite a backup. A new empty database
   needs no pre-migration data backup. Startup applies only the existing ordered
   app migrations; a failed/uncertain migration stops dependent work without
   destructive repair or automatic replay. Source bytes are not a database backup.
5. Start the existing `design:local` launcher with the persistent configuration.
   Explicit `--disposable` remains available only for deliberate isolated proof.
   Shutdown closes API/pools/frontends but does not own, stop, or delete the
   external database. Use strict preview ports to avoid silently changing the
   browser origin/storage; preserve occupied unrelated processes and select
   another explicit port, or restart only the verified chat-owned preview.
6. Import an approved recovery candidate only through the existing authoring API
   with the current expected revision. Read before writing, refuse an occupied
   design rather than overwriting it, and verify the returned settings by readback.
   Preserve the new revision as new history; do not fabricate missing revision42
   or publications. A failed/uncertain save requires read-only reconciliation,
   never an automatic retry. After a verified import, preserve the browser-copy
   backup before explicitly resetting only that design's stale local revision.
7. Prove externally owned database survival across full API close/recreation and
   retained settings through the registered PostgreSQL owner. Exercise missing,
   malformed, remote and conflicting launcher configuration before effects.
   Scope final proof to launcher/transport/lifetime and safe failure behavior;
   unchanged frontend browser matrices are not a prerequisite for this increment.
   Record the actual live connection separately from isolated proof. Keep the
   persistent preview available, state any administrator/browser handoff still
   needed, and never claim an unconnected API as a completed recovery.

The [local guide](../../../../products/kanbien-platform/tests/test-infrastructure/local-design-proof/README.md)
owns concrete startup examples; runtime validation and existing PostgreSQL
transaction/migration contracts remain authoritative. This procedure adds no
production deployment, reset/delete command, scheduler or parallel test runner.

### Background preview service in WSL

Use when the user explicitly asks to keep the local preview/API independent of
the chat or terminal. Reuse `design:local` and its approved persistent connection;
do not introduce a second server, disposable fallback or credential mechanism.

1. Resolve the recorded chat worktree, installed Node/npm, actual PostgreSQL
   cluster unit, OS account and available preview ports. Inventory any existing
   service before changes; never overwrite or stop an unrelated unit/process.
   Record the current saved revision/settings digest and a matching private
   database backup before the handoff. No Save/Publish is part of service setup.
2. Stage the machine-specific unit outside the worktree under the user's private
   authoring configuration directory. Use a system-level unit with `User` and
   `Group` set to the normal OS account, never root. Set `WorkingDirectory` to
   the explicitly recorded checkout and `ExecStart` to the existing installed
   npm command. Require/order after the actual PostgreSQL cluster system unit;
   a user unit cannot order itself after a system manager's database unit.
3. Keep loopback-only hosting and strict ports. Route output to the existing
   journal, apply bounded CPU/memory limits, and stop only the service's process
   group. Stopping the preview must not stop/delete the externally owned database.
   Use `Restart=no`: boot startup is automatic, but a failed/uncertain migration
   or startup requires inspection, not an automatic retry loop. No test runner,
   source regeneration, package install or background Git operation is added.
4. Validate the staged unit with `systemd-analyze verify`, inspect its exact
   account/path/dependency/command and confirm the destination is absent. Any
   replacement of an existing unit needs explicit review and preservation first.
   Installation into `/etc/systemd/system`, daemon reload and enable/start require
   administrator authority. If unavailable to the agent, provide the operator
   the exact bounded install/enable commands; never obtain a password in chat,
   alter sudo policy or substitute an untracked detached process.
5. Once ready to start, stop only the verified chat-owned foreground launcher to
   release its ports, then install/enable/start the approved unit. On failure,
   retain status/journal evidence and reconcile before another start. A status of
   active alone is not readiness: verify both preview HTTP and authoring JSON,
   compare the saved revision/settings digest, and confirm the process belongs
   to the system service and runs as the intended non-root account.
6. Record installation, actual readiness, enablement and retained backup in the
   session log. State that automatic startup applies when WSL/systemd starts,
   not while Windows has stopped the distro. Do not reboot WSL merely to prove
   a unit file. Record reboot behavior as configured but untested unless the
   operator explicitly performs that test. Document start/stop/restart/status
   and journal commands. Moving/deleting the checkout requires updating the
   reviewed unit before worktree cleanup; never silently switch branches.

This local operation changes no AWS deployment, database contents, production
authentication, backup schedule or whole-machine journaling policy. System-level
installation avoids enabling user lingering solely for this service.

## Completion

Use the tracker's acceptance criteria and distinguish local runtime proof from
visual approval and any future deployment. Generated validity alone is not
browser proof. Passing browser tests is not human acceptance. A localhost URL
describes a live process only while that process remains running.

