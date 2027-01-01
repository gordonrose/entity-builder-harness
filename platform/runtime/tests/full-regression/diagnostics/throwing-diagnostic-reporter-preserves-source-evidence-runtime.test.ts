import { deepEqual, equal } from "node:assert/strict";
import { createDiagnosticRecord, defineDiagnostic, type DiagnosticRecord } from "@kanbien/core/diagnostics";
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
  const upstream = defineDiagnostic({ code: "fixture.failure", version: 1,
    classification: { failureKind: "unknown", failureSource: "unknown", severity: "error", recovery: "manual_investigation" }, detail: { type: "object", properties: {} } });
  const checked = createDiagnosticRecord(upstream, {}); if (!checked.ok) throw new Error("Fixture record invalid");
  const source = { diagnosticRecord: checked.value, relatedDiagnosticRecords: Array.from({ length: 8 }, () => checked.value) };
  const all: DiagnosticRecord[] = [];
  controller = createPlatformRuntimeLifecycle({ apps: [app({ beforeStart() { throw source; } })], diagnosticDefinitions: [upstream], onDiagnostic(r) { all.push(r); throw cause; } });
  error = failed(await controller.start()); equal(error.cause, source); equal(error.diagnosticRecord?.code, "fixture.failure"); equal(error.relatedDiagnosticRecords?.length, 8); equal(all.length, 10);
  detail(all[0], base);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
