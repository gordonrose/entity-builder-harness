import { deepEqual, equal } from "node:assert/strict";
import { type ConfigSchema } from "@kanbien/core/config";
import { healthCheckName, healthCheckResult, monitoringComponent } from "@kanbien/core/monitoring";
import type { QueueMessageType } from "@kanbien/core/queues";
import { definePlatformApp, platformAppId, platformCapabilityName, platformHealthName, platformJobName, platformObservabilityProfileName, platformRouteName } from "@kanbien/platform-contracts";
import { createPlatformRuntimeLifecycle } from "../../../src/index";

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
}

main()
  .then(() => {
    console.log("runtime.lifecycle.successfulShutdown.transitionsReadinessAndOrdersPhases passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
