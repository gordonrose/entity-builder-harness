import { equal } from "node:assert/strict";
import { definePlatformApp, platformAppId, platformCapabilityName, platformObservabilityProfileName } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

async function main(): Promise<void> {
  const appId = platformAppId("smoke");
  const observabilityProfileName = platformObservabilityProfileName("smoke.echo.read");
  const capabilityName = platformCapabilityName("smoke.echo.read");

  if (!appId.ok || !observabilityProfileName.ok || !capabilityName.ok) {
    throw new Error("Expected valid platform runtime primitives.");
  }

  const observabilityProfile = {
    name: observabilityProfileName.value,
    capability: capabilityName.value,
    action: "read" as const,
    signals: ["operational_log", "metric", "trace"] as const,
    metricDimensionFieldNames: ["capability", "action", "outcome"] as const,
    nfrObjectives: [{ nfrClass: "interactive_read" as const, measurement: "request_response_latency" as const }],
  };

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
}

main()
  .then(() => {
    console.log("runtime.mount.duplicateObservabilityProfile.rejectsRegistration passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
