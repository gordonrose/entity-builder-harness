import { deepEqual, equal, rejects } from "node:assert/strict";
import { type DiagnosticRecord } from "@kanbien/core/diagnostics";
import { createPlatformTestMountDeps } from "@kanbien/platform-testing";
import { mountPlatformRuntimeApps } from "../../../src/index";

const secret = "private-mount-canary@example.invalid";
const cause = new Error(secret);
function detail(record: DiagnosticRecord | undefined, phase: string, boundary: string, effect: string, ordinal?: number): void {
  equal(record?.code, "platform-runtime.boundary-failed"); equal(record?.definitionVersion, 1);
  deepEqual(record?.detail, { operation: "mount", phase, subject: phase === "registry-construction" || phase === "registry-validation" || phase === "mount-projection" ? "runtime" : "app", boundary, effect, ...(ordinal === undefined ? {} : { ordinal }) });
  equal(JSON.stringify(record).includes(secret), false);
}
async function main(): Promise<void> {
  const emitted: DiagnosticRecord[] = [];
  await rejects(mountPlatformRuntimeApps({ apps: [{ get id(): never { throw cause; }, name: secret, mount() {} }], deps: createPlatformTestMountDeps(), onDiagnostic(r) { emitted.push(r); } }), (error) => error === cause);
  detail(emitted[0], "app-identity", "selection", "step-not-invoked", 0);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
