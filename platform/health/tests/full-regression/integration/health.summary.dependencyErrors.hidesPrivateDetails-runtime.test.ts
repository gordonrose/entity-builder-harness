import { deepEqual, equal } from "node:assert/strict";
import { createDiagnosticRecord, defineDiagnostic } from "@kanbien/core/diagnostics";
import type { LogRecord } from "@kanbien/core/logging";
import { fixedClock } from "@kanbien/core/shared";
import { platformHealthName, type PlatformHealthRegistration } from "@kanbien/platform-contracts";
import { createPlatformDiagnosticReporter, createPlatformSafeLogger } from "@kanbien/platform-observability";
import { platformHealthDiagnosticCatalog, platformReadiness } from "../../../src/index";

async function main(): Promise<void> {
  const checkedAt = "2026-10-30T00:00:00.000Z";
  const clock = fixedClock(new Date(checkedAt)), logs: LogRecord[] = [];
  const definition = defineDiagnostic({ code: "fixture.check-failed", version: 1,
    classification: { failureKind: "unknown", failureSource: "unknown", severity: "warning", recovery: "manual_investigation" },
    detail: { type: "object", properties: { phase: { type: "enum", values: ["probe"] } } } } as const);
  const upstream = createDiagnosticRecord(definition, { phase: "probe" }); if (!upstream.ok) throw new Error("fixture-invalid");
  const diagnostics = createPlatformDiagnosticReporter({ catalogs: [platformHealthDiagnosticCatalog, { owner: "fixture", definitions: [definition] }], clock,
    logger: createPlatformSafeLogger({ write(record) { logs.push(record); } }) });
  const name = platformHealthName("fixture.check"); if (!name.ok) throw new Error("fixture-invalid");
  const registration = (check: PlatformHealthRegistration["check"]["check"]): PlatformHealthRegistration => ({ name: name.value, check: { check } });
  const canary = "private-public-health-canary";
  for (const [mode, code, phase] of [["throw", "health.check-threw", "invocation"], ["reject", "health.check-rejected", "completion"]] as const) {
    logs.length = 0;
    const error = Object.assign(new Error(canary), { name: canary, code: canary, diagnosticRecord: upstream.value });
    const summary = await platformReadiness({ lifecycleReady: true, clock, diagnostics, healthChecks: [registration(() => {
      if (mode === "reject") return Promise.reject(error);
      throw error;
    })] });
    deepEqual(summary, { status: "not-ready", checkedAt, checks: [{
      name: "fixture.check", type: "readiness", component: "runtime", status: "unhealthy", checkedAt,
      message: "Health check failed.", metadata: { failure: "check-failed" },
    }] }, `${mode}: exact public failure summary`);
    equal(JSON.stringify(summary).includes(canary), false, `${mode}: private text in response`);
    equal(JSON.stringify(logs).includes(canary), false, `${mode}: private text in logs`);
    const observed = logs.filter((log) => log.message === "platform.diagnostic.observed").map((log) => log.fields?.["diagnostic"]);
    deepEqual(observed, [{ schema: "core/diagnostic-record/v1", code, definitionVersion: 1,
      detail: { index: 0, phase, effect: "unknown" } }, upstream.value], `${mode}: ordered diagnostic records`);
  }
  console.log("health.summary.dependencyErrors.hidesPrivateDetails passed.");
}
void main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
