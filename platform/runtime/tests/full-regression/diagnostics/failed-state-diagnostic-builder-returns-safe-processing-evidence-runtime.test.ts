import { deepEqual, equal } from "node:assert/strict";
import { createDiagnosticRecord, type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { createPlatformRuntimeLifecycle } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";
const cause = new Error(secret);

async function main(): Promise<void> {
  const builderModule = require("../../../../../packages/core/src/diagnostics/record") as { createDiagnosticRecord: typeof createDiagnosticRecord };
  const originalBuilder = builderModule.createDiagnosticRecord;
  for (const mode of ["throws", "rejected", "malformed"] as const) {
    // Reach failed state without depending on app hooks or upstream diagnostic evidence.
    const reports: DiagnosticRecord[] = [];
    const controller = createPlatformRuntimeLifecycle({
      apps: [],
      resources: [{ name: "broken", start() { throw cause; } }],
      onDiagnostic(record) { reports.push(record); },
    });
    equal((await controller.start()).ok, false);
    reports.length = 0;
    builderModule.createDiagnosticRecord = ((definition, detail) => {
      if (!definition.code.startsWith("platform-runtime.")) return originalBuilder(definition, detail);
      if (mode === "throws") throw cause;
      if (mode === "rejected") return { ok: false, error: {} };
      return { ok: true, value: { schema: "core/diagnostic-record/v1", code: definition.code, definitionVersion: definition.version, detail: { private: secret } } };
    }) as typeof createDiagnosticRecord;
    try {
      const failure = await controller.start();
      equal(failure.ok, false);
      if (failure.ok) throw new Error("Expected invalid-state failure.");
      equal(failure.error.code, "PLATFORM_RUNTIME_INVALID_STATE");
      const processing = { schema: "core/diagnostic-record/v1", code: "core.diagnostics.processing-failed", definitionVersion: 1,
        detail: { reason: mode === "throws" ? "construction-threw" : mode === "rejected" ? "construction-rejected" : "evidence-rejected" } };
      deepEqual(failure.error.diagnosticRecord, processing);
      deepEqual(reports, [processing]);
      equal(JSON.stringify(reports).includes(secret), false);
    } finally { builderModule.createDiagnosticRecord = originalBuilder; }
  }
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
