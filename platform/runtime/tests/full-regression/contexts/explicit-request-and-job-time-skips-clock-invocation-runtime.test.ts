import { equal } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { type CorrelationId, type ISODateTime } from "@kanbien/core/shared";
import { createPlatformRuntimeRequestContext } from "../../../src/index";
import type { QueueMessageType } from "@kanbien/core/queues";
import { platformJobName } from "@kanbien/platform-contracts";
import { createPlatformTestQueueMessage } from "@kanbien/platform-testing";
import { createPlatformRuntimeJobContext } from "../../../src/index";

const secret = "private-context-canary@example.invalid";
const cause = new Error(secret);
const request = { requestId: secret as CorrelationId, method: "GET" as const, path: secret };
const now = "2026-01-01T00:00:00.000Z" as ISODateTime;
const jobName = platformJobName("fixture.job"); if (!jobName.ok) throw new Error("Invalid fixture");
const job = { jobName: jobName.value, message: createPlatformTestQueueMessage({ type: "fixture.message" as QueueMessageType }), correlationId: secret as CorrelationId };
for (const create of [
  (input: object) => createPlatformRuntimeRequestContext(Object.defineProperties({ ...request }, Object.getOwnPropertyDescriptors(input))),
  (input: object) => createPlatformRuntimeJobContext(Object.defineProperties({ ...job }, Object.getOwnPropertyDescriptors(input))),
] as const) {
  const emitted: DiagnosticRecord[] = [];
  let clocks = 0;
  const success = create({
    clock: { now() { clocks++; throw cause; } },
    onDiagnostic(record: DiagnosticRecord) { emitted.push(record); },
    now,
  });
  equal(success.now, now);
  equal(clocks, 0);
  equal(emitted.length, 0);
}
