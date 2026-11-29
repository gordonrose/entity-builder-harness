# Platform Contracts Source Map

This directory implements the app-facing `@kanbien/platform-contracts` package.
Apps and other packages use the package root or its declared `frontend` and
`frontend-performance` entries; they do not import private files by path.
See the [package README](../README.md) for the public boundary,
dependency rules, and verification command.

`index.ts` deliberately re-exports the supported contracts from the topic
files below. It is the public front door, not a place to add unrelated contract
implementation.

| File | Owns | Why it remains separate |
| --- | --- | --- |
| `errors.ts` | Stable error codes and constructors. | Declaration and validation failures need one consistent vocabulary. |
| `identifiers.ts` | Branded app, route, job, health, and API-version names. | Name construction is a foundational check shared by later declarations. |
| `flags.ts` | Feature-flag name, context, reader, and fixed reader. | Flag evaluation is a context concern, not an app-mount or route concern. |
| `operational-events.ts` | Closed readiness-observation event validation. | Event admission is distinct from emitting or delivering telemetry. |
| `operational-observations.ts` | Optional, independent contract-boundary and selected source reporting. | Shared delivery isolation does not belong in event or flag policy. |
| `contexts.ts` | Runtime, request, and job context shapes. | Apps receive shared runtime facts without being given platform internals. |
| `routes.ts` | HTTP route declarations and their auth, tenant, and resource-policy inputs. | It describes what a route may request; it does not execute a route. |
| `jobs.ts` | Background-job declarations. | Jobs have a queue-shaped contract distinct from HTTP routes. |
| `observability.ts` | Controlled operational nomenclature: capability identity, action, interaction source, execution context, outcome, job-delivery disposition, and canonical emitted field names. | It makes logs, metrics, and traces semantically comparable without selecting a provider or writing telemetry. |
| `observability-profiles.ts` | Capability-level signal declarations, NFR-class references, latency intervals, safe field allowlists, explicit opt-outs, and pure profile-field projection. | It makes each route/job choose governed operational evidence and lets runtime modules project only approved facts without embedding a provider or alert policy. |
| `app.ts` | App mount, registry, permission, health, lifecycle, and dependency declarations. | It is the one app-to-platform integration socket. |
| `validation.ts` | Cross-declaration checks and reserved-route rules. | It reads declarations after they are defined, avoiding declaration-to-validator cycles. |
| `index.ts` | Deliberate public exports only. | Callers remain insulated from internal source reorganisation. |

The dependency order is foundational errors and identifiers; then flags,
contexts, observability vocabulary and profiles, and declarations; then validation; then
the barrel. Topic files may import local relatives or public `@kanbien/core`
exports only.

## Detailed guide to the files

The filenames answer a maintainer's first question: “Where should I look?”
They do not each create a public package entry. Code outside this directory uses
the declared package root or subpath, not private source files; the examples use
those public boundaries deliberately.

### `frontend-performance/` — shared measurement contracts

This separate public entry lets a future browser recorder and server collector
agree on what they exchange without loading server composition or browser APIs.
The current consumers are the focused contract tests, not installed recording
or collection tools. Use `@kanbien/platform-contracts/frontend-performance`.

| File | Responsibility |
| --- | --- |
| [index.ts](frontend-performance/index.ts) | Re-exports the public API; no implementation or root-package re-export. |
| [measurements.ts](frontend-performance/measurements.ts) | Measurement/context types, speed budgets and bounded admission limits. |
| [reports.ts](frontend-performance/reports.ts) | Saved report, requirement, summary, comparison and receipt shapes. |
| [validation.ts](frontend-performance/validation.ts) | Schema-directed inspection, reference checks, frozen snapshots and duration classification. |
| [diagnostics.ts](frontend-performance/diagnostics.ts) | The two module-owned failure meanings and guarded record construction. |
| [diagnostics.v1.json](frontend-performance/diagnostics.v1.json) | Generated module catalogue, also exposed through its declared package JSON subpath. Never edit separately. |

#### One duration

This example is consumer code, not an automatic measurement:

```ts
import {classifyFrontendDuration} from "@kanbien/platform-contracts/frontend-performance";

const result = classifyFrontendDuration(401, "action");
if (result.ok) {
  // result.value is "above-maximum"; 400 would be "above-target".
  const status = result.value;
  void status;
} else {
  // Handle result.error; do not treat missing/invalid evidence as fast.
}
```

`frontendPerformanceBudgets` owns immutable action target/maximum 200/400ms
and page target/maximum 1000/2000ms. Equality is within the corresponding limit.
`classifyFrontendDuration(ms, category)` returns `PerformanceResult<DurationClass>`:
`within-target`, `above-target`, or `above-maximum`. Nonnumbers, negative or
nonfinite values and the `remote` category fail; strings are not coerced.
`frontendPerformanceLimits` separately bounds input collections and transport
sizes. Those are admission limits, not measured sample sufficiency or speed.

#### Several connected inputs

The host supplies `PerformanceOperationDefinition` entries and validates them
with `validateFrontendOperations`. Each fixed name binds a `TimingCategory`
(`page`, `action`, `remote`) to a `TimingPrecision`. `validateFrontendTiming`
also checks those supplied definitions before accepting a `FrontendTiming`;
an incoming slow action cannot relabel itself as remote. A `TimingOutcome` of
`complete` needs a numeric duration; `failed`, `cancelled` and `unsupported`
need null. This relationship is checked at runtime, not by independent union
fields alone. A 150ms interface response and 900ms server completion are two
observations; only the interface response uses the action budget.

A `FrontendPerformanceSource` identifies the app/code/measurement version and
development or built-preview mode. `validateFrontendPerformanceSource` checks
that response without reading Git or a server. `PerformanceContext` adds the
logical environment/scenario, settings hash and navigation kind;
`validatePerformanceContext` checks it without reading settings. Identifiers
have closed syntax and bounds; these checks do not detect personal information
hidden in a syntactically valid logical identifier.

`validateFrontendVital` checks a `FrontendVital`: INP, LCP, FCP and TTFB use
milliseconds, CLS uses a score. It retains the explicitly supplied comparison
eligibility; it does not establish browser support or mixed-context correctness.
`validateFrontendPerformanceBatch(raw, operations)` checks a
`FrontendPerformanceBatch`, its document, contexts, observation identities and
sequences. A valid loss-only empty batch is not evidence of a successful action.
Its caller must enforce the byte limit before parsing transport JSON.

The remaining public report types and validators have these roles:

| Public names | Meaning and use |
| --- | --- |
| `ComparisonScope`, `RequiredPerformanceOperation`, `validateRequiredPerformanceOperations` | Identify comparable conditions and required scope/operation pairs, checked against fixed operation definitions. |
| `PerformanceDocument`, `ReceivedTiming`, `ReceivedVital` | Retain per-document loss and collector receipt time separately from browser observation time. |
| `PerformanceSampleSummary` | Outcome counts, source identities, statistics and observed budget status for one scope/operation; missing groups retain zero counts and null statistics. |
| `FrontendPerformanceReport`, `validateFrontendPerformanceReport` | Check a provisional saved report's complete shape, references, group counts and loss totals. They do not recompute median/max/breaches from observations. |
| `ComparisonReason`, `PerformanceOperationComparison`, `FrontendPerformanceComparison`, `validateFrontendPerformanceComparison` | Check bounded, unique provisional comparison rows and explicit reasons. Impact remains `inconclusive`; `policy-unqualified` is always present. Arithmetic and agreement with both source reports belong to the collector. |
| `FrontendPerformanceReceipt` | Describes accepted, replaced, duplicate and evicted observations; this type alone is not delivery evidence or a receipt validator. |

Accepted input is copied and recursively frozen. Inspection rejects unexpected
keys/prototypes, accessors, sparse arrays, cycles and shared container references;
it never calls supplied getters, iterators or `toJSON`. Reflection can execute a
Proxy trap, so a thrown trap is reported as inspection failure, not as proof of
an invalid field. Clock freshness, retained replay/collision history, permissions,
statistics and actual diagnostic delivery stay with recorder/collector owners.

#### Failure values and diagnostic exports

`PerformanceResult<T>` is the existing Core success/error union with a
`FrontendPerformanceError`. Invalid contents return code
`FRONTEND_PERFORMANCE_INVALID` and fixed message “Performance record is invalid.”
Thrown inspection returns `FRONTEND_PERFORMANCE_INSPECTION_FAILED` and
“Performance record could not be inspected.” Neither copies supplied values or
exception text into the error. The attached record identifies code-owned
subject/field/condition, or honestly reports unknown inspection failure.

`frontendPerformanceInputRejectedDefinition` and
`frontendPerformanceInspectionFailedDefinition` define those diagnostic meanings;
`frontendPerformanceDiagnosticCatalog` selects the two version-1 definitions.
The package aggregate retains them without becoming a dependency of this module.
Core's existing processing safeguard supplies a processing-failure record if
record construction fails, while preserving the original failure result without
replaying validation. Consumers select both this module's definitions and Core's
processing definition, keep reports internal and expose only an approved safe
public response. This module sends nothing.

The [runtime tests](../tests/contract/frontend-performance-runtime.test.ts),
[type tests](../tests/type-level/platform-contracts-types.test.ts) and
[boundary checks](../tests/test-infrastructure/static-validation/platform-contracts-boundaries.test.mjs)
cover the public entry and these contract boundaries through the existing
Contracts runner. They do not prove a loaded page's speed or qualified improvement.

### `errors.ts` — a shared language for invalid declarations

This file defines the stable error codes and the small constructors that make
them. A registry, a validator, or a test can therefore distinguish “this name
is malformed” from “this route used a reserved path” without trying to parse a
human-readable sentence.

`PLATFORM_CONTRACT_NAMESPACE_MISMATCH` is the specific error used when the
runtime is mounting one app but the app tries to register a permission, route,
job, or health name belonging to another app. It records the registration kind,
the mounting app ID, and the attempted name. That gives startup and test
failures a safe, precise explanation without turning a naming mistake into a
provider or HTTP concern.

It owns the **shape of a contract failure**, not HTTP error responses, logging,
retries, or provider error handling. Those are future runtime concerns. Its
error details are concise facts that explain the declaration problem; they are
not a place to put a request body, token, or customer data.

```ts
const error = duplicatePlatformRegistration("route", "billing.invoice.list"); // Create the standard duplicate-registration error for a route name.
const code = error.code; // Read the stable machine-readable code, rather than matching a message string.
void code; // Mark the illustrative value as intentionally used in this small example.
```

### `identifiers.ts` — checked names with a distinct TypeScript identity

This file makes app, route, job, health-check, and API-version names. It checks
the common dot-separated lowercase syntax and returns a `Result` instead of
silently accepting bad input. On success, the string receives a *brand*: a
TypeScript-only label that stops an ordinary string accidentally being passed
where a checked route name is required.

The brand does not add characters at runtime and does not authorize anything.
For example, `billing.invoice.list` says who owns a capability and what it is;
it does not say whether Bill may use it. Authorization is decided later from
the principal, tenant, permission, and resource facts.

```ts
const attemptedName = platformRouteName("billing.invoice.list"); // Ask the constructor to validate and brand a route name.
if (attemptedName.ok) { // Continue only when the name has the required syntax.
  const checkedRouteName = attemptedName.value; // Take the branded route name for a route declaration.
  void checkedRouteName; // Mark the illustrative checked value as used.
} // Leave the success-only branch; the failure case carries a PlatformContractError.
```

### `flags.ts` — a provider-neutral question about a feature

This file defines the small question an app is allowed to ask: “Is this named
flag enabled for this optional tenant, principal, correlation, and fact
context?” `FeatureFlagReader` deliberately does not reveal a vendor SDK or a
database. That lets a later runtime select a flag provider without apps being
rewritten around that provider.

`fixedFeatureFlagReader` is a deterministic implementation for tests and local
proof. It takes a snapshot, so changing the original object later does not
quietly change the reader's answer. It is not a production feature-flag
service or a policy engine.

```ts
const attemptedFlag = featureFlagName("billing.invoice.bulk-export"); // Validate and brand the stable flag name.
if (attemptedFlag.ok) { // Continue only when the flag name is valid.
  const reader = fixedFeatureFlagReader({ [attemptedFlag.value]: true }); // Create a deterministic test reader with this flag enabled.
  const enabled = reader.isEnabled(attemptedFlag.value); // Ask the provider-neutral reader for the flag state.
  void enabled; // Mark the synchronous-or-asynchronous illustrative result as used.
} // Leave the success-only branch.
```

### `contexts.ts` — the safe bundle of runtime facts an app receives

This file describes `PlatformRuntimeContext`, then adds request-specific and
job-specific facts to form `PlatformRequestContext` and `PlatformJobContext`.
The platform creates these contexts; route and job handlers consume them.
They carry facts such as correlation ID, tenant, principal, locale, logger,
metrics, config, feature flags, clock, queue message, and cancellation.

Request contexts may additionally supply `onDiagnostic(record)`. It delivers a
closed, selected-catalog record through the request's actual operational-log
profile and existing reporter; it is absent for opted-out or metric-only routes.
This internal observation does not change the HTTP response or imply that an
operation failed: reconciliation may succeed after a call failure was observed.
Producers never supply raw exceptions and do not await diagnostic delivery.

The context is intentionally **not** a service locator. It does not hand an
app every repository, billing service, provider client, or database connection.
An app constructs and owns its own business dependencies; the context supplies
the facts that genuinely come from running inside the platform.

```ts
function tenantForThisRequest(context: PlatformRequestContext): string | undefined { // Accept the request facts supplied by the platform.
  return context.tenant?.tenantId; // Read the resolved tenant when this route declared that it needs one.
} // Return only a shared runtime fact, not a product service.
```

### `routes.ts` — what an HTTP route may declare

This file is a declaration vocabulary. A route supplies a checked name, HTTP
method, relative path, optional API version, auth requirement, optional tenant
requirement, optional resource-authorization contribution, input validator,
and handler. The declaration tells the eventual server what the app needs; it
does not start a web server, parse a token, or itself decide database-backed
business authorization.

There are two related authorization layers here. `auth` describes coarse
access—public or authenticated with app-declared permissions. A
`resourceAuthorization` contribution supplies the resource and policy facts
needed for the later fine-grained authorization decision. For example,
`billing.invoice:read` says the action; the app's policy decides whether Bill
may read this particular Benelux invoice.

```ts
const route: PlatformRouteRegistration = { // Declare one route for later platform mounting.
  name: checkedRouteName, // Use a previously constructed and branded route name.
  method: "GET", // State the permitted HTTP method as part of the declaration.
  path: "/invoices/:invoiceId", // State the app-relative path, not a full provider URL.
  auth: { kind: "authenticated", permissions: ["billing.invoice:read"] }, // Require an authenticated principal with the app-declared coarse permission.
  tenant: "required", // Require the platform to resolve a verified tenant before the handler runs.
  handler: { handle: () => ({ status: 200 }) }, // Supply the app-owned handler without giving it control of the HTTP server.
}; // Finish the declarative route description.
void route; // Mark the illustrative declaration as used.
```

When a handler deliberately returns a safe business failure such as `409` or
`503`, it may also attach `response.observability.errorClass`. This is not an
HTTP response field: the server projects its stable class only through the
route's approved log, metric, and trace profile. The value must be a reviewed,
app-owned code—not an exception message, provider response, customer value,
request value, token, or identifier. That lets operators distinguish a known
failure category without teaching clients internal details.

```ts
const failedResponse = { // Create an application result that remains safe for an HTTP client.
  status: 503, // Tell the client only that this operation is currently unavailable.
  body: { status: "not-accepted" }, // Return a minimal product-safe outcome without an internal reason.
  observability: { errorClass: "BILLING_INVOICE_EXPORT_UNAVAILABLE" }, // Give the server one stable internal class for the profile-governed signals.
}; // Keep telemetry metadata separate from the serialized HTTP body.
void failedResponse; // Mark the illustrative response as used.
```

### `jobs.ts` — what a background job may declare

This file mirrors the route idea for background work. A job has a checked job
name, a queue message type, an optional payload validator, and a handler that
receives the message together with `PlatformJobContext`. This lets the future
worker own polling, retries, dead-letter handling, metrics, and shutdown while
the app owns the business work.

It does not promise exactly-once execution. A real job with an external effect
still needs an idempotency design: key, scope, durable claim, concurrent-worker
behaviour, expiry, reconciliation, and its atomic boundary with the effect.

```ts
const job: PlatformJobRegistration = { // Declare a background job for later worker mounting.
  name: checkedJobName, // Use a previously constructed and branded job name.
  messageType: "billing.invoice.export-requested" as QueueMessageType, // State which queue-message shape this handler accepts.
  handler: { handle: () => undefined }, // Supply only the app-owned work; platform owns delivery mechanics.
}; // Finish the declarative job description.
void job; // Mark the illustrative declaration as used.
```

### `observability.ts` — the meanings shared by future signals

This file locks a small provider-neutral naming system before any route or job
is required to emit telemetry. A capability says what meaningful action is
being performed, such as `billing.invoice.export`. The action is the controlled
verb `export`; `POST` remains a transport method and must not be substituted
for it. Interaction source says how work began—such as `voice`—while execution
context says where it ran—such as `worker`. Those distinctions make later
investigation precise without recording a raw user, tenant, resource, path, or
message payload.

The external field names are deliberately lower snake case:
`capability`, `action`, `actor_type`, `interaction_source`,
`execution_context`, `http_method`, `http_status_code`,
`job_delivery_disposition`, `outcome`, and `error_class`. The TypeScript
properties remain readable camel case, while the declared mapping prevents each
emitter or provider adapter from inventing a different label spelling.

This file does not itself log, trace, record a metric, select CloudWatch or
OpenTelemetry, or prove a route uses the vocabulary. It is the common
dictionary that the profile, registry, server, worker, and adapter slices use.

### `observability-profiles.ts` — evidence and measurement intent per capability

This file is where an application declares the ordinary operational evidence
for one capability. A profile names the capability and its controlled business
action, then explicitly permits any combination of operational logs, metrics,
and traces. It can allow only canonical operational fields; metric dimensions
are a stricter bounded subset so a profile cannot casually use a tenant, user,
request ID, raw path, or arbitrary business value as a high-cardinality label.

It also separates *measurement intent* from *NFR policy*. For example,
`interactive_read` plus `request_response_latency` means “measure this
interval”; it does not promise a percentile, timeout, error budget, retention
period, dashboard, or alert. Those values belong in centrally reviewed
target-operational policy after an adapter has demonstrated a real histogram
and percentile calculation.

Routes and jobs have an `observability` requirement. The ordinary form
references a profile registered during app mounting. The exceptional form uses
a controlled opt-out reason and a short bounded justification. A route or job
cannot check on its own that a referenced profile exists elsewhere, so the
complete runtime registry performs that relationship check once all apps have
mounted.

The profile topic also owns the pure projection helpers used by runtime
modules: `platformProfileLogFields`, `platformProfileMetricLabels`, and
`platformProfileTraceFields`. A worker or server supplies typed operational
nomenclature—such as capability, action, execution context, outcome, and an
optional delivery disposition—and the helper returns only the fields that the
profile allowlisted for that signal. `platformProfileAllowsSignal` and
`platformProfileMeasuresLatency` answer the same two policy questions without
selecting a logger, metrics sink, tracer, cloud service, or alert.

This file does not define durable audit or security evidence, select a telemetry
provider, invoke logging/metrics/tracing helpers, calculate p95/p99, or create
alerts. It owns the safe app-to-platform declaration and projection boundary;
runtime modules own signal emission.

### `app.ts` — the app-to-platform integration socket

This file defines what an app can contribute during mounting: permissions,
routes, jobs, observability profiles, health checks, config schemas, lifecycle
hooks, and its declared dependencies. `PlatformAppRegistry` is intentionally narrow. It lets an app
register intent, not call `listen`, install global middleware, configure CORS,
or access a raw server or worker loop.

`PlatformMountDeps` supplies provider-neutral runtime mechanisms, such as a
logger, metrics, config, flags, clock, optional event and audit ports, and
optional authentication or authorization ports. It does not move tenant groups,
roles, or product policy into the platform; applications retain that meaning.

During a real runtime or test mount, the registry is also scoped by the
platform to the app's already-validated ID. For example, the app with ID
`billing` may register `billing.invoice.list` and `billing.invoice:read`, but
not `customer-service.case.list`. The app cannot select or override that scope:
the runtime supplies it before calling `mount`. This keeps semantic ownership
enforcement at the composition boundary while leaving this app-facing contract
small and provider-neutral.

```ts
const app = definePlatformApp({ // State that this object is an app contribution that satisfies the public contract.
  id: checkedAppId, // Give the mounted app a checked stable identity.
  name: "Billing", // Provide the human-readable app name for operators and registries.
  mount(registry) { // Receive the narrow registry instead of a raw HTTP server.
    registry.registerPermission({ permission: "billing.invoice:read" }); // Declare the app-owned permission that its routes may reference.
  }, // Finish the mount contribution without starting a process or selecting a provider.
}); // Finish the app declaration.
void app; // Mark the illustrative app declaration as used.
```

### `validation.ts` — the inspector that checks declarations together

This file validates a permission declaration, a route registration, or a job
registration. It checks local shape—such as HTTP method, route path, auth
combination, message type, handler, and validator—and can also check a route
against the complete list of permissions that an app declared. It owns the
reserved platform paths such as `/livez` and `/readyz` because those are rules
about whether a registration is acceptable.

The important boundary is that it **consumes** declarations. `routes.ts`,
`jobs.ts`, and `app.ts` do not import a registry-wide validator into every
declaration. A declaration can describe itself; only the inspector can compare
it with what else is registered.

```ts
const outcome = validatePlatformRouteRegistration(route, { declaredPermissions: ["billing.invoice:read"] }); // Validate the route against its declared permission vocabulary.
if (!outcome.ok) { // Handle the explicit failure result instead of letting an invalid route mount silently.
  console.log(outcome.error.code); // Inspect the stable contract error code for a test, registry, or safe startup report.
} // Leave the failure-only branch; a successful result contains no error.
```

### `index.ts` — the one stable public doorway

This file is a *barrel*: a deliberate list of exports from the topic files. It
is small on purpose. A caller sees one stable package import while maintainers
can keep the implementation grouped by responsibility. The barrel re-exports
the supported app-facing types, constructors, and validators; it does not
export private helpers merely because another topic file uses them.

The practical rule is simple: if an app needs a supported contract, add it to
the explicit barrel after deciding that it is genuinely app-facing. If a helper
only helps one topic file implement itself, leave it local. That distinction is
what stops accidental implementation details becoming permanent API promises.

```ts
import { platformRouteName, validatePlatformRouteRegistration } from "@kanbien/platform-contracts"; // Use the package root rather than a source-file path.
const attemptedRouteName = platformRouteName("billing.invoice.list"); // Consume an approved public constructor through the barrel.
void validatePlatformRouteRegistration; // Show that validators are also deliberately exported through the same doorway.
void attemptedRouteName; // Mark the illustrative constructor result as used.
```

### Registration diagnostics

`platformContractDiagnosticCatalog` owns `platform-contracts.registration-rejected`
version 1. Validators retain their first failure and original error code, message
and details while adding a separate closed `diagnosticRecord`. Its registration,
field, observed condition, inspection phase and rejected effect contain no supplied
names, paths, permission lists, justification or exception text. Catalog inspection
throws report only the observed phase; they do not infer which property was wrong.
Registry duplicates identify the first identity dimension actually compared as
equal. Existing predicate order, getter reads, reserved paths, public-route controls,
array-like object acceptance and validate-plus-explain validator policy remain intact.

`PlatformContractError` may also carry related records selected by its consumer.
These internal records are separate from public error projections and metric labels.

### Operational event and fixed-flag diagnostics

`platformReadinessObservationEvent(value, diagnostics?)` retains its original
validation order, accepted event shape and `PLATFORM_OPERATIONAL_EVENT_INVALID`
failure. The additional `platform-contracts.operational-event-rejected` record
identifies the first predicate that actually failed: a logical field and a
closed condition, never the supplied value or unknown key. An ordinal refers
only to an actual key traversal. It does not claim to enumerate every defect.

`platform-contracts.operational-boundary-failed` identifies an observed throw
while checking an event, copying fixed flags, or reading a fixed flag. It records
the actual phase and which result was not produced; it does not infer a root
cause from exception text. `fixedFeatureFlagReader(flags, defaultEnabled,
diagnostics?)` still performs one snapshot spread and the original nullish
fallback. It adds no flag-value validation, context inspection or remote lookup.

Both optional diagnostic arguments accept `onDiagnostic` and explicitly selected
`diagnosticDefinitions`. An independent owned observation and a validated source
primary with up to eight companions are delivered separately. Callback throws or
rejections cannot replace the original result or thrown value. Callers must bind
the observer to their selected, profile-governed internal reporter: the helper
does not create a logger or put diagnostics into public responses. The readiness
consumer supplies that binding; there is no production fixed-flag evaluation
consumer to invent. Historical registration definitions remain readable.
