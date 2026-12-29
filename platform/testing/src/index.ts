import { recordConfigSource, type ConfigRecord, type ConfigSchema, type ConfigSource } from "@kanbien/core/config";
import { coreDiagnosticCatalog } from "@kanbien/core";
import { selectDiagnosticEvidence, type DiagnosticDefinition, type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { defaultSensitiveLogFieldNames, type LogRecord, type Logger } from "@kanbien/core/logging";
import type { HealthCheckResult, MetricPoint, Metrics } from "@kanbien/core/monitoring";
import type { QueueMessage, QueueMessageType, QueueMessageVersion } from "@kanbien/core/queues";
import { fixedClock, type Clock, type CorrelationId, type ISODateTime, type JsonValue, type Result } from "@kanbien/core/shared";
import type { Validator } from "@kanbien/core/validation";
import { validatePlatformDiagnosticCatalog, type PlatformDiagnosticCatalog } from "@kanbien/platform-contracts";
import { inspectPlatformErrorClassDeclaration, malformedPlatformObservabilityProfile, platformContractClassificationDiagnosticRecord } from "@kanbien/platform-contracts";
import {
  defaultReservedPlatformRoutePaths,
  duplicatePlatformRegistration,
  fixedFeatureFlagReader,
  platformRegistrationNamespaceMismatch,
  unknownPlatformObservabilityProfile,
  unknownPlatformPermission,
  validatePlatformAppIdentity,
  validatePlatformAppMount,
  validatePlatformCapabilityObservabilityProfile,
  validatePlatformJobRegistration,
  validatePlatformPermissionDeclaration,
  validatePlatformRouteRegistration,
  type FeatureFlagReader,
  type PlatformApp,
  type PlatformAppRegistry,
  type PlatformAppId,
  type PlatformContractError,
  type PlatformHealthRegistration,
  type PlatformJobContext,
  type PlatformJobName,
  type PlatformJobRegistration,
  type PlatformMountDeps,
  type PlatformCapabilityObservabilityProfile,
  type PlatformPermissionDeclaration,
  type PlatformRegistrationKind,
  type PlatformRequestContext,
  type PlatformRouteRegistration,
} from "@kanbien/platform-contracts";

export type PlatformTestErrorCode =
  | "PLATFORM_TEST_MOUNT_FAILED"
  | "PLATFORM_TEST_INVALID_CONFIG"
  | "PLATFORM_TEST_UNSAFE_HEALTH_OUTPUT";

export interface PlatformTestError {
  readonly code: PlatformTestErrorCode;
  readonly defaultMessage: string;
  readonly details?: Readonly<Record<string, JsonValue>>;
  readonly diagnosticRecord?: DiagnosticRecord;
  readonly relatedDiagnosticRecords?: readonly DiagnosticRecord[];
}

export interface PlatformTestMountFailure extends PlatformTestError {
  readonly code: "PLATFORM_TEST_MOUNT_FAILED";
  readonly contractErrors: readonly PlatformContractError[];
}

export interface PlatformTestLogger extends Logger {
  records(): readonly LogRecord[];
}

export interface PlatformTestMetrics extends Metrics {
  points(): readonly MetricPoint[];
}

export interface PlatformTestRegistry extends PlatformAppRegistry {
  diagnosticCatalogs(): readonly PlatformDiagnosticCatalog[];
  forApp(appId: PlatformAppId): PlatformAppRegistry;
  permissions(): readonly PlatformPermissionDeclaration[];
  routes(): readonly PlatformRouteRegistration[];
  jobs(): readonly PlatformJobRegistration[];
  observabilityProfiles(): readonly PlatformCapabilityObservabilityProfile[];
  healthChecks(): readonly PlatformHealthRegistration[];
  configSchemas(): readonly ConfigSchema<unknown>[];
  errors(): readonly PlatformContractError[];
  validate(): readonly PlatformContractError[];
}

export interface PlatformTestRegistryOptions {
  readonly reservedPaths?: readonly string[];
}

export interface PlatformTestMountOptions extends PlatformTestRegistryOptions {
  readonly deps?: PlatformMountDeps;
  readonly diagnosticDefinitions?: readonly DiagnosticDefinition[];
}

export interface PlatformTestMountResult {
  readonly diagnosticCatalogs: readonly PlatformDiagnosticCatalog[];
  readonly app: PlatformApp;
  readonly deps: PlatformMountDeps;
  readonly registry: PlatformTestRegistry;
  readonly permissions: readonly PlatformPermissionDeclaration[];
  readonly routes: readonly PlatformRouteRegistration[];
  readonly jobs: readonly PlatformJobRegistration[];
  readonly observabilityProfiles: readonly PlatformCapabilityObservabilityProfile[];
  readonly healthChecks: readonly PlatformHealthRegistration[];
  readonly configSchemas: readonly ConfigSchema<unknown>[];
  readonly lifecycle: PlatformApp["lifecycle"];
}

export interface PlatformTestRequestContextInput {
  readonly requestId?: CorrelationId;
  readonly correlationId?: CorrelationId;
  readonly now?: ISODateTime;
  readonly method?: PlatformRequestContext["method"];
  readonly path?: string;
  readonly logger?: Logger;
  readonly metrics?: Metrics;
  readonly config?: ConfigSource;
  readonly flags?: FeatureFlagReader;
  readonly clock?: Clock;
  readonly abortSignal?: AbortSignal;
}

export interface PlatformTestJobContextInput {
  readonly jobName: PlatformJobName;
  readonly message: QueueMessage;
  readonly correlationId?: CorrelationId;
  readonly now?: ISODateTime;
  readonly logger?: Logger;
  readonly metrics?: Metrics;
  readonly config?: ConfigSource;
  readonly flags?: FeatureFlagReader;
  readonly clock?: Clock;
  readonly abortSignal?: AbortSignal;
}

export interface PlatformTestQueueMessageInput<TPayload extends JsonValue = Readonly<Record<string, JsonValue>>> {
  readonly id?: string;
  readonly type: QueueMessageType;
  readonly version?: QueueMessageVersion;
  readonly enqueuedAt?: ISODateTime;
  readonly payload?: TPayload;
}

export function createPlatformTestLogger(): PlatformTestLogger {
  const records: LogRecord[] = [];

  return {
    write: (record) => {
      records.push(record);
    },
    records: () => [...records],
  };
}

export function createPlatformTestMetrics(): PlatformTestMetrics {
  const points: MetricPoint[] = [];

  return {
    record: (point) => {
      points.push(point);
    },
    points: () => [...points],
  };
}

export function createPlatformTestConfigSource(values: ConfigRecord = {}): ConfigSource {
  return recordConfigSource(values);
}

export function createPlatformTestMountDeps(input: Partial<PlatformMountDeps> = {}): PlatformMountDeps {
  return {
    logger: input.logger ?? createPlatformTestLogger(),
    metrics: input.metrics ?? createPlatformTestMetrics(),
    config: input.config ?? createPlatformTestConfigSource(),
    flags: input.flags ?? fixedFeatureFlagReader({}),
    clock: input.clock ?? fixedClock(new Date(defaultPlatformTestDateTime)),
    ...(input.events === undefined ? {} : { events: input.events }),
    ...(input.audit === undefined ? {} : { audit: input.audit }),
    ...(input.authorizer === undefined ? {} : { authorizer: input.authorizer }),
    ...(input.authenticator === undefined ? {} : { authenticator: input.authenticator }),
  };
}

export function createPlatformTestRegistry(options: PlatformTestRegistryOptions = {}): PlatformTestRegistry {
  const reservedPaths = options.reservedPaths ?? defaultReservedPlatformRoutePaths;
  const permissions: PlatformPermissionDeclaration[] = [];
  const diagnosticCatalogs: PlatformDiagnosticCatalog[] = [];
  const routes: PlatformRouteRegistration[] = [];
  const jobs: PlatformJobRegistration[] = [];
  const observabilityProfiles: PlatformCapabilityObservabilityProfile[] = [];
  const healthChecks: PlatformHealthRegistration[] = [];
  const configSchemas: ConfigSchema<unknown>[] = [];
  const errors: PlatformContractError[] = [];

  function track(error: PlatformContractError): Result<void, PlatformContractError> {
    errors.push(error);
    return { ok: false, error };
  }

  const registry: PlatformTestRegistry = {
    registerDiagnosticCatalog(catalog) {
      const checked = validatePlatformDiagnosticCatalog(catalog, diagnosticCatalogs);
      if (!checked.ok) return track(checked.error);
      diagnosticCatalogs.push(checked.value);
      return contractSuccess();
    },
    registerPermission(permissionDeclaration) {
      const validation = validatePlatformPermissionDeclaration(permissionDeclaration);
      if (!validation.ok) {
        return track(validation.error);
      }

      if (permissions.some((registered) => registered.permission === permissionDeclaration.permission)) {
        return track(duplicatePlatformRegistration("permission", permissionDeclaration.permission, "duplicate-permission"));
      }

      permissions.push({ ...permissionDeclaration });
      return contractSuccess();
    },
    registerRoute(route) {
      const validation = validatePlatformRouteRegistration(route, { reservedPaths });
      if (!validation.ok) {
        return track(validation.error);
      }

      let dimension: "duplicate-name" | "duplicate-route-key" = "duplicate-name";
      if (routes.some((registered) => registered.name === route.name || (routeKey(registered) === routeKey(route) && (dimension = "duplicate-route-key", true)))) {
        return track(duplicatePlatformRegistration("route", routeKey(route), dimension));
      }

      routes.push(route);
      return contractSuccess();
    },
    registerJob(job) {
      const validation = validatePlatformJobRegistration(job);
      if (!validation.ok) {
        return track(validation.error);
      }

      let dimension: "duplicate-name" | "duplicate-message-type" = "duplicate-name";
      if (jobs.some((registered) => registered.name === job.name || (registered.messageType === job.messageType && (dimension = "duplicate-message-type", true)))) {
        return track(duplicatePlatformRegistration("job", String(job.name), dimension));
      }

      jobs.push(job);
      return contractSuccess();
    },
    registerObservabilityProfile(profile) {
      const validation = validatePlatformCapabilityObservabilityProfile(profile);
      if (!validation.ok) {
        return track(validation.error);
      }

      if (observabilityProfiles.some((registered) => registered.name === profile.name)) {
        return track(duplicatePlatformRegistration("observability-profile", String(profile.name), "duplicate-name"));
      }

      const classes = inspectPlatformErrorClassDeclaration(profile);
      if (classes.issue !== undefined) return track({ ...malformedPlatformObservabilityProfile("Observability profile error classes must be distinct bounded data declarations."),
        diagnosticRecord: platformContractClassificationDiagnosticRecord(classes.issue) });
      const snapshot = {
        ...profile,
        signals: [...profile.signals],
        ...(profile.logFieldNames === undefined ? {} : { logFieldNames: [...profile.logFieldNames] }),
        ...(profile.metricDimensionFieldNames === undefined ? {} : { metricDimensionFieldNames: [...profile.metricDimensionFieldNames] }),
        ...(profile.traceAttributeNames === undefined ? {} : { traceAttributeNames: [...profile.traceAttributeNames] }),
        ...(profile.nfrObjectives === undefined ? {} : { nfrObjectives: profile.nfrObjectives.map((objective) => ({ ...objective })) }),
      };
      // Never retain a raw value copied by spread when the descriptor snapshot is absent.
      delete snapshot.errorClasses;
      if (classes.values !== undefined) snapshot.errorClasses = classes.values;
      observabilityProfiles.push(snapshot);
      return contractSuccess();
    },
    registerHealthCheck(healthCheck) {
      if (healthChecks.some((registered) => registered.name === healthCheck.name)) {
        return track(duplicatePlatformRegistration("health", String(healthCheck.name), "duplicate-name"));
      }

      healthChecks.push(healthCheck);
      return contractSuccess();
    },
    registerConfigSchema(schema) {
      configSchemas.push(schema as ConfigSchema<unknown>);
      return contractSuccess();
    },
    forApp(appId) {
      return {
        registerDiagnosticCatalog(catalog) {
          return registerInAppNamespace(appId, "diagnostic-catalog", `${catalog.owner}.catalog`, () => registry.registerDiagnosticCatalog(catalog));
        },
        registerPermission(permissionDeclaration) {
          return registerInAppNamespace(appId, "permission", permissionDeclaration.permission, () =>
            registry.registerPermission(permissionDeclaration));
        },
        registerRoute(route) {
          return registerInAppNamespace(appId, "route", String(route.name), () => registry.registerRoute(route));
        },
        registerJob(job) {
          return registerInAppNamespace(appId, "job", String(job.name), () => registry.registerJob(job));
        },
        registerObservabilityProfile(profile) {
          return registerInAppNamespace(appId, "observability-profile", String(profile.name), () =>
            registry.registerObservabilityProfile(profile));
        },
        registerHealthCheck(healthCheck) {
          return registerInAppNamespace(appId, "health", String(healthCheck.name), () =>
            registry.registerHealthCheck(healthCheck));
        },
        registerConfigSchema(schema) {
          return registry.registerConfigSchema(schema);
        },
      };
    },
    diagnosticCatalogs: () => JSON.parse(JSON.stringify(diagnosticCatalogs)) as PlatformDiagnosticCatalog[],
    permissions: () => permissions.map((permission) => ({ ...permission })),
    routes: () => [...routes],
    jobs: () => [...jobs],
    observabilityProfiles: () => observabilityProfiles.map((profile) => ({
      ...profile,
      signals: [...profile.signals],
      ...(profile.logFieldNames === undefined ? {} : { logFieldNames: [...profile.logFieldNames] }),
      ...(profile.metricDimensionFieldNames === undefined ? {} : { metricDimensionFieldNames: [...profile.metricDimensionFieldNames] }),
      ...(profile.traceAttributeNames === undefined ? {} : { traceAttributeNames: [...profile.traceAttributeNames] }),
      ...(profile.nfrObjectives === undefined ? {} : { nfrObjectives: profile.nfrObjectives.map((objective) => ({ ...objective })) }),
    })),
    healthChecks: () => [...healthChecks],
    configSchemas: () => [...configSchemas],
    errors: () => [...errors],
    validate() {
      const validationErrors = [...errors];
      const declaredPermissions = permissions.map((permission) => permission.permission);
      const declaredObservabilityProfiles = observabilityProfiles.map((profile) => String(profile.name));

      for (const route of routes) {
        if (route.auth.kind !== "authenticated") {
          continue;
        }

        for (const permission of route.auth.permissions ?? []) {
          if (!declaredPermissions.includes(permission)) {
            validationErrors.push(unknownPlatformPermission(permission, declaredPermissions));
          }
        }
      }

      for (const [kind, registration] of [...routes.map((route) => ["route", route] as const), ...jobs.map((job) => ["job", job] as const)]) {
        if (registration.observability.kind !== "profile") {
          continue;
        }

        if (!declaredObservabilityProfiles.includes(String(registration.observability.profile))) {
          validationErrors.push(
            unknownPlatformObservabilityProfile(String(registration.observability.profile), declaredObservabilityProfiles, kind),
          );
        }
      }

      return validationErrors;
    },
  };

  function registerInAppNamespace(
    appId: PlatformAppId,
    kind: PlatformRegistrationKind,
    name: string,
    register: () => Result<void, PlatformContractError>,
  ): Result<void, PlatformContractError> {
    if (!name.startsWith(`${appId}.`)) {
      return track(platformRegistrationNamespaceMismatch(kind, appId, name));
    }

    return register();
  }

  return registry;
}

export async function mountPlatformAppForTest(
  app: PlatformApp,
  options: PlatformTestMountOptions = {},
): Promise<Result<PlatformTestMountResult, PlatformTestMountFailure>> {
  const registry = createPlatformTestRegistry(options);
  const deps = options.deps ?? createPlatformTestMountDeps();
  const appId = validatePlatformAppIdentity(app);

  if (!appId.ok) {
    return mountFailure([appId.error]);
  }

  try {
    const mount = validatePlatformAppMount(app);
    if (!mount.ok) return mountFailure([mount.error]);
    await Reflect.apply(mount.value, app, [registry.forApp(appId.value), deps]);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown app mount failure.";
    const evidence = selectedConfigEvidence(error,
      () => options.diagnosticDefinitions ?? [],
      () => registry.diagnosticCatalogs().flatMap((catalog) => catalog.definitions));
    return mountFailure(registry.errors(), { reason: message }, evidence);
  }

  const contractErrors = registry.validate();
  if (contractErrors.length > 0) {
    return mountFailure(contractErrors);
  }

  return {
    ok: true,
    value: {
      app,
      deps,
      registry,
      diagnosticCatalogs: registry.diagnosticCatalogs(),
      permissions: registry.permissions(),
      routes: registry.routes(),
      jobs: registry.jobs(),
      observabilityProfiles: registry.observabilityProfiles(),
      healthChecks: registry.healthChecks(),
      configSchemas: registry.configSchemas(),
      lifecycle: app.lifecycle,
    },
  };
}

export function createPlatformTestRequestContext(input: PlatformTestRequestContextInput = {}): PlatformRequestContext {
  const correlationId = input.correlationId ?? defaultCorrelationId;
  const clock = input.clock ?? fixedClock(new Date(defaultPlatformTestDateTime));

  return {
    requestId: input.requestId ?? correlationId,
    correlationId,
    now: input.now ?? defaultNow,
    logger: input.logger ?? createPlatformTestLogger(),
    metrics: input.metrics ?? createPlatformTestMetrics(),
    config: input.config ?? createPlatformTestConfigSource(),
    flags: input.flags ?? fixedFeatureFlagReader({}),
    clock,
    method: input.method ?? "GET",
    path: input.path ?? "/test",
    ...(input.abortSignal === undefined ? {} : { abortSignal: input.abortSignal }),
  };
}

export function createPlatformTestQueueMessage<TPayload extends JsonValue = Readonly<Record<string, JsonValue>>>(
  input: PlatformTestQueueMessageInput<TPayload>,
): QueueMessage<TPayload> {
  return {
    id: (input.id ?? "queue-message-test") as QueueMessage<TPayload>["id"],
    type: input.type,
    version: input.version ?? (1 as QueueMessageVersion),
    enqueuedAt: input.enqueuedAt ?? defaultNow,
    payload: input.payload ?? ({} as TPayload),
  };
}

export function createPlatformTestJobContext(input: PlatformTestJobContextInput): PlatformJobContext {
  const clock = input.clock ?? fixedClock(new Date(defaultPlatformTestDateTime));

  return {
    jobName: input.jobName,
    message: input.message,
    correlationId: input.correlationId ?? defaultCorrelationId,
    now: input.now ?? defaultNow,
    logger: input.logger ?? createPlatformTestLogger(),
    metrics: input.metrics ?? createPlatformTestMetrics(),
    config: input.config ?? createPlatformTestConfigSource(),
    flags: input.flags ?? fixedFeatureFlagReader({}),
    clock,
    ...(input.abortSignal === undefined ? {} : { abortSignal: input.abortSignal }),
  };
}

export function validatePlatformTestConfigSchemas(
  schemas: readonly ConfigSchema<unknown>[],
  source: ConfigSource = createPlatformTestConfigSource(),
  diagnosticDefinitions: readonly DiagnosticDefinition[] = [],
): Result<readonly unknown[], PlatformTestError> {
  const parsedValues: unknown[] = [];

  for (const [schemaIndex, schema] of schemas.entries()) {
    const parsed = schema.parse(source);
    if (!parsed.ok) {
      const error = parsed.error;
      return {
        ok: false,
        error: {
          code: "PLATFORM_TEST_INVALID_CONFIG",
          defaultMessage: "A platform test config schema rejected the supplied config source.",
          details: { schemaIndex, configCode: error.code },
          ...selectedConfigEvidence(error, () => diagnosticDefinitions),
        },
      };
    }

    parsedValues.push(parsed.value);
  }

  return { ok: true, value: parsedValues };
}

function selectedConfigEvidence(error: unknown, ...readDefinitions: readonly (() => readonly DiagnosticDefinition[])[]) {
  let definitions = coreDiagnosticCatalog.definitions;
  for (const read of readDefinitions) {
    try { definitions = [...definitions, ...read()]; }
    catch { /* An unavailable optional catalogue must not erase independently selected evidence. */ }
  }
  return selectDiagnosticEvidence(definitions, error);
}

export async function runPlatformTestHealthChecks(
  healthChecks: readonly PlatformHealthRegistration[],
): Promise<Result<readonly HealthCheckResult[], PlatformTestError>> {
  const results: HealthCheckResult[] = [];

  for (const healthCheck of healthChecks) {
    const result = await healthCheck.check.check();
    const unsafePath = firstUnsafeMetadataPath(result.metadata);
    if (unsafePath !== undefined) {
      return {
        ok: false,
        error: {
          code: "PLATFORM_TEST_UNSAFE_HEALTH_OUTPUT",
          defaultMessage: "Health check metadata contains a sensitive field name.",
          details: { healthCheck: String(healthCheck.name), path: unsafePath },
        },
      };
    }

    results.push(result);
  }

  return { ok: true, value: results };
}

export function validatorForTest<TValue>(isValue: (value: unknown) => value is TValue): Validator<TValue> {
  return {
    validate: isValue,
    explain: (value) =>
      isValue(value)
        ? { valid: true, issues: [] }
        : {
            valid: false,
            issues: [
              {
                path: [],
                code: "PLATFORM_TEST_VALIDATION_FAILED",
                defaultMessage: "Value failed the platform test validator.",
              },
            ],
          },
  };
}

function mountFailure(
  contractErrors: readonly PlatformContractError[],
  details?: Readonly<Record<string, JsonValue>>,
  evidence: Pick<PlatformTestError, "diagnosticRecord" | "relatedDiagnosticRecords"> = {},
): Result<never, PlatformTestMountFailure> {
  return {
    ok: false,
    error: {
      code: "PLATFORM_TEST_MOUNT_FAILED",
      defaultMessage: "Platform app failed to mount in the test registry.",
      contractErrors: [...contractErrors],
      ...(details === undefined ? {} : { details }),
      ...evidence,
    },
  };
}

function contractSuccess(): Result<void, PlatformContractError> {
  return { ok: true, value: undefined };
}

function routeKey(route: PlatformRouteRegistration): string {
  return `${route.method} ${route.path}`;
}

function firstUnsafeMetadataPath(value: unknown, path: readonly string[] = []): string | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  for (const [key, nestedValue] of Object.entries(value)) {
    const nestedPath = [...path, key];
    if (unsafeHealthMetadataKeys.has(normalizeKey(key))) {
      return nestedPath.join(".");
    }

    const nestedUnsafePath = firstUnsafeMetadataPath(nestedValue, nestedPath);
    if (nestedUnsafePath !== undefined) {
      return nestedUnsafePath;
    }
  }

  return undefined;
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null;
}

function normalizeKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const defaultPlatformTestDateTime = "2026-07-10T00:00:00.000Z";
const defaultNow = defaultPlatformTestDateTime as ISODateTime;
const defaultCorrelationId = "platform-test-correlation" as CorrelationId;
const unsafeHealthMetadataKeys = new Set(
  [...defaultSensitiveLogFieldNames, "connectionString"].map((key) => normalizeKey(key)),
);
