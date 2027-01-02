import { equal } from "node:assert/strict";
import { type CorrelationId, type ISODateTime } from "@kanbien/core/shared";
import { createPlatformRuntimeRequestContext } from "../../../src/index";

const secret = "private-context-canary@example.invalid";
const request = { requestId: secret as CorrelationId, method: "GET" as const, path: secret };
const now = "2026-01-01T00:00:00.000Z" as ISODateTime;
let tenantReads = 0;
createPlatformRuntimeRequestContext({ ...request, now, get tenant() { tenantReads++; return {} as never; } }); equal(tenantReads, 2);
