import { equal } from "node:assert/strict";
import { definePlatformApp, platformAppId, platformObservabilityProfileName, platformRouteName } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

async function main(): Promise<void> {
  const appId = platformAppId("smoke");
  const routeName = platformRouteName("smoke.echo");
  const observabilityProfileName = platformObservabilityProfileName("smoke.echo.read");

  if (!appId.ok || !routeName.ok || !observabilityProfileName.ok) {
    throw new Error("Expected valid platform runtime primitives.");
  }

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
}

main()
  .then(() => {
    console.log("runtime.mount.unknownObservabilityProfile.rejectsRegistration passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
