import { deepEqual, equal } from "node:assert/strict";
import { isoDateTimeFromDate } from "@kanbien/core/shared";
import { createPlatformRuntimeLifecycle } from "../../../src/index";

async function main(): Promise<void> {
  const date = new Date("2026-01-01T00:00:00Z");
  equal(isoDateTimeFromDate(date), "2026-01-01T00:00:00.000Z");
  const controller = createPlatformRuntimeLifecycle({
    apps: [],
    resources: [{ name: "primary", start() {} }],
    clock: { now: () => date },
  });
  equal((await controller.start()).ok, true);
  deepEqual(controller.events(), [
    { phase: "resource.start", name: "primary", at: "2026-01-01T00:00:00.000Z" },
  ]);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
