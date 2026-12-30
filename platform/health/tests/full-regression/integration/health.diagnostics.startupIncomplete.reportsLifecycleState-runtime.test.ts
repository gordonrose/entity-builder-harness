import { deepEqual, equal } from "node:assert/strict";
import type { LogRecord } from "@kanbien/core/logging";
import { healthCheckName, healthCheckResult, monitoringComponent } from "@kanbien/core/monitoring";
import { fixedClock, isoDateTimeFromDate } from "@kanbien/core/shared";
import { platformHealthName, type PlatformHealthRegistration } from "@kanbien/platform-contracts";
import { createPlatformDiagnosticReporter, createPlatformSafeLogger } from "@kanbien/platform-observability";
import { platformHealthDiagnosticCatalog, platformReadiness } from "../../../src/index";

async function main(): Promise<void> {
  const clock = fixedClock(new Date("2026-10-30T00:00:00.000Z")), logs: LogRecord[] = [];
  const diagnostics = createPlatformDiagnosticReporter({ catalogs: [platformHealthDiagnosticCatalog], clock,
    logger: createPlatformSafeLogger({ write(record) { logs.push(record); } }) });
  const name = platformHealthName("fixture.check"); if (!name.ok) throw new Error("fixture-invalid");
  const healthy: PlatformHealthRegistration = { name: name.value, check: { check: () => healthCheckResult({
    name: healthCheckName("fixture.check"), type: "readiness", status: "healthy",
    component: monitoringComponent({ type: "runtime", name: "fixture" }), checkedAt: isoDateTimeFromDate(clock.now()),
  }) } };
  for (const checks of [[], [healthy]]) {
    logs.length = 0;
    const scenario = checks.length === 0 ? "no checks" : "one healthy check";
    const summary = await platformReadiness({ lifecycleReady: false, clock, diagnostics, healthChecks: checks });
    equal(summary.status, "not-ready", `${scenario}: incomplete startup`);
    const observed = logs.filter((log) => log.message === "platform.diagnostic.observed").map((log) => log.fields?.["diagnostic"]);
    deepEqual(observed, [{ schema: "core/diagnostic-record/v1", code: "health.lifecycle-not-ready", definitionVersion: 1,
      detail: { phase: "aggregation", effect: "output-not-ready" } }], `${scenario}: lifecycle record`);
  }
  console.log("health.diagnostics.startupIncomplete.reportsLifecycleState passed.");
}
void main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
