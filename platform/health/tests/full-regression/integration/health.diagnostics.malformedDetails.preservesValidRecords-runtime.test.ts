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
  const literal = (code: string, detail: unknown) => ({ schema: "core/diagnostic-record/v1", code, definitionVersion: 1, detail });
  const canary = "private-health-canary";
  let getters = 0;
  const withGetter = Object.defineProperty(result("unhealthy"), "diagnosticRecord", { get() { getters++; throw new Error(canary); } });
  const malformed = { ...result("degraded"), diagnosticRecord: { ...upstream.value, detail: { private: canary } }, relatedDiagnosticRecords: [upstream.value] };
  const safe = await platformReadiness({ lifecycleReady: true, clock, diagnostics, healthChecks: [registration(() => withGetter), registration(() => malformed)] });
  equal(getters, 0, "unsafe diagnostic getter must not be evaluated");
  deepEqual(safe.checks.map((check) => check.status), ["unhealthy", "degraded"]);
  const observed = logs.filter((log) => log.message === "platform.diagnostic.observed").map((log) => log.fields?.["diagnostic"]);
  deepEqual(observed, [
    literal("health.check-not-ready", { index: 0, status: "unhealthy", phase: "result", effect: "returned-not-ready" }),
    upstream.value,
    literal("health.check-not-ready", { index: 1, status: "degraded", phase: "result", effect: "returned-not-ready" }),
  ]);
  equal(JSON.stringify(logs).includes(canary), false, "malformed private diagnostic detail in logs");
  console.log("health.diagnostics.malformedDetails.preservesValidRecords passed.");
}
void main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
