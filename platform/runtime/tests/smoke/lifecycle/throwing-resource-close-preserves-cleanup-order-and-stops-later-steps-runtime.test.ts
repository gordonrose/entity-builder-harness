import { deepEqual, equal } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { createPlatformRuntimeLifecycle, type PlatformRuntimeError } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";
const cause = new Error(secret);
function failed(result: { readonly ok: boolean; readonly error?: PlatformRuntimeError }): PlatformRuntimeError {
  equal(result.ok, false); if (!result.error) throw new Error("Expected failure"); return result.error;
}
function detail(record: DiagnosticRecord | undefined, expected: Record<string, unknown>): void {
  equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, expected);
  equal(JSON.stringify(record).includes(secret), false);
}

async function main(): Promise<void> {
  let error: PlatformRuntimeError;
  let controller: ReturnType<typeof createPlatformRuntimeLifecycle>;
  let order = "";
  controller = createPlatformRuntimeLifecycle({ apps: [], resources: [
    { name: "first", drain() { order += "d1"; }, close() { order += "c1"; } },
    { name: "second", drain() { order += "d2"; }, close() { order += "c2"; throw cause; } },
  ], telemetry: [{ name: secret, flush() { order += "flush"; } }] });
  await controller.start(); error = failed(await controller.shutdown()); equal(order, "d1d2c2");
  detail(error.diagnosticRecord, { operation: "shutdown", phase: "resource.close", subject: "resource", boundary: "invocation", effect: "step-completion-unobserved", ordinal: 0 });
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
