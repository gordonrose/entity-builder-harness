import { deepEqual, equal, throws } from "node:assert/strict";
import { createDiagnosticRecord, defineDiagnostic, type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { type CorrelationId } from "@kanbien/core/shared";
import { createPlatformRuntimeRequestContext } from "../../../src/index";

const secret = "private-context-canary@example.invalid";
const cause = new Error(secret);
const request = { requestId: secret as CorrelationId, method: "GET" as const, path: secret };
function expected(record: DiagnosticRecord | undefined, operation: string, phase: string, boundary: string): void {
  equal(record?.schema, "core/diagnostic-record/v1"); equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, { operation, phase, subject: "context", boundary, effect: "context-not-returned" });
  equal(JSON.stringify(record).includes(secret), false);
}
const upstream = defineDiagnostic({ code: "fixture.context-failure", version: 1,
  classification: { failureKind: "unknown", failureSource: "unknown", severity: "error", recovery: "manual_investigation" }, detail: { type: "object", properties: {} } });
const checked = createDiagnosticRecord(upstream, {}); if (!checked.ok) throw new Error("Invalid fixture");
const source = Object.assign(new Error(secret), { diagnosticRecord: checked.value, relatedDiagnosticRecords: [checked.value] });
const emitted: DiagnosticRecord[] = [];
throws(() => createPlatformRuntimeRequestContext({ ...request, clock: { now() { throw source; } }, diagnosticDefinitions: [upstream], onDiagnostic(r) { emitted.push(r); throw cause; } }), (error) => error === source);
equal(emitted.length, 1); expected(emitted[0], "request-context", "clock-read", "invocation");
equal(source.diagnosticRecord, checked.value); equal(source.relatedDiagnosticRecords.length, 1);
