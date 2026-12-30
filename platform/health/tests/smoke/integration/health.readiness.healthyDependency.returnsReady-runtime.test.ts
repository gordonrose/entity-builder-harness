import { deepEqual, equal } from "node:assert/strict";
import { healthCheckName, healthCheckResult, monitoringComponent } from "@kanbien/core/monitoring";
import { fixedClock, isoDateTimeFromDate } from "@kanbien/core/shared";
import type { PlatformHealthRegistration } from "@kanbien/platform-contracts";
import { platformHealthName } from "@kanbien/platform-contracts";
import { platformHealthHttpStatus, platformReadiness } from "../../../src/index";

async function main(): Promise<void> {
  const healthName = platformHealthName("smoke.readiness");
  if (!healthName.ok) {
    throw new Error("Expected valid health name.");
  }

  const clock = fixedClock(new Date("2026-07-10T00:00:00.000Z"));
  const check: PlatformHealthRegistration = {
    name: healthName.value,
    check: {
      check: () => healthCheckResult({
        name: healthCheckName("smoke.readiness"),
        type: "readiness",
        component: monitoringComponent({ type: "runtime", name: "platform" }),
        status: "healthy",
        checkedAt: isoDateTimeFromDate(clock.now()),
        metadata: { secret: "do-not-leak", dependency: "ready" },
      }),
    },
  };

  const ready = await platformReadiness({
    lifecycleReady: true,
    healthChecks: [check],
    clock,
  });
  equal(ready.status, "ready");
  equal(platformHealthHttpStatus(ready.status), 200);
  deepEqual(ready.checks[0]?.metadata, { dependency: "ready" });
}

console.log("health.readiness.healthyDependency.returnsReady");
main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
