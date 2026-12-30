import { deepEqual, equal } from "node:assert/strict";
import { healthCheckName, healthCheckResult, monitoringComponent } from "@kanbien/core/monitoring";
import { fixedClock, isoDateTimeFromDate } from "@kanbien/core/shared";
import { platformHealthName } from "@kanbien/platform-contracts";
import { platformReadiness } from "../../../src/index";

async function main(): Promise<void> {
  const clock = fixedClock(new Date("2026-10-30T00:00:00.000Z"));
  const name = platformHealthName("fixture.check"); if (!name.ok) throw new Error("fixture-invalid");
  const result = healthCheckResult({ name: healthCheckName("fixture.check"), type: "readiness", status: "healthy",
    component: monitoringComponent({ type: "runtime", name: "fixture" }), checkedAt: isoDateTimeFromDate(clock.now()) });
  const canary = "private-public-health-canary";
  let reads = 0, enumerations = 0, conversions = 0;
  const privateGetter = () => { reads++; throw new Error(canary); };
  const inherited = Object.create({ dependency: "ready" }) as Record<string, never>;
  const accessor = Object.defineProperty({}, "dependency", { enumerable: true, get: privateGetter });
  const coercible = { toString() { conversions++; throw new Error(canary); } };
  const uninspectable = new Proxy({}, {
    getOwnPropertyDescriptor() { throw new Error(canary); },
    ownKeys() { enumerations++; throw new Error(canary); },
  });
  const unknown = Object.defineProperty({ arbitrary: canary }, "password", { enumerable: true, get: privateGetter });
  for (const [scenario, value] of [["inherited", inherited], ["accessor", accessor], ["coercible", { dependency: coercible }],
    ["uninspectable", uninspectable], ["unknown keys", unknown]] as const) {
    const summary = await platformReadiness({ lifecycleReady: true, clock,
      healthChecks: [{ name: name.value, check: { check: () => ({ ...result, metadata: value as never }) } }] });
    equal(summary.status, "ready", `${scenario}: readiness`);
    deepEqual(summary.checks[0]?.metadata, {}, `${scenario}: withheld metadata`);
    equal(reads, 0, `${scenario}: private getter evaluated`);
    equal(enumerations, 0, `${scenario}: metadata enumerated`);
    equal(conversions, 0, `${scenario}: private value converted`);
  }
  console.log("health.metadata.unsafeValues.ignoresWithoutEvaluation passed.");
}
void main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
