import { deepEqual, equal } from "node:assert/strict";
import { platformRuntimeBoundaryDiagnostic, platformRuntimeDiagnosticCatalog, platformRuntimeStateDiagnostic } from "../../../src/index";


async function main(): Promise<void> {
  equal(platformRuntimeDiagnosticCatalog.owner, "platform-runtime");
  deepEqual(platformRuntimeBoundaryDiagnostic.classification, { failureKind: "unknown", failureSource: "unknown", severity: "error", recovery: "manual_investigation", retryable: false, userCorrectable: false });
  deepEqual(platformRuntimeStateDiagnostic.classification, { failureKind: "validation", failureSource: "platform", severity: "error", recovery: "manual_investigation", retryable: false, userCorrectable: false });
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
