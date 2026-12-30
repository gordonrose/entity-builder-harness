import { equal } from "node:assert/strict";
import { healthCheckName, healthCheckResult, monitoringComponent } from "@kanbien/core/monitoring";
import { fixedClock, isoDateTimeFromDate } from "@kanbien/core/shared";
import { platformHealthName } from "@kanbien/platform-contracts";
import { platformReadiness } from "../../../src/index";

async function main(): Promise<void> {
  const clock = fixedClock(new Date("2026-10-30T00:00:00.000Z"));
  const name = platformHealthName("fixture.check"); if (!name.ok) throw new Error("fixture-invalid");
  const result = healthCheckResult({ name: healthCheckName("fixture.check"), type: "readiness", status: "healthy",
    component: monitoringComponent({ type: "runtime", name: "fixture" }), checkedAt: isoDateTimeFromDate(clock.now()) });
  const absent = await platformReadiness({ lifecycleReady: true, clock,
    healthChecks: [{ name: name.value, check: { check: () => result } }] });
  equal(Object.prototype.hasOwnProperty.call(absent.checks[0], "message"), false, "omitted message must remain absent");
  equal(Object.prototype.hasOwnProperty.call(absent.checks[0], "metadata"), false, "omitted metadata must remain absent");
  console.log("health.summary.optionalFieldsAbsent.preservesAbsence passed.");
}
void main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
