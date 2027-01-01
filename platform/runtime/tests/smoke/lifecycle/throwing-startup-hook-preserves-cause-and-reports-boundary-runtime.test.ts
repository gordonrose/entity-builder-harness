import { deepEqual, equal } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { platformAppId, type PlatformApp } from "@kanbien/platform-contracts";
import { createPlatformRuntimeLifecycle, type PlatformRuntimeError } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";
const cause = new Error(secret);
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
  const seen: DiagnosticRecord[] = [];
  controller = createPlatformRuntimeLifecycle({ apps: [app({ beforeStart() { throw cause; } })], onDiagnostic(record) { seen.push(record); } });
  error = failed(await controller.start());
  equal(error.code, "PLATFORM_RUNTIME_LIFECYCLE_FAILED"); equal(error.defaultMessage, "Runtime startup lifecycle failed.");
  deepEqual(error.details, { state: "starting" }); equal(error.cause, cause); equal(controller.state(), "failed");
  detail(error.diagnosticRecord, base); equal(seen.length, 1);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
