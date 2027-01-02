import { equal } from "node:assert/strict";
import { createPlatformRuntimeLifecycle } from "../../../src/index";

async function main(): Promise<void> {
  const failedLifecycle = createPlatformRuntimeLifecycle({
    apps: [],
    resources: [
      {
        name: "broken",
        start: () => {
          throw new Error("nope");
        },
      },
    ],
  });
  const failedStart = await failedLifecycle.start();
  equal(failedStart.ok, false);
  if (failedStart.ok) {
    throw new Error("Expected failed lifecycle start.");
  }
  equal(failedStart.error.code, "PLATFORM_RUNTIME_LIFECYCLE_FAILED");
  equal(failedLifecycle.isReady(), false);
}

main()
  .then(() => {
    console.log("runtime.lifecycle.startFailure.remainsNotReady passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
