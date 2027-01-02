import { deepEqual, equal, throws } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { type CorrelationId } from "@kanbien/core/shared";
import { createPlatformRuntimeContextDeps, createPlatformRuntimeRequestContext } from "../../../src/index";

const secret = "private-context-canary@example.invalid";
const cause = new Error(secret);
const request = { requestId: secret as CorrelationId, method: "GET" as const, path: secret };
function expected(record: DiagnosticRecord | undefined, operation: string, phase: string, boundary: string): void {
  equal(record?.schema, "core/diagnostic-record/v1"); equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, { operation, phase, subject: "context", boundary, effect: "context-not-returned" });
  equal(JSON.stringify(record).includes(secret), false);
}
// Supply accessors directly so spreading cannot change the short circuit.
for (const [operation, create] of [
  ["request-context", createPlatformRuntimeRequestContext],
  ["context-deps", createPlatformRuntimeContextDeps],
] as const) {
  let reads = "";
  const emitted: DiagnosticRecord[] = [];
  const input = {
    ...request,
    get logger(): never { reads += "l"; throw cause; },
    get metrics(): never { reads += "m"; throw cause; },
    get clock(): never { reads += "c"; throw cause; },
    onDiagnostic(r: DiagnosticRecord) { emitted.push(r); },
  };
  throws(() => create(input), (error) => error === cause);
  equal(reads, "l");
  expected(emitted[0], operation, "dependency-selection", "selection");
}

throws(() => createPlatformRuntimeContextDeps({ get logger(): never { throw cause; }, get onDiagnostic(): never { throw new Error("Observer getter"); } }), (error) => error === cause);
