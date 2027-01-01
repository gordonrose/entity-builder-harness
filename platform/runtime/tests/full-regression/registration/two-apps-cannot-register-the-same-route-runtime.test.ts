import { equal } from "node:assert/strict";
import { definePlatformApp, platformAppId, platformRouteName } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

async function main(): Promise<void> {
  const testObservability = { kind: "opt_out", reason: "non_user_workload_path", justification: "Runtime registry fixture only." } as const;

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
}

main()
  .then(() => {
    console.log("runtime.mount.crossAppDuplicateRoute.rejectsRegistration passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
