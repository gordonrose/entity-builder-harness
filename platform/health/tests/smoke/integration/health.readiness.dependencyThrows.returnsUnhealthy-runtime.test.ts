import { deepEqual, equal } from "node:assert/strict";
import { fixedClock } from "@kanbien/core/shared";
import { platformHealthName } from "@kanbien/platform-contracts";
import { platformReadiness } from "../../../src/index";

async function main(): Promise<void> {
  const healthName = platformHealthName("smoke.readiness");
  if (!healthName.ok) {
    throw new Error("Expected valid health name.");
  }

  const clock = fixedClock(new Date("2026-07-10T00:00:00.000Z"));
  const failed = await platformReadiness({
    lifecycleReady: true,
    healthChecks: [{
      name: healthName.value,
      check: {
        check: () => {
          throw Object.assign(new Error("down"), { token: "secret" });
        },
      },
    }],
    clock,
  });
  equal(failed.status, "not-ready");
  equal(failed.checks[0]?.status, "unhealthy");
  deepEqual(failed.checks[0]?.metadata, { failure: "check-failed" }, "public failure detail must not depend on exception properties");
}

console.log("health.readiness.dependencyThrows.returnsUnhealthy");
main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
