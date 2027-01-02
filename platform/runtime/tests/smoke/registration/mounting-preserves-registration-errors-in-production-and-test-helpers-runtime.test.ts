import { deepEqual, equal } from "node:assert/strict";
import { mountPlatformRuntimeApps } from "../../../src/index";
import { createPlatformTestMountDeps, mountPlatformAppForTest } from "@kanbien/platform-testing";
import { platformAppId, type PlatformAppRegistry, type PlatformContractError } from "@kanbien/platform-contracts";

const canary = "private-registration-canary@example.invalid";
const requirement = { kind: "opt_out", reason: "non_user_workload_path", justification: "Fixture." };
const baseRoute = { name: "test.route", method: "GET", path: "/example", auth: { kind: "public" }, observability: requirement, handler: { handle() {} } };
function record(error: PlatformContractError, registration: string, field: string, condition: string, phase = "registration"): void {
  equal(error.diagnosticRecord?.code, "platform-contracts.registration-rejected");
  equal(error.diagnosticRecord?.definitionVersion, 1);
  deepEqual(error.diagnosticRecord?.detail, { registration, field, condition, phase, effect: "rejected" });
  equal(JSON.stringify(error.diagnosticRecord).includes(canary), false);
}
function failure(result: { readonly ok: boolean; readonly error?: PlatformContractError }): PlatformContractError {
  equal(result.ok, false); if (!result.error) throw new Error("Expected failure"); return result.error;
}
async function proveMountPreservation(): Promise<void> {
  const id = platformAppId("test"); if (!id.ok) throw new Error("Fixture invalid");
  let captured: PlatformContractError | undefined;
  const app = { id: id.value, name: "Fixture", mount(registry: PlatformAppRegistry) {
    captured = failure(registry.registerRoute({ ...baseRoute, method: "OPTIONS" } as never));
  } };
  const runtime = await mountPlatformRuntimeApps({ apps: [app], deps: createPlatformTestMountDeps() });
  equal(runtime.ok, false); if (runtime.ok) throw new Error("Expected mount failure");
  equal(runtime.error.contractErrors[0], captured);
  record(runtime.error.contractErrors[0]!, "route", "method", "unsupported", "validation");
  const helper = await mountPlatformAppForTest(app);
  equal(helper.ok, false); if (helper.ok) throw new Error("Expected test mount failure");
  equal(helper.error.contractErrors[0], captured);
  record(helper.error.contractErrors[0]!, "route", "method", "unsupported", "validation");
}
proveMountPreservation().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
