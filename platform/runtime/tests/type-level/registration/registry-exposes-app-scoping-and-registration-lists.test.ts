import { platformAppId } from "@kanbien/platform-contracts";
import { createPlatformRuntimeRegistry } from "../../../src/index";

const appId = platformAppId("smoke");
if (!appId.ok) throw new Error("Expected a valid app ID.");

const registry = createPlatformRuntimeRegistry();
const appRegistry = registry.forApp(appId.value);
void appRegistry;
void registry.routes();
void registry.configSchemas();
