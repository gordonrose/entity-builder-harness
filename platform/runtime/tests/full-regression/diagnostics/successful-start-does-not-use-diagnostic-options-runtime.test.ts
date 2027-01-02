import { equal } from "node:assert/strict";
import { createPlatformRuntimeLifecycle } from "../../../src/index";

const cause = new Error("private-runtime-canary@example.invalid");

async function main(): Promise<void> {
  let definitionReads = 0;
  let reports = 0;
  const controller = createPlatformRuntimeLifecycle({
    apps: [],
    get diagnosticDefinitions(): never { definitionReads++; throw cause; },
    onDiagnostic() { reports++; return Promise.reject(cause); },
  });
  equal((await controller.start()).ok, true);
  equal(definitionReads, 0);
  equal(reports, 0);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
