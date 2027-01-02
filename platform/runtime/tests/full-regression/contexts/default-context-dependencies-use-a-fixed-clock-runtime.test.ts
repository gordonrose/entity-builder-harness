import { equal } from "node:assert/strict";
import { createPlatformRuntimeContextDeps } from "../../../src/index";

const defaults = createPlatformRuntimeContextDeps();
equal(defaults.clock.now().toISOString(), "2026-07-10T00:00:00.000Z");
