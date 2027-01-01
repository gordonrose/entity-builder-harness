import { equal } from "node:assert/strict";
import { createPlatformRuntimeLifecycle } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";
const cause = new Error(secret);

async function main(): Promise<void> {
  equal((await createPlatformRuntimeLifecycle({ apps: [], get diagnosticDefinitions(): never { throw cause; }, onDiagnostic() { return Promise.reject(cause); } }).start()).ok, true);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
