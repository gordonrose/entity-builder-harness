import type { QueueMessageType } from "@kanbien/core/queues";
import { causationId, type CorrelationId } from "@kanbien/core/shared";
import { platformJobName, type PlatformJobContext } from "@kanbien/platform-contracts";
import { createPlatformTestQueueMessage } from "@kanbien/platform-testing";
import { createPlatformRuntimeJobContext } from "../../../src/index";

const jobName = platformJobName("smoke.rebuild");
if (!jobName.ok) throw new Error("Expected a valid job name.");

const message = createPlatformTestQueueMessage({
  type: "smoke.rebuild" as QueueMessageType,
  payload: { rebuild: true },
});
const jobContext: PlatformJobContext = createPlatformRuntimeJobContext({
  jobName: jobName.value,
  message,
  correlationId: "job-1" as CorrelationId,
  causationId: causationId("queue-message-1"),
});
void jobContext;
