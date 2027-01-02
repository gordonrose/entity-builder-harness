import { definePlatformApp, platformAppId } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps, type PlatformRuntimeMountResult } from "../../../src/index";

const appId = platformAppId("smoke");
if (!appId.ok) throw new Error("Expected a valid app ID.");
const app = definePlatformApp({
  id: appId.value,
  name: "Smoke",
  mount: () => undefined,
});

const mounted: Promise<import("@kanbien/core/shared").Result<PlatformRuntimeMountResult, unknown>> = mountPlatformRuntimeApps({
  apps: [app],
  deps: createPlatformTestMountDeps(),
});
void mounted;
