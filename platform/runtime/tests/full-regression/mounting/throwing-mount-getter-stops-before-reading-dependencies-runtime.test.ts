import { deepEqual, equal } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { platformAppId } from "@kanbien/platform-contracts";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

const secret = "private-mount-canary@example.invalid";
const cause = new Error(secret);
const checkedId = platformAppId("fixture"); if (!checkedId.ok) throw new Error("Fixture invalid");
const id = checkedId.value;
function detail(record: DiagnosticRecord | undefined, phase: string, boundary: string, effect: string, ordinal?: number): void {
  equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, { operation: "mount", phase, subject: phase === "registry-construction" || phase === "registry-validation" || phase === "mount-projection" ? "runtime" : "app", boundary, effect, ...(ordinal === undefined ? {} : { ordinal }) });
  equal(JSON.stringify(record).includes(secret), false);
}
async function main(): Promise<void> {
  const emitted: DiagnosticRecord[] = [];
  let mountReads = 0;
  const result = await mountPlatformRuntimeApps({ apps: [{ id, name: secret, get mount(): never { mountReads++; throw cause; } }], get deps(): never { throw new Error("Should not read deps"); }, onDiagnostic(r) { emitted.push(r); } });
  equal(result.ok, false); equal(mountReads, 1); detail(emitted[0], "app-mount", "selection", "step-not-invoked", 0);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
