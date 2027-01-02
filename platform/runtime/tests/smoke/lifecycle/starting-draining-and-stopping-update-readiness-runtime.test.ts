import { equal } from "node:assert/strict";
import { createPlatformRuntimeLifecycle } from "../../../src/index";

async function main(): Promise<void> {
  const lifecycle = createPlatformRuntimeLifecycle({ apps: [] });
  equal(lifecycle.isReady(), false);
  equal((await lifecycle.start()).ok, true);
  equal(lifecycle.isReady(), true);
  equal(lifecycle.beginDrain().ok, true);
  equal(lifecycle.isReady(), false);
  equal(lifecycle.state(), "stopping");
  equal((await lifecycle.shutdown()).ok, true);
  equal(lifecycle.isReady(), false);
  equal(lifecycle.state(), "stopped");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
