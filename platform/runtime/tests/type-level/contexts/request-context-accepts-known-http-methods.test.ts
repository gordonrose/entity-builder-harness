import { type CorrelationId } from "@kanbien/core/shared";
import { type PlatformRequestContext } from "@kanbien/platform-contracts";
import { createPlatformRuntimeRequestContext } from "../../../src/index";

const requestContext: PlatformRequestContext = createPlatformRuntimeRequestContext({
  requestId: "request-1" as CorrelationId,
  method: "POST",
  path: "/smoke",
});
void requestContext;

// @ts-expect-error request context method is constrained to known HTTP methods.
createPlatformRuntimeRequestContext({ requestId: "request-1" as CorrelationId, method: "TRACE", path: "/smoke" });
