import { equal } from "node:assert/strict";
import { createPlatformRuntimeRegistry } from "../../../src/index";

const registry = createPlatformRuntimeRegistry();
equal(registry.registerObservabilityProfile({ name: "fixture.absent" as never, capability: "fixture.action" as never, action: "execute", signals: ["metric"] }).ok, true);
equal(Object.hasOwn(registry.observabilityProfiles()[0]!, "errorClasses"), false);
