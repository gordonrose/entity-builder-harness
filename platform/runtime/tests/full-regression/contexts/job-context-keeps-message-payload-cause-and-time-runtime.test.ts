import { equal } from "node:assert/strict";
import type { QueueMessageType } from "@kanbien/core/queues";
import { causationId, type CorrelationId } from "@kanbien/core/shared";
import { platformJobName } from "@kanbien/platform-contracts";
import { createPlatformTestQueueMessage } from "@kanbien/platform-testing";
import { createPlatformRuntimeJobContext } from "../../../src/index";

async function main(): Promise<void> {
  const jobName = platformJobName("smoke.rebuild");

  if (!jobName.ok) {
    throw new Error("Expected valid platform runtime primitives.");
  }

  const message = createPlatformTestQueueMessage({
    type: "smoke.rebuild" as QueueMessageType,
    payload: { rebuild: true },
  });
  const jobContext = createPlatformRuntimeJobContext({
    jobName: jobName.value,
    message,
    correlationId: "job-1" as CorrelationId,
    causationId: causationId("queue-message-1"),
  });
  equal(jobContext.message.payload.rebuild, true);
  equal(jobContext.causationId, "queue-message-1");
  equal(jobContext.now, "2026-07-10T00:00:00.000Z");
}

main()
  .then(() => {
    console.log("runtime.jobContext.suppliedMessage.preservesPayloadCausationAndFixedTime passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
