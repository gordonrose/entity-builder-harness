# Platform Contracts

`platform/contracts` is the stable app-facing contract layer for the runtime
platform. It lets apps register routes, jobs, health checks, config schemas,
and lifecycle hooks without receiving a raw server, worker loop, provider SDK,
or platform internals.

Source imports are intentionally narrow: `platform/contracts/src/**` may import
only local relative modules or public `@kanbien/core` package exports. It must
not reach into core source paths, app packages, infra code, runtime hosts, or
provider SDKs. `npm run platform:contracts:boundary` enforces that boundary.

The composed request and job contexts start here rather than in
`packages/core/shared`. They combine core concepts such as correlation ids,
tenant context, principals, locale, config, flags, logging, metrics, and clocks
with runtime facts such as request ids, paths, job names, queue messages, and
abort signals.

Core still owns provider-neutral primitive contracts. Platform contracts own
the runtime integration shape. Provider adapters and runtime modules will later
translate this contract into concrete server, worker, config, security,
observability, and lifecycle behavior.

Apps may organize their internals by service, feature, capability, domain,
use case, or another app-owned structure. Platform contracts do not prescribe
that structure. The platform consumes the approved public app mount module and
registered contributions, not app-internal files.

## Source map

The server contract import is `@kanbien/platform-contracts`. A separate pure
`@kanbien/platform-contracts/frontend` entry owns [browser registrations](src/frontend-app.guide.md). Its
`src/index.ts` barrel deliberately re-exports the approved contracts below; it
does not create public topic subpath imports. The topic files make the internal
responsibilities easier to scan while preserving that one package boundary.
The [local source map](src/README.md) explains why those responsibilities stay
separate.

| File | Responsibility | Verified by |
| --- | --- | --- |
| `src/errors.ts` | Stable contract error vocabulary and error constructors, including app-namespace ownership mismatches. | `npm run platform:contracts:check` |
| `src/identifiers.ts` | Branded app, route, job, health, and API-version names plus their constructors. | `npm run platform:contracts:check` |
| `src/flags.ts` | Feature-flag name, context, reader, and fixed test reader. | `npm run platform:contracts:check` |
| `src/contexts.ts` | Composed runtime, request, and job contexts. | `npm run platform:contracts:check` |
| `src/diagnostics.ts` | Diagnostic catalog registration, safe reporting context and fixed operation-context bindings. | `npm run platform:contracts:check` |
| `src/routes.ts` | HTTP request/response, route registration, and route auth, tenant, and resource-authorization declarations. | `npm run platform:contracts:check` |
| `src/jobs.ts` | Job handler and job-registration declarations. | `npm run platform:contracts:check` |
| `src/observability.ts` | Provider-neutral capability action, interaction, execution, outcome, and canonical field-name vocabulary. | `npm run platform:contracts:check` |
| `src/observability-profiles.ts` | Capability observability profiles, NFR-class references, safe signal-field allowlists, explicit opt-outs, and pure profile projection helpers. | `npm run platform:contracts:check` |
| `src/app.ts` | App mount, registry, permission, health, lifecycle, and mount-dependency declarations. | `npm run platform:contracts:check` |
| `src/validation.ts` | Cross-declaration registration validation and reserved-route rules; it does not execute runtime work. | `npm run platform:contracts:check` |
| `src/index.ts` | Deliberate public barrel only. | `npm run platform:contracts:check` |

Dependencies flow one way: stable errors and identifiers first; flags,
contexts, observability vocabulary, and declarations next; cross-declaration
validation after that; and the public barrel last. Internal topic files may use
local relative imports or public `@kanbien/core` exports only.

## Operational Nomenclature

### Diagnostic context supplied once by its owner

A configuration checker can report that a database port is missing without
knowing whether it is helping server startup or a background job. Its caller
knows that context. `platformDiagnosticContext()` checks and snapshots permitted
capability, operation, lifecycle stage and optional correlation information.

`bindPlatformDiagnosticContext(context, definitions)` checks that declaration
and retains its context and selected diagnostic definitions. Its returned
`PlatformDiagnosticContextBinding.select(record)` accepts only a valid report
from that selection and returns the checked record plus fixed context, or
undefined for rejected evidence. Callers cannot override the context at selection
time, and later edits to supplied declarations do not alter the binding.

This constructor does not read settings, discover failures, log anything or
prove the owner's operation name is truthful. Capabilities establish the facts;
actual caller tests establish the attribution. Existing reporting capabilities
deliver selected evidence. Core-server startup uses this contract before any
normal reporter exists, preserving its existing error/diagnostic and adding
safe `diagnostic_context` to internal failure output.

The [safe diagnostic standard](../../.agentic/shared/standards/require-safe-diagnostic-record.md#context-and-consumer-obligations)
owns the rule; this README explains implementation, not another requirement.
The [context runtime tests](tests/contract/diagnostic-context-runtime.test.ts) cover missing
and malformed context, retained snapshots and unregistered/misattributed reports.

### Capability vocabulary

`src/observability.ts` locks the vocabulary that lets logs, metrics, traces,
and future audit/security handoffs describe the same capability without
confusing a business action with an HTTP method or a worker-delivery decision.
`src/observability-profiles.ts` uses that vocabulary to declare what one
capability may emit, its permitted safe fields, and the NFR class/latency
interval it needs measured.

An app registers profiles while mounting. Every route and job then selects one
registered profile or supplies a bounded, controlled opt-out justification.
Optional `errorClasses` declares up to64 unique bounded class tokens; only exact
membership (plus the fixed native error-type groups) admits a supplied class.
All three profile projections map other present classes to `unknown`. Registries
retain checked immutable data snapshots. Malformed new lists use scoped
`platform-contracts.registration-rejected/v2`; historical v1 remains unchanged.
The complete runtime registry verifies that relationship before the process is
ready. A profile is not a provider configuration and does not contain a
threshold, retention period, dashboard, alert, or cloud-service name.

The contracts now let the worker resolve a registered job profile and project
only its approved operational facts. They do not make server telemetry consume
profiles yet, rename the existing generic `platform.server.request` fields,
select a histogram exporter, calculate p95/p99, create alarms, or make audit
delivery durable. Those are later, separately tested runtime, adapter, and
deployment slices.

## Optional Tenant And Resource Authorization

Authenticated routes may opt into `tenant: "optional"` or
`tenant: "required"`. Routes with no tenant declaration preserve the existing
permission-only behavior. The server may enrich an optional route when a
provider-neutral `PlatformTenantResolver` is configured; a required route
cannot start without one and returns a generic `403` when it cannot resolve a
verified tenant.

An authenticated route may also declare `resourceAuthorization`. The app
provides an app-declared permission and a contribution that supplies only
resource, relationship, attribute, and fact inputs. The platform always binds
the authenticated principal and resolved tenant before it calls the core
`Authorizer`. The contribution can return a deliberate `not-found` outcome
with either `not-found` or `forbidden` disclosure; an `Authorizer` denial is
always a generic `403` and never exposes decision evidence.

These contracts do not define roles, groups, regions, clearance levels,
residency rules, resource storage, or an authorization-policy language. Those
are app or product concerns. Platform supplies the opt-in mechanics and fails
closed only when a route declares that it needs them.

Every public contract change should keep the source, type tests, runtime tests,
boundary test, README, and RAG evidence in sync when the contract meaning
changes.
