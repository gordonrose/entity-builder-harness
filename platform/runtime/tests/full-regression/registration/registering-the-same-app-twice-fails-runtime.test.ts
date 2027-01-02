import { deepEqual, equal } from "node:assert/strict";
import { definePlatformApp, platformAppId } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

async function main(): Promise<void> {
  const appId = platformAppId("smoke");
  if (!appId.ok) throw new Error("Expected a valid app ID.");

  let mountCalls = 0;
  const app = definePlatformApp({
    id: appId.value,
    name: "Smoke",
    mount() { mountCalls++; },
  });

  const duplicateApp = await mountPlatformRuntimeApps({
    apps: [app, app],
    deps: createPlatformTestMountDeps(),
  });
  equal(duplicateApp.ok, false);
  if (duplicateApp.ok) {
    throw new Error("Expected duplicate app mount to fail.");
  }
  equal(duplicateApp.error.code, "PLATFORM_RUNTIME_REGISTRY_INVALID");
  deepEqual(duplicateApp.error.contractErrors.map((error) => ({ code: error.code, details: error.details })), [
    { code: "PLATFORM_CONTRACT_DUPLICATE_REGISTRATION", details: { kind: "app", key: "smoke" } },
  ]);
  equal(mountCalls, 1);
}

main()
  .then(() => {
    console.log("runtime.mount.duplicateApp.rejectsRegistration passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
