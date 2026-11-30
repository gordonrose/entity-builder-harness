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

Use for shared layout/component code, token configuration, design registration,
generation and their preview consumers. For catalogue extraction, product-owned
designs or browser product composition, also use
[implement-product-designs](implement-product-designs.md).

## What to read — only what matches the task

**Every component addition or change** (read all of these):
- [Component checklist](../../../../docs/03.product/rule-packs/design-system/add-design-system-component.yml):
  build and export the component in `packages/design-system` first; pages only use it.
- [Mandatory value ownership](../standards/capability-authoring.v1.md#mandatory-ownership-of-component-values):
  every presentation value comes from its contract/token owner, never typed into
  the component. Name each affected value's owner before coding. For configurable
  building blocks and named variants, follow the rest of that standard.
- [Accessibility](../standards/accessibility.v1.md): applies to every design change;
  scanner success alone is not conformance.
- [Frontend performance](../../standards/frontend-performance.v1.md).
- The to-do (phases) part of the
  [catalogue foundations and controls plan](../plans/implementation/catalogue-foundations-and-controls.md):
  which control family comes next and what must exist first. Implement shared
  contracts before authoring-page controls.

**Only when the task changes that area** (read the one that matches):
- Layout, page treatments, layout primitives → [layout foundations](../standards/layout-foundations.v1.md)
- Surfaces, spacing, shadows, appearance editors → [surfaces](../standards/surfaces.v1.md)
- Application shell → [application shell](../standards/application-shell.v1.md)
- Region/template sizing → [region sizing](../standards/region-sizing.v1.md)
- Colour, themes, component contrast → [colour foundations](../standards/colour-foundations.v1.md)
- Typography roles → [typography v2](../standards/typography-foundations.v2.md)
- Registering or selecting design configurations → [design configuration](../standards/design-configuration.v1.md)
- Package ownership: design-system vs catalogue vs product → [product-owned designs](../standards/product-owned-designs.v1.md)

**Font and brand curation only** (not needed for component work): the
[font-assessment workflow](assess-font-personality.md), brand art direction,
brand profiles v2, genre and setting spectra, marketing typography and the
font catalogue v2 standards.

## Steps

1. Decide whether the request changes a shared contract, a design value, a
   composition or only inspection chrome, and change only that owner. Name the
   affected public APIs, configurations, generated outputs and consumers.
2. Implement the smallest connected change in this order: source data and
   validation, deterministic generation, public React/CSS API, then its actual
   consumer. Browser code consumes generated artifacts; design identity is
   selected at the boundary, not inside individual components. For authoring UI
   changes, apply
   [governed authoring UI components](../standards/capability-authoring.v1.md#governed-components-in-the-authoring-ui).
3. Add focused tests next to the changed responsibility. Previews use public
   package exports; browser tests inspect real rendered geometry, responsive
   behaviour and configuration switching.
4. Run `npm run design:check`, `npm run design:ownership` and the affected
   `design:*:browser` tests. If the ownership guard cannot detect a new kind of
   violation, extend that guard rather than adding a parallel one.
5. Report what is proved by automated checks, what is unproved, and what needs
   the user's visual review. If the task finishes a to-do item in the plan, tick it.

## Command interface to implement

These root commands are implemented; their arguments are documented in the
package/preview READMEs. Token updates remain an explicit developer action.

| Command | Intended responsibility |
| --- | --- |
| `npm run design:tokens` | Explicitly regenerate owned CSS/types/docs. |
| `npm run design:tokens:check` | Fail when committed generated artifacts differ; no output rewrite. |
| `npm run design:check` | Package build/types, configuration tests and package boundaries. |

## Supported correction and recovery

Before running consumer or browser checks, build the packages they import:
`npm run build --workspace @kanbien/colour-catalogue`,
`npm run build --workspace @kanbien/design-system`, then
`npm run design:catalogue:build`. Missing or stale builds cause "Cannot find
module …/dist/…" failures that are setup problems, not product failures.
For bundled-font browser checks also run `npm run design:preview:build` first.
`design:browser` is the focused browser suite; `design:browser:full` is the
exhaustive one.

A failed validation/test: correct the owning source, refresh generated outputs
only through the owning generator, and rerun the affected check. Do not
hand-edit generated values or weaken assertions. The generator must distinguish
read-only checking from explicit output updates.

For an occupied development port, keep the existing process and let the preview
choose another local port, reporting the actual address. Browser tests use their
own declared server/port.
If the browser reports missing Linux libraries (e.g. `libnspr4.so`), ask the user
to run `sudo npx playwright install-deps chromium`, then retry. Do not turn a
launch failure into skipped tests.

Diagnose dependency-installation and test failures before retrying. Do not bypass
a failing check or substitute tools silently; say what failed and what you chose.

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
   another explicit port, or restart only a preview you started.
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

1. Resolve the checkout to run from, installed Node/npm, actual PostgreSQL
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
5. Once ready to start, stop only the foreground launcher you started to
   release its ports, then install/enable/start the approved unit. On failure,
   retain status/journal evidence and reconcile before another start. A status of
   active alone is not readiness: verify both preview HTTP and authoring JSON,
   compare the saved revision/settings digest, and confirm the process belongs
   to the system service and runs as the intended non-root account.
6. Report installation, actual readiness, enablement and retained backup to the
   user. State that automatic startup applies when WSL/systemd starts,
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

