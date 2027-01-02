import { deepEqual, equal, throws } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { type CorrelationId } from "@kanbien/core/shared";
import { createPlatformRuntimeRequestContext } from "../../../src/index";
import type { QueueMessageType } from "@kanbien/core/queues";
import { platformJobName } from "@kanbien/platform-contracts";
import { createPlatformTestQueueMessage } from "@kanbien/platform-testing";
import { createPlatformRuntimeJobContext } from "../../../src/index";

const secret = "private-context-canary@example.invalid";
const cause = new Error(secret);
const request = { requestId: secret as CorrelationId, method: "GET" as const, path: secret };
const jobName = platformJobName("fixture.job"); if (!jobName.ok) throw new Error("Invalid fixture");
const job = { jobName: jobName.value, message: createPlatformTestQueueMessage({ type: "fixture.message" as QueueMessageType }), correlationId: secret as CorrelationId };
function expected(record: DiagnosticRecord | undefined, operation: string, phase: string, boundary: string): void {
  equal(record?.schema, "core/diagnostic-record/v1"); equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, { operation, phase, subject: "context", boundary, effect: "context-not-returned" });
  equal(JSON.stringify(record).includes(secret), false);
}
for (const [operation, create] of [
  ["request-context", (input: object) => createPlatformRuntimeRequestContext(Object.defineProperties({ ...request }, Object.getOwnPropertyDescriptors(input)))],
  ["job-context", (input: object) => createPlatformRuntimeJobContext(Object.defineProperties({ ...job }, Object.getOwnPropertyDescriptors(input)))],
] as const) {
  {
    const emitted: DiagnosticRecord[] = [];
    let clocks = 0, defs = 0;
    const options = { clock: { now() { clocks++; throw cause; } }, get diagnosticDefinitions(): never { defs++; throw cause; }, onDiagnostic(r: DiagnosticRecord) { emitted.push(r); } };
    throws(() => create(options), (error) => error === cause); equal(clocks, 1); equal(defs, 0); equal(emitted.length, 1);
    expected(emitted[0], operation, "clock-read", "invocation");
  }
  {
    const emitted: DiagnosticRecord[] = [];
    throws(() => create({ clock: { now: () => new Date(NaN) }, onDiagnostic(r: DiagnosticRecord) { emitted.push(r); } }), RangeError);
    equal(emitted.length, 1); expected(emitted[0], operation, "timestamp-normalization", "invocation");
  }
}

{
  const emitted: DiagnosticRecord[] = [];
  throws(() => createPlatformRuntimeRequestContext({ ...request, get now(): never { throw cause; }, onDiagnostic(r) { emitted.push(r); } }), (error) => error === cause);
  expected(emitted[0], "request-context", "timestamp-selection", "selection");
}
