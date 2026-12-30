import { equal } from "node:assert/strict";
import { defineDiagnostic } from "@kanbien/core/diagnostics";
import { fixedClock } from "@kanbien/core/shared";
import { platformHealthName, type PlatformDiagnosticReporter, type PlatformHealthRegistration } from "@kanbien/platform-contracts";
import { createPlatformDiagnosticReporter } from "@kanbien/platform-observability";
import { platformReadiness } from "../../../src/index";

async function main(): Promise<void> {
  const clock = fixedClock(new Date("2026-10-30T00:00:00.000Z"));
  const definition = defineDiagnostic({ code: "fixture.check-failed", version: 1,
    classification: { failureKind: "unknown", failureSource: "unknown", severity: "warning", recovery: "manual_investigation" },
    detail: { type: "object", properties: { phase: { type: "enum", values: ["probe"] } } } } as const);
  const name = platformHealthName("fixture.check"); if (!name.ok) throw new Error("fixture-invalid");
  const registration = (check: PlatformHealthRegistration["check"]["check"]): PlatformHealthRegistration => ({ name: name.value, check: { check } });
  const canary = "private-health-canary";
  const withoutCatalog = createPlatformDiagnosticReporter({ catalogs: [{ owner: "fixture", definitions: [definition] }],
    logger: { write() { throw new Error(canary); } }, clock });
  const throwing = { report() { throw new Error(canary); } } as PlatformDiagnosticReporter;
  for (const [scenario, reporter] of [
    ["reporter omitted", undefined],
    ["missing Health catalog and failing logger", withoutCatalog],
    ["throwing reporter", throwing],
  ] as const) {
    let calls = 0;
    const summary = await platformReadiness({ lifecycleReady: true, clock, ...(reporter === undefined ? {} : { diagnostics: reporter }),
      healthChecks: [registration(() => { calls++; throw new Error(canary); })] });
    equal(summary.status, "not-ready", `${scenario}: readiness`);
    equal(calls, 1, `${scenario}: check invocation count`);
  }
  console.log("health.diagnostics.reporterFails.preservesHealthResult passed.");
}
void main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
