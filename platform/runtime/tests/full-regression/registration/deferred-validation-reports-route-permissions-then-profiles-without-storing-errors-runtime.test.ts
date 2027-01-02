import { deepEqual, equal } from "node:assert/strict";
import { createPlatformRuntimeRegistry } from "../../../src/index";
import { createPlatformTestRegistry } from "@kanbien/platform-testing";
import { type PlatformContractError } from "@kanbien/platform-contracts";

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
for (const create of [createPlatformRuntimeRegistry, createPlatformTestRegistry]) {
  const registry = create();
  equal(registry.registerRoute({ ...baseRoute, auth: { kind: "authenticated", permissions: ["test:read", "test:write"] } } as never).ok, true);
  equal(registry.registerJob({ ...baseJob, observability: { kind: "profile", profile: "test.missing" } } as never).ok, true);
  equal(registry.registerRoute({ ...baseRoute, name: "test.second", path: "/second", observability: { kind: "profile", profile: "test.missing" } } as never).ok, true);
  const errors = registry.validate();
  equal(errors.length, 4);
  record(errors[0]!, "route", "permission", "undeclared-permission", "resolution");
  record(errors[1]!, "route", "permission", "undeclared-permission", "resolution");
  record(errors[2]!, "route", "observability", "undeclared-profile", "resolution");
  record(errors[3]!, "job", "observability", "undeclared-profile", "resolution");
  equal(registry.errors().length, 0, "Deferred failures do not become registration mutations");
}
