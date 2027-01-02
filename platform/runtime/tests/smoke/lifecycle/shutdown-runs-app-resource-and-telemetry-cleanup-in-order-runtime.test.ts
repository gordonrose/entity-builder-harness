import { deepEqual, equal } from "node:assert/strict";
import { definePlatformApp, platformAppId } from "@kanbien/platform-contracts";
import { createPlatformRuntimeLifecycle } from "../../../src/index";

async function main(): Promise<void> {
  const appId = platformAppId("smoke");
  if (!appId.ok) throw new Error("Expected a valid app ID.");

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
    mount() {},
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
  equal((await lifecycle.start()).ok, true);
  equal(lifecycle.beginDrain().ok, true);
  const stopped = await lifecycle.shutdown();
  equal(stopped.ok, true);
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
    console.log("Shutdown runs app resource and telemetry cleanup in order passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
