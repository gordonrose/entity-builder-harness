import { deepEqual, equal } from "node:assert/strict";
import { principal, principalId } from "@kanbien/core/authn";
import { recordConfigSource, type ConfigSchema } from "@kanbien/core/config";
import { healthCheckName, healthCheckResult, monitoringComponent } from "@kanbien/core/monitoring";
import type { QueueMessageType } from "@kanbien/core/queues";
import { causationId, type CorrelationId } from "@kanbien/core/shared";
import { tenantContext, tenantId } from "@kanbien/core/tenancy";
import {
  definePlatformApp,
  platformAppId,
  platformCapabilityName,
  platformHealthName,
  platformJobName,
  platformObservabilityProfileName,
  platformRouteName,
} from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps, createPlatformTestQueueMessage } from "@kanbien/platform-testing";
import {
  createPlatformRuntimeJobContext,
  createPlatformRuntimeLifecycle,
  createPlatformRuntimeRequestContext,
  mountPlatformRuntimeApps,
} from "../../src/index";

async function main(): Promise<void> {
  const appId = platformAppId("smoke");
  const routeName = platformRouteName("smoke.echo");
  const jobName = platformJobName("smoke.rebuild");
  const healthName = platformHealthName("smoke.readiness");
  const foreignRouteName = platformRouteName("billing.invoice.list");
  const foreignJobName = platformJobName("billing.invoice.export");
  const foreignHealthName = platformHealthName("billing.readiness");
  const observabilityProfileName = platformObservabilityProfileName("smoke.echo.read");
  const capabilityName = platformCapabilityName("smoke.echo.read");

  if (!appId.ok || !routeName.ok || !jobName.ok || !healthName.ok || !foreignRouteName.ok || !foreignJobName.ok || !foreignHealthName.ok || !observabilityProfileName.ok || !capabilityName.ok) {
    throw new Error("Expected valid platform runtime primitives.");
  }

  const permission = "smoke.smoke:read";
  const testObservability = { kind: "opt_out", reason: "non_user_workload_path", justification: "Runtime registry fixture only." } as const;
  const observabilityProfile = {
    name: observabilityProfileName.value,
    capability: capabilityName.value,
    action: "read" as const,
    signals: ["operational_log", "metric", "trace"] as const,
    metricDimensionFieldNames: ["capability", "action", "outcome"] as const,
    nfrObjectives: [{ nfrClass: "interactive_read" as const, measurement: "request_response_latency" as const }],
  };
  const configSchema: ConfigSchema<{ readonly enabled: boolean }> = {
    parse: () => ({ ok: true, value: { enabled: true } }),
  };
  const lifecycleOrder: string[] = [];
  const app = definePlatformApp({
    id: appId.value,
    name: "Smoke",
    lifecycle: {
      beforeStart: () => {
        lifecycleOrder.push("app.beforeStart");
      },
      afterStart: () => {
        lifecycleOrder.push("app.afterStart");
      },
      beforeStop: () => {
        lifecycleOrder.push("app.beforeStop");
      },
      afterStop: () => {
        lifecycleOrder.push("app.afterStop");
      },
    },
    mount(registry) {
      registry.registerPermission({ permission });
      registry.registerObservabilityProfile(observabilityProfile);
      registry.registerRoute({
        name: routeName.value,
        method: "GET",
        path: "/echo",
        auth: { kind: "authenticated", permissions: [permission] },
        observability: { kind: "profile", profile: observabilityProfileName.value },
        handler: { handle: () => ({ status: 200 }) },
      });
      registry.registerJob({
        name: jobName.value,
        messageType: "smoke.rebuild" as QueueMessageType,
        observability: testObservability,
        handler: { handle: () => undefined },
      });
      registry.registerHealthCheck({
        name: healthName.value,
        check: {
          check: () =>
            healthCheckResult({
              name: healthCheckName("smoke.readiness"),
              type: "readiness",
              component: monitoringComponent({ type: "runtime", name: "smoke" }),
              status: "healthy",
              checkedAt: "2026-07-10T00:00:00.000Z" as never,
          }),
        },
      });
      registry.registerConfigSchema(configSchema);
    },
  });

  const mounted = await mountPlatformRuntimeApps({
    apps: [app],
    deps: createPlatformTestMountDeps(),
  });
  equal(mounted.ok, true);
  if (!mounted.ok) {
    throw new Error("Expected runtime app mount to pass.");
  }
  equal(mounted.value.routes.length, 1);
  equal(mounted.value.jobs.length, 1);
  equal(mounted.value.observabilityProfiles.length, 1);
  equal(mounted.value.healthChecks.length, 1);
  equal(mounted.value.configSchemas.length, 1);
  equal(mounted.value.configSchemas[0]?.parse(recordConfigSource({})).ok, true);

  let invalidMountCalls = 0;
  const probe = { id: appId.value, name: "Startup probe", mount() { invalidMountCalls++; } };
  for (const [field, invalid] of [
    ["id", { name: probe.name, mount: probe.mount }],
    ["id", { ...probe, id: null }],
    ["id", { ...probe, id: false }],
    ["id", { ...probe, id: { toString() { throw new Error("Do not coerce an app ID."); } } }],
    ["name", { id: probe.id, mount: probe.mount }],
    ["name", { ...probe, name: 7 }],
    ["name", { ...probe, name: "" }],
    ["name", { ...probe, name: " \t " }],
    ["mount", { id: probe.id, name: probe.name }],
    ["mount", { ...probe, mount: "not callable" }],
  ] as const) {
    const result = await mountPlatformRuntimeApps({ apps: [invalid as never], deps: createPlatformTestMountDeps() });
    if (result.ok) throw new Error(`Expected invalid app ${field} to be rejected before mount.`);
    equal(result.error.code, "PLATFORM_RUNTIME_REGISTRY_INVALID");
    equal(result.error.contractErrors[0]?.code, "PLATFORM_CONTRACT_MALFORMED_APP");
    equal(result.error.contractErrors[0]?.details?.["field"], field);
    equal(invalidMountCalls, 0);
  }

  const invalidMount = await mountPlatformRuntimeApps({
    apps: [
      definePlatformApp({
        id: appId.value,
        name: "Invalid",
        mount(registry) {
          registry.registerRoute({
            name: routeName.value,
            method: "GET",
            path: "/echo",
            auth: { kind: "authenticated", permissions: ["smoke:missing"] },
            observability: testObservability,
            handler: { handle: () => ({ status: 200 }) },
          });
        },
      }),
    ],
    deps: createPlatformTestMountDeps(),
  });
  equal(invalidMount.ok, false);
  if (invalidMount.ok) {
    throw new Error("Expected invalid mount to fail.");
  }
  equal(invalidMount.error.code, "PLATFORM_RUNTIME_REGISTRY_INVALID");
  equal(invalidMount.error.contractErrors.some((error) => error.code === "PLATFORM_CONTRACT_UNKNOWN_PERMISSION"), true);

  const unknownProfileMount = await mountPlatformRuntimeApps({
    apps: [
      definePlatformApp({
        id: appId.value,
        name: "Unknown observability profile",
        mount(registry) {
          registry.registerRoute({
            name: routeName.value,
            method: "GET",
            path: "/unknown-profile",
            auth: { kind: "public" },
            observability: { kind: "profile", profile: observabilityProfileName.value },
            handler: { handle: () => ({ status: 200 }) },
          });
        },
      }),
    ],
    deps: createPlatformTestMountDeps(),
  });
  equal(unknownProfileMount.ok, false);
  if (unknownProfileMount.ok) {
    throw new Error("Expected an unknown observability profile to fail mounting.");
  }
  equal(unknownProfileMount.error.contractErrors.some((error) => error.code === "PLATFORM_CONTRACT_UNKNOWN_OBSERVABILITY_PROFILE"), true);

  const duplicateProfileMount = await mountPlatformRuntimeApps({
    apps: [
      definePlatformApp({
        id: appId.value,
        name: "Duplicate observability profile",
        mount(registry) {
          registry.registerObservabilityProfile(observabilityProfile);
          registry.registerObservabilityProfile(observabilityProfile);
        },
      }),
    ],
    deps: createPlatformTestMountDeps(),
  });
  equal(duplicateProfileMount.ok, false);
  if (duplicateProfileMount.ok) {
    throw new Error("Expected duplicate observability profiles to fail mounting.");
  }
  equal(duplicateProfileMount.error.contractErrors.some((error) => error.code === "PLATFORM_CONTRACT_DUPLICATE_REGISTRATION"), true);

  const namespaceMismatch = await mountPlatformRuntimeApps({
    apps: [
      definePlatformApp({
        id: appId.value,
        name: "Namespace mismatch",
        mount(registry) {
          registry.registerPermission({ permission: "billing.invoice:read" });
          registry.registerRoute({
            name: foreignRouteName.value,
            method: "GET",
            path: "/billing-invoice",
            auth: { kind: "public" },
            observability: testObservability,
            handler: { handle: () => ({ status: 200 }) },
          });
          registry.registerJob({
            name: foreignJobName.value,
            messageType: "billing.invoice.export" as QueueMessageType,
            observability: testObservability,
            handler: { handle: () => undefined },
          });
          registry.registerHealthCheck({
            name: foreignHealthName.value,
            check: { check: () => undefined as never },
          });
        },
      }),
    ],
    deps: createPlatformTestMountDeps(),
  });
  equal(namespaceMismatch.ok, false);
  if (namespaceMismatch.ok) {
    throw new Error("Expected cross-app registrations to fail.");
  }
  const namespaceErrors = namespaceMismatch.error.contractErrors.filter(
    (error) => error.code === "PLATFORM_CONTRACT_NAMESPACE_MISMATCH",
  );
  equal(namespaceErrors.length, 4);
  deepEqual(namespaceErrors.map((error) => error.details?.["kind"]), ["permission", "route", "job", "health"]);
  deepEqual(namespaceErrors.map((error) => error.details?.["appId"]), ["smoke", "smoke", "smoke", "smoke"]);

  const billingAppId = platformAppId("billing");
  const customerServiceAppId = platformAppId("customer-service");
  const billingRouteName = platformRouteName("billing.invoice.list");
  const customerServiceRouteName = platformRouteName("customer-service.case.list");
  if (!billingAppId.ok || !customerServiceAppId.ok || !billingRouteName.ok || !customerServiceRouteName.ok) {
    throw new Error("Expected valid cross-app registry primitives.");
  }
  const crossAppDuplicate = await mountPlatformRuntimeApps({
    apps: [
      definePlatformApp({
        id: billingAppId.value,
        name: "Billing",
        mount(registry) {
          registry.registerRoute({
            name: billingRouteName.value,
            method: "GET",
            path: "/shared",
            auth: { kind: "public" },
            observability: testObservability,
            handler: { handle: () => ({ status: 200 }) },
          });
        },
      }),
      definePlatformApp({
        id: customerServiceAppId.value,
        name: "Customer Service",
        mount(registry) {
          registry.registerRoute({
            name: customerServiceRouteName.value,
            method: "GET",
            path: "/shared",
            auth: { kind: "public" },
            observability: testObservability,
            handler: { handle: () => ({ status: 200 }) },
          });
        },
      }),
    ],
    deps: createPlatformTestMountDeps(),
  });
  equal(crossAppDuplicate.ok, false);
  if (crossAppDuplicate.ok) {
    throw new Error("Expected duplicate route registration across apps to fail.");
  }
  equal(crossAppDuplicate.error.contractErrors.some((error) => error.code === "PLATFORM_CONTRACT_DUPLICATE_REGISTRATION"), true);

  const duplicateApp = await mountPlatformRuntimeApps({
    apps: [app, app],
    deps: createPlatformTestMountDeps(),
  });
  equal(duplicateApp.ok, false);
  if (duplicateApp.ok) {
    throw new Error("Expected duplicate app mount to fail.");
  }
  equal(duplicateApp.error.contractErrors.some((error) => error.code === "PLATFORM_CONTRACT_DUPLICATE_REGISTRATION"), true);

  const requestPrincipal = principal({
    id: principalId("principal-123"),
    type: "user",
    subject: "subject-123",
    claims: { sub: "subject-123", "custom:role": "operator" },
    scopes: ["openid", "platform-smoke/read"],
  });
  const requestContext = createPlatformRuntimeRequestContext({
    requestId: "request-1" as CorrelationId,
    method: "GET",
    path: "/echo",
    principal: requestPrincipal,
    tenant: tenantContext({ tenantId: tenantId("tenant-123") }),
  });
  equal(requestContext.correlationId, "request-1");
  equal(requestContext.now, "2026-07-10T00:00:00.000Z");
  deepEqual(requestContext.principal, requestPrincipal);
  equal(requestContext.tenant?.tenantId, "tenant-123");

  const message = createPlatformTestQueueMessage({
    type: "smoke.rebuild" as QueueMessageType,
    payload: { rebuild: true },
  });
  const jobContext = createPlatformRuntimeJobContext({
    jobName: jobName.value,
    message,
    correlationId: "job-1" as CorrelationId,
    causationId: causationId("queue-message-1"),
  });
  equal(jobContext.message.payload.rebuild, true);
  equal(jobContext.causationId, "queue-message-1");
  equal(jobContext.now, "2026-07-10T00:00:00.000Z");

  const resourceOrder: string[] = [];
  const lifecycle = createPlatformRuntimeLifecycle({
    apps: [app],
    resources: [
      {
        name: "primary",
        start: () => {
          resourceOrder.push("primary.start");
        },
        drain: () => {
          resourceOrder.push("primary.drain");
        },
        close: () => {
          resourceOrder.push("primary.close");
        },
      },
      {
        name: "secondary",
        start: () => {
          resourceOrder.push("secondary.start");
        },
        drain: () => {
          resourceOrder.push("secondary.drain");
        },
        close: () => {
          resourceOrder.push("secondary.close");
        },
      },
    ],
    telemetry: [
      {
        name: "metrics",
        flush: () => {
          resourceOrder.push("telemetry.flush");
        },
      },
    ],
  });
  equal(lifecycle.isReady(), false);
  equal((await lifecycle.start()).ok, true);
  equal(lifecycle.isReady(), true);
  equal(lifecycle.beginDrain().ok, true);
  equal(lifecycle.isReady(), false);
  equal(lifecycle.state(), "stopping");
  const stopped = await lifecycle.shutdown();
  equal(stopped.ok, true);
  equal(lifecycle.isReady(), false);
  equal(lifecycle.state(), "stopped");
  deepEqual(lifecycleOrder, ["app.beforeStart", "app.afterStart", "app.beforeStop", "app.afterStop"]);
  deepEqual(resourceOrder, [
    "primary.start",
    "secondary.start",
    "primary.drain",
    "secondary.drain",
    "secondary.close",
    "primary.close",
    "telemetry.flush",
  ]);
  if (!stopped.ok) {
    throw new Error("Expected shutdown to pass.");
  }
  deepEqual(stopped.value.map((event) => event.phase), [
    "app.beforeStart",
    "resource.start",
    "resource.start",
    "app.afterStart",
    "app.beforeStop",
    "resource.drain",
    "resource.drain",
    "resource.close",
    "resource.close",
    "telemetry.flush",
    "app.afterStop",
  ]);

  const failedLifecycle = createPlatformRuntimeLifecycle({
    apps: [app],
    resources: [
      {
        name: "broken",
        start: () => {
          throw new Error("nope");
        },
      },
    ],
  });
  const failedStart = await failedLifecycle.start();
  equal(failedStart.ok, false);
  if (failedStart.ok) {
    throw new Error("Expected failed lifecycle start.");
  }
  equal(failedStart.error.code, "PLATFORM_RUNTIME_LIFECYCLE_FAILED");
  equal(failedLifecycle.isReady(), false);
}

main()
  .then(() => {
    console.log("platform/runtime runtime test passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
