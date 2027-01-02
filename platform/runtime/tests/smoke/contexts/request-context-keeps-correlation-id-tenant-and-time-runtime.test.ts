import { deepEqual, equal } from "node:assert/strict";
import { principal, principalId } from "@kanbien/core/authn";
import { type CorrelationId } from "@kanbien/core/shared";
import { tenantContext, tenantId } from "@kanbien/core/tenancy";
import { createPlatformRuntimeRequestContext } from "../../../src/index";

async function main(): Promise<void> {
  const requestPrincipal = principal({
    id: principalId("principal-123"),
    type: "user",
    subject: "subject-123",
    claims: { sub: "subject-123", "custom:role": "operator" },
    scopes: ["openid", "platform-smoke/read"],
  });
  const requestContext = createPlatformRuntimeRequestContext({
    requestId: "request-1" as CorrelationId,
    method: "GET",
    path: "/echo",
    principal: requestPrincipal,
    tenant: tenantContext({ tenantId: tenantId("tenant-123") }),
  });
  equal(requestContext.correlationId, "request-1");
  equal(requestContext.now, "2026-07-10T00:00:00.000Z");
  deepEqual(requestContext.principal, requestPrincipal);
  equal(requestContext.tenant?.tenantId, "tenant-123");
}

main()
  .then(() => {
    console.log("runtime.requestContext.suppliedIdentity.preservesIdentityAndFixedTime passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
