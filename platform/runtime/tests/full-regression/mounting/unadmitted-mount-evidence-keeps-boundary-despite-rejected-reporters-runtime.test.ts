import { deepEqual, equal } from "node:assert/strict";
import { createDiagnosticRecord, defineDiagnostic, type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { platformAppId } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

const secret = "private-mount-canary@example.invalid";
const cause = new Error(secret);
const checkedId = platformAppId("fixture"); if (!checkedId.ok) throw new Error("Fixture invalid");
const id = checkedId.value;
function detail(record: DiagnosticRecord | undefined, phase: string, boundary: string, effect: string, ordinal?: number): void {
  equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, { operation: "mount", phase, subject: phase === "registry-construction" || phase === "registry-validation" || phase === "mount-projection" ? "runtime" : "app", boundary, effect, ...(ordinal === undefined ? {} : { ordinal }) });
  equal(JSON.stringify(record).includes(secret), false);
}
async function main(): Promise<void> {
  const definition = defineDiagnostic({ code: "fixture.mount-failure", version: 1,
    classification: { failureKind: "unknown", failureSource: "unknown", severity: "error", recovery: "manual_investigation" }, detail: { type: "object", properties: {} } });
  const checked = createDiagnosticRecord(definition, {}); if (!checked.ok) throw new Error("Fixture invalid");
  // Invalid/unselected/accessor evidence never gains admission merely because mounting failed.
  for (const [upstream, inaccessible] of [[{ diagnosticRecord: { ...checked.value, definitionVersion: 2 } }, false], [{ diagnosticRecord: checked.value }, false], [{ get diagnosticRecord(): never { throw new Error("No getter"); } }, true]] as const) {
    const emitted: DiagnosticRecord[] = [];
    const result = await mountPlatformRuntimeApps({ apps: [{ id, name: secret, mount() { throw upstream; } }], deps: createPlatformTestMountDeps(), onDiagnostic(r) { emitted.push(r); return Promise.reject(cause); } });
    equal(result.ok, false); if (result.ok) throw new Error("Expected failure"); equal(result.error.cause, upstream);
    equal(result.error.diagnosticRecord?.code, "platform-runtime.boundary-failed"); equal(emitted.length, inaccessible ? 2 : 1);
    detail(result.error.diagnosticRecord, "app-mount", "invocation", "step-completion-unobserved", 0);
    if (inaccessible) deepEqual(emitted[1], { schema: "core/diagnostic-record/v1", code: "core.diagnostics.processing-failed", definitionVersion: 1, detail: { reason: "evidence-inaccessible" } });
  }
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
