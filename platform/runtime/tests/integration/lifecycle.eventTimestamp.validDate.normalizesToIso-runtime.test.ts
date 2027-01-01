import { equal } from "node:assert/strict";
import { isoDateTimeFromDate } from "@kanbien/core/shared";


async function main(): Promise<void> {
  equal(isoDateTimeFromDate(new Date("2026-01-01T00:00:00Z")), "2026-01-01T00:00:00.000Z");
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
