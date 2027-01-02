import { equal } from "node:assert/strict";
import { createPlatformRuntimeRegistry } from "../../../src/index";
import { createPlatformTestRegistry } from "@kanbien/platform-testing";

for (const create of [createPlatformRuntimeRegistry, createPlatformTestRegistry]) {
  const registry = create();
  equal(registry.registerConfigSchema(null as never).ok, true, "Config schema registration retains append-only admission");
  equal(registry.configSchemas()[0], null);
}
