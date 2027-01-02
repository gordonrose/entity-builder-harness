import { deepEqual, equal } from "node:assert/strict";
import { createPlatformRuntimeRegistry } from "../../../src/index";
import { createPlatformTestRegistry } from "@kanbien/platform-testing";
import { type PlatformContractError } from "@kanbien/platform-contracts";

const canary = "private-registration-canary@example.invalid";
const requirement = { kind: "opt_out", reason: "non_user_workload_path", justification: "Fixture." };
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
  const registry = create();
  equal(registry.registerJob(baseJob as never).ok, true);
  record(failure(registry.registerJob({ ...baseJob, messageType: "test.other" } as never)), "job", "identity", "duplicate-name");
  record(failure(registry.registerJob({ ...baseJob, name: "test.other" } as never)), "job", "identity", "duplicate-message-type");
  record(failure(registry.registerJob(baseJob as never)), "job", "identity", "duplicate-name");
  equal(registry.jobs().length, 1);
}
