# Platform Runtime

`platform/runtime` turns public app contributions into one validated, in-memory
catalogue for a single server or worker process. It also provides the composed
request/job contexts and ordered lifecycle mechanics used by host shells.

It is not an HTTP server, queue consumer, cloud adapter, or deployment system.
Those targets compose this package after their own target-specific concerns are
selected.

## Boundary

Consumers import `@kanbien/platform-runtime`. The source may depend on public
`@kanbien/core` and `@kanbien/platform-contracts` exports, but never app
internals, provider SDKs, or infrastructure artifacts. Apps contribute through
the public `PlatformApp` mount contract; the runtime does not import their
private source files.

## Responsibility map

| Path | Responsibility | Verification |
| --- | --- | --- |
| `src/errors.ts` | Stable runtime and mount failure vocabulary. | `npm run platform:runtime:check` |
| `src/diagnostics.ts` | Closed runtime state/boundary meanings and isolated optional observation. | `npm run platform:runtime:check` |
| `src/registry.ts` | Per-process registry, app-scoped registration view, validation, and app-mount orchestration. | `npm run platform:runtime:check` |
| `src/contexts.ts` | Provider-neutral request/job context and shared runtime-dependency factories. | `npm run platform:runtime:check` |
| `src/lifecycle.ts` | Ordered startup, readiness, graceful shutdown, resource, and telemetry coordination. | `npm run platform:runtime:check` |
| `src/index.ts` | Deliberate public package exports only. | `npm run platform:runtime:check` |
| `tests/smoke/<theme>/*-runtime.test.ts` | Critical executable behaviour cases. | `npm run platform:runtime:test -- --smoke` |
| `tests/full-regression/<theme>/*-runtime.test.ts` | Additional executable regression cases; the default run also includes smoke. | `npm run platform:runtime:test` |
| `tests/type-level/<theme>/*.test.ts` | Positive and negative public TypeScript contract proofs; never executed. | `npm run platform:runtime:typecheck` |
| `tests/test-infrastructure/unit/runtime-runner-runtime.test.ts` | Discovery, selection and child-process failure protections. | `npm run platform:runtime:test` |
| `tests/test-infrastructure/static-validation/platform-runtime-boundaries.test.mjs` | Package and source import-boundary proof. | `npm run platform:runtime:boundary` |

The [source map](src/README.md) explains why those runtime responsibilities
are separate. External callers continue to use the single public package
import; topic files are not public subpath APIs.

## Choosing verification

Use the existing commands from the repository root; there is no separate smoke
compiler, regression runner, or test manifest to maintain.

| Need | Command | Scope |
| --- | --- | --- |
| Fast feedback on critical executable behaviour | `npm run platform:runtime:test -- --smoke` | Runs only source-backed cases below `tests/smoke/`. |
| Every executable regression, including smoke | `npm run platform:runtime:test` | Runs source-backed cases below both behaviour suites and the runner infrastructure unit test, each once. |
| Complete package verification before merging | `npm run platform:runtime:check` | Typecheck, declaration build, full executable regression, then static boundary validation. |

Smoke is an **execution** subset, not a smaller compilation project. Both test
commands compile the runtime test project and its workspace dependencies and
prepare the runtime package payload before selecting child processes. Thus a
regression-only TypeScript error can block smoke compilation, even though a
regression-only runtime failure is not executed by smoke. On a small package the
shared compilation/preparation cost can dominate; fewer executed files do not
promise a proportional wall-clock improvement. The runner stops at the first
failed child, so an unsuccessful full run is not evidence that every case ran.
The static boundary check and type-only cases are not runtime child processes.

### Critical smoke policy

The eight smoke files cover these process-admission and availability essentials:

| Theme | Plain-English cases (filename without `-runtime.test.ts`) |
| --- | --- |
| Registration | `mounting-a-valid-app-keeps-all-registrations`; `unknown-permission-prevents-app-registration` |
| Mounting | `failed-app-mount-preserves-cause-receiver-and-failure-boundary` |
| Contexts | `request-context-keeps-correlation-id-tenant-and-time`; `job-context-keeps-message-payload-cause-and-time` |
| Lifecycle | `starting-draining-and-stopping-update-readiness`; `failed-startup-keeps-the-runtime-unready`; `shutdown-runs-app-resource-and-telemetry-cleanup-in-order` |

These check successful admission, rejected admission, caller context, readiness,
failed-start unavailability and ordered cleanup. Detailed diagnostic admission,
helper parity, invalid-state reports, accessor/iterator faults, explicit-time
precedence, and catalog deduplication belong in full regression, not smoke.
Moving a file between the two suites changes smoke selection; do not copy it.

### Coverage reconciliation

The reference is revision `8a8d48c7e4532e94ab2b515776abf96598b4f400`.
Its 36 executable behaviour files (7 smoke, 25 full-regression, 3 integration,
1 unit) have been reconciled by assertions and failure policies, not just file
counts. They are now 85 focused behaviour files (8 smoke, 77 additional
full-regression). The infrastructure unit test remains separate, making 86
source-backed executable files in the default selection. The two former type
files are now eight themed type-only files. No behaviour files remain in the
old `integration/` or `unit/` directories.

Paths below are relative to `tests/`; executable filenames end in
`-runtime.test.ts`.

| Reference protections | Current home and reconciliation |
| --- | --- |
| Valid mount, all contribution kinds, unknown permission | `smoke/registration/`; successful mounting still checks permissions, routes, jobs, profiles, health and config, with no unrelated lifecycle fixture. |
| Malformed app, namespace ordering, duplicate app, cross-app route collision, duplicate/unknown observability profile | `full-regression/registration/`; retained. Duplicate app uses a minimal app and proves exactly one mount and only the app-identity error, rather than passing on an unrelated duplicate contribution. |
| `integration/registration-diagnostics`: permission, route and job duplicates and name-first precedence | `full-regression/registration/duplicate-*`; name-only, route-key/message-type-only and both-identities-match have separate files and fresh registries. The extra path-read short circuit is a separate case. Both production and test registries retain diagnostic shape, privacy and single-registration assertions. |
| Remaining registration diagnostics | `full-regression/registration/`: all app-scoped namespace kinds, ordered deferred permission/profile resolution without stored mutations, null config append, stored error identity, production-only resource-authorization resolution and mount/helper error identity are separate protections. Namespace-kind and implementation variants do not share mutated registries. |
| `integration/diagnostics`: catalog registration, scoped owner, malformed owner/extra fields, definition accessors and returned snapshots | `full-regression/diagnostics/diagnostic-catalog*` and `returned-diagnostic-catalogs-*`; distinct files retain deduplication, non-evaluation and snapshot isolation. Owner type and extra fields are independently removable. |
| Profile error-class snapshot protections from the same integration file | `full-regression/observability/`; frozen copied arrays without array property reads, changing invalid/oversized/throwing snapshots, disappearing snapshots and absent properties are retained. The last two have independent fixtures/files. |
| Request/job payload, identity, causation and fixed time | `smoke/contexts/`; moved from reference full regression rather than copied. |
| `unit/context-diagnostics`: clock faults, invalid dates, explicit time, dependency getters, projection, tenant, flags, reporters and defaults | `full-regression/contexts/`; invocation, timestamp normalization and time selection are separate files. Request/job variants get fresh counters/observers. Dependency short circuit and throwing reporter selection are independent. Path projection, two tenant reads, unevaluated supplied flags, original source evidence despite a throwing reporter, and the fixed default clock are retained. |
| `integration/mount-boundary-diagnostics`: synchronous invocation, rejected completion, mount/identity/dependency selection, catch projection, iterator and registry construction | Synchronous invocation stays in `smoke/mounting/`; `full-regression/mounting/` contains the independently removable completion and selection/projection/iteration cases. Original cause identity, receiver and read order remain protected. |
| Remaining mount diagnostics: selected source primary plus eight companions, catalog snapshots, success isolation, unadmitted evidence and rejected asynchronous reporter | `full-regression/mounting/`; selected evidence and catalog context stay together as one reporting contract. Invalid, unselected and inaccessible evidence have separate cases; inaccessible evidence still emits processing failure. Success proves no definition reads or reporter calls. |
| Startup failure, readiness, cleanup order | `smoke/lifecycle/`; minimal failed resource fixture, readiness transitions, and app/resource/telemetry ordering are independently removable. Event phase ordering remains in the cleanup case. |
| State rejection, startup-hook cause/boundary, failed close stopping later cleanup | `full-regression/lifecycle/`; retained outside the critical smoke subset. The state-rejection case establishes failure as setup without duplicating startup-error assertions. |
| Construction snapshots/read order and hook phase/getter/receiver/completion policies | `full-regression/construction/` and `full-regression/hooks/`; retained. Phase tables are variants of the same location-reporting policy, not shared scenario state. |
| Lifecycle diagnostic catalog, concurrent in-flight location, reporter isolation, builder failure and successful-start isolation | `full-regression/diagnostics/`; retained. Invalid-state builder failure is separate from failed-start builder failure and restores the patched builder in `finally`. Success now also asserts zero diagnostic reads/calls. |
| Valid ISO date, event-clock/normalization failure and unavailable push | `full-regression/events/`; ISO normalization is also exercised through an actual recorded lifecycle event. Throwing push selection and non-callable append are separate files retaining clock evaluation order and distinct known effects. |
| `throwing-event-projection-preserves-escape-and-cleanup-policies` | `full-regression/events/throwing-*-snapshot-*`; synchronous `events()`, created-state shutdown rejection, stopped-state shutdown rejection and final post-cleanup returned failure are separate fixtures/files. Original throw identity, state and completed-effect policies are preserved. |
| Public types and legacy optional diagnostics | `type-level/{contexts,registration,lifecycle,diagnostics}/`; all positive contracts and three `@ts-expect-error` protections (HTTP method, named resources, diagnostic callback record) remain, without executable discovery suffixes. |
| Runner, build, typecheck and source/package boundaries | Existing runner, shared selection/fixture helpers, infrastructure tests, compiler configurations and package scripts are unchanged. Complete verification still runs all four layers. |

### Independence and discovery guarantees

A behaviour file owns one protection, its setup and assertions. Delete that file
to retire the protection; no other behaviour test imports it or relies on its
side effects. Related implementation/input variants may share a local table,
but each receives fresh mutable state. Assertions about a single returned
contract (for example cause, boundary, receiver and read order on a failed mount)
remain together. Each file runs in its own Node process; prototype/builder fault
injection is also restored in `finally`. Type-only proofs stay outside executable
suites, and runner fixtures stay under `test-infrastructure/`.

The unchanged runner discovers sorted **TypeScript source** paths, then requires
their compiled counterparts. It does not scan emitted JavaScript for tests:
retired integration/unit or renamed case output cannot re-enter selection.
Smoke traverses only the `smoke/` subtree. Default selection traverses the whole
test tree, includes every smoke file exactly once, and additionally runs the
infrastructure unit test. Type-only files have no `-runtime.test.ts` suffix.

The infrastructure fixture exercises nested deterministic discovery, duplicate
basenames, smoke-only selection, default inclusion exactly once, retired output
and type-only exclusion, missing compiled files, empty suites, symlink rejection,
child exit propagation and stop-on-first-failure. It also proves a regression-only
runtime failure leaves smoke unaffected while a smoke failure fails both modes.
Those runner protections supplement, rather than replace, the behaviour cases.
This reconciliation does not claim exhaustive input coverage, provider/host
integration coverage, or isolation from compilation errors in unselected files.

## App-scoped registrations

`mountPlatformRuntimeApps` validates each app ID, obtains a scoped registry with
`registry.forApp(appId)`, and passes that view to the app's `mount` function.
The view accepts only permission, route, job, observability-profile, and health names beginning with
`<app-id>.`; otherwise it records
`PLATFORM_CONTRACT_NAMESPACE_MISMATCH`. The complete registry still rejects
global duplicates, such as two valid apps claiming the same HTTP method and
path or the same observability-profile name. It also verifies that every route
and job references a registered profile or carries a bounded, controlled
opt-out. Configuration schemas remain app-supplied schema declarations and
are not name registrations in the current contract.

The registry is built anew during process startup. A deployment system decides
how to retain old capacity, cut traffic over, and roll back; this package only
decides whether its own process has a valid catalogue before it becomes ready.

## Diagnostic observation

`platformRuntimeDiagnosticCatalog` (owner `platform-runtime`) exports version-one
`platform-runtime.state-rejected` and `platform-runtime.boundary-failed` definitions.
Lifecycle, mount, and context inputs accept optional `onDiagnostic` and
`diagnosticDefinitions`. No observer is installed globally. Definitions are selected
only after failure, using Core's data-only evidence selector; they are not an
additional app or dependency admission policy.

State rejections describe the known unchanged state. Boundary observations describe
the operation, phase, subject, boundary, and known effect, not a guessed cause.
Optional `ordinal` is the zero-based yield position within that phase, not an
assertion about the original collection's indexing. IDs, resource names, native
messages, paths, and supplied dependency values are absent from these records.

Mount/lifecycle observers receive their own boundary record followed by selected
upstream evidence. The returned error retains a selected upstream primary and all
eight possible companions unchanged in meaning; the runtime location is delivered
independently rather than becoming a ninth companion. Without a selected primary,
the runtime record is the primary. Mount observers additionally receive the current
validated registered catalog snapshot, so a host can select app definitions before
output. Context observers emit only the runtime location; synchronous throws retain
their exact identity and upstream evidence for the caller to handle once.

Observation failures (including rejecting asynchronous callbacks) are isolated and
never awaited. Success, callback receivers and getter/iteration order, first-failure
behavior, lifecycle transitions, and legacy returned-error versus raw-throw boundaries
remain unchanged. A completed step followed by timestamp or event-append failure is
not reported as an uninvoked step. Construction and snapshot/projection failures are
observed separately, including the shutdown snapshots that already escaped as raw
rejections. This adds evidence, not rollback, retry, cleanup, or readiness policy.
