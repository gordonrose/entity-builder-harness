import { deepEqual, equal } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { platformAppId, type PlatformApp } from "@kanbien/platform-contracts";
import { createPlatformRuntimeLifecycle, type PlatformRuntimeError } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";
const cause = new Error(secret);
const id = platformAppId("fixture"); if (!id.ok) throw new Error("Fixture invalid");
const appId = id.value;
const app = (lifecycle: PlatformApp["lifecycle"] = {}): PlatformApp => ({ id: id.value, name: secret, mount() {}, lifecycle });
function failed(result: { readonly ok: boolean; readonly error?: PlatformRuntimeError }): PlatformRuntimeError {
  equal(result.ok, false); if (!result.error) throw new Error("Expected failure"); return result.error;
}
function detail(record: DiagnosticRecord | undefined, expected: Record<string, unknown>): void {
  equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, expected);
  equal(JSON.stringify(record).includes(secret), false);
}
const base = { operation: "start", phase: "app.beforeStart", subject: "app", boundary: "invocation", effect: "step-completion-unobserved", ordinal: 0 };

async function main(): Promise<void> {
  let error: PlatformRuntimeError;
  let controller: ReturnType<typeof createPlatformRuntimeLifecycle>;
  // The existing guard and argument expressions read lifecycle/hook twice, then fail before invocation.
  let lifeReads = 0, hookReads = 0, idReads = 0, effects = 0;
  const hooks = { get beforeStart() { if (++hookReads === 2) throw cause; return () => { effects++; }; } };
  const observed = { ...app(), get id() { idReads++; return appId; }, get lifecycle() { lifeReads++; return hooks; } };
  controller = createPlatformRuntimeLifecycle({ apps: [observed] });
  error = failed(await controller.start());
  deepEqual([lifeReads, hookReads, idReads, effects], [2, 2, 1, 0]);
  detail(error.diagnosticRecord, { ...base, boundary: "selection", effect: "step-not-invoked" });
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
