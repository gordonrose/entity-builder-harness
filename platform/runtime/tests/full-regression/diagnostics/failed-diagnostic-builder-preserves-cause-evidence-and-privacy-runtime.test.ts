import { deepEqual, equal, throws } from "node:assert/strict";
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

async function main(): Promise<void> {
  const upstream = defineDiagnostic({ code: "fixture.failure", version: 1,
    classification: { failureKind: "unknown", failureSource: "unknown", severity: "error", recovery: "manual_investigation" }, detail: { type: "object", properties: {} } });
  const checked = createDiagnosticRecord(upstream, {}); if (!checked.ok) throw new Error("Fixture record invalid");
  const source = { diagnosticRecord: checked.value, relatedDiagnosticRecords: Array.from({ length: 8 }, () => checked.value) };
  // A failure in diagnostic construction cannot replace the lifecycle cause or
  // hide independently valid source evidence. The call still runs exactly once.
  const builderModule = require("../../../../../packages/core/src/diagnostics/record") as { createDiagnosticRecord: typeof createDiagnosticRecord };
  const originalBuilder = builderModule.createDiagnosticRecord;
  for (const mode of ["throws", "rejected", "malformed"] as const) {
    const reports: DiagnosticRecord[] = [];
    const contexts: unknown[] = [];
    let invoked = 0;
    builderModule.createDiagnosticRecord = ((definition: typeof upstream, detail: never) => {
      if (!definition.code.startsWith("platform-runtime.")) return originalBuilder(definition, detail);
      if (mode === "throws") throw cause;
      if (mode === "rejected") return { ok: false, error: {} };
      return { ok: true, value: { schema: "core/diagnostic-record/v1", code: definition.code, definitionVersion: definition.version, detail: { private: secret } } };
    }) as typeof createDiagnosticRecord;
    try {
      const c = createPlatformRuntimeLifecycle({ apps: [app({ beforeStart() { invoked++; throw source; } })],
        diagnosticDefinitions: [upstream], onDiagnostic(r, context) { reports.push(r); contexts.push(context); } });
      const failure = failed(await c.start());
      equal(invoked, 1); equal(failure.cause, source);
      deepEqual(failure.diagnosticRecord, checked.value);
      deepEqual(failure.relatedDiagnosticRecords, Array.from({ length: 8 }, (): DiagnosticRecord => checked.value));
      const processing = { schema: "core/diagnostic-record/v1", code: "core.diagnostics.processing-failed", definitionVersion: 1,
        detail: { reason: mode === "throws" ? "construction-threw" : mode === "rejected" ? "construction-rejected" : "evidence-rejected" } };
      deepEqual(reports, [processing, ...Array.from({ length: 9 }, (): DiagnosticRecord => checked.value)]);
      deepEqual(contexts[0], { capability: "platform-runtime", operation: "start", stage: "startup" });
      const stateFailure = failed(await c.start());
      equal(stateFailure.code, "PLATFORM_RUNTIME_INVALID_STATE");
      deepEqual(stateFailure.diagnosticRecord, processing);
      equal(JSON.stringify(reports).includes(secret), false);
    } finally { builderModule.createDiagnosticRecord = originalBuilder; }
  }
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
