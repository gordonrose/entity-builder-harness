import { deepEqual } from "node:assert/strict";
import { fixedClock } from "@kanbien/core/shared";
import { platformLiveness } from "../../../src/index";

console.log("health.liveness.fixedClock.returnsLiveWithTimestamp");

const clock = fixedClock(new Date("2026-07-10T00:00:00.000Z"));
deepEqual(platformLiveness(clock), {
  status: "live",
  checkedAt: "2026-07-10T00:00:00.000Z",
});
