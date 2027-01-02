import { deepEqual, equal } from "node:assert/strict";
import { createPlatformRuntimeRegistry } from "../../../src/index";

for (const mode of ["invalid", "oversized", "throw"] as const) {
  const registry = createPlatformRuntimeRegistry();
  equal(registry.registerObservabilityProfile({ name: "fixture.profile" as never, capability: "fixture.action" as never, action: "execute", signals: ["metric"], errorClasses: ["APP_FIXED"] }).ok, true);
  let snapshots = 0;
  const changingClasses = new Proxy(["APP_FIXED"], { getOwnPropertyDescriptor(target, key) {
    if (key === "length") {
      snapshots++;
      if (snapshots === 2 && mode === "throw") throw new Error("private-snapshot-canary");
      if (snapshots === 2 && mode === "oversized") return { ...Reflect.getOwnPropertyDescriptor(target, key)!, value: 65 };
    }
    if (key === "0" && snapshots === 2 && mode === "invalid") return { ...Reflect.getOwnPropertyDescriptor(target, key)!, value: "private-snapshot-canary@example.invalid" };
    return Reflect.getOwnPropertyDescriptor(target, key);
  } });
  const rejected = registry.registerObservabilityProfile({ name: ("fixture." + mode) as never, capability: "fixture.action" as never, action: "execute", signals: ["metric"], errorClasses: changingClasses });
  equal(rejected.ok, false);
  if (rejected.ok) throw new Error("Changing declaration must be rejected.");
  deepEqual(rejected.error.diagnosticRecord, { schema: "core/diagnostic-record/v1", code: "platform-contracts.registration-rejected", definitionVersion: 2,
    detail: { registration: "observability-profile", field: "errorClasses",
      condition: mode === "invalid" ? "member-invalid-format" : mode === "oversized" ? "too-many-members" : "inspection-threw",
      ...(mode === "invalid" ? { index: 0 } : {}), phase: "validation", effect: "rejected" } });
  equal(registry.observabilityProfiles().length, 1);
}
