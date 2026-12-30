import { deepEqual, equal } from "node:assert/strict";
import { healthCheckName, healthCheckResult, monitoringComponent, type HealthCheckResult } from "@kanbien/core/monitoring";
import { fixedClock, isoDateTimeFromDate } from "@kanbien/core/shared";
import { platformHealthName, type PlatformHealthRegistration } from "@kanbien/platform-contracts";
import { createPlatformDiagnosticReporter, createPlatformSafeLogger } from "@kanbien/platform-observability";
import { platformHealthDiagnosticCatalog, platformReadiness } from "../../../src/index";

async function main(): Promise<void> {
  const clock = fixedClock(new Date("2026-10-30T00:00:00.000Z"));
  const diagnostics = createPlatformDiagnosticReporter({ catalogs: [platformHealthDiagnosticCatalog], clock,
    logger: createPlatformSafeLogger({ write() {} }) });
  const name = platformHealthName("fixture.check"); if (!name.ok) throw new Error("fixture-invalid");
  const registration = (check: PlatformHealthRegistration["check"]["check"]): PlatformHealthRegistration => ({ name: name.value, check: { check } });
  const result = (): HealthCheckResult => healthCheckResult({ name: healthCheckName("fixture.check"), type: "readiness",
    component: monitoringComponent({ type: "runtime", name: "fixture" }), status: "healthy", checkedAt: isoDateTimeFromDate(clock.now()) });

  const order: number[] = [];
  let complete!: (value: HealthCheckResult) => void;
  const pending = new Promise<HealthCheckResult>((resolve) => { complete = resolve; });
  const aggregate = platformReadiness({
    lifecycleReady: true, clock, diagnostics,
    healthChecks: [
      registration(() => { order.push(0); return pending; }),
      registration(() => { order.push(1); return result(); }),
    ],
  });
  deepEqual(order, [0, 1]);
  let settled = false;
  void aggregate.then(() => { settled = true; });
  await Promise.resolve();
  equal(settled, false, "health retains its existing wait policy without adding deadlines");
  complete(result());
  equal((await aggregate).status, "ready");
  deepEqual(order, [0, 1]);
  console.log("health.readiness.pendingCheck.waitsForCompletion passed.");
}

void main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
