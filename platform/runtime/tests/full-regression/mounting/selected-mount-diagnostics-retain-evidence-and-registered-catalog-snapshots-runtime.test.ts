import { deepEqual, equal } from "node:assert/strict";
import { createDiagnosticRecord, defineDiagnostic, type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { platformAppId, type PlatformDiagnosticCatalog } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

const secret = "private-mount-canary@example.invalid";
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
  const catalog = { owner: "fixture", definitions: [definition] };
  const source = { diagnosticRecord: checked.value, relatedDiagnosticRecords: Array.from({ length: 8 }, () => checked.value) };
  const emitted: DiagnosticRecord[] = [];
  let snapshots: readonly PlatformDiagnosticCatalog[] | undefined, selectedReads = 0;
  const result = await mountPlatformRuntimeApps({ apps: [{ id, name: secret, mount(registry) { equal(registry.registerDiagnosticCatalog(catalog).ok, true); throw source; } }], deps: createPlatformTestMountDeps(),
    get diagnosticDefinitions() { selectedReads++; return []; }, onDiagnostic(r, context, catalogs) { equal(context.stage, "startup"); snapshots = catalogs; emitted.push(r); } });
  equal(result.ok, false); if (result.ok) throw new Error("Expected failure");
  equal(result.error.cause, source);
  deepEqual(result.error.diagnosticRecord, source.diagnosticRecord);
  deepEqual(result.error.relatedDiagnosticRecords, source.relatedDiagnosticRecords);
  deepEqual(emitted.slice(1), [source.diagnosticRecord, ...source.relatedDiagnosticRecords]);
  equal(result.error.diagnosticRecord?.code, definition.code); equal(result.error.relatedDiagnosticRecords?.length, 8); equal(emitted.length, 10); equal(selectedReads, 1);
  equal(snapshots?.length, 1); equal(snapshots?.[0]?.owner, "fixture");
  detail(emitted[0], "app-mount", "invocation", "step-completion-unobserved", 0);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
