import { deepEqual, equal } from "node:assert/strict";
import { createPlatformRuntimeRegistry } from "../../../src/index";
import { createPlatformTestRegistry } from "@kanbien/platform-testing";
import { platformAppId, platformContractDiagnosticCatalog, type PlatformContractError } from "@kanbien/platform-contracts";

const canary = "private-registration-canary@example.invalid";
const requirement = { kind: "opt_out", reason: "non_user_workload_path", justification: "Fixture." };
const baseRoute = { name: "test.route", method: "GET", path: "/example", auth: { kind: "public" }, observability: requirement, handler: { handle() {} } };
const baseJob = { name: "test.job", messageType: "test.message", observability: requirement, handler: { handle() {} } };
function record(error: PlatformContractError, registration: string, field: string, condition: string, phase = "registration"): void {
  equal(error.diagnosticRecord?.code, "platform-contracts.registration-rejected");
  equal(error.diagnosticRecord?.definitionVersion, 1);
  deepEqual(error.diagnosticRecord?.detail, { registration, field, condition, phase, effect: "rejected" });
  equal(JSON.stringify(error.diagnosticRecord).includes(canary), false);
}
function failure(result: { readonly ok: boolean; readonly error?: PlatformContractError }): PlatformContractError {
  equal(result.ok, false); if (!result.error) throw new Error("Expected failure"); return result.error;
}
for (const create of [createPlatformRuntimeRegistry, createPlatformTestRegistry]) {
  const app = platformAppId("test"); if (!app.ok) throw new Error("Fixture invalid");
  for (const [kind, register] of [
    ["route", () => create().forApp(app.value).registerRoute({ ...baseRoute, name: canary } as never)],
    ["job", () => create().forApp(app.value).registerJob({ ...baseJob, name: canary } as never)],
    ["permission", () => create().forApp(app.value).registerPermission({ permission: canary } as never)],
    ["health", () => create().forApp(app.value).registerHealthCheck({ name: canary } as never)],
    ["observability-profile", () => create().forApp(app.value).registerObservabilityProfile({ name: canary } as never)],
    ["diagnostic-catalog", () => create().forApp(app.value).registerDiagnosticCatalog(platformContractDiagnosticCatalog)],
  ] as const) record(failure(register()), kind, "name", "namespace-mismatch");
}
