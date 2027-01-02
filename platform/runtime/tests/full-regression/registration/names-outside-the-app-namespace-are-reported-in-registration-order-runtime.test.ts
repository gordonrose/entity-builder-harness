import { deepEqual, equal } from "node:assert/strict";
import type { QueueMessageType } from "@kanbien/core/queues";
import { definePlatformApp, platformAppId, platformHealthName, platformJobName, platformRouteName } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

async function main(): Promise<void> {
  const appId = platformAppId("smoke");
  const foreignRouteName = platformRouteName("billing.invoice.list");
  const foreignJobName = platformJobName("billing.invoice.export");
  const foreignHealthName = platformHealthName("billing.readiness");

  if (!appId.ok || !foreignRouteName.ok || !foreignJobName.ok || !foreignHealthName.ok) {
    throw new Error("Expected valid platform runtime primitives.");
  }

  const testObservability = { kind: "opt_out", reason: "non_user_workload_path", justification: "Runtime registry fixture only." } as const;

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
}

main()
  .then(() => {
    console.log("Names outside the app namespace are reported in registration order passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
