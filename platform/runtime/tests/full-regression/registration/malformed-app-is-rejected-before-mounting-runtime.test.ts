import { equal } from "node:assert/strict";
import { platformAppId } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

async function main(): Promise<void> {
  const appId = platformAppId("smoke");

  if (!appId.ok) {
    throw new Error("Expected valid platform runtime primitives.");
  }

  let invalidMountCalls = 0;
  const probe = { id: appId.value, name: "Startup probe", mount() { invalidMountCalls++; } };
  for (const [field, invalid] of [
    ["id", { name: probe.name, mount: probe.mount }],
    ["id", { ...probe, id: null }],
    ["id", { ...probe, id: false }],
    ["id", { ...probe, id: { toString() { throw new Error("Do not coerce an app ID."); } } }],
    ["name", { id: probe.id, mount: probe.mount }],
    ["name", { ...probe, name: 7 }],
    ["name", { ...probe, name: "" }],
    ["name", { ...probe, name: " \t " }],
    ["mount", { id: probe.id, name: probe.name }],
    ["mount", { ...probe, mount: "not callable" }],
  ] as const) {
    const result = await mountPlatformRuntimeApps({ apps: [invalid as never], deps: createPlatformTestMountDeps() });
    if (result.ok) throw new Error(`Expected invalid app ${field} to be rejected before mount.`);
    equal(result.error.code, "PLATFORM_RUNTIME_REGISTRY_INVALID");
    equal(result.error.contractErrors[0]?.code, "PLATFORM_CONTRACT_MALFORMED_APP");
    equal(result.error.contractErrors[0]?.details?.["field"], field);
    equal(invalidMountCalls, 0);
  }
}

main()
  .then(() => {
    console.log("runtime.mount.malformedApp.rejectsBeforeMount passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
