import type { DiagnosticRecord } from "@kanbien/core/diagnostics";
import type { PlatformDiagnosticCatalog, PlatformDiagnosticContext } from "@kanbien/platform-contracts";
import { createPlatformRuntimeLifecycle, type PlatformRuntimeDiagnosticOptions } from "../../../src/index";

const options: PlatformRuntimeDiagnosticOptions = {
  diagnosticDefinitions: [],
  onDiagnostic(record: DiagnosticRecord, context: PlatformDiagnosticContext, catalogs?: readonly PlatformDiagnosticCatalog[]) {
    void record;
    void context;
    void catalogs;
  },
};
void createPlatformRuntimeLifecycle({ apps: [], ...options });

// @ts-expect-error Diagnostic callbacks receive a data-only record, not an arbitrary message string.
const invalid: PlatformRuntimeDiagnosticOptions = { onDiagnostic: (record: string) => record };
void invalid;
