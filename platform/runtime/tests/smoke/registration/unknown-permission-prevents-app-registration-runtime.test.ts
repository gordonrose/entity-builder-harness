import { equal } from "node:assert/strict";
import { definePlatformApp, platformAppId, platformRouteName } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

async function main(): Promise<void> {
  const appId = platformAppId("smoke");
  const routeName = platformRouteName("smoke.echo");

  if (!appId.ok || !routeName.ok) {
    throw new Error("Expected valid platform runtime primitives.");
  }

  const testObservability = { kind: "opt_out", reason: "non_user_workload_path", justification: "Runtime registry fixture only." } as const;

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
}

main()
  .then(() => {
    console.log("runtime.mount.unknownPermission.rejectsRegistration passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
