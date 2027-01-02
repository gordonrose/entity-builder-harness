import { deepEqual, equal, throws } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { type CorrelationId, type ISODateTime } from "@kanbien/core/shared";
import { createPlatformRuntimeRequestContext } from "../../../src/index";

const secret = "private-context-canary@example.invalid";
const cause = new Error(secret);
const request = { requestId: secret as CorrelationId, method: "GET" as const, path: secret };
const now = "2026-01-01T00:00:00.000Z" as ISODateTime;
function expected(record: DiagnosticRecord | undefined, operation: string, phase: string, boundary: string): void {
  equal(record?.schema, "core/diagnostic-record/v1"); equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, { operation, phase, subject: "context", boundary, effect: "context-not-returned" });
  equal(JSON.stringify(record).includes(secret), false);
}
const emitted: DiagnosticRecord[] = [];
throws(() => createPlatformRuntimeRequestContext({ ...request, now, get path(): never { throw cause; }, onDiagnostic(r) { emitted.push(r); } }), (error) => error === cause);
expected(emitted[0], "request-context", "context-projection", "projection");
