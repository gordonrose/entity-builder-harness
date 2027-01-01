import { equal } from "node:assert/strict";
import { platformAppId, type PlatformApp } from "@kanbien/platform-contracts";
import { createPlatformRuntimeLifecycle } from "../../../src/index";

const secret = "private-runtime-canary@example.invalid";
const id = platformAppId("fixture"); if (!id.ok) throw new Error("Fixture invalid");
const app = (lifecycle: PlatformApp["lifecycle"] = {}): PlatformApp => ({ id: id.value, name: secret, mount() {}, lifecycle });

async function main(): Promise<void> {
  let controller: ReturnType<typeof createPlatformRuntimeLifecycle>;
  let receiver: unknown = secret;
  controller = createPlatformRuntimeLifecycle({ apps: [app({ beforeStart() { receiver = this; } })] });
  equal((await controller.start()).ok, true); equal(receiver, undefined);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
