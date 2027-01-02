import { deepEqual, equal, rejects } from "node:assert/strict";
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
  // A catch-projection getter supersedes the mount failure exactly as before; both locations remain observable.
  const emitted: DiagnosticRecord[] = [];
  let idReads = 0; const projectionError = new Error("projection");
  await rejects(mountPlatformRuntimeApps({ apps: [{ get id() { if (++idReads === 4) throw projectionError; return id; }, name: secret, mount() { throw cause; } }], deps: createPlatformTestMountDeps(), onDiagnostic(r) { emitted.push(r); } }), (error) => error === projectionError);
  equal(idReads, 4); equal(emitted.length, 2);
  detail(emitted[0], "app-mount", "invocation", "step-completion-unobserved", 0);
  detail(emitted[1], "mount-error-projection", "projection", "boundary-outcome-unknown", 0);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
