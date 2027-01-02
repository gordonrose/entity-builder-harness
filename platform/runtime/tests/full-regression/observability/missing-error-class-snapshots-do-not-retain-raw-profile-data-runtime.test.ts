import { equal } from "node:assert/strict";
import { createPlatformRuntimeRegistry } from "../../../src/index";

{
  const registry = createPlatformRuntimeRegistry();
  let declarationReads = 0;
  const changingProfile = new Proxy({ name: "fixture.changed" as never, capability: "fixture.action" as never, action: "execute" as const, signals: ["metric"] as const, errorClasses: ["APP_FIXED"] }, {
    getOwnPropertyDescriptor(target, key) {
      const descriptor = Reflect.getOwnPropertyDescriptor(target, key);
      if (key === "errorClasses" && ++declarationReads >= 2) return { ...descriptor!, value: undefined };
      return descriptor;
    },
    get(target, key, receiver) { return key === "errorClasses" ? ["PRIVATE_VALID_TOKEN"] : Reflect.get(target, key, receiver); },
  });
  equal(registry.registerObservabilityProfile(changingProfile).ok, true);
  equal(registry.observabilityProfiles()[0]?.errorClasses, undefined, "a failed/empty snapshot cannot retain raw spread data");
}

{
  const registry = createPlatformRuntimeRegistry();
  equal(registry.registerObservabilityProfile({ name: "fixture.absent" as never, capability: "fixture.action" as never, action: "execute", signals: ["metric"] }).ok, true);
  equal(Object.hasOwn(registry.observabilityProfiles()[0]!, "errorClasses"), false);
}
