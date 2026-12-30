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
  const result = (status: HealthCheckResult["status"] = "healthy"): HealthCheckResult => healthCheckResult({ name: healthCheckName("fixture.check"), type: "readiness",
    component: monitoringComponent({ type: "runtime", name: "fixture" }), status, checkedAt: isoDateTimeFromDate(clock.now()) });
  const observed = () => logs.filter((log) => log.message === "platform.diagnostic.observed").map((log) => log.fields?.["diagnostic"]);
  const literal = (code: string, detail: unknown) => ({ schema: "core/diagnostic-record/v1", code, definitionVersion: 1, detail });
  const expected = {
    healthy: [],
    degraded: [upstream.value, literal("health.check-not-ready", { index: 0, status: "degraded", phase: "result", effect: "returned-not-ready" })],
    unhealthy: [upstream.value, literal("health.check-not-ready", { index: 0, status: "unhealthy", phase: "result", effect: "returned-not-ready" })],
    throw: [literal("health.check-threw", { index: 0, phase: "invocation", effect: "unknown" }), upstream.value],
    reject: [literal("health.check-rejected", { index: 0, phase: "completion", effect: "unknown" }), upstream.value],
    projection: [upstream.value, literal("health.check-projection-failed", { index: 0, phase: "projection", effect: "output-unhealthy" })],
  };
  const canary = "private-health-canary";
  for (const mode of ["healthy", "degraded", "unhealthy", "throw", "reject", "projection"] as const) {
    logs.length = 0;
    let calls = 0;
    const error = Object.assign(new Error(canary), { diagnosticRecord: upstream.value });
    const summary = await platformReadiness({ clock, lifecycleReady: true, diagnostics, healthChecks: [registration(() => {
      calls++;
      if (mode === "throw") throw error;
      if (mode === "reject") return Promise.reject(error);
      if (mode === "projection") return Object.defineProperty({ ...result(), diagnosticRecord: upstream.value }, "component", { get() { throw new Error(canary); } });
      return { ...result(mode), diagnosticRecord: upstream.value };
    })] });
    equal(calls, 1, `${mode}: check invocation count`);
    equal(summary.status, mode === "healthy" ? "ready" : "not-ready", `${mode}: readiness`);
    deepEqual(observed(), expected[mode], `${mode}: ordered diagnostic records`);
    equal(JSON.stringify(summary).includes("diagnostic"), false, `${mode}: internal diagnostics in response`);
    equal(JSON.stringify(summary).includes(canary), false, `${mode}: private text in response`);
    equal(JSON.stringify(logs).includes(canary), false, `${mode}: private text in logs`);
  }
  console.log("health.diagnostics.dependencyOutcomes.reportsCorrectRecords passed.");
}
void main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
