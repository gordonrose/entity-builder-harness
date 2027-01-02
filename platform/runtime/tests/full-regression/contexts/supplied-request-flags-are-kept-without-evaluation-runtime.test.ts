import { equal } from "node:assert/strict";
import { type CorrelationId, type ISODateTime } from "@kanbien/core/shared";
import { createPlatformRuntimeRequestContext } from "../../../src/index";

const secret = "private-context-canary@example.invalid";
const request = { requestId: secret as CorrelationId, method: "GET" as const, path: secret };
const now = "2026-01-01T00:00:00.000Z" as ISODateTime;
let flagCalls = 0;
const flags = { isEnabled() { flagCalls++; return true; } };
const context = createPlatformRuntimeRequestContext({ ...request, now, flags: flags as never }); equal(context.flags, flags); equal(flagCalls, 0);
