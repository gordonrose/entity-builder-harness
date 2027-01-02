import { deepEqual, equal } from "node:assert/strict";
import { platformAppId, type PlatformApp } from "@kanbien/platform-contracts";
import { createPlatformRuntimeLifecycle, type PlatformRuntimeError } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";
const cause = new Error(secret);
const id = platformAppId("fixture"); if (!id.ok) throw new Error("Fixture invalid");
const app = (lifecycle: PlatformApp["lifecycle"] = {}): PlatformApp => ({ id: id.value, name: secret, mount() {}, lifecycle });
function failed(result: { readonly ok: boolean; readonly error?: PlatformRuntimeError }): PlatformRuntimeError {
  equal(result.ok, false); if (!result.error) throw new Error("Expected failure"); return result.error;
}
async function main(): Promise<void> {
  const controller = createPlatformRuntimeLifecycle({ apps: [app({ beforeStart() { throw cause; } })] });
  // Establish the failed state; startup failure assertions live in throwing-startup-hook-preserves-cause-and-reports-boundary.
  await controller.start();
  const stateError = failed(await controller.start());
  equal(stateError.diagnosticRecord?.code, "platform-runtime.state-rejected"); equal(stateError.diagnosticRecord?.definitionVersion, 1);
  deepEqual(stateError.diagnosticRecord?.detail, { operation: "start", state: "failed", effect: "state-unchanged" });
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
