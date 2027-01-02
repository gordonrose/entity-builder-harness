import { deepEqual, equal } from "node:assert/strict";
import { createPlatformRuntimeRegistry } from "../../../src/index";

const registry = createPlatformRuntimeRegistry();
const classes = ["APP_FIXED"];
let arrayGets = 0;
const suppliedClasses = new Proxy(classes, { get() { arrayGets++; throw new Error("array-get-canary"); } });
equal(registry.registerObservabilityProfile({ name: "fixture.profile" as never, capability: "fixture.action" as never, action: "execute", signals: ["metric"], errorClasses: suppliedClasses }).ok, true);
classes.push("PRIVATE_VALID_TOKEN");
deepEqual(registry.observabilityProfiles()[0]?.errorClasses, ["APP_FIXED"]);
equal(Object.isFrozen(registry.observabilityProfiles()[0]?.errorClasses), true);
equal(arrayGets, 0);
