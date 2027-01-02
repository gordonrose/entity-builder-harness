import { deepEqual, equal } from "node:assert/strict";
import { createPlatformRuntimeRegistry } from "../../../src/index";
import { createPlatformTestRegistry } from "@kanbien/platform-testing";
import { type PlatformContractError } from "@kanbien/platform-contracts";

const canary = "private-registration-canary@example.invalid";
const requirement = { kind: "opt_out", reason: "non_user_workload_path", justification: "Fixture." };
const baseRoute = { name: "test.route", method: "GET", path: "/example", auth: { kind: "public" }, observability: requirement, handler: { handle() {} } };
function record(error: PlatformContractError, registration: string, field: string, condition: string, phase = "registration"): void {
  equal(error.diagnosticRecord?.code, "platform-contracts.registration-rejected");
  equal(error.diagnosticRecord?.definitionVersion, 1);
  deepEqual(error.diagnosticRecord?.detail, { registration, field, condition, phase, effect: "rejected" });
  equal(JSON.stringify(error.diagnosticRecord).includes(canary), false);
}
// Existing test-helper resolution policy omits resourceAuthorization references.
const resourceRoute = { ...baseRoute, auth: { kind: "authenticated" }, resourceAuthorization: { permission: "test:resource", resolve() {} } };
const production = createPlatformRuntimeRegistry();
const testing = createPlatformTestRegistry();
equal(production.registerRoute(resourceRoute as never).ok, true);
equal(testing.registerRoute(resourceRoute as never).ok, true);
record(production.validate()[0]!, "route", "resourceAuthorization.permission", "undeclared-permission", "resolution");
equal(testing.validate().length, 0);
