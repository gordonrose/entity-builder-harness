import { equal } from "node:assert/strict";
import { createPlatformRuntimeRegistry } from "../../../src/index";
import { createPlatformTestRegistry } from "@kanbien/platform-testing";

const requirement = { kind: "opt_out", reason: "non_user_workload_path", justification: "Fixture." };
const baseRoute = { name: "test.route", method: "GET", path: "/example", auth: { kind: "public" }, observability: requirement, handler: { handle() {} } };
for (const create of [createPlatformRuntimeRegistry, createPlatformTestRegistry]) {
  const registry = create();
  equal(registry.registerRoute(baseRoute as never).ok, true);
  equal(registry.registerRoute(baseRoute as never).ok, false);
  const stored = registry.errors()[0]!;
  equal(stored, registry.validate()[0], "Stored contract records retain error identity");
}
