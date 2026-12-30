import { deepEqual, equal } from "node:assert/strict";
import { createDiagnosticRecord, defineDiagnostic } from "@kanbien/core/diagnostics";
import type { LogRecord } from "@kanbien/core/logging";
import { healthCheckName, healthCheckResult, monitoringComponent, type HealthCheckResult } from "@kanbien/core/monitoring";
import { fixedClock, isoDateTimeFromDate } from "@kanbien/core/shared";
import { platformHealthName, type PlatformHealthRegistration } from "@kanbien/platform-contracts";
import { createPlatformDiagnosticReporter, createPlatformSafeLogger } from "@kanbien/platform-observability";
import { platformHealthDiagnosticCatalog, platformReadiness } from "../../../src/index";

async function main(): Promise<void> {
  const clock = fixedClock(new Date("2026-10-30T00:00:00.000Z")), logs: LogRecord[] = [];
  const definition = defineDiagnostic({ code: "fixture.check-failed", version: 1,
    classification: { failureKind: "unknown", failureSource: "unknown", severity: "warning", recovery: "manual_investigation" },
    detail: { type: "object", properties: { phase: { type: "enum", values: ["probe"] } } } } as const);
  const upstream = createDiagnosticRecord(definition, { phase: "probe" }); if (!upstream.ok) throw new Error("fixture-invalid");
  const diagnostics = createPlatformDiagnosticReporter({ catalogs: [platformHealthDiagnosticCatalog, { owner: "fixture", definitions: [definition] }], clock,
    logger: createPlatformSafeLogger({ write(record) { logs.push(record); } }) });
  const name = platformHealthName("fixture.check"); if (!name.ok) throw new Error("fixture-invalid");
  const registration = (check: PlatformHealthRegistration["check"]["check"]): PlatformHealthRegistration => ({ name: name.value, check: { check } });
  const result = (status: HealthCheckResult["status"]): HealthCheckResult => healthCheckResult({ name: healthCheckName("fixture.check"), type: "readiness",
    component: monitoringComponent({ type: "runtime", name: "fixture" }), status, checkedAt: isoDateTimeFromDate(clock.now()) });
  const canary = "private-public-health-canary";
  let privateReads = 0;
  const privateMessage = Object.defineProperty({ code: canary }, "defaultMessage", { get() { privateReads++; throw new Error(canary); } });
  const metadata = Object.defineProperties({ dependency: "ready", config: "present", arbitrary: canary,
    nested: { error: Object.assign(new Error(canary), { code: canary, name: canary }) } }, {
    password: { enumerable: true, get() { privateReads++; throw new Error(canary); } },
  });
  for (const [status, message] of [["healthy", "Health check passed."], ["degraded", "Health check is degraded."], ["unhealthy", "Health check failed."]] as const) {
    logs.length = 0; let calls = 0;
    const summary = await platformReadiness({ lifecycleReady: true, clock, diagnostics, healthChecks: [registration(() => {
      calls++; return { ...result(status), durationMs: 3, message: privateMessage as never, metadata: metadata as unknown as NonNullable<HealthCheckResult["metadata"]>, diagnosticRecord: upstream.value };
    })] });
    equal(calls, 1, `${status}: check invocation count`);
    equal(summary.status, status === "healthy" ? "ready" : "not-ready", `${status}: readiness`);
    deepEqual(summary.checks[0], { name: "fixture.check", type: "readiness", component: "fixture", status,
      checkedAt: "2026-10-30T00:00:00.000Z", durationMs: 3, message, metadata: { dependency: "ready", config: "present" } });
    equal(privateReads, 0, `${status}: private message or metadata evaluated`);
    equal(JSON.stringify(summary).includes(canary), false, `${status}: private text in response`);
    equal(JSON.stringify(logs).includes(canary), false, `${status}: private text in logs`);
    const observed = logs.filter((log) => log.message === "platform.diagnostic.observed").map((log) => log.fields?.["diagnostic"]);
    deepEqual(observed, status === "healthy" ? [] : [upstream.value, {
      schema: "core/diagnostic-record/v1", code: "health.check-not-ready", definitionVersion: 1,
      detail: { index: 0, status, phase: "result", effect: "returned-not-ready" },
    }], `${status}: ordered diagnostic records`);
  }
  console.log("health.summary.privateDetails.returnsSafeSummary passed.");
}
void main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
