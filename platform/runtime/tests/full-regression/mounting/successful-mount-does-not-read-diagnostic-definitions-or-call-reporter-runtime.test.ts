import { equal } from "node:assert/strict";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

async function main(): Promise<void> {
  const cause = new Error("Diagnostic configuration must not affect a successful mount");
  let definitionReads = 0, reporterCalls = 0;
  const result = await mountPlatformRuntimeApps({
    apps: [],
    deps: createPlatformTestMountDeps(),
    get diagnosticDefinitions(): never { definitionReads++; throw cause; },
    onDiagnostic(): never { reporterCalls++; throw cause; },
  });
  equal(result.ok, true);
  equal(definitionReads, 0);
  equal(reporterCalls, 0);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
