import type {
  Clock,
  ConfigSource,
  CorrelationId,
  HealthCheckName,
  ISODateTime,
  Logger,
  Metrics,
  MonitoringComponentName,
  Principal,
  QueueMessage,
  QueueMessageType,
  TenantContext,
  Validator,
} from "@kanbien/core";
import { tenantContext, tenantId } from "@kanbien/core/tenancy";
import {
  classifyFrontendDuration,
  validateFrontendTiming,
  type FrontendTiming,
  type FrontendPerformanceReport,
  type FrontendPerformanceComparison,
  type PerformanceResult,
  type PerformanceSampleSummary,
} from "@kanbien/platform-contracts/frontend-performance";
import {
  definePlatformApp,
  bindPlatformDiagnosticContext,
  featureFlagName,
  fixedFeatureFlagReader,
  platformAppId,
  platformApiVersion,
  platformCapabilityName,
  platformHealthName,
  platformJobName,
  platformObservabilityProfileName,
  platformRouteName,
  type FeatureFlagReader,
  type PlatformApp,
  type PlatformOperationalNomenclature,
  type PlatformCapabilityObservabilityProfile,
  type PlatformJobContext,
  type PlatformJobRegistration,
  type PlatformMountDeps,
  type PlatformPermissionDeclaration,
  type PlatformRequest,
  type PlatformRequestContext,
  type PlatformResponse,
  type PlatformRouteRegistration,
  type PlatformTenantResolver,
  type PlatformDiagnosticContext,
  platformReadinessObservationEvent,
  platformOperationalEventDiagnosticRecord,
  platformOperationalBoundaryDiagnosticRecord,
  type PlatformOperationalDiagnosticOptions,
} from "../../src/index";

const runtimeDiagnosticContext: PlatformDiagnosticContext = { capability: "observability", operation: "export", stage: "runtime" };
void runtimeDiagnosticContext;
if (false) {
  // @ts-expect-error an operation binding requires context and definitions.
  bindPlatformDiagnosticContext();
  // @ts-expect-error missing operation cannot be hidden by otherwise valid context.
  bindPlatformDiagnosticContext({ capability: 'persistence', stage: 'startup' }, []);
  const binding = bindPlatformDiagnosticContext(runtimeDiagnosticContext, []);
  // @ts-expect-error callers cannot override an owner's context when selecting evidence.
  binding.select({} as never, { ...runtimeDiagnosticContext, stage: 'startup' });
}
// @ts-expect-error lifecycle stages remain a closed vocabulary.
const unknownDiagnosticStage: PlatformDiagnosticContext = { ...runtimeDiagnosticContext, stage: "periodic-private-stage" };
void unknownDiagnosticStage;

const appId = platformAppId("crm");
const routeName = platformRouteName("crm.deals.show");
const jobName = platformJobName("crm.deals.recalculate-score");
const healthName = platformHealthName("crm.readiness");
const apiVersion = platformApiVersion("v1");
const capabilityName = platformCapabilityName("crm.deal.export"); // Create one checked capability identity for the nomenclature type proof.
const observabilityProfileName = platformObservabilityProfileName("crm.deal.export"); // Create one checked profile identity for the capability observability proof.
const flagName = featureFlagName("crm.deals.bulk-import");

if (!appId.ok || !routeName.ok || !jobName.ok || !healthName.ok || !apiVersion.ok || !capabilityName.ok || !observabilityProfileName.ok || !flagName.ok) {
  throw new Error("Expected valid platform contract primitives.");
}

const nomenclature: PlatformOperationalNomenclature = { // Prove a complete provider-neutral operational vocabulary can be declared without a provider SDK.
  capability: capabilityName.value, // Use the separately branded stable capability identity.
  action: "export", // Use a controlled business action instead of an HTTP method.
  actorType: "user", // Use only a bounded actor category rather than an actor identifier.
  interactionSource: "voice", // Keep voice as an initiation channel, not an execution context.
  executionContext: "worker", // Record where the export actually executes.
  jobDeliveryDisposition: "retry_scheduled", // Record the worker delivery decision separately from the business result.
  outcome: "failed", // Record the logical operational result with the canonical outcome vocabulary.
  errorClass: "PLATFORM_WORKER_HANDLER_FAILED", // Use a bounded error code rather than an error message or provider payload.
}; // Finish the valid nomenclature example.
void nomenclature; // Mark the type-proof value as intentionally used.

// @ts-expect-error capability actions must use the reviewed controlled vocabulary.
const invalidNomenclatureAction: PlatformOperationalNomenclature = { ...nomenclature, action: "edit" };
void invalidNomenclatureAction;

// @ts-expect-error interaction sources and execution contexts are intentionally different dimensions.
const invalidNomenclatureExecutionContext: PlatformOperationalNomenclature = { ...nomenclature, executionContext: "voice" };
void invalidNomenclatureExecutionContext;

// @ts-expect-error operational field labels do not accept a raw identifier in place of a branded capability name.
const invalidNomenclatureCapability: PlatformOperationalNomenclature = { ...nomenclature, capability: "crm.deal.export" };
void invalidNomenclatureCapability;

const observabilityProfile: PlatformCapabilityObservabilityProfile = {
  name: observabilityProfileName.value,
  capability: capabilityName.value,
  action: "export",
  errorClasses: ["CRM_DEAL_EXPORT_UNAVAILABLE"],
  signals: ["operational_log", "metric", "trace"],
  logFieldNames: ["capability", "action", "outcome"],
  metricDimensionFieldNames: ["capability", "action", "outcome"],
  traceAttributeNames: ["capability", "action", "outcome"],
  nfrObjectives: [{ nfrClass: "async_completion", measurement: "job_execution_latency" }],
};
void observabilityProfile;
// @ts-expect-error classification declarations contain strings only.
const invalidClassDeclaration: PlatformCapabilityObservabilityProfile = { ...observabilityProfile, errorClasses: [42] };
void invalidClassDeclaration;

// @ts-expect-error NFR objective classes must use the controlled central-policy vocabulary.
const invalidObservabilityProfile: PlatformCapabilityObservabilityProfile = { ...observabilityProfile, nfrObjectives: [{ nfrClass: "fast", measurement: "job_execution_latency" }] };
void invalidObservabilityProfile;

const logger: Logger = { write: () => undefined };
const metrics: Metrics = { record: () => undefined };
const config: ConfigSource = { get: () => undefined };
const clock: Clock = { now: () => new Date("2026-07-08T00:00:00.000Z") };
const flags: FeatureFlagReader = fixedFeatureFlagReader({ [flagName.value]: true });
const operationalDiagnostics: PlatformOperationalDiagnosticOptions = { onDiagnostic(record, context) { void record.code; void context.operation; void context.evidence; } };
const observedFlags: FeatureFlagReader = fixedFeatureFlagReader({ [flagName.value]: true }, false, operationalDiagnostics);
void observedFlags;
const observedEvent = platformReadinessObservationEvent({}, operationalDiagnostics);
if (!observedEvent.ok) { const retained = observedEvent.error.diagnosticRecord; void retained; }
platformOperationalEventDiagnosticRecord({ field: "target", condition: "invalid-format" });
platformOperationalBoundaryDiagnosticRecord({ operation: "fixed-feature-flags", phase: "read", field: "value", effect: "value-not-produced" });
// @ts-expect-error arbitrary rejected keys are not diagnostic fields.
platformOperationalEventDiagnosticRecord({ field: "private-input-name", condition: "invalid-format" });
// @ts-expect-error flag observations do not claim a write or mutation.
platformOperationalBoundaryDiagnosticRecord({ operation: "fixed-feature-flags", phase: "read", field: "value", effect: "write-completed" });
// @ts-expect-error observer sources are records, never raw values.
const rawOperationalObserver: PlatformOperationalDiagnosticOptions = { onDiagnostic: (record: string) => record };
void rawOperationalObserver;
const tenant = { tenantId: "tenant-123", isolationKey: "tenant-123" } as TenantContext;
const principal = {
  id: "principal-123",
  type: "user",
  subject: "user@example.test",
  claims: {},
} as Principal;
const correlationId = "request-123" as CorrelationId;
const now = "2026-07-08T00:00:00.000Z" as ISODateTime;

const requestContext: PlatformRequestContext = {
  requestId: correlationId,
  correlationId,
  now,
  tenant,
  principal,
  logger,
  metrics,
  config,
  flags,
  clock,
  method: "GET",
  path: "/v1/crm/deals/:id",
};

const request: PlatformRequest = {
  params: { id: "deal-123" },
  query: {},
  headers: {},
};
void request;

const observingRequestContext: PlatformRequestContext = {
  ...requestContext,
  onDiagnostic: (record) => { void record.code; return undefined; },
};
void observingRequestContext;
// @ts-expect-error observations carry a diagnostic record, never raw exception text.
observingRequestContext.onDiagnostic?.("raw-provider-error");

const response: PlatformResponse = {
  status: 200,
  body: { ok: true },
  observability: { errorClass: "CRM_DEAL_EXPORT_UNAVAILABLE" },
};
void response;

const routeValidator: Validator<unknown> = {
  validate: (_value): _value is unknown => true,
  explain: () => ({ valid: true, issues: [] }),
};
const jobPayloadValidator: Validator<QueueMessage["payload"]> = {
  validate: (_value): _value is QueueMessage["payload"] => true,
  explain: () => ({ valid: true, issues: [] }),
};
const dealReadPermission = "crm.deal:read";
const permissionDeclaration: PlatformPermissionDeclaration = {
  permission: dealReadPermission,
  description: "Read deals.",
};

const route: PlatformRouteRegistration = {
  name: routeName.value,
  method: "GET",
  path: "/deals/:id",
  apiVersion: apiVersion.value,
  auth: { kind: "authenticated", permissions: [dealReadPermission] },
  observability: { kind: "profile", profile: observabilityProfileName.value },
  validator: routeValidator,
  handler: {
    handle: () => response,
  },
};
void route.handler.handle(request, requestContext);

const tenantResolver: PlatformTenantResolver = {
  resolve: async ({ request: tenantRequest, principal: tenantPrincipal }) => {
    void tenantRequest;
    void tenantPrincipal;
    return tenantContext({ tenantId: tenantId("tenant-123") });
  },
};
void tenantResolver;

const tenantAndResourceRoute: PlatformRouteRegistration = {
  ...route,
  tenant: "required",
  resourceAuthorization: {
    permission: dealReadPermission,
    resolve: ({ request: authorizationRequest, context }) => {
      void authorizationRequest;
      void context;
      return { kind: "authorize", facts: { source: "type-test" } };
    },
  },
};
void tenantAndResourceRoute;

const message = {
  id: "queue-message-123",
  type: "crm.deals.recalculate-score",
  version: 1,
  enqueuedAt: now,
  payload: { dealId: "deal-123" },
} as unknown as QueueMessage;

const jobContext: PlatformJobContext = {
  jobName: jobName.value,
  message,
  correlationId,
  now,
  logger,
  metrics,
  config,
  flags,
  clock,
};
const job: PlatformJobRegistration = {
  name: jobName.value,
  messageType: "crm.deals.recalculate-score" as QueueMessageType,
  observability: { kind: "profile", profile: observabilityProfileName.value },
  validator: jobPayloadValidator,
  handler: {
    handle: (_message, _context) => undefined,
  },
};
void job.handler.handle(message, jobContext);

const deps: PlatformMountDeps = { logger, metrics, config, flags, clock };
const app: PlatformApp = definePlatformApp({
  id: appId.value,
  name: "CRM",
  version: "0.0.0",
  mount(registry, mountDeps) {
    void mountDeps;
    registry.registerPermission(permissionDeclaration);
    registry.registerObservabilityProfile(observabilityProfile);
    registry.registerRoute(route);
    registry.registerJob(job);
    registry.registerHealthCheck({
      name: healthName.value,
      check: {
        check: () =>
          ({
            name: healthName.value as unknown as HealthCheckName,
            type: "readiness",
            component: { type: "api", name: "crm" as unknown as MonitoringComponentName },
            status: "healthy",
            checkedAt: now,
          }),
      },
    });
    registry.registerConfigSchema({
      parse: () => ({ ok: true, value: { crmEnabled: true } }),
    });
  },
});
void app.mount(
  {
    registerPermission: () => ({ ok: true, value: undefined }),
    registerDiagnosticCatalog: () => ({ ok: true, value: undefined }),
    registerRoute: () => ({ ok: true, value: undefined }),
    registerJob: () => ({ ok: true, value: undefined }),
    registerObservabilityProfile: () => ({ ok: true, value: undefined }),
    registerHealthCheck: () => ({ ok: true, value: undefined }),
    registerConfigSchema: () => ({ ok: true, value: undefined }),
  },
  deps,
);

// @ts-expect-error route methods are constrained to known HTTP methods.
const invalidMethod: PlatformRouteRegistration = { ...route, method: "TRACE" };
void invalidMethod;

// @ts-expect-error platform app ids must be explicitly created and branded.
definePlatformApp({ ...app, id: "crm" });

// Public performance consumers narrow the existing Core Result union.
const durationResult = classifyFrontendDuration(200, "action");
if (durationResult.ok) {
  const classification: "within-target" | "above-target" | "above-maximum" = durationResult.value;
  void classification;
  // @ts-expect-error successful Results do not carry an error.
  void durationResult.error;
} else {
  const code: "FRONTEND_PERFORMANCE_INVALID" | "FRONTEND_PERFORMANCE_INSPECTION_FAILED" | "FRONTEND_PERFORMANCE_UNAVAILABLE" = durationResult.error.code;
  void code;
  void durationResult.error.diagnosticRecord;
  // @ts-expect-error rejected Results do not carry a checked value.
  void durationResult.value;
}
const unsupportedTiming: FrontendTiming = {
  id: "document:0", documentId: "document", operation: "save.feedback", category: "action",
  outcome: "unsupported", durationMs: null, precision: "event-to-next-paint", sequence: 0,
  observedAt: "2026-11-28T12:00:00.000Z", contextId: "context",
};
const checkedTiming: PerformanceResult<FrontendTiming> = validateFrontendTiming(unsupportedTiming, [
  { name: "save.feedback", category: "action", precision: "event-to-next-paint" },
]);
void checkedTiming;
const failedTiming: FrontendTiming = { ...unsupportedTiming, outcome: "failed", durationMs: null };
void failedTiming;
// The independent outcome/duration fields need runtime validation for their pairing.
// @ts-expect-error duration cannot be omitted even when the measurement is unavailable.
const missingDuration: FrontendTiming = { id: "document:0", documentId: "document", operation: "save.feedback", category: "action", outcome: "failed", precision: "event-to-next-paint", sequence: 0, observedAt: "2026-11-28T12:00:00.000Z", contextId: "context" };
void missingDuration;
// @ts-expect-error timings never carry a coerced textual duration.
const textualDuration: FrontendTiming = { ...unsupportedTiming, durationMs: "150" };
void textualDuration;
// @ts-expect-error checked contract fields are readonly.
unsupportedTiming.outcome = "complete";

function provisionalPerformanceTypes(report: FrontendPerformanceReport, comparison: FrontendPerformanceComparison, summary: PerformanceSampleSummary): void {
  const qualification: "provisional" = report.qualification;
  const noP95: null = summary.p95Ms;
  void qualification; void noP95;
  // @ts-expect-error v1 reports cannot claim empirical qualification.
  const qualifiedReport: FrontendPerformanceReport = { ...report, qualification: "qualified" };
  // @ts-expect-error older/unknown schema versions require their own reader.
  const unknownVersion: FrontendPerformanceReport = { ...report, schema: "kanbien.frontend-performance-report/v2" };
  // @ts-expect-error v1 comparisons remain provisional.
  const qualifiedComparison: FrontendPerformanceComparison = { ...comparison, qualification: "qualified" };
  // @ts-expect-error a v1 summary has no qualified percentile estimate.
  const claimedP95: PerformanceSampleSummary = { ...summary, p95Ms: 200 };
  for (const row of comparison.operations) {
    const impact: "inconclusive" = row.impact;
    void impact;
    // @ts-expect-error v1 cannot assert reliable improvement.
    const claimedImprovement: typeof row = { ...row, impact: "improved" };
    // @ts-expect-error comparison reasons use the supported vocabulary.
    const inventedReason: typeof row = { ...row, reasons: ["fast-enough"] };
    void claimedImprovement; void inventedReason;
  }
  void qualifiedReport; void unknownVersion; void qualifiedComparison; void claimedP95;
}
void provisionalPerformanceTypes;
