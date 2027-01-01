import { equal } from "node:assert/strict";
import { recordConfigSource, type ConfigSchema } from "@kanbien/core/config";
import { healthCheckName, healthCheckResult, monitoringComponent } from "@kanbien/core/monitoring";
import type { QueueMessageType } from "@kanbien/core/queues";
import { definePlatformApp, platformAppId, platformCapabilityName, platformHealthName, platformJobName, platformObservabilityProfileName, platformRouteName } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

async function main(): Promise<void> {
  const appId = platformAppId("smoke");
  const routeName = platformRouteName("smoke.echo");
  const jobName = platformJobName("smoke.rebuild");
  const healthName = platformHealthName("smoke.readiness");
  const observabilityProfileName = platformObservabilityProfileName("smoke.echo.read");
  const capabilityName = platformCapabilityName("smoke.echo.read");

  if (!appId.ok || !routeName.ok || !jobName.ok || !healthName.ok || !observabilityProfileName.ok || !capabilityName.ok) {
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
}

main()
  .then(() => {
    console.log("runtime.mount.validApp.retainsRegistrations passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
