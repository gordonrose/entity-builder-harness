import { deepEqual, equal } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { platformAppId, type PlatformApp } from "@kanbien/platform-contracts";
import { createPlatformRuntimeLifecycle, type PlatformRuntimeError } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";
const id = platformAppId("fixture"); if (!id.ok) throw new Error("Fixture invalid");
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
  const invalidDateSeen: DiagnosticRecord[] = [];
  controller = createPlatformRuntimeLifecycle({ apps: [app({ beforeStart() {} })], clock: { now: () => new Date(NaN) }, onDiagnostic(r) { invalidDateSeen.push(r); } });
  error = failed(await controller.start());
  equal(error.diagnosticRecord?.code, "core.shared.date-normalization-threw");
  detail(invalidDateSeen[0], { ...base, boundary: "event-normalization", effect: "step-completed-event-unrecorded" });
  equal(invalidDateSeen.length, 2);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
