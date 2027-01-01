import { equal } from "node:assert/strict";
import { createPlatformRuntimeLifecycle } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";

async function main(): Promise<void> {
  let controller: ReturnType<typeof createPlatformRuntimeLifecycle>;
  let iterations = 0;
  const resources = { *[Symbol.iterator]() { iterations++; yield { name: secret, start() {} }; } };
  controller = createPlatformRuntimeLifecycle({ apps: [], resources: resources as never });
  equal(iterations, 1); equal((await controller.start()).ok, true); equal((await controller.shutdown()).ok, true); equal(iterations, 1);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
