import { definePlatformApp, platformAppId } from "@kanbien/platform-contracts";
import { createPlatformRuntimeLifecycle, type PlatformRuntimeLifecycleController } from "../../../src/index";

const appId = platformAppId("smoke");
if (!appId.ok) throw new Error("Expected a valid app ID.");
const app = definePlatformApp({
  id: appId.value,
  name: "Smoke",
  mount: () => undefined,
});

const lifecycle: PlatformRuntimeLifecycleController = createPlatformRuntimeLifecycle({ apps: [app] });
void lifecycle.state();

// @ts-expect-error lifecycle resources require a stable resource name.
createPlatformRuntimeLifecycle({ apps: [app], resources: [{ start: () => undefined }] });
