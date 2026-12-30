import { deepEqual } from "node:assert/strict";
import { healthCheckName, healthCheckResult, monitoringComponent, type HealthCheckResult } from "@kanbien/core/monitoring";
import { fixedClock, isoDateTimeFromDate } from "@kanbien/core/shared";
import { platformHealthName } from "@kanbien/platform-contracts";
import { platformReadiness } from "../../../src/index";

async function main(): Promise<void> {
  const clock = fixedClock(new Date("2026-10-30T00:00:00.000Z"));
  const name = platformHealthName("fixture.check"); if (!name.ok) throw new Error("fixture-invalid");
  const result = healthCheckResult({ name: healthCheckName("fixture.check"), type: "readiness", status: "healthy",
    component: monitoringComponent({ type: "runtime", name: "fixture" }), checkedAt: isoDateTimeFromDate(clock.now()) });
  const project = async (metadata: NonNullable<HealthCheckResult["metadata"]>) => {
    const summary = await platformReadiness({ lifecycleReady: true, clock,
      healthChecks: [{ name: name.value, check: { check: () => ({ ...result, metadata }) } }] });
    return summary.checks[0]?.metadata;
  };
  const canary = "private-public-health-canary";
  for (const dependency of ["ready", "not-ready", "unknown", canary]) {
    deepEqual(await project({ dependency }), dependency === canary ? {} : { dependency }, `dependency: ${dependency}`);
  }
  for (const config of ["missing", "present", canary]) {
    deepEqual(await project({ config }), config === canary ? {} : { config }, `config: ${config}`);
  }
  console.log("health.metadata.suppliedValues.keepsApprovedValues passed.");
}
void main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
